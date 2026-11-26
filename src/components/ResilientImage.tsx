import React, { useState } from 'react';
import { Cpu } from 'lucide-react';

interface ResilientImageProps {
  src: string;
  alt: string;
  className?: string;
  fallbackTitle?: string;
}

export const ResilientImage: React.FC<ResilientImageProps> = ({
  src,
  alt,
  className = '',
  fallbackTitle,
}) => {
  const [hasError, setHasError] = useState(false);

  if (hasError || !src) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-[#E7E1D8] dark:bg-[#242427] text-[#6B6760] dark:text-[#A8A29E] p-6 text-center ${className}`}
        role="img"
        aria-label={alt}
      >
        <Cpu className="w-7 h-7 mb-2 text-[#0F766E] dark:text-[#2DD4BF]" strokeWidth={1.5} />
        <span className="text-xs font-medium text-[#1C1C1E]/80 dark:text-[#FAF8F5]/80 max-w-[18ch]">
          {fallbackTitle || alt}
        </span>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
    />
  );
};
