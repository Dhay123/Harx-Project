import React, { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { PROJECTS } from '../data/harxData';
import { ResilientImage } from './ResilientImage';

interface ProjectsPageProps {
  onBookSimilar: (projectTitle: string) => void;
}

type ScopeFilter = 'All' | 'Smart Home' | 'Control Panels' | 'Commercial';

const SCOPES: ScopeFilter[] = ['All', 'Smart Home', 'Control Panels', 'Commercial'];

export const ProjectsPage: React.FC<ProjectsPageProps> = ({ onBookSimilar }) => {
  const [scope, setScope] = useState<ScopeFilter>('All');

  const filtered = PROJECTS.filter((p) => scope === 'All' || p.scope === scope);

  return (
    <div className="max-w-[1200px] mx-auto px-4 sm:px-6 py-10 sm:py-14 space-y-10">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-8 border-b border-[#E7E1D8] dark:border-[#2E2E32]">
        <div className="space-y-2 max-w-2xl">
          <p className="text-xs font-semibold text-[#0F766E] dark:text-[#2DD4BF]">
            Commissioned Work
          </p>
          <h1 className="text-3xl sm:text-4xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] tracking-tight">
            Reliable residential &amp; commercial installations across Nigeria
          </h1>
          <p className="text-sm sm:text-base text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
            Every Harx project combines verified hardware supply with disciplined panel fabrication, clean conduit execution, and measurable uptime.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-1 p-1 rounded-xl bg-[#E7E1D8]/75 dark:bg-[#242427] w-fit shrink-0">
          {SCOPES.map((item) => (
            <button
              key={item}
              type="button"
              onClick={() => setScope(item)}
              className={`px-3.5 py-2 rounded-lg text-xs font-semibold transition-colors whitespace-nowrap cursor-pointer ${
                scope === item
                  ? 'bg-[#FAF8F5] dark:bg-[#141416] text-[#1C1C1E] dark:text-[#FAF8F5] shadow-xs'
                  : 'text-[#6B6760] dark:text-[#A8A29E] hover:text-[#1C1C1E] dark:hover:text-[#FAF8F5]'
              }`}
            >
              {item}
            </button>
          ))}
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        {filtered.map((project) => (
          <article
            key={project.id}
            className="bg-white dark:bg-[#1C1C1E] rounded-2xl border border-[#E7E1D8] dark:border-[#2E2E32] overflow-hidden flex flex-col justify-between"
          >
            <div>
              <div className="aspect-[16/10] bg-[#E7E1D8] dark:bg-[#242427] overflow-hidden">
                <ResilientImage
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              <div className="p-6 space-y-4">
                <div className="flex items-center gap-2 text-xs text-[#6B6760] dark:text-[#A8A29E]">
                  <span className="font-medium text-[#0F766E] dark:text-[#2DD4BF]">{project.scope}</span>
                  <span aria-hidden="true">·</span>
                  <span>{project.location}</span>
                  <span aria-hidden="true">·</span>
                  <span className="tabular-nums">{project.year}</span>
                </div>

                <h2 className="text-xl font-bold text-[#1C1C1E] dark:text-[#FAF8F5] leading-snug">
                  {project.title}
                </h2>

                <p className="text-sm text-[#6B6760] dark:text-[#A8A29E] leading-relaxed">
                  {project.summary}
                </p>

                <div className="pt-2 border-t border-[#E7E1D8] dark:border-[#2E2E32] space-y-2">
                  <p className="text-xs font-semibold text-[#1C1C1E] dark:text-[#FAF8F5]">
                    Measured Outcome:{' '}
                    <span className="font-normal text-[#0F766E] dark:text-[#2DD4BF]">
                      {project.outcomeMetric}
                    </span>
                  </p>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-1.5 text-xs text-[#6B6760] dark:text-[#A8A29E] pt-1">
                    {project.deliverables.map((item) => (
                      <li key={item} className="truncate">
                        • {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <div className="px-6 pb-6">
              <button
                type="button"
                onClick={() => onBookSimilar(project.title)}
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#0F766E] dark:text-[#2DD4BF] hover:text-[#115E59] dark:hover:text-[#5EEAD4] cursor-pointer"
              >
                <span>Request a similar specification</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
};
