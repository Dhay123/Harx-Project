import React, { useState } from 'react';
import { ChevronDown, ExternalLink } from 'lucide-react';
import { FAQS, PageRoute, WHATSAPP_PHONE } from '../data/harxData';

interface FaqPageProps {
  onNavigate: (page: PageRoute) => void;
}

export const FaqPage: React.FC<FaqPageProps> = ({ onNavigate }) => {
  const [openId, setOpenId] = useState<string>(FAQS[0].id);

  return (
    <div className="max-w-[900px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="space-y-3 pb-8 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
        <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
          Frequently Asked Questions
        </p>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
          Technical clarity on hardware, power backup, and installation
        </h1>
        <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
          Answers covering Nigerian grid/inverter integration, smart switch retrofits, contractor bulk ordering, and WhatsApp dispatch.
        </p>
      </div>

      <div className="divide-y divide-[#E7E1D8] dark:divide-[#2E2E32] border-y border-[#E7E1D8] dark:border-[#2E2E32]">
        {FAQS.map((item) => {
          const isOpen = openId === item.id;
          return (
            <div key={item.id} className="py-1">
              <button
                type="button"
                onClick={() => setOpenId(isOpen ? '' : item.id)}
                className="w-full py-5 flex items-start justify-between gap-6 text-left cursor-pointer group"
                aria-expanded={isOpen}
              >
                <div className="space-y-1">
                  <span className="text-xs font-medium text-[#0F766E] dark:text-[#2DD4BF]">
                    {item.category}
                  </span>
                  <h2 className="text-base sm:text-lg font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] group-hover:text-[#0F766E] dark:group-hover:text-[#2DD4BF] transition-colors">
                    {item.question}
                  </h2>
                </div>
                <ChevronDown
                  className={`w-5 h-5 text-[#6B6760] dark:text-[#A8A29E] shrink-0 mt-1 transition-transform duration-150 ${
                    isOpen ? 'rotate-180 text-[#0F766E] dark:text-[#2DD4BF]' : ''
                  }`}
                />
              </button>
              {isOpen && (
                <div className="pb-5 pr-8 text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                  {item.answer}
                </div>
              )}
            </div>
          );
        })}
      </div>

      <div className="p-6 sm:p-8 rounded-2xl bg-[#E7E1D8]/45 dark:bg-[#1C1C1E] border border-[#E7E1D8] dark:border-[#2E2E32] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div className="space-y-1">
          <h3 className="text-base font-bold text-[#1C1C1E] dark:text-[#FAF8F5]">
            Still have a project-specific question?
          </h3>
          <p className="text-sm text-[#6B6760] dark:text-[#A8A29E]">
            Speak directly with a Harx sales or automation engineer.
          </p>
        </div>
        <div className="flex flex-wrap gap-3 shrink-0">
          <button
            type="button"
            onClick={() => onNavigate('contact')}
            className="px-4 py-2.5 rounded-lg border border-[#E7E1D8] dark:border-[#2E2E32] bg-white dark:bg-[#141416] text-sm font-semibold text-[#1C1C1E] dark:text-[#FAF8F5] hover:bg-[#FAF8F5] dark:hover:bg-[#242427] transition-colors cursor-pointer"
          >
            Contact Desk
          </button>
          <a
            href={`https://wa.me/${WHATSAPP_PHONE}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#0F766E] text-[#FAF8F5] text-sm font-semibold hover:bg-[#115E59] transition-colors"
          >
            <span>WhatsApp Engineer</span>
            <ExternalLink className="w-4 h-4" />
          </a>
        </div>
      </div>
    </div>
  );
};
