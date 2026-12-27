'use client';

/**
 * This component includes a custom loader that will take the path
 * of a provided image and augment it to use a target size for very
 * basic responsive image support. The src you pass to this component
 * should omit sizing from the filename, i.e. "path/to/image.webp" will
 * be converted to "path/to/image-XXXXw.webp.
 */
import NextImage, { type ImageProps as NextImageProps } from 'next/image';

// Sizes built by our prebuild-images script.
const PREBUILT_SIZES = [400, 800, 1200, 1920, 2560];

interface ImageProps extends Omit<NextImageProps, 'loader'> {
  src: string;
}

export function ResponsiveImage({ src, alt, width, height, ...props }: ImageProps) {
  return (
    <NextImage
      loader={({ src: loaderSrc, width: requestedWidth }) => {
        const bestMatch = PREBUILT_SIZES.find((size) => size >= requestedWidth) || 2560;
        const basePath = loaderSrc.replace(/\.webp$/, '');
        return `${basePath}-${bestMatch}w.webp`;
      }}
      src={src}
      alt={alt}
      width={width}
      height={height}
      {...props}
    />
  );
}
