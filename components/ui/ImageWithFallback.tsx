"use client";

import React, { useState } from "react";
import Image, { ImageProps } from "next/image";

interface ImageWithFallbackProps extends Omit<ImageProps, "onError"> {
  fallbackSrc?: string;
  fallbackText?: string;
}

export function ImageWithFallback({
  src,
  alt,
  fallbackSrc = "https://images.unsplash.com/photo-1629909615184-74f495363b67?auto=format&fit=crop&w=1200&q=80",
  fallbackText,
  className,
  ...rest
}: ImageWithFallbackProps) {
  const [error, setError] = useState(false);

  return (
    <div className="relative w-full h-full bg-brand-sand/60 overflow-hidden">
      <Image
        {...rest}
        src={error ? fallbackSrc : src}
        alt={alt}
        className={className}
        onLoad={(event) => event.currentTarget.classList.add("photo-ready")}
        onError={() => {
          setError(true);
        }}
      />

      {error && fallbackText && (
        <div className="absolute bottom-2 left-2 right-2 bg-brand-card/90 backdrop-blur-sm p-2 rounded text-[10px] text-brand-muted text-center border border-brand-border">
          {fallbackText}
        </div>
      )}
    </div>
  );
}
