/**
 * Derives responsive 480w and 1000w WebP paths from a local /images/sneakers/<name>.jpg asset.
 */
export function getResponsiveImage(
  originalPath: string,
  preferFull = false
): {
  src: string;
  srcSet: string;
  fallbackSrc: string;
} {
  const match = originalPath.match(/\/images\/sneakers\/([^/]+)\.(?:jpg|jpeg|png|webp)$/i);
  if (!match) {
    return {
      src: originalPath,
      srcSet: originalPath,
      fallbackSrc: originalPath,
    };
  }

  const stem = match[1];
  const small = `/images/webp/${stem}-480.webp`;
  const large = `/images/webp/${stem}-1000.webp`;

  return {
    src: preferFull ? large : small,
    srcSet: `${small} 480w, ${large} 1000w`,
    fallbackSrc: originalPath,
  };
}
