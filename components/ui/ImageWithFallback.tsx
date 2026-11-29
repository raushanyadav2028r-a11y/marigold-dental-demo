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
  const [loading, setLoading] = useState(true);

  return (
    <div className="relative w-full h-full bg-brand-sand/60 overflow-hidden">
      {/* Skeleton / Ambient Shimmer while loading */}
      {loading && (
        <div className="absolute inset-0 bg-brand-sand animate-pulse flex items-center justify-center">
          <span className="text-[10px] uppercase tracking-widest text-brand-muted/40 font-medium">
            Loading imagery...
          </span>
        </div>
      )}

      <Image
        {...rest}
        src={error ? fallbackSrc : src}
        alt={alt}
        className={`${className || ""} transition-opacity duration-500 ${
          loading ? "opacity-0" : "opacity-100"
        }`}
        onLoad={() => setLoading(false)}
        onError={() => {
          setError(true);
          setLoading(false);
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
