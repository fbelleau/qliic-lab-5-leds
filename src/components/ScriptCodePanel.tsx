import { Check, Copy, Download, ExternalLink } from 'lucide-react';
import { useState } from 'react';
import {
  FivePins,
  PROCEDURES,
  PWM_PROCEDURES,
  ProcedureDefinition,
} from '../data/microblocksData';
import { TranslationBundle } from '../i18n/translations';

const DEFAULT_STATIC_UBP_URL =
  'https://fbelleau.github.io/qliic-lab-5-leds/qliic-led5.ubp';

export function getStaticUbpUrl(): string {
  if (typeof window === 'undefined') {
    return DEFAULT_STATIC_UBP_URL;
  }
  const { protocol, hostname, href } = window.location;
  const isPrivateOrLocal =
    protocol !== 'https:' ||
    hostname === 'localhost' ||
    hostname === '127.0.0.1' ||
    hostname.endsWith('.run.app');
  if (isPrivateOrLocal) {
    return DEFAULT_STATIC_UBP_URL;
  }
  const baseUrl = new URL(import.meta.env.BASE_URL || './', href);
  return new URL('qliic-led5.ubp', baseUrl).href;
}

export function buildMicroBlocksUrl(): string {
  return `https://microblocks.fun/run/microblocks.html#project=${getStaticUbpUrl()}`;
}

interface ScriptCodePanelProps {
  boardName: string;
  pins: FivePins;
  buttonPin: number;
  activeMode: number;
  delayMs: number;
  cycles: number;
  activeProcedure: ProcedureDefinition;
  t: TranslationBundle;
  onDownloadUbp: (content: string, filename: string) => void;
}

const PROCEDURE_NAMES = new Set([
  'chenillard',
  'allerRetour',
  'extremsCentre',
  'compteurBinaire',
  'doubleFlash',
  'respirationAlternee',
  'fonduEnchaine',
  'vagueLumineuse',
  'battementCardiaque',
  'cometeTrainee',
  'eteindreToutes',
  'ondeTri',
]);

