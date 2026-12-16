import { useState } from 'react';
import {
  FivePins,
  HELPER_BLOCKS,
  MicroBlockLine,
  PROCEDURES,
  ProcedureDefinition,
  ProcedureId,
  buildButtonScriptBlocks,
  buildMainScriptBlocks,
} from '../data/microblocksData';
import { TranslationBundle } from '../i18n/translations';

interface MicroBlocksVisualProps {
  pins: FivePins;
  buttonPin: number;
  activeMode: number;
  delayMs: number;
  cycles: number;
  activeProcedure: ProcedureDefinition;
  activeBlockKey: string;
  isPlaying: boolean;
  t: TranslationBundle;
  onSelectProcedure: (id: ProcedureId) => void;
}

/** Authentic MicroBlocks IDE category color palette */
const CATEGORY_STYLES: Record<
  MicroBlockLine['category'],
  { bg: string; border: string; spine: string }
> = {
  controlHat: {
    bg: 'bg-[#E09B13]',
    border: 'border-[#B87D0A]',
    spine: 'bg-[#E09B13]',
  },
  customHat: {
    bg: 'bg-[#558BD4]',
    border: 'border-[#3C6FB3]',
    spine: 'bg-[#558BD4]',
  },
  control: {
    bg: 'bg-[#E09B13]',
    border: 'border-[#B87D0A]',
    spine: 'bg-[#E09B13]',
  },
  pins: {
    bg: 'bg-[#19828C]',
    border: 'border-[#11636B]',
    spine: 'bg-[#19828C]',
  },
  variables: {
    bg: 'bg-[#E06D14]',
    border: 'border-[#B5540B]',
    spine: 'bg-[#E06D14]',
  },
  custom: {
    bg: 'bg-[#558BD4]',
    border: 'border-[#3C6FB3]',
    spine: 'bg-[#558BD4]',
  },
};

const MICROBLOCKS_PALETTE_LEGEND = [
  { label: 'Contrôle', color: '#E09B13' },
  { label: 'Broches', color: '#19828C' },
  { label: 'Variables', color: '#E06D14' },
  { label: 'Opérateurs', color: '#49A82C' },
  { label: 'Mes blocs', color: '#558BD4' },
];

