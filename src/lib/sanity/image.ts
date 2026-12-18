import { createImageUrlBuilder } from '@sanity/image-url';
import { publicAsset } from '../../app/utils/publicAsset';
import { sanityClient } from './client';

export interface SanityImage {
  localPath?: string;
  asset?: {
    _ref?: string;
    _id?: string;
  };
  hotspot?: { x: number; y: number; height: number; width: number };
}

const builder = sanityClient ? createImageUrlBuilder(sanityClient) : null;

export function urlForImage(source: SanityImage | undefined | null, width: number, height?: number) {
  if (source?.localPath) return publicAsset(source.localPath);
  if (!source?.asset || !builder) return undefined;

  const image = builder.image(source).width(width);
  return (height ? image.height(height) : image).url();
}
