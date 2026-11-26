import React from 'react';

interface HarxLogoProps {
  onClick?: () => void;
  inverted?: boolean;
}

export const HarxLogo: React.FC<HarxLogoProps> = ({ onClick, inverted = false }) => {
  const content = (
    <span className="inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 select-none">
      <span
        className={`inline-flex items-center justify-center w-8 h-8 rounded-lg font-bold text-[17px] leading-none tracking-tight ${
          inverted
            ? 'bg-[#FAF8F5] text-[#1C1C1E]'
            : 'bg-[#0F766E] text-[#FAF8F5]'
        }`}
        aria-hidden="true"
      >
        H
      </span>
      <span
        className={`text-[19px] font-bold tracking-tight ${
          inverted ? 'text-[#FAF8F5]' : 'text-[#1C1C1E] dark:text-[#FAF8F5]'
        }`}
      >
        Harx
      </span>
    </span>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        className="inline-flex items-center focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#0F766E] rounded-lg cursor-pointer"
        aria-label="Harx Home"
      >
        {content}
      </button>
    );
  }

  return content;
};
