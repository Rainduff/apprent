import React, { useState, useEffect } from 'react';
import { Layers } from 'lucide-react';

interface SafeImageProps extends React.ImgHTMLAttributes<HTMLImageElement> {
  fallbackSrc?: string;
  fallbackText?: string;
  fallbackClassName?: string;
}

export const SafeImage: React.FC<SafeImageProps> = ({
  src,
  alt,
  className = '',
  fallbackSrc,
  fallbackText,
  fallbackClassName = '',
  onError,
  ...props
}) => {
  const [primaryError, setPrimaryError] = useState(false);
  const [fallbackError, setFallbackError] = useState(false);

  useEffect(() => {
    setPrimaryError(false);
    setFallbackError(false);
  }, [src, fallbackSrc]);

  const effectiveSrc = !primaryError && src ? src : !fallbackError && fallbackSrc ? fallbackSrc : undefined;

  if (!effectiveSrc) {
    const initials = (fallbackText || alt || 'AP')
      .split(' ')
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part[0]?.toUpperCase())
      .join('');

    return (
      <div
        role="img"
        aria-label={alt || 'Workshop visual'}
        className={`flex flex-col items-center justify-center bg-slate-100 text-slate-500 select-none ${fallbackClassName || className}`}
      >
        {initials ? (
          <span className="font-display font-bold text-sm tracking-tight text-slate-600">{initials}</span>
        ) : (
          <Layers className="h-5 w-5 text-slate-400" />
        )}
      </div>
    );
  }

  return (
    <img
      src={effectiveSrc}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={(e) => {
        if (!primaryError && src && effectiveSrc === src) {
          setPrimaryError(true);
        } else {
          setFallbackError(true);
        }
        onError?.(e);
      }}
      className={className}
      {...props}
    />
  );
};
