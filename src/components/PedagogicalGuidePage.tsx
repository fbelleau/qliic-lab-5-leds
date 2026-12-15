import { ChevronDown, ChevronUp, Play } from 'lucide-react';
import { useState } from 'react';
import { ProcedureId } from '../data/microblocksData';
import { GuidePageTranslations } from '../i18n/guideTranslations';

interface PedagogicalGuidePageProps {
  gt: GuidePageTranslations;
  onOpenProcedureInStudio: (id: ProcedureId) => void;
}

export function PedagogicalGuidePage({
  gt,
  onOpenProcedureInStudio,
}: PedagogicalGuidePageProps) {
  const [openHints, setOpenHints] = useState<Record<string, boolean>>({});
  const p = gt.pedagogy;

  const toggleHint = (num: string) => {
    setOpenHints((prev) => ({ ...prev, [num]: !prev[num] }));
  };

  return (
    <div className="space-y-10">
      {/* Page Header */}
      <div className="max-w-3xl">
        <p className="text-xs font-medium text-slate-500">{p.kicker}</p>
        <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
          {p.title}
        </h1>
        <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
          {p.subtitle}
        </p>
        <p className="text-xs text-slate-500 mt-3">{p.metaLine}</p>
      </div>

      {/* Section 01: Pedagogical Objectives */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900">{p.sec1Title}</h2>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">{p.sec1Intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-6 pt-2 border-t border-slate-100">
          {p.objectives.map((obj) => (
            <div key={obj.num} className="space-y-1.5">
              <p className="text-xs font-mono font-semibold text-blue-700">{obj.num}</p>
              <h3 className="text-base font-bold text-slate-900">{obj.title}</h3>
              <p className="text-sm text-slate-600 leading-relaxed">{obj.detail}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Section 02: Acquired Competencies */}
      <section className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 space-y-6">
        <div className="max-w-2xl">
          <h2 className="text-xl font-bold text-slate-900">{p.sec2Title}</h2>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed">{p.sec2Intro}</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-2 border-t border-slate-100">
          {p.competencies.map((group) => (
            <div key={group.axis} className="space-y-3">
              <h3 className="text-sm font-bold text-slate-900 pb-2 border-b border-slate-200">
                {group.axis}
              </h3>
              <ul className="space-y-2.5 text-sm text-slate-600 leading-relaxed">
                {group.items.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2.5">
                    <span className="font-mono text-xs font-semibold text-blue-700 mt-0.5 shrink-0">
                      0{idx + 1}.
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* Section 03: Questions for Further Experimentation */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="p-6 sm:p-8 border-b border-slate-200">
          <h2 className="text-xl font-bold text-slate-900">{p.sec3Title}</h2>
          <p className="text-sm text-slate-600 mt-1 leading-relaxed max-w-2xl">
            {p.sec3Intro}
          </p>
        </div>

        <div className="divide-y divide-slate-200">
          {p.questions.map((q) => {
            const isHintOpen = Boolean(openHints[q.num]);
            return (
              <div key={q.num} className="p-6 sm:px-8 space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <p className="text-xs font-medium text-slate-500">
                    <span className="font-mono font-semibold text-blue-700">Q{q.num}</span>
                    <span aria-hidden="true"> · </span>
                    <span>{q.level}</span>
                  </p>
                </div>

                <p className="text-[15px] font-medium text-slate-900 leading-relaxed max-w-4xl">
                  {q.question}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-1">
                  <button
                    type="button"
                    onClick={() => toggleHint(q.num)}
                    aria-expanded={isHintOpen}
                    className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-700 hover:text-slate-900 transition-colors cursor-pointer"
                  >
                    {isHintOpen ? (
                      <>
                        <ChevronUp className="w-3.5 h-3.5" />
                        <span>{p.hideHint}</span>
                      </>
                    ) : (
                      <>
                        <ChevronDown className="w-3.5 h-3.5" />
                        <span>{p.showHint}</span>
                      </>
                    )}
                  </button>

                  {q.relatedProcedureId && (
                    <button
                      type="button"
                      onClick={() => onOpenProcedureInStudio(q.relatedProcedureId!)}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 transition-colors cursor-pointer"
                    >
                      <Play className="w-3 h-3" />
                      <span>{p.tryInStudio}</span>
                    </button>
                  )}
                </div>

                {isHintOpen && (
                  <p className="text-sm text-slate-600 bg-[#F8FAFC] border border-slate-200 rounded-lg px-4 py-3 leading-relaxed max-w-4xl">
                    {q.hint}
                  </p>
                )}
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
