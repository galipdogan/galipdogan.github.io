export type StoredFile = {
  key: string;
  url: string;
};

export type SaveFileInput = {
  fileName: string;
  contentType: string;
  data: Uint8Array;
};

export interface IFileStorage {
  save(input: SaveFileInput): Promise<StoredFile>;
  delete(key: string): Promise<void>;
}
