import type { IMediaRepository, IProjectRepository } from "@/types";
import { IndexedDbMediaRepository } from "./indexedDbMediaRepository";
import { LocalStorageProjectRepository } from "./localStorageProjectRepository";

/**
 * Default composition root for browser repositories.
 * Consumers depend on IProjectRepository / IMediaRepository interfaces.
 */
export const projectRepository: IProjectRepository =
  new LocalStorageProjectRepository();

export const mediaRepository: IMediaRepository = new IndexedDbMediaRepository();

export { LocalStorageProjectRepository, IndexedDbMediaRepository };
