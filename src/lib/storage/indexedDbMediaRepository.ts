import {
  ALLOWED_IMAGE_MIME_TYPES,
  MAX_COMPRESSED_DIMENSION,
  MAX_IMAGE_FILE_SIZE_BYTES,
  type IMediaRepository,
  type MediaAssetMetadata,
  type StorageError,
  type StorageResult,
  type StoredMediaAsset,
} from "@/types";

const DB_NAME = "lumina_media_db";
const DB_VERSION = 1;
const STORE_NAME = "images";

function openDatabase(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    if (typeof window === "undefined" || !("indexedDB" in window)) {
      reject(new Error("IndexedDB is not supported in this browser."));
      return;
    }

    const request = window.indexedDB.open(DB_NAME, DB_VERSION);

    request.onupgradeneeded = () => {
      const db = request.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        const store = db.createObjectStore(STORE_NAME, { keyPath: "id" });
        store.createIndex("createdAt", "createdAt", { unique: false });
      }
    };

    request.onsuccess = () => resolve(request.result);
    request.onerror = () =>
      reject(request.error ?? new Error("Failed to open IndexedDB."));
  });
}

function classifyIndexedDbError(err: unknown, fallback: string): StorageError {
  if (err instanceof DOMException && err.name === "QuotaExceededError") {
    return {
      code: "QUOTA_EXCEEDED",
      message:
        "Browser image storage quota exceeded. Remove unused photos from your library and try again.",
    };
  }
  return {
    code: "UNKNOWN_ERROR",
    message: err instanceof Error ? err.message : fallback,
  };
}

function generateMediaId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return `img-${crypto.randomUUID()}`;
  }
  return `img-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

async function processImageFile(file: File): Promise<{
  blob: Blob;
  width: number;
  height: number;
  mimeType: string;
}> {
  const objectUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const element = new Image();
      element.onload = () => resolve(element);
      element.onerror = () => reject(new Error("Unable to decode image file."));
      element.src = objectUrl;
    });

    let targetWidth = img.naturalWidth;
    let targetHeight = img.naturalHeight;

    const needsResize =
      targetWidth > MAX_COMPRESSED_DIMENSION ||
      targetHeight > MAX_COMPRESSED_DIMENSION ||
      file.size > 2.5 * 1024 * 1024;

    if (!needsResize) {
      return {
        blob: file,
        width: targetWidth,
        height: targetHeight,
        mimeType: file.type,
      };
    }

    const scale = Math.min(
      1,
      MAX_COMPRESSED_DIMENSION / Math.max(targetWidth, targetHeight)
    );
    targetWidth = Math.round(targetWidth * scale);
    targetHeight = Math.round(targetHeight * scale);

    const canvas = document.createElement("canvas");
    canvas.width = targetWidth;
    canvas.height = targetHeight;
    const ctx = canvas.getContext("2d");
    if (!ctx) {
      return {
        blob: file,
        width: img.naturalWidth,
        height: img.naturalHeight,
        mimeType: file.type,
      };
    }

    ctx.drawImage(img, 0, 0, targetWidth, targetHeight);
    const outputType = file.type === "image/png" ? "image/png" : "image/jpeg";

    const compressedBlob = await new Promise<Blob>((resolve, reject) => {
      canvas.toBlob(
        (blob) => {
          if (blob) resolve(blob);
          else reject(new Error("Failed to compress image."));
        },
        outputType,
        0.86
      );
    });

    return {
      blob: compressedBlob,
      width: targetWidth,
      height: targetHeight,
      mimeType: outputType,
    };
  } finally {
    URL.revokeObjectURL(objectUrl);
  }
}

export class IndexedDbMediaRepository implements IMediaRepository {
  async saveFile(file: File): Promise<StorageResult<MediaAssetMetadata>> {
    if (
      !ALLOWED_IMAGE_MIME_TYPES.includes(
        file.type as (typeof ALLOWED_IMAGE_MIME_TYPES)[number]
      )
    ) {
      return {
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          message: `Unsupported image type "${file.type || "unknown"}". Please upload JPG, PNG, WebP, or AVIF.`,
        },
      };
    }

    if (file.size > MAX_IMAGE_FILE_SIZE_BYTES) {
      return {
        ok: false,
        error: {
          code: "VALIDATION_ERROR",
          message: `"${file.name}" exceeds the 10 MB upload limit.`,
        },
      };
    }

    try {
      const processed = await processImageFile(file);
      const asset: StoredMediaAsset = {
        id: generateMediaId(),
        name: file.name,
        mimeType: processed.mimeType,
        size: processed.blob.size,
        width: processed.width,
        height: processed.height,
        createdAt: Date.now(),
        blob: processed.blob,
      };

      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).put(asset);
        tx.oncomplete = () => resolve();
        tx.onerror = () =>
          reject(tx.error ?? new Error("Failed to persist image in IndexedDB."));
      });

      const { blob: _blob, ...metadata } = asset;
      void _blob;
      return { ok: true, data: metadata };
    } catch (err) {
      return {
        ok: false,
        error: classifyIndexedDbError(err, "Failed to save image."),
      };
    }
  }

  async getAsset(id: string): Promise<StorageResult<StoredMediaAsset>> {
    try {
      const db = await openDatabase();
      const asset = await new Promise<StoredMediaAsset | undefined>(
        (resolve, reject) => {
          const tx = db.transaction(STORE_NAME, "readonly");
          const req = tx.objectStore(STORE_NAME).get(id);
          req.onsuccess = () => resolve(req.result as StoredMediaAsset | undefined);
          req.onerror = () =>
            reject(req.error ?? new Error("Failed to read image from IndexedDB."));
        }
      );

      if (!asset) {
        return {
          ok: false,
          error: {
            code: "NOT_FOUND",
            message: `Media asset "${id}" was not found.`,
          },
        };
      }

      return { ok: true, data: asset };
    } catch (err) {
      return {
        ok: false,
        error: classifyIndexedDbError(err, "Failed to load image."),
      };
    }
  }

  async listMetadata(): Promise<StorageResult<readonly MediaAssetMetadata[]>> {
    try {
      const db = await openDatabase();
      const assets = await new Promise<StoredMediaAsset[]>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readonly");
        const req = tx.objectStore(STORE_NAME).getAll();
        req.onsuccess = () => resolve((req.result as StoredMediaAsset[]) ?? []);
        req.onerror = () =>
          reject(req.error ?? new Error("Failed to list media assets."));
      });

      const metadata = assets
        .map(({ blob: _blob, ...meta }) => {
          void _blob;
          return meta;
        })
        .sort((a, b) => b.createdAt - a.createdAt);

      return { ok: true, data: metadata };
    } catch (err) {
      return {
        ok: false,
        error: classifyIndexedDbError(err, "Failed to list media library."),
      };
    }
  }

  async deleteAsset(id: string): Promise<StorageResult<void>> {
    try {
      const db = await openDatabase();
      await new Promise<void>((resolve, reject) => {
        const tx = db.transaction(STORE_NAME, "readwrite");
        tx.objectStore(STORE_NAME).delete(id);
        tx.oncomplete = () => resolve();
        tx.onerror = () =>
          reject(tx.error ?? new Error("Failed to delete media asset."));
      });

      return { ok: true, data: undefined };
    } catch (err) {
      return {
        ok: false,
        error: classifyIndexedDbError(err, "Failed to delete media asset."),
      };
    }
  }
}