function PinReadReporter({ pin, pullup }: { pin: string; pullup: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-[#19828C] border border-[#11636B] text-white text-[11px] font-medium shadow-2xs">
      <span>lire broche</span>
      <span className="px-1.5 py-0 rounded-full bg-[#E06D14] border border-[#B5540B] text-white font-mono text-[10.5px] font-semibold">
        {pin}
      </span>
      {pullup && (
        <span className="px-1.5 py-0 rounded bg-[#0F5259] text-teal-100 font-mono text-[10px] font-semibold">
          pull-up
        </span>
      )}
    </span>
  );
}

function BlockNode({
  block,
  activeBlockKey,
  activeCallKey,
  isPlaying,
}: {
  block: MicroBlockLine;
  activeBlockKey: string;
  activeCallKey: string;
  isPlaying: boolean;
}) {
  const style = CATEGORY_STYLES[block.category];
  const isHighlighted =
    isPlaying && (block.key === activeBlockKey || block.key === activeCallKey);
  const isHat = block.category === 'controlHat' || block.category === 'customHat';
  const hasChildren = Boolean(block.children && block.children.length > 0);
  const isCBlock = block.category === 'control' && hasChildren;

  const renderSegments = (segments: MicroBlockLine['segments']) => (
    <div className="flex flex-wrap items-center gap-1.5 text-xs font-medium text-white leading-snug">
      {segments.map((seg, i) => {
        if (seg.type === 'text') {
          return (
            <span key={i} className="whitespace-nowrap">
              {seg.value}
            </span>
          );
        }
        if (seg.type === 'input') {
          return (
            <span
              key={i}
              className="px-1.5 py-0.5 rounded-full bg-white text-slate-900 font-mono text-[11px] font-semibold"
            >
              {seg.value}
            </span>
          );
        }
        if (seg.type === 'var') {
          return (
            <span
              key={i}
              className="px-2 py-0.5 rounded-full bg-[#E06D14] border border-[#B5540B] text-white font-mono text-[11px] font-semibold shadow-2xs"
            >
              {seg.value}
            </span>
          );
        }
        if (seg.type === 'bool') {
          return (
            <span
              key={i}
              className={`px-1.5 py-0.5 rounded-full font-mono text-[11px] font-semibold ${
                seg.value
                  ? 'bg-[#49A82C] text-white ring-1 ring-white/40'
                  : 'bg-slate-950/50 text-slate-200 ring-1 ring-white/30'
              }`}
            >
              {seg.value ? 'HIGH' : 'LOW'}
            </span>
          );
        }
        if (seg.type === 'pinRead') {
          return <PinReadReporter key={i} pin={seg.pin} pullup={seg.pullup} />;
        }
        if (seg.type === 'notPinRead') {
          return (
            <span
              key={i}
              className="inline-flex flex-wrap items-center gap-1 px-2 py-0.5 rounded-full bg-[#49A82C] border border-[#36851E] text-white text-[11px] font-semibold"
            >
              <span>non</span>
              <PinReadReporter pin={seg.pin} pullup={seg.pullup} />
            </span>
          );
        }
        return (
          <span
            key={i}
            className="px-2 py-0.5 rounded-full bg-[#49A82C] border border-[#36851E] text-white font-mono text-[11px] font-medium"
          >
            {seg.value}
          </span>
        );
      })}
    </div>
  );

  if (isHat) {
    return (
      <div className="inline-flex flex-col items-start max-w-full">
        <div
          className={`px-3.5 py-2 rounded-t-2xl rounded-b-sm border ${style.bg} ${style.border} shadow-xs`}
        >
          {renderSegments(block.segments)}
        </div>
        {hasChildren && (
          <div className="flex flex-col gap-0.5 mt-0.5 w-full">
            {block.children!.map((child) => (
              <BlockNode
                key={child.key}
                block={child}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            ))}
          </div>
        )}
      </div>
    );
  }

  if (isCBlock) {
    return (
      <div className="flex flex-col items-start w-full">
        <div
          className={`px-3 py-1.5 rounded-t-md rounded-br-md border ${style.bg} ${style.border} ${
            isHighlighted ? 'ring-2 ring-teal-600 ring-offset-1' : ''
          }`}
        >
          {renderSegments(block.segments)}
        </div>
        <div className="flex items-stretch w-full">
          <div className={`w-3.5 shrink-0 ${style.spine}`} />
          <div className="flex flex-col gap-1 py-1 pl-1.5 flex-1 min-w-0">
            {block.children!.map((child) => (
              <BlockNode
                key={child.key}
                block={child}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            ))}
          </div>
        </div>
        <div className={`h-2.5 w-28 rounded-b-md ${style.spine}`} />
      </div>
    );
  }

  return (
    <div
      className={`px-3 py-1.5 rounded-md border transition-transform duration-150 ${style.bg} ${style.border} ${
        isHighlighted
          ? 'ring-2 ring-teal-600 ring-offset-2 translate-x-1 shadow-sm'
          : ''
      }`}
    >
      {renderSegments(block.segments)}
    </div>
  );
}

export function MicroBlocksVisual({
  pins,
  buttonPin,
  activeMode,
  delayMs,
  cycles,
  activeProcedure,
  activeBlockKey,
  isPlaying,
  t,
  onSelectProcedure,
}: MicroBlocksVisualProps) {
  const [viewMode, setViewMode] = useState<'focused' | 'all'>('focused');

  const mainScript = buildMainScriptBlocks(pins, buttonPin, activeMode, delayMs, cycles, PROCEDURES);
  const buttonScript = buildButtonScriptBlocks(buttonPin);
  const activeCallKey = `call-${activeProcedure.id}`;
  const procCopy = t.procedures[activeProcedure.id];

  return (
    <section
      id="blocs"
      aria-label={t.blocks.title}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
    >
      <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">{t.blocks.kicker}</p>
          <h2 className="text-lg font-bold text-slate-900 mt-0.5">{t.blocks.title}</h2>
        </div>

        <div
          role="group"
          aria-label={t.blocks.title}
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => setViewMode('focused')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'focused'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.blocks.scopeFocused}
          </button>
          <button
            type="button"
            onClick={() => setViewMode('all')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              viewMode === 'all'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.blocks.scopeAll}
          </button>
        </div>
      </div>

      {/* MicroBlocks category palette legend */}
      <div
        className="px-6 py-2.5 bg-white border-b border-slate-200 flex flex-wrap items-center gap-x-4 gap-y-1.5 text-[11px] text-slate-600"
        dir="ltr"
      >
        {MICROBLOCKS_PALETTE_LEGEND.map((cat) => (
          <span key={cat.label} className="inline-flex items-center gap-1.5 font-medium">
            <span
              className="w-2.5 h-2.5 rounded-xs shrink-0"
              style={{ backgroundColor: cat.color }}
              aria-hidden="true"
            />
            <span>{cat.label}</span>
          </span>
        ))}
      </div>

      {/* Block canvas stays LTR because MicroBlocks syntax/variables are LTR */}
      <div className="p-6 bg-[#F8FAFC] flex-1 overflow-x-auto max-h-[620px] overflow-y-auto" dir="ltr">
        {viewMode === 'focused' ? (
          <div className="grid grid-cols-1 gap-7">
            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t.blocks.definitionPrefix} {activeProcedure.number}. {procCopy.title}
                </h3>
                <span className="text-xs font-mono text-slate-500">
                  to {activeProcedure.ubpName}
                </span>
              </div>
              <BlockNode
                block={activeProcedure.buildBlocks(pins, delayMs, cycles)}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            </div>

            <hr className="border-slate-200" />

            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t.blocks.buttonScriptTitle(buttonPin)}
                </h3>
                <span className="text-xs font-mono text-slate-500">mode 1..10</span>
              </div>
              <BlockNode
                block={buttonScript}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            </div>

            <hr className="border-slate-200" />

            <div>
              <div className="flex items-baseline justify-between gap-2 mb-3">
                <h3 className="text-sm font-semibold text-slate-900">
                  {t.blocks.mainScriptTitle}
                </h3>
                <span className="text-xs font-mono text-slate-500">whenStarted</span>
              </div>
              <BlockNode
                block={mainScript}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-8">
            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">
                {t.blocks.buttonScriptTitle(buttonPin)}
              </h3>
              <BlockNode
                block={buttonScript}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            </div>

            <hr className="border-slate-200" />

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">
                {t.blocks.mainScriptTitle}
              </h3>
              <BlockNode
                block={mainScript}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            </div>

            <hr className="border-slate-200" />

            <div>
              <h3 className="text-sm font-semibold text-slate-900 mb-3">
                {t.blocks.helperTitle}
              </h3>
              <BlockNode
                block={HELPER_BLOCKS}
                activeBlockKey={activeBlockKey}
                activeCallKey={activeCallKey}
                isPlaying={isPlaying}
              />
            </div>

            {PROCEDURES.map((proc) => {
              const copy = t.procedures[proc.id];
              return (
                <div key={proc.id} className="pt-6 border-t border-slate-200">
                  <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                    <h3 className="text-sm font-semibold text-slate-900">
                      {proc.number}. {copy.title}
                    </h3>
                    {proc.id !== activeProcedure.id && (
                      <button
                        type="button"
                        onClick={() => onSelectProcedure(proc.id)}
                        className="text-xs font-medium text-teal-700 hover:text-teal-900 underline underline-offset-2 cursor-pointer"
                      >
                        {t.blocks.testInSim}
                      </button>
                    )}
                  </div>
                  <BlockNode
                    block={proc.buildBlocks(pins, delayMs, cycles)}
                    activeBlockKey={activeBlockKey}
                    activeCallKey={activeCallKey}
                    isPlaying={isPlaying}
                  />
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Pedagogical note footer */}
      <div className="px-6 py-4 bg-white border-t border-slate-200">
        <p className="text-xs text-slate-600 leading-relaxed">
          <strong className="font-semibold text-slate-900">{t.blocks.pedagogicalPrefix}</strong>{' '}
          {procCopy.pedagogicalNote}
        </p>
      </div>
    </section>
  );
}
