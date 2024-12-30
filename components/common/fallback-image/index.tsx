'use client';
import { FALLBACK_IMAGE } from 'next.image.mjs';
import Image from 'next/image';
import { ComponentPropsWithoutRef, useEffect, useState } from 'react';
type ImageType = ComponentPropsWithoutRef<typeof Image> & {
  fallback?: string;
};

const fallbackImage = FALLBACK_IMAGE;
const BetterImage = ({
  fallback = fallbackImage,
  alt,
  src,
  ...props
}: ImageType) => {
  const [error, setError] = useState<boolean>(false);

  useEffect(() => {
    setError(false);
  }, [src]);

  return (
    <Image
      alt={alt}
      onError={event => setError(!!event)}
      src={error ? fallbackImage : src}
      {...props}
    />
  );
};

export default BetterImage;
