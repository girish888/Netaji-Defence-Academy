import { useState } from 'react';
import type { ImgHTMLAttributes } from 'react';

type ImageWithFallbackProps = Omit<ImgHTMLAttributes<HTMLImageElement>, 'src'> & {
  src: string;
  fallbackSrc?: string;
};

export default function ImageWithFallback({
  src,
  fallbackSrc,
  onError,
  ...props
}: ImageWithFallbackProps) {
  const [failedSrc, setFailedSrc] = useState<string | null>(null);
  const displayedSrc = failedSrc === src && fallbackSrc ? fallbackSrc : src;

  return (
    <img
      {...props}
      src={displayedSrc}
      onError={(event) => {
        onError?.(event);
        if (fallbackSrc && failedSrc !== src) setFailedSrc(src);
      }}
    />
  );
}
