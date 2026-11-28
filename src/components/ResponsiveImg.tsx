import React, { useState } from 'react';
import { getResponsiveImage } from '../utils/imageSources';

interface ResponsiveImgProps
  extends Omit<React.ImgHTMLAttributes<HTMLImageElement>, 'src' | 'srcSet'> {
  originalPath: string;
  preferFull?: boolean;
  sizes: string;
  width: number;
  height: number;
}

export const ResponsiveImg: React.FC<ResponsiveImgProps> = ({
  originalPath,
  preferFull = false,
  sizes,
  width,
  height,
  alt,
  loading = 'lazy',
  decoding = 'async',
  ...rest
}) => {
  const { src, srcSet, fallbackSrc } = getResponsiveImage(originalPath, preferFull);
  const [useFallback, setUseFallback] = useState(false);

  return (
    <img
      src={useFallback ? fallbackSrc : src}
      srcSet={useFallback || !preferFull ? undefined : srcSet}
      sizes={preferFull ? sizes : undefined}
      width={width}
      height={height}
      alt={alt}
      loading={loading}
      decoding={decoding}
      onError={() => {
        if (!useFallback) setUseFallback(true);
      }}
      {...rest}
    />
  );
};
