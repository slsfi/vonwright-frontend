import { imageMetadata } from '@image-metadata';
import type { ImageDimensions } from '@models/image-metadata.models';


/** Match local public paths without changing the URL used by the browser. */
export function getImageDimensions(imageURL: string): ImageDimensions | undefined {
  const path = imageURL.split(/[?#]/, 1)[0].replace(/^\.?\//, '');
  if (!path.startsWith('assets/images/')) {
    return undefined;
  }

  try {
    return imageMetadata[decodeURIComponent(path)];
  } catch {
    // A malformed escape in a backend URL must not prevent the grid rendering.
    return undefined;
  }
}
