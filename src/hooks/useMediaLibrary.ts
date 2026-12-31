"use client";

import { useCallback, useEffect, useState } from "react";
import type { MediaAssetMetadata } from "@/types";
import { mediaRepository } from "@/lib/storage";

export function useMediaLibrary() {
  const [assets, setAssets] = useState<readonly MediaAssetMetadata[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isUploading, setIsUploading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    const result = await mediaRepository.listMetadata();
    if (result.ok) {
      setAssets(result.data);
      setError(null);
    } else {
      setError(result.error.message);
    }
    setIsLoading(false);
  }, []);

  useEffect(() => {
    let active = true;
    mediaRepository.listMetadata().then((result) => {
      if (!active) return;
      if (result.ok) {
        setAssets(result.data);
        setError(null);
      } else {
        setError(result.error.message);
      }
      setIsLoading(false);
    });
    return () => {
      active = false;
    };
  }, []);

  const uploadFiles = useCallback(
    async (files: FileList | readonly File[]): Promise<MediaAssetMetadata[]> => {
      const fileArray = Array.from(files);
      if (fileArray.length === 0) return [];

      setIsUploading(true);
      setError(null);

      const uploaded: MediaAssetMetadata[] = [];
      const errors: string[] = [];

      for (const file of fileArray) {
        const result = await mediaRepository.saveFile(file);
        if (result.ok) {
          uploaded.push(result.data);
        } else {
          errors.push(result.error.message);
        }
      }

      if (errors.length > 0) {
        setError(errors.join(" "));
      }

      await refresh();
      setIsUploading(false);
      return uploaded;
    },
    [refresh]
  );

  const deleteAsset = useCallback(
    async (id: string) => {
      const result = await mediaRepository.deleteAsset(id);
      if (!result.ok) {
        setError(result.error.message);
        return false;
      }
      await refresh();
      return true;
    },
    [refresh]
  );

  return {
    assets,
    isLoading,
    isUploading,
    error,
    clearError: () => setError(null),
    refresh,
    uploadFiles,
    deleteAsset,
  };
}
