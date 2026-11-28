export interface StoredFileResult {
  fileName: string;
  url: string;
  mimeType: string;
  sizeBytes: number;
}

export interface SaveImageInput {
  buffer: Buffer;
  mimeType: string;
  originalName?: string;
}

export interface IFileStorage {
  saveImage(input: SaveImageInput): Promise<StoredFileResult>;
  deleteByFileName(fileName: string): Promise<void>;
}