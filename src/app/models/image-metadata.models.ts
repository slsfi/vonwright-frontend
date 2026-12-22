export interface ImageDimensions {
  readonly width: number;
  readonly height: number;
}

export type ImageMetadata = Readonly<Record<string, ImageDimensions | undefined>>;

// The @image-metadata alias falls back here for tests and fork launchers
// that haven't generated dimensions for their local assets.
export const imageMetadata: ImageMetadata = {};