function renderHighlightedLine(line: string) {
  const tokens = line.split(/('[^']*')/g);
  return tokens.map((chunk, i) => {
    if (chunk.startsWith("'") && chunk.endsWith("'")) {
      return (
        <span key={i} className="text-amber-300">
          {chunk}
        </span>
      );
    }

    const words = chunk.split(/(\s+|\(|\)|\{|\})/g);
    return words.map((word, j) => {
      if (
        word === 'module' ||
        word === 'author' ||
        word === 'version' ||
        word === 'description' ||
        word === 'variables' ||
        word === 'spec' ||
        word === 'to' ||
        word === 'script'
      ) {
        return (
          <span key={`${i}-${j}`} className="text-sky-300 font-medium">
            {word}
          </span>
        );
      }
      if (
        word === 'whenStarted' ||
        word === 'forever' ||
        word === 'repeat' ||
        word === 'local' ||
        word === 'if' ||
        word === 'else' ||
        word === 'for' ||
        word === 'return' ||
        word === 'waitUntil' ||
        word === 'not'
      ) {
        return (
          <span key={`${i}-${j}`} className="text-amber-200 font-medium">
            {word}
          </span>
        );
      }
      if (
        word === 'digitalWriteOp' ||
        word === 'digitalReadOp' ||
        word === 'analogWriteOp' ||
        word === 'waitMillis' ||
        word === 'makeList' ||
        word === 'at'
      ) {
        return (
          <span key={`${i}-${j}`} className="text-teal-300">
            {word}
          </span>
        );
      }
      if (word === 'true' || word === 'false') {
        return (
          <span
            key={`${i}-${j}`}
            className={
              word === 'true'
                ? 'text-emerald-300 font-medium'
                : 'text-rose-300 font-medium'
            }
          >
            {word}
          </span>
        );
      }
      if (PROCEDURE_NAMES.has(word)) {
        return (
          <span key={`${i}-${j}`} className="text-violet-300 font-medium">
            {word}
          </span>
        );
      }
      if (/^-?\d+$/.test(word)) {
        return (
          <span key={`${i}-${j}`} className="text-orange-300">
            {word}
          </span>
        );
      }
      return <span key={`${i}-${j}`}>{word}</span>;
    });
  });
}

export function buildLocalizedUbp(
  list: ProcedureDefinition[],
  pins: FivePins,
  buttonPin: number,
  activeMode: number,
  delayMs: number,
  cycles: number,
  boardName: string,
  descriptionText: string,
  t: TranslationBundle
): string {
  const needsOndeTri = list.some((p) => p.id === 'vagueLumineuse');
  const useModeDispatch = list.length > 1;
  const maxMode = list.length;
  const initialMode =
    list.length === PROCEDURES.length
      ? activeMode
      : Math.min(Math.max(1, activeMode), maxMode);

  const specs = [
    `spec ' ' 'eteindreToutes' '${t.scriptPanel.specHelperOff}'`,
    ...(needsOndeTri
      ? [`spec 'r' 'ondeTri' '${t.scriptPanel.specOndeTri}' 'num' 0`]
      : []),
    ...list.map(
      (p) =>
        `spec ' ' '${p.ubpName}' '${t.procedures[p.id].ubpSpecLabel}' 'num num' ${delayMs} ${cycles}`
    ),
  ].join('\n');

  const helperOffBody = `to eteindreToutes {
  analogWriteOp pin1 0
  analogWriteOp pin2 0
  analogWriteOp pin3 0
  analogWriteOp pin4 0
  analogWriteOp pin5 0
}`;

  const ondeTriBody = `to ondeTri phase {
  local 'p' (phase % 12)
  if (p <= 6) {
    return (p * 170)
  } else {
    return ((12 - p) * 170)
  }
}`;

  const bodies = [
    helperOffBody,
    ...(needsOndeTri ? [ondeTriBody] : []),
    ...list.map((p) => p.buildUbpBody()),
  ].join('\n\n');

  const foreverBody = useModeDispatch
    ? list
        .map(
          (p, idx) =>
            `  if (mode == ${idx + 1}) {\n    ${p.ubpName} delai cycles\n  }`
        )
        .join('\n')
    : `  ${list[0].ubpName} delai cycles\n  waitMillis 250`;

  const buttonScript = useModeDispatch
    ? `

script 420 50 {
whenStarted
forever {
  if (not (digitalReadOp pinBouton true)) {
    mode += 1
    if (mode > ${maxMode}) {
      mode = 1
    }
    eteindreToutes
    waitMillis 250
    waitUntil (digitalReadOp pinBouton true)
  }
}
}`
    : '';

  return `module main
author 'QliiC Lab'
version 1 0
description '${descriptionText} (${boardName} · LEDs ${pins.join(', ')} · BTN ${buttonPin})'
variables pin1 pin2 pin3 pin4 pin5 pinBouton mode delai cycles

${specs}

${bodies}

script 50 50 {
whenStarted
pin1 = ${pins[0]}
pin2 = ${pins[1]}
pin3 = ${pins[2]}
pin4 = ${pins[3]}
pin5 = ${pins[4]}
pinBouton = ${buttonPin}
mode = ${initialMode}
delai = ${delayMs}
cycles = ${cycles}
forever {
${foreverBody}
}
}${buttonScript}
`;
}

export function ScriptCodePanel({
  boardName,
  pins,
  buttonPin,
  activeMode,
  delayMs,
  cycles,
  activeProcedure,
  t,
  onDownloadUbp,
}: ScriptCodePanelProps) {
  const [scope, setScope] = useState<'complete' | 'pwm' | 'single'>('complete');
  const [copied, setCopied] = useState(false);

  const procCopy = t.procedures[activeProcedure.id];

  const scriptText =
    scope === 'complete'
      ? buildLocalizedUbp(
          PROCEDURES,
          pins,
          buttonPin,
          activeMode,
          delayMs,
          cycles,
          boardName,
          t.scriptPanel.descComplete,
          t
        )
      : scope === 'pwm'
        ? buildLocalizedUbp(
            PWM_PROCEDURES,
            pins,
            buttonPin,
            1,
            delayMs,
            cycles,
            boardName,
            t.scriptPanel.descPwmOnly,
            t
          )
        : buildLocalizedUbp(
            [activeProcedure],
            pins,
            buttonPin,
            1,
            delayMs,
            cycles,
            boardName,
            t.scriptPanel.descSingle(activeProcedure.number, procCopy.title),
            t
          );

  const filename =
    scope === 'complete'
      ? 'qliic-led5.ubp'
      : scope === 'pwm'
        ? 'qliic_lab_5_leds_5_pwm.ubp'
        : `qliic_lab_mode_${activeProcedure.number}_${activeProcedure.ubpName}.ubp`;

  const microblocksUrl = buildMicroBlocksUrl();
  const lines = scriptText.trimEnd().split('\n');

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(scriptText);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      const el = document.createElement('textarea');
      el.value = scriptText;
      el.style.position = 'fixed';
      el.style.opacity = '0';
      document.body.appendChild(el);
      el.select();
      document.execCommand('copy');
      document.body.removeChild(el);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    }
  };

  return (
    <section
      id="script"
      aria-label={t.scriptPanel.title}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col"
    >
      <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {t.scriptPanel.kicker(lines.length)}
          </p>
          <h2 className="text-lg font-bold text-slate-900 mt-0.5">
            {t.scriptPanel.title}
          </h2>
        </div>

        <div
          role="group"
          aria-label={t.scriptPanel.title}
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => setScope('complete')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scope === 'complete'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.scriptPanel.scopeComplete}
          </button>
          <button
            type="button"
            onClick={() => setScope('pwm')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scope === 'pwm'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.scriptPanel.scopePwmOnly}
          </button>
          <button
            type="button"
            onClick={() => setScope('single')}
            className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              scope === 'single'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.scriptPanel.scopeSingle(activeProcedure.number)}
          </button>
        </div>
      </div>

      {/* Action toolbar */}
      <div
        className="px-6 py-3 bg-slate-900 border-b border-slate-800 flex flex-wrap items-center justify-between gap-3"
        dir="ltr"
      >
        <span className="text-xs font-mono text-slate-300 truncate max-w-[260px]">
          {filename}
        </span>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={handleCopy}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-400" />
                <span>{t.scriptPanel.copiedBtn}</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>{t.scriptPanel.copyBtn}</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={() => onDownloadUbp(scriptText, filename)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-100 bg-slate-800 hover:bg-slate-700 border border-slate-700 rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{t.scriptPanel.downloadBtn}</span>
          </button>

          <a
            href={microblocksUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-600 rounded-md transition-colors whitespace-nowrap shrink-0"
          >
            <ExternalLink className="w-3.5 h-3.5" />
            <span>{t.scriptPanel.openInMicroBlocks}</span>
          </a>
        </div>
      </div>

      {/* Syntax-highlighted code block (forced LTR for code readability) */}
      <div className="bg-[#0F172A] text-slate-100 overflow-auto max-h-[540px] flex-1" dir="ltr">
        <pre className="p-5 text-[12.5px] leading-6 font-mono">
          <code>
            {lines.map((line, idx) => (
              <div key={idx} className="table-row hover:bg-slate-800/60">
                <span className="table-cell pr-4 text-right text-slate-500 select-none w-9">
                  {idx + 1}
                </span>
                <span className="table-cell whitespace-pre">
                  {renderHighlightedLine(line)}
                </span>
              </div>
            ))}
          </code>
        </pre>
      </div>

      {/* 3-step MicroBlocks IDE import instructions */}
      <div className="px-6 py-4 bg-white border-t border-slate-200">
        <p className="text-xs font-semibold text-slate-900 mb-1.5">
          {t.scriptPanel.importTitle}
        </p>
        <ol className="text-xs text-slate-600 space-y-1 list-decimal list-inside leading-relaxed">
          <li>{t.scriptPanel.importStep1(filename)}</li>
          <li>{t.scriptPanel.importStep2}</li>
          <li>
            {t.scriptPanel.importStep3(
              boardName,
              `${pins.join(', ')} (BTN: ${buttonPin})`
            )}
          </li>
        </ol>
      </div>
    </section>
  );
}
