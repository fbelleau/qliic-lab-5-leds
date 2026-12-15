import { CircleDot, Pause, Play, RotateCcw, SkipForward } from 'lucide-react';
import { useState } from 'react';
import {
  BoardPreset,
  FiveLedColors,
  FiveLedLevels,
  FivePins,
  LED_COLORS,
  PWM_MAX,
  ProcedureDefinition,
  SimulationStep,
} from '../data/microblocksData';
import { TranslationBundle } from '../i18n/translations';

interface BreadboardSimulatorProps {
  board: BoardPreset;
  pins: FivePins;
  buttonPin: number;
  ledColors: FiveLedColors;
  activeMode: number;
  activeProcedure: ProcedureDefinition;
  steps: SimulationStep[];
  currentStepIndex: number;
  isPlaying: boolean;
  playMode: 'single' | 'sequence';
  delayMs: number;
  t: TranslationBundle;
  onTogglePlay: () => void;
  onStepForward: () => void;
  onReset: () => void;
  onPressModeButton: () => void;
  onSelectStep: (index: number) => void;
  onChangePlayMode: (mode: 'single' | 'sequence') => void;
  onChangeDelay: (ms: number) => void;
}

export function BreadboardSimulator({
  board,
  pins,
  buttonPin,
  ledColors,
  activeMode,
  activeProcedure,
  steps,
  currentStepIndex,
  isPlaying,
  playMode,
  delayMs,
  t,
  onTogglePlay,
  onStepForward,
  onReset,
  onPressModeButton,
  onSelectStep,
  onChangePlayMode,
  onChangeDelay,
}: BreadboardSimulatorProps) {
  const [btnPressed, setBtnPressed] = useState(false);

  const safeIndex = steps.length > 0 ? currentStepIndex % steps.length : 0;
  const currentStep = steps[safeIndex] ?? {
    index: 0,
    procedureId: activeProcedure.id,
    mode: activeProcedure.mode,
    leds: [0, 0, 0, 0, 0] as FiveLedLevels,
    durationMs: delayMs,
    label: '',
    codeHint: 'eteindreToutes',
    blockKey: '',
  };

  const isPwmMode = currentStep.mode === 'pwm' || activeProcedure.mode === 'pwm';
  const ledSpecs = ledColors.map((c) => LED_COLORS[c]);
  const binaryCode = currentStep.leds.map((v) => (v > 0 ? '1' : '0')).join('');
  const procCopy = t.procedures[activeProcedure.id];

  // Show up to 18 steps in the chronogramme window centered around current step
  const maxVisibleCols = 18;
  const totalSteps = steps.length;
  let startCol = 0;
  if (totalSteps > maxVisibleCols) {
    startCol = Math.max(
      0,
      Math.min(safeIndex - Math.floor(maxVisibleCols / 2), totalSteps - maxVisibleCols)
    );
  }
  const visibleSteps = steps.slice(startCol, startCol + maxVisibleCols);

  const ledYPositions = [64, 120, 176, 232, 288];
  const buttonY = 352;

  const triggerButtonPress = () => {
    setBtnPressed(true);
    onPressModeButton();
    window.setTimeout(() => setBtnPressed(false), 180);
  };

  return (
    <section
      id="simulateur"
      aria-label={t.simulator.benchKicker}
      className="bg-white border border-slate-200 rounded-xl overflow-hidden"
    >
      {/* Top simulator header */}
      <div className="px-6 py-5 border-b border-slate-200 flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="text-xs font-medium text-slate-500">
            {t.simulator.benchKicker} · {board.name} · mode = {activeMode}/10
          </p>
          <h2 className="text-xl font-bold text-slate-900 mt-0.5">
            {activeProcedure.number}. {procCopy.title}
          </h2>
        </div>

        {/* Segmented play mode toggle */}
        <div
          role="group"
          aria-label={t.simulator.modeSingle}
          className="inline-flex items-center p-1 bg-slate-100 rounded-lg"
        >
          <button
            type="button"
            onClick={() => onChangePlayMode('single')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              playMode === 'single'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.simulator.modeSingle}
          </button>
          <button
            type="button"
            onClick={() => onChangePlayMode('sequence')}
            className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              playMode === 'sequence'
                ? 'bg-white text-slate-900 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            {t.simulator.modeSequence}
          </button>
        </div>
      </div>

      {/* Hardware SVG workbench (forced LTR so physical circuit geometry stays consistent in RTL locales) */}
      <div className="px-6 py-6 bg-[#F8FAFC] border-b border-slate-200">
        <div className="w-full overflow-x-auto" dir="ltr">
          <svg
            viewBox="0 0 760 416"
            className="w-full min-w-[560px] h-auto select-none"
            role="img"
            aria-label={`${board.name} · GPIO ${pins.join(', ')} · Button Pin ${buttonPin}`}
          >
            <defs>
              {ledSpecs.map((spec, i) => (
                <radialGradient key={spec.id + i} id={`led-glow-${i}`} cx="50%" cy="50%" r="50%">
                  <stop offset="0%" stopColor={spec.glowColor} stopOpacity="0.8" />
                  <stop offset="52%" stopColor={spec.glowColor} stopOpacity="0.32" />
                  <stop offset="100%" stopColor={spec.glowColor} stopOpacity="0" />
                </radialGradient>
              ))}
              <pattern id="bench-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                <circle cx="10" cy="10" r="0.9" fill="#CBD5E1" />
              </pattern>
            </defs>

            {/* Breadboard workbench background */}
            <rect
              x="0"
              y="0"
              width="760"
              height="416"
              rx="10"
              fill="#F1F5F9"
              stroke="#E2E8F0"
              strokeWidth="1"
            />
            <rect x="0" y="0" width="760" height="416" rx="10" fill="url(#bench-grid)" opacity="0.6" />

            {/* Microcontroller PCB on left */}
            <g transform="translate(22, 20)">
              <rect
                x="0"
                y="0"
                width="192"
                height="376"
                rx="10"
                fill="#0F172A"
                stroke="#334155"
                strokeWidth="1.5"
              />
              {/* USB connector */}
              <rect x="69" y="-6" width="54" height="14" rx="2" fill="#94A3B8" stroke="#475569" strokeWidth="1" />
              <rect x="77" y="-3" width="38" height="8" rx="1" fill="#E2E8F0" />

              {/* Silkscreen title */}
              <text
                x="16"
                y="32"
                fill="#F8FAFC"
                fontSize={board.id === 'pico' ? 11.5 : 13}
                fontWeight="700"
                fontFamily="Bricolage Grotesque, sans-serif"
              >
                {board.shortName}
              </text>
              <text x="16" y="47" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                QliiC Lab · {board.voltage}
              </text>

              {/* Mode readout box (live variable mode 1..10) */}
              <rect x="16" y="66" width="96" height="58" rx="5" fill="#020617" stroke="#334155" strokeWidth="1" />
              <text x="64" y="83" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                VAR MODE (1..10)
              </text>
              <text
                x="64"
                y="110"
                textAnchor="middle"
                fill={btnPressed ? '#FACC15' : '#38BDF8'}
                fontSize="21"
                fontWeight="700"
                fontFamily="IBM Plex Mono, monospace"
              >
                {String(activeMode).padStart(2, '0')}
              </text>

              {/* MCU chip */}
              <rect x="16" y="140" width="96" height="54" rx="4" fill="#1E293B" stroke="#475569" strokeWidth="1" />
              <text x="64" y="164" textAnchor="middle" fill="#CBD5E1" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                {isPwmMode ? '5× PWM OUT' : '5× DIG OUT'}
              </text>
              <text x="64" y="180" textAnchor="middle" fill="#94A3B8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                BTN IN · P{buttonPin}
              </text>

              {/* On-board telemetry box (5-bit Binary or 5 PWM bars) */}
              <rect x="16" y="210" width="96" height="72" rx="5" fill="#020617" stroke="#334155" strokeWidth="1" />
              <text x="64" y="226" textAnchor="middle" fill="#94A3B8" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
                {isPwmMode ? t.simulator.boardPwmTitle : t.simulator.boardBinaryTitle}
              </text>
              {isPwmMode ? (
                <g transform="translate(24, 234)">
                  {currentStep.leds.map((val, idx) => {
                    const ratio = val / PWM_MAX;
                    const barW = Math.max(2, Math.round(ratio * 80));
                    const fillCol = ledSpecs[idx].id === 'white' ? '#E2E8F0' : ledSpecs[idx].onFill;
                    return (
                      <g key={idx} transform={`translate(0, ${idx * 8.5})`}>
                        <rect x="0" y="0" width="80" height="5" rx="1.5" fill="#1E293B" />
                        <rect
                          x="0"
                          y="0"
                          width={ratio > 0 ? barW : 0}
                          height="5"
                          rx="1.5"
                          fill={fillCol}
                        />
                      </g>
                    );
                  })}
                </g>
              ) : (
                <text x="64" y="258" textAnchor="middle" fill="#38BDF8" fontSize="14" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                  {binaryCode}
                </text>
              )}

              {/* 5 LED Pin pads on right edge (yellow signal pins) */}
              {pins.map((pinNum, i) => {
                const py = ledYPositions[i] - 20;
                const ratio = currentStep.leds[i] / PWM_MAX;
                return (
                  <g key={i}>
                    <text
                      x="158"
                      y={py + 4}
                      textAnchor="end"
                      fill={ratio > 0 ? '#F8FAFC' : '#94A3B8'}
                      fontSize="10.5"
                      fontWeight="600"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      P{pinNum}
                    </text>
                    <circle
                      cx="176"
                      cy={py}
                      r="6.5"
                      fill={ratio > 0 ? '#FACC15' : '#CA8A04'}
                      fillOpacity={ratio > 0 ? 1 : 0.65}
                      stroke="#FEF08A"
                      strokeWidth="1.2"
                    />
                    <circle cx="176" cy={py} r="2.3" fill="#0F172A" />
                  </g>
                );
              })}

              {/* Button Pin 2 pad */}
              <text
                x="158"
                y={buttonY - 20 + 4}
                textAnchor="end"
                fill={btnPressed ? '#FACC15' : '#CBD5E1'}
                fontSize="10.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                P{buttonPin}
              </text>
              <circle
                cx="176"
                cy={buttonY - 20}
                r="6.5"
                fill={btnPressed ? '#38BDF8' : '#FACC15'}
                stroke="#FEF08A"
                strokeWidth="1.2"
              />
              <circle cx="176" cy={buttonY - 20} r="2.3" fill="#0F172A" />

              {/* GND pad */}
              <text
                x="158"
                y="364"
                textAnchor="end"
                fill="#94A3B8"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                {board.gndLabel}
              </text>
              <circle cx="176" cy="360" r="6" fill="#475569" stroke="#CBD5E1" strokeWidth="1.4" />
              <circle cx="176" cy="360" r="2.2" fill="#0F172A" />
            </g>

            {/* Right breadboard panel */}
            <rect
              x="278"
              y="20"
              width="460"
              height="376"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.2"
            />

            {/* Common GND bus rail */}
            <line
              x1="702"
              y1="44"
              x2="702"
              y2="380"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinecap="round"
            />
            <text
              x="702"
              y="36"
              textAnchor="middle"
              fill="#475569"
              fontSize="9"
              fontWeight="600"
              fontFamily="IBM Plex Mono, monospace"
            >
              {t.simulator.gndRail}
            </text>

            {/* Black return wire to MCU GND */}
            <path
              d="M 702 380 L 198 380"
              fill="none"
              stroke="#0F172A"
              strokeWidth="3"
              strokeLinecap="round"
            />

            {/* 5 LED channels: white signal wire -> 220Ω resistor -> PWM LED dome -> black GND wire */}
            {[0, 1, 2, 3, 4].map((i) => {
              const y = ledYPositions[i];
              const pwmVal = currentStep.leds[i];
              const ratio = pwmVal / PWM_MAX;
              const pct = Math.round(ratio * 100);
              const isLit = pwmVal > 0;
              const visualGlow = isLit ? Math.pow(ratio, 0.65) : 0;
              const spec = ledSpecs[i];
              const isWhite = spec.id === 'white';

              const statusText = isPwmMode
                ? isLit
                  ? `▲ PWM ${pwmVal} (${pct} %)`
                  : t.simulator.pwmOff
                : isLit
                  ? t.simulator.ledOnDigital
                  : t.simulator.ledOffDigital;

              return (
                <g key={i}>
                  {/* White Dupont Signal wire (outer dark casing + crisp white core) */}
                  <line
                    x1="198"
                    y1={y}
                    x2="318"
                    y2={y}
                    stroke={isLit ? '#475569' : '#94A3B8'}
                    strokeWidth="5.2"
                    strokeLinecap="round"
                  />
                  <line
                    x1="198"
                    y1={y}
                    x2="318"
                    y2={y}
                    stroke="#FFFFFF"
                    strokeWidth="2.8"
                    strokeLinecap="round"
                  />
                  {isLit && (
                    <line
                      x1="210"
                      y1={y}
                      x2="312"
                      y2={y}
                      stroke={isWhite ? '#3B82F6' : spec.onFill}
                      strokeOpacity={0.35 + visualGlow * 0.65}
                      strokeWidth="1.6"
                      strokeDasharray={isPwmMode ? `${Math.max(2, Math.round(ratio * 10))} ${Math.max(3, Math.round((1 - ratio) * 10) + 2)}` : '6 8'}
                    />
                  )}

                  {/* 220 Ohm Resistor */}
                  <g transform={`translate(318, ${y - 9})`}>
                    <line x1="0" y1="9" x2="10" y2="9" stroke="#64748B" strokeWidth="2.2" />
                    <rect
                      x="10"
                      y="1"
                      width="48"
                      height="16"
                      rx="4.5"
                      fill="#F3E5AB"
                      stroke="#B49B63"
                      strokeWidth="1.1"
                    />
                    <rect x="17" y="1.5" width="4.5" height="15" fill="#DC2626" />
                    <rect x="26" y="1.5" width="4.5" height="15" fill="#DC2626" />
                    <rect x="35" y="1.5" width="4.5" height="15" fill="#78350F" />
                    <rect x="46" y="1.5" width="3.5" height="15" fill="#D97706" />
                    <line x1="58" y1="9" x2="76" y2="9" stroke="#64748B" strokeWidth="2.2" />
                    <text
                      x="34"
                      y="27"
                      textAnchor="middle"
                      fill="#64748B"
                      fontSize="8.5"
                      fontFamily="IBM Plex Mono, monospace"
                    >
                      220 Ω
                    </text>
                  </g>

                  {/* Wire from resistor to LED anode */}
                  <line
                    x1="394"
                    y1={y}
                    x2="454"
                    y2={y}
                    stroke={isLit ? (isWhite ? '#3B82F6' : spec.wireColor) : '#94A3B8'}
                    strokeOpacity={isLit ? 0.45 + visualGlow * 0.55 : 1}
                    strokeWidth={isLit ? 2.6 : 2}
                  />

                  {/* Black Dupont GND wire from LED cathode to GND rail */}
                  <line
                    x1="506"
                    y1={y}
                    x2="702"
                    y2={y}
                    stroke="#0F172A"
                    strokeOpacity={isLit ? 0.95 : 0.65}
                    strokeWidth="2.6"
                  />
                  <circle cx="702" cy={y} r="3.2" fill="#0F172A" />

                  {/* Optical Glow Halo scaled by PWM intensity */}
                  {isLit && (
                    <circle
                      cx="480"
                      cy={y}
                      r={18 + visualGlow * 18}
                      fill={`url(#led-glow-${i})`}
                      opacity={0.3 + visualGlow * 0.7}
                    />
                  )}

                  {/* Physical 5mm LED package */}
                  <circle
                    cx="480"
                    cy={y}
                    r="18"
                    fill={isWhite && isLit ? '#EFF6FF' : '#F8FAFC'}
                    stroke={isLit ? (isWhite ? '#2563EB' : spec.onStroke) : '#CBD5E1'}
                    strokeOpacity={isLit ? 0.45 + visualGlow * 0.55 : 1}
                    strokeWidth={isWhite && isLit ? '1.8' : '1.4'}
                  />
                  {/* Base translucent diode glass */}
                  <circle
                    cx="480"
                    cy={y}
                    r="13.5"
                    fill={spec.offFill}
                    fillOpacity={isWhite ? '0.65' : '0.32'}
                    stroke={spec.offStroke}
                    strokeOpacity="0.45"
                    strokeWidth="1.3"
                  />
                  {/* Active emissive LED core modulated by PWM */}
                  {isLit && (
                    <circle
                      cx="480"
                      cy={y}
                      r="13.5"
                      fill={spec.onFill}
                      fillOpacity={0.22 + visualGlow * 0.78}
                      stroke={isWhite ? '#60A5FA' : spec.onStroke}
                      strokeOpacity={0.35 + visualGlow * 0.65}
                      strokeWidth="1.5"
                    />
                  )}
                  {/* Specular lens highlight */}
                  <ellipse
                    cx="475"
                    cy={y - 5}
                    rx="4.2"
                    ry="2.4"
                    transform={`rotate(-25 475 ${y - 5})`}
                    fill="#FFFFFF"
                    fillOpacity={0.5 + visualGlow * 0.45}
                  />

                  {/* Dual-coded state readout next to LED */}
                  <text
                    x="516"
                    y={y - 5}
                    fill="#0F172A"
                    fontSize="11"
                    fontWeight="600"
                    fontFamily="Plus Jakarta Sans, IBM Plex Sans Arabic, sans-serif"
                  >
                    LED {i + 1} · {t.ledColors[spec.id]} (P{pins[i]})
                  </text>
                  <text
                    x="516"
                    y={y + 10}
                    fill={isLit ? (isWhite ? '#1D4ED8' : spec.onStroke) : '#64748B'}
                    fontSize="9.5"
                    fontWeight="600"
                    fontFamily="IBM Plex Mono, monospace"
                  >
                    {statusText}
                  </text>

                  {/* Mini intensity meter bar underneath label when in PWM mode */}
                  {isPwmMode && (
                    <g transform={`translate(516, ${y + 15})`}>
                      <rect x="0" y="0" width="136" height="3.5" rx="1.75" fill="#E2E8F0" />
                      <rect
                        x="0"
                        y="0"
                        width={Math.round(ratio * 136)}
                        height="3.5"
                        rx="1.75"
                        fill={isWhite ? '#3B82F6' : spec.onFill}
                      />
                    </g>
                  )}
                </g>
              );
            })}

            {/* Row 6: Interactive Push Button on Pin 2 (increments mode 1..10) */}
            <g>
              {/* White Dupont Signal wire from Pin 2 */}
              <line
                x1="198"
                y1={buttonY}
                x2="376"
                y2={buttonY}
                stroke={btnPressed ? '#2563EB' : '#475569'}
                strokeWidth="5.2"
                strokeLinecap="round"
              />
              <line
                x1="198"
                y1={buttonY}
                x2="376"
                y2={buttonY}
                stroke="#FFFFFF"
                strokeWidth="2.8"
                strokeLinecap="round"
              />

              {/* Black Dupont GND wire to GND rail */}
              <line
                x1="464"
                y1={buttonY}
                x2="702"
                y2={buttonY}
                stroke="#0F172A"
                strokeWidth="2.8"
              />
              <circle cx="702" cy={buttonY} r="3.4" fill="#0F172A" />

              {/* Clickable Push Button Module */}
              <g
                onClick={triggerButtonPress}
                role="button"
                tabIndex={0}
                aria-label={`${t.simulator.buttonPressLabel} (Pin ${buttonPin})`}
                onKeyDown={(e) => {
                  if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    triggerButtonPress();
                  }
                }}
                className="cursor-pointer"
              >
                <rect
                  x="376"
                  y={buttonY - 22}
                  width="88"
                  height="44"
                  rx="8"
                  fill={btnPressed ? '#DBEAFE' : '#F8FAFC'}
                  stroke={btnPressed ? '#2563EB' : '#64748B'}
                  strokeWidth="1.6"
                />
                {/* Tactile switch metallic legs */}
                <circle cx="388" cy={buttonY - 12} r="2.2" fill="#64748B" />
                <circle cx="452" cy={buttonY - 12} r="2.2" fill="#64748B" />
                <circle cx="388" cy={buttonY + 12} r="2.2" fill="#64748B" />
                <circle cx="452" cy={buttonY + 12} r="2.2" fill="#64748B" />
                {/* Push cap */}
                <circle
                  cx="420"
                  cy={buttonY}
                  r={btnPressed ? 12.5 : 14}
                  fill={btnPressed ? '#1D4ED8' : '#2563EB'}
                  stroke="#1E3A8A"
                  strokeWidth="1.5"
                />
                <text
                  x="420"
                  y={buttonY + 3.5}
                  textAnchor="middle"
                  fill="#FFFFFF"
                  fontSize="9"
                  fontWeight="700"
                  fontFamily="IBM Plex Mono, monospace"
                >
                  +1
                </text>
              </g>

              {/* Button readout label */}
              <text
                x="478"
                y={buttonY - 4}
                fill="#0F172A"
                fontSize="11"
                fontWeight="700"
                fontFamily="Plus Jakarta Sans, IBM Plex Sans Arabic, sans-serif"
              >
                {t.simulator.buttonTitle(buttonPin)}
              </text>
              <text
                x="478"
                y={buttonY + 11}
                fill="#1D4ED8"
                fontSize="9.5"
                fontWeight="600"
                fontFamily="IBM Plex Mono, monospace"
              >
                mode = {activeMode}/10 ({t.simulator.buttonClickHint})
              </text>
            </g>
          </svg>
        </div>

        {/* Transport Controls + Interactive Pin 2 Mode Button + Speed Slider */}
        <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={onTogglePlay}
              className="inline-flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
              <span>{isPlaying ? t.simulator.pause : t.simulator.play}</span>
            </button>

            <button
              type="button"
              onClick={triggerButtonPress}
              className="inline-flex items-center gap-2 px-3.5 py-2 text-sm font-semibold text-blue-800 bg-blue-50 border border-blue-300 hover:bg-blue-100 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <CircleDot className="w-4 h-4 text-blue-700" />
              <span>
                {t.simulator.buttonPressLabel} · mode {activeMode}/10
              </span>
            </button>

            <button
              type="button"
              onClick={onStepForward}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <SkipForward className="w-4 h-4" />
              <span>{t.simulator.stepForward}</span>
            </button>

            <button
              type="button"
              onClick={onReset}
              className="inline-flex items-center gap-2 px-3 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <RotateCcw className="w-4 h-4" />
              <span>{t.simulator.reset}</span>
            </button>
          </div>

          {/* Delay slider */}
          <div className="flex items-center gap-3 min-w-[220px]">
            <label
              htmlFor="delay-slider"
              className="text-xs font-medium text-slate-600 whitespace-nowrap"
            >
              {t.simulator.delayLabel}{' '}
              <span className="font-mono font-semibold text-slate-900">{delayMs} ms</span>
            </label>
            <input
              id="delay-slider"
              type="range"
              min={80}
              max={800}
              step={10}
              value={delayMs}
              onChange={(e) => onChangeDelay(Number(e.target.value))}
              className="lab-slider flex-1 min-w-[100px]"
            />
          </div>
        </div>
      </div>

      {/* Real-time 5-channel Chronogramme / PWM Oscillogram */}
      <div className="px-6 py-5 bg-white">
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <div>
            <h3 className="text-sm font-semibold text-slate-900">
              {isPwmMode ? t.simulator.chronogramTitlePwm : t.simulator.chronogramTitleDigital}
            </h3>
            <p className="text-xs text-slate-500 mt-0.5">{t.simulator.chronogramHint}</p>
          </div>
          <div className="text-xs font-mono text-slate-600" dir="ltr">
            {t.simulator.stepLabel} {safeIndex + 1}/{totalSteps} · {currentStep.codeHint}
          </div>
        </div>

        <div className="overflow-x-auto" dir="ltr">
          <div className="min-w-[520px]">
            {[0, 1, 2, 3, 4].map((ledIdx) => {
              const spec = ledSpecs[ledIdx];
              const isWhite = spec.id === 'white';
              return (
                <div
                  key={ledIdx}
                  className="grid items-center gap-1 py-1.5 border-b border-slate-100 last:border-b-0"
                  style={{
                    gridTemplateColumns: `98px repeat(${visibleSteps.length}, minmax(18px, 1fr))`,
                  }}
                >
                  <span className="text-xs font-mono font-medium text-slate-600 truncate">
                    LED {ledIdx + 1} (P{pins[ledIdx]})
                  </span>

                  {visibleSteps.map((step) => {
                    const isCurrent = step.index === safeIndex;
                    const pwmVal = step.leds[ledIdx];
                    const ratio = pwmVal / PWM_MAX;
                    const barHeightPct = pwmVal > 0 ? Math.max(16, Math.round(ratio * 100)) : 12;

                    return (
                      <button
                        key={step.index}
                        type="button"
                        onClick={() => onSelectStep(step.index)}
                        title={`#${step.index + 1} · LED ${ledIdx + 1}: ${pwmVal}/${PWM_MAX} (${Math.round(ratio * 100)}%)`}
                        className={`h-7 rounded-xs flex items-end justify-center p-0.5 transition-colors cursor-pointer ${
                          isCurrent
                            ? 'ring-2 ring-blue-600 ring-offset-1 bg-blue-50'
                            : 'hover:bg-slate-100'
                        }`}
                      >
                        <span
                          className="w-full rounded-[2px] transition-opacity"
                          style={{
                            height: `${barHeightPct}%`,
                            backgroundColor:
                              pwmVal > 0 ? (isWhite ? '#60A5FA' : spec.onFill) : '#E2E8F0',
                            border: pwmVal > 0 && isWhite ? '1px solid #2563EB' : undefined,
                            opacity: pwmVal > 0 ? 0.35 + ratio * 0.65 : 1,
                          }}
                        />
                      </button>
                    );
                  })}
                </div>
              );
            })}

            {/* Step numbers row */}
            <div
              className="grid items-center gap-1 pt-1.5"
              style={{
                gridTemplateColumns: `98px repeat(${visibleSteps.length}, minmax(18px, 1fr))`,
              }}
            >
              <span className="text-[11px] font-mono text-slate-400">{t.simulator.timeAxis}</span>
              {visibleSteps.map((step) => {
                const isCurrent = step.index === safeIndex;
                return (
                  <span
                    key={step.index}
                    className={`text-[10px] text-center font-mono ${
                      isCurrent ? 'font-bold text-blue-700' : 'text-slate-400'
                    }`}
                  >
                    {step.index + 1}
                  </span>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
