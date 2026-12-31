import type { MediaAssetMetadata, StoredMediaAsset } from "./media";
import type { ProjectSummary, Website } from "./website";

export type StorageErrorCode =
  | "STORAGE_UNAVAILABLE"
  | "QUOTA_EXCEEDED"
  | "NOT_FOUND"
  | "VALIDATION_ERROR"
  | "UNKNOWN_ERROR";

export interface StorageError {
  readonly code: StorageErrorCode;
  readonly message: string;
}

export type StorageResult<T> =
  | { readonly ok: true; readonly data: T }
  | { readonly ok: false; readonly error: StorageError };

/**
 * Dependency Inversion interface for project configuration persistence.
 * Implementations can be swapped (e.g., LocalStorage -> Cloud API) without
 * modifying the store or UI components.
 */
export interface IProjectRepository {
  getById(projectId: string): StorageResult<Website>;
  listSummaries(): StorageResult<readonly ProjectSummary[]>;
  save(website: Website): StorageResult<Website>;
  delete(projectId: string): StorageResult<void>;
}

/**
 * Dependency Inversion interface for binary media storage.
 * Implementations can be swapped (e.g., IndexedDB -> S3/Vercel Blob) without
 * modifying components or hooks.
 */
export interface IMediaRepository {
  saveFile(file: File): Promise<StorageResult<MediaAssetMetadata>>;
  getAsset(id: string): Promise<StorageResult<StoredMediaAsset>>;
  listMetadata(): Promise<StorageResult<readonly MediaAssetMetadata[]>>;
  deleteAsset(id: string): Promise<StorageResult<void>>;
}
