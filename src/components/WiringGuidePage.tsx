import { ArrowLeft, CheckSquare, ExternalLink, Square } from 'lucide-react';
import { useState } from 'react';
import {
  BOARD_PRESETS,
  BoardId,
  BoardPreset,
  FiveLedColors,
  FivePins,
  LED_COLORS,
} from '../data/microblocksData';
import { GuidePageTranslations } from '../i18n/guideTranslations';
import { TranslationBundle } from '../i18n/translations';

interface WiringGuidePageProps {
  board: BoardPreset;
  boardId: BoardId;
  pins: FivePins;
  buttonPin: number;
  ledColors: FiveLedColors;
  microblocksUrl: string;
  t: TranslationBundle;
  gt: GuidePageTranslations;
  onSelectBoard: (id: BoardId) => void;
  onGoToStudio: () => void;
}

export function WiringGuidePage({
  board,
  boardId,
  pins,
  buttonPin,
  ledColors,
  microblocksUrl,
  t,
  gt,
  onSelectBoard,
  onGoToStudio,
}: WiringGuidePageProps) {
  const [checkedSteps, setCheckedSteps] = useState<boolean[]>([
    false,
    false,
    false,
    false,
    false,
  ]);

  const w = gt.wiring;
  const boardTip = w.boardTips[boardId];
  const ledSpecs = ledColors.map((c) => LED_COLORS[c]);
  const completedCount = checkedSteps.filter(Boolean).length;

  const toggleCheck = (index: number) => {
    setCheckedSteps((prev) => prev.map((val, i) => (i === index ? !val : val)));
  };

  const pinPrefix = boardId === 'microbit' ? 'P' : 'GPIO ';
  // 5 LEDs + 1 Push Button = 6 rows of 3-pin Dupont cables (no middle wire)
  const rowCenters = [72, 148, 224, 300, 376, 462];

  return (
    <div className="space-y-8">
      {/* Page Header + Board Switcher */}
      <div className="flex flex-wrap items-end justify-between gap-6">
        <div className="max-w-3xl">
          <p className="text-xs font-medium text-teal-800">{w.kicker}</p>
          <h1 className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1">
            {w.title}
          </h1>
          <p className="text-sm sm:text-[15px] text-slate-600 mt-2 leading-relaxed">
            {w.subtitle}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <span className="text-xs font-medium text-slate-600">{w.boardSelectLabel}</span>
          <div
            role="group"
            aria-label={w.boardSelectLabel}
            className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
            dir="ltr"
          >
            {BOARD_PRESETS.map((preset) => (
              <button
                key={preset.id}
                type="button"
                onClick={() => onSelectBoard(preset.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  boardId === preset.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {preset.shortName}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Top Grid: ESP32 + 5 LEDs + Button Pin 2 (Left 8 cols) + White/Black Dupont Closeup (Right 4 cols) */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        <section
          aria-label={w.diagramTitle}
          className="lg:col-span-8 bg-white border border-slate-200 rounded-xl overflow-hidden"
        >
          <div className="px-6 py-5 border-b border-slate-200">
            <h2 className="text-lg font-bold text-slate-900">{w.diagramTitle}</h2>
            <p className="text-xs text-slate-500 mt-0.5">{w.diagramSubtitle}</p>
          </div>

          {/* Detailed SVG: ESP32 Dev Board (Yellow S pins, empty middle V, black G pins) -> White & Black Dupont wires -> 5 LEDs + Pin 2 Button */}
          <div className="p-6 bg-[#F8FAFC]" dir="ltr">
            <div className="w-full overflow-x-auto">
              <svg
                viewBox="0 0 860 526"
                className="w-full min-w-[640px] h-auto select-none"
                role="img"
                aria-label={`${board.name} connected to 5 LEDs on GPIO ${pins.join(', ')} and push button on GPIO ${buttonPin} via 3-pin Dupont cables with white wire on yellow signal pin and black wire on GND`}
              >
                <defs>
                  <pattern id="wiring-grid" width="20" height="20" patternUnits="userSpaceOnUse">
                    <circle cx="10" cy="10" r="0.9" fill="#CBD5E1" />
                  </pattern>
                </defs>

                <rect
                  x="0"
                  y="0"
                  width="860"
                  height="526"
                  rx="10"
                  fill="#F1F5F9"
                  stroke="#E2E8F0"
                />
                <rect x="0" y="0" width="860" height="526" rx="10" fill="url(#wiring-grid)" opacity="0.6" />

                {/* ESP32 Development Board on the Left */}
                <g transform="translate(20, 20)">
                  <rect
                    x="0"
                    y="0"
                    width="252"
                    height="486"
                    rx="12"
                    fill="#0F172A"
                    stroke="#334155"
                    strokeWidth="1.5"
                  />
                  {/* USB-C connector */}
                  <rect x="96" y="-7" width="60" height="15" rx="3" fill="#94A3B8" stroke="#475569" />
                  <rect x="106" y="-4" width="40" height="9" rx="1.5" fill="#E2E8F0" />

                  {/* Board Title */}
                  <text x="16" y="32" fill="#F8FAFC" fontSize="13.5" fontWeight="700" fontFamily="Bricolage Grotesque, sans-serif">
                    {board.name}
                  </text>
                  <text x="16" y="47" fill="#94A3B8" fontSize="9.5" fontFamily="IBM Plex Mono, monospace">
                    QliiC Lab · 5 LEDs + BTN ({board.voltage})
                  </text>

                  {/* ESP32 RF Module graphic on left half of PCB */}
                  <rect
                    x="16"
                    y="82"
                    width="94"
                    height="136"
                    rx="5"
                    fill="#334155"
                    stroke="#64748B"
                    strokeWidth="1.2"
                  />
                  <rect x="24" y="92" width="78" height="22" rx="2" fill="#1E293B" />
                  <text x="63" y="106" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                    Wi-Fi / BLE
                  </text>
                  {board.id === 'pico' ? (
                    <text x="63" y="138" textAnchor="middle" fill="#F8FAFC" fontSize="9.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      <tspan x="63" dy="0">Raspberry</tspan>
                      <tspan x="63" dy="13">PI Pico</tspan>
                    </text>
                  ) : (
                    <text x="63" y="144" textAnchor="middle" fill="#F8FAFC" fontSize="11.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      {board.shortName}
                    </text>
                  )}
                  <text x="63" y="164" textAnchor="middle" fill="#CBD5E1" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                    5× LED PWM
                  </text>
                  <text x="63" y="180" textAnchor="middle" fill="#38BDF8" fontSize="8.5" fontFamily="IBM Plex Mono, monospace">
                    1× BTN P{buttonPin}
                  </text>
                  <text x="63" y="198" textAnchor="middle" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                    6× 3-Pin GVS
                  </text>

                  {/* Wire color code legend inside board */}
                  <g transform="translate(16, 244)">
                    <rect x="0" y="0" width="94" height="118" rx="6" fill="#020617" stroke="#334155" />
                    <text x="10" y="18" fill="#94A3B8" fontSize="8" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                      FILS DUPONT
                    </text>
                    {/* Yellow pin + white wire */}
                    <circle cx="15" cy="36" r="4.5" fill="#FACC15" stroke="#FEF08A" strokeWidth="1" />
                    <text x="25" y="34" fill="#FEF08A" fontSize="8" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                      Pin jaune (S)
                    </text>
                    <text x="25" y="45" fill="#FFFFFF" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                      → Fil blanc
                    </text>

                    {/* Central red V 3V3 pin (unwired / NC) */}
                    <circle cx="15" cy="67" r="4.5" fill="#EF4444" stroke="#FCA5A5" strokeWidth="1" />
                    <text x="25" y="65" fill="#F87171" fontSize="8" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                      V 3V3
                    </text>
                    <text x="25" y="76" fill="#94A3B8" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
                      NC (sans fil)
                    </text>

                    {/* GND pin + black wire */}
                    <circle cx="15" cy="96" r="4.5" fill="#1E293B" stroke="#CBD5E1" strokeWidth="1" />
                    <text x="25" y="94" fill="#CBD5E1" fontSize="8" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                      GND (G)
                    </text>
                    <text x="25" y="105" fill="#94A3B8" fontSize="8" fontFamily="IBM Plex Mono, monospace">
                      → Fil noir
                    </text>
                  </g>

                  {/* 6 Separate 3-Pin GVS Header Blocks on right edge (5 LEDs + 1 Button on Pin 2) */}
                  {rowCenters.map((cy, idx) => {
                    const localY = cy - 20;
                    const isButton = idx === 5;
                    const pinVal = isButton ? buttonPin : pins[idx];
                    return (
                      <g key={idx}>
                        {/* 3-pin header socket box */}
                        <rect
                          x="126"
                          y={localY - 26}
                          width="114"
                          height="52"
                          rx="5"
                          fill={isButton ? '#172554' : '#1E293B'}
                          stroke={isButton ? '#3B82F6' : '#475569'}
                          strokeWidth="1.2"
                        />
                        {/* S (Yellow Signal Pin) */}
                        <text x="212" y={localY - 11} textAnchor="end" fill="#FDE047" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                          S · {pinPrefix}{pinVal}
                        </text>
                        <circle cx="226" cy={localY - 14} r="4.5" fill="#FACC15" stroke="#FEF08A" strokeWidth="1.2" />

                        {/* V (Central 3V3 pin labeled in RED, unwired / NC) */}
                        <text x="212" y={localY + 3} textAnchor="end" fill="#F87171" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                          V 3V3
                        </text>
                        <circle cx="226" cy={localY} r="4.5" fill="#EF4444" stroke="#FCA5A5" strokeWidth="1.1" />

                        {/* G (GND pin) */}
                        <text x="212" y={localY + 17} textAnchor="end" fill="#CBD5E1" fontSize="9" fontWeight="600" fontFamily="IBM Plex Mono, monospace">
                          G · GND
                        </text>
                        <circle cx="226" cy={localY + 14} r="4.5" fill="#0F172A" stroke="#CBD5E1" strokeWidth="1.2" />
                      </g>
                    );
                  })}
                </g>

                {/* 5 LED 3-Pin Dupont Cables + 1 Push Button 3-Pin Dupont Cable */}
                {rowCenters.map((cy, idx) => {
                  const isButton = idx === 5;
                  const pinVal = isButton ? buttonPin : pins[idx];
                  const signalY = cy - 14;
                  const gndY = cy + 14;
                  const spec = !isButton ? ledSpecs[idx] : null;
                  const isWhiteLed = spec?.id === 'white';

                  return (
                    <g key={idx}>
                      {/* Left 3-pin Dupont Connector Housing (plugged into ESP32) */}
                      <rect
                        x="264"
                        y={cy - 22}
                        width="26"
                        height="44"
                        rx="3"
                        fill="#1E293B"
                        stroke="#0F172A"
                        strokeWidth="1.3"
                      />
                      {/* 3 pin cavities: top & bottom populated, middle empty */}
                      <rect x="269" y={cy - 18} width="6.5" height="7" rx="1" fill="#FACC15" />
                      <rect x="269" y={cy - 3.5} width="6.5" height="7" rx="1" fill="#0F172A" stroke="#475569" strokeWidth="0.9" />
                      <rect x="269" y={cy + 11} width="6.5" height="7" rx="1" fill="#94A3B8" />

                      {/* 3-Pin Dupont Cable Bounds */}
                      <rect
                        x="290"
                        y={cy - 20}
                        width="278"
                        height="40"
                        rx="4"
                        fill="#E2E8F0"
                        fillOpacity="0.45"
                        stroke="#CBD5E1"
                        strokeDasharray="4 3"
                      />

                      {/* Cable label above each 3-pin Dupont cable */}
                      <text
                        x="429"
                        y={cy - 25}
                        textAnchor="middle"
                        fill={isButton ? '#1D4ED8' : '#334155'}
                        fontSize="9"
                        fontWeight="600"
                        fontFamily="IBM Plex Mono, monospace"
                      >
                        {isButton
                          ? `DUPONT 3 PINS #6 · BOUTON (S=${pinPrefix}${pinVal} Blanc · V=NC · G=Noir)`
                          : `DUPONT 3 PINS #${idx + 1} · (S=${pinPrefix}${pinVal} Blanc · V=NC · G=Noir)`}
                      </text>

                      {/* Top Wire: WHITE Dupont wire on Yellow Signal Pin S (with dark casing border for contrast) */}
                      <line
                        x1="290"
                        y1={signalY}
                        x2="568"
                        y2={signalY}
                        stroke="#64748B"
                        strokeWidth="6.4"
                        strokeLinecap="round"
                      />
                      <line
                        x1="290"
                        y1={signalY}
                        x2="568"
                        y2={signalY}
                        stroke="#FFFFFF"
                        strokeWidth="3.8"
                        strokeLinecap="round"
                      />

                      {/* Middle Pin V: intentionally NO wire */}

                      {/* Bottom Wire: BLACK Dupont wire on GND Pin G */}
                      <line
                        x1="290"
                        y1={gndY}
                        x2="568"
                        y2={gndY}
                        stroke="#0F172A"
                        strokeWidth="4.6"
                        strokeLinecap="round"
                      />

                      {/* Right 3-pin Dupont Connector Housing (plugged into LED Module or Button) */}
                      <rect
                        x="568"
                        y={cy - 22}
                        width="26"
                        height="44"
                        rx="3"
                        fill="#1E293B"
                        stroke="#0F172A"
                        strokeWidth="1.3"
                      />
                      <rect x="582.5" y={cy - 18} width="6.5" height="7" rx="1" fill="#FACC15" />
                      <rect x="582.5" y={cy - 3.5} width="6.5" height="7" rx="1" fill="#0F172A" stroke="#475569" strokeWidth="0.9" />
                      <rect x="582.5" y={cy + 11} width="6.5" height="7" rx="1" fill="#94A3B8" />

                      {/* Right Endpoint: LED Module (rows 1-5) or Push Button Module (row 6) */}
                      {!isButton && spec ? (
                        <g transform={`translate(594, ${cy - 31})`}>
                          <rect
                            x="0"
                            y="0"
                            width="244"
                            height="62"
                            rx="7"
                            fill="#FFFFFF"
                            stroke="#CBD5E1"
                            strokeWidth="1.3"
                          />
                          {/* PCB mounting holes */}
                          <circle cx="233" cy="11" r="3" fill="#F1F5F9" stroke="#94A3B8" />
                          <circle cx="233" cy="51" r="3" fill="#F1F5F9" stroke="#94A3B8" />

                          {/* 3-Pin labels on LED Module left edge */}
                          <text x="9" y="20" fill="#A16207" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            S
                          </text>
                          <text x="9" y="34" fill="#DC2626" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            V
                          </text>
                          <text x="9" y="48" fill="#0F172A" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            G
                          </text>

                          {/* Internal SMD 220Ω resistor on module */}
                          <line x1="20" y1="17" x2="36" y2="17" stroke="#64748B" strokeWidth="1.8" />
                          <rect x="36" y="11" width="30" height="12" rx="2" fill="#1E293B" />
                          <text x="51" y="20" textAnchor="middle" fill="#F8FAFC" fontSize="7.5" fontFamily="IBM Plex Mono, monospace">
                            220Ω
                          </text>
                          <line x1="66" y1="17" x2="88" y2="17" stroke="#64748B" strokeWidth="1.8" />

                          {/* LED Dome on module */}
                          <circle
                            cx="108"
                            cy="31"
                            r="19"
                            fill={isWhiteLed ? '#DBEAFE' : spec.onFill}
                            fillOpacity={isWhiteLed ? '0.65' : '0.18'}
                            stroke={isWhiteLed ? '#64748B' : spec.onStroke}
                            strokeWidth="1.4"
                          />
                          <circle
                            cx="108"
                            cy="31"
                            r="12"
                            fill={spec.onFill}
                            stroke={isWhiteLed ? '#475569' : spec.onStroke}
                            strokeWidth="1.4"
                          />
                          <ellipse
                            cx="104"
                            cy="26"
                            rx="3.8"
                            ry="2"
                            transform="rotate(-25 104 26)"
                            fill="#FFFFFF"
                            fillOpacity="0.8"
                          />

                          {/* Module title */}
                          <text
                            x="138"
                            y="27"
                            fill="#0F172A"
                            fontSize="11.5"
                            fontWeight="700"
                            fontFamily="Bricolage Grotesque, sans-serif"
                          >
                            LED {idx + 1} · {t.ledColors[spec.id]}
                          </text>
                          <text
                            x="138"
                            y="42"
                            fill="#64748B"
                            fontSize="9"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {pinPrefix}{pinVal}
                          </text>
                        </g>
                      ) : (
                        <g transform={`translate(594, ${cy - 33})`}>
                          <rect
                            x="0"
                            y="0"
                            width="244"
                            height="66"
                            rx="7"
                            fill="#EFF6FF"
                            stroke="#93C5FD"
                            strokeWidth="1.5"
                          />
                          <circle cx="233" cy="11" r="3" fill="#FFFFFF" stroke="#60A5FA" />
                          <circle cx="233" cy="55" r="3" fill="#FFFFFF" stroke="#60A5FA" />

                          {/* 3-Pin labels on Button Module */}
                          <text x="9" y="21" fill="#A16207" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            S
                          </text>
                          <text x="9" y="36" fill="#DC2626" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            V
                          </text>
                          <text x="9" y="51" fill="#0F172A" fontSize="9" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            G
                          </text>

                          {/* Tactile Push Button graphic */}
                          <rect x="44" y="13" width="44" height="40" rx="5" fill="#FFFFFF" stroke="#475569" strokeWidth="1.4" />
                          <circle cx="66" cy="33" r="13" fill="#2563EB" stroke="#1E3A8A" strokeWidth="1.4" />
                          <text x="66" y="36" textAnchor="middle" fill="#FFFFFF" fontSize="8.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                            BTN
                          </text>

                          {/* Button Module label */}
                          <text
                            x="102"
                            y="28"
                            fill="#0F172A"
                            fontSize="11.5"
                            fontWeight="700"
                            fontFamily="Bricolage Grotesque, sans-serif"
                          >
                            {w.buttonRowLabel}
                          </text>
                          <text
                            x="102"
                            y="43"
                            fill="#1D4ED8"
                            fontSize="9"
                            fontWeight="600"
                            fontFamily="IBM Plex Mono, monospace"
                          >
                            {pinPrefix}{pinVal} · mode 1→10
                          </text>
                        </g>
                      )}
                    </g>
                  );
                })}
              </svg>
            </div>
          </div>
        </section>

        {/* Right Side: 3-Pin Dupont White/Black Pinout Closeup + Explanation */}
        <aside className="lg:col-span-4 bg-white border border-slate-200 rounded-xl overflow-hidden divide-y divide-slate-200">
          {/* 3-Pin Dupont Connector Closeup */}
          <div className="p-6 space-y-4">
            <h2 className="text-base font-bold text-slate-900">{w.polarityTitle}</h2>

            <div className="bg-[#F8FAFC] border border-slate-200 rounded-lg p-4" dir="ltr">
              <svg
                viewBox="0 0 300 124"
                className="w-full h-auto select-none"
                role="img"
                aria-label="3-pin Dupont connector closeup: white wire on yellow S pin, empty middle V pin, black wire on G GND pin"
              >
                {/* Black 3-pin Dupont plastic housing (all 3 pin cavities kept, middle empty) */}
                <rect x="20" y="18" width="52" height="88" rx="4" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
                {/* Yellow signal pin cavity */}
                <rect x="26" y="28" width="13" height="11" rx="1.5" fill="#FACC15" stroke="#FEF08A" strokeWidth="0.8" />
                {/* Middle empty pin cavity (red outline for V 3V3) */}
                <rect x="26" y="56" width="13" height="11" rx="1.5" fill="#0F172A" stroke="#EF4444" strokeWidth="1.2" strokeDasharray="2 1.5" />
                {/* GND pin cavity */}
                <rect x="26" y="84" width="13" height="11" rx="1.5" fill="#94A3B8" />

                {/* Top Strand: WHITE wire on Yellow Pin S */}
                <line x1="72" y1="33.5" x2="144" y2="33.5" stroke="#64748B" strokeWidth="8.5" strokeLinecap="round" />
                <line x1="72" y1="33.5" x2="144" y2="33.5" stroke="#FFFFFF" strokeWidth="5.2" strokeLinecap="round" />

                {/* Middle Pin: NO WIRE */}

                {/* Bottom Strand: BLACK wire on GND Pin G */}
                <line x1="72" y1="89.5" x2="144" y2="89.5" stroke="#0F172A" strokeWidth="6.5" strokeLinecap="round" />

                {/* Pin labels */}
                <text x="156" y="37" fill="#0F172A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  S · Fil blanc (Jaune)
                </text>
                <text x="156" y="65" fill="#DC2626" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  V 3V3 · NC (sans fil)
                </text>
                <text x="156" y="93" fill="#0F172A" fontSize="10.5" fontWeight="700" fontFamily="IBM Plex Mono, monospace">
                  G · Fil noir (GND)
                </text>
              </svg>
            </div>

            <dl className="space-y-2.5 text-xs">
              <div>
                <dt className="font-semibold text-slate-900">{w.anodeLabel}</dt>
                <dd className="text-slate-600 mt-0.5">{w.anodeDesc}</dd>
              </div>
              <div>
                <dt className="font-semibold text-slate-900">{w.cathodeLabel}</dt>
                <dd className="text-slate-600 mt-0.5">{w.cathodeDesc}</dd>
              </div>
            </dl>
          </div>

          {/* 3-Pin Dupont Explanation */}
          <div className="p-6 space-y-3">
            <h3 className="text-sm font-bold text-slate-900">{w.ribbonTitle}</h3>
            <p className="text-xs text-slate-600 leading-relaxed">{w.ribbonExplanation}</p>
            <div className="pt-2 border-t border-slate-100">
              <p className="text-xs font-semibold text-slate-800">{w.moduleNoteTitle}</p>
              <p className="text-xs text-slate-600 mt-1 leading-relaxed">{w.moduleNoteBody}</p>
            </div>
          </div>
        </aside>
      </div>

      {/* Pin Correspondence Table (5 LEDs + Pin 2 Mode Button) */}
      <section className="bg-white border border-slate-200 rounded-xl overflow-hidden">
        <div className="px-6 py-5 border-b border-slate-200">
          <h2 className="text-lg font-bold text-slate-900">
            {w.tableTitle} — {board.name}
          </h2>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-start border-collapse text-sm">
            <thead>
              <tr className="border-b border-slate-200 bg-[#F8FAFC] text-xs font-semibold text-slate-600">
                <th className="py-3 px-6 text-start">{w.colWire}</th>
                <th className="py-3 px-4 text-start">{w.colLed}</th>
                <th className="py-3 px-4 text-start">{w.colPin}</th>
                <th className="py-3 px-4 text-start">{w.colResistor}</th>
                <th className="py-3 px-6 text-start">{w.colConnection}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100 text-xs sm:text-sm">
              {[0, 1, 2, 3, 4].map((i) => (
                <tr key={i} className="hover:bg-slate-50/70">
                  <td className="py-3.5 px-6 font-medium text-slate-900">
                    {w.wireLabel(i + 1)}
                  </td>
                  <td className="py-3.5 px-4 text-slate-700">
                    LED {i + 1} · {t.ledColors[ledColors[i]]}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-amber-800" dir="ltr">
                    S (Blanc → Jaune) · {pinPrefix}{pins[i]}
                  </td>
                  <td className="py-3.5 px-4 font-mono font-semibold text-red-600" dir="ltr">
                    V 3V3 → NC (—)
                  </td>
                  <td className="py-3.5 px-6 font-mono text-slate-900" dir="ltr">
                    G (Noir) → GND
                  </td>
                </tr>
              ))}
              {/* Row 6: Push Button on Pin 13 */}
              <tr className="bg-teal-50/40 hover:bg-teal-50/70">
                <td className="py-3.5 px-6 font-medium text-teal-900">
                  {w.wireLabel(6)}
                </td>
                <td className="py-3.5 px-4 font-medium text-teal-900">
                  {w.buttonRowLabel} (mode 1→10)
                </td>
                <td className="py-3.5 px-4 font-mono font-semibold text-amber-800" dir="ltr">
                  S (Blanc → Jaune) · {pinPrefix}{buttonPin}
                </td>
                <td className="py-3.5 px-4 font-mono font-semibold text-red-600" dir="ltr">
                  V 3V3 → NC (—)
                </td>
                <td className="py-3.5 px-6 font-mono text-slate-900" dir="ltr">
                  G (Noir) → GND
                </td>
              </tr>
              <tr className="bg-slate-50/60">
                <td className="py-3.5 px-6 font-medium text-slate-900">{w.commonGndRow}</td>
                <td colSpan={4} className="py-3.5 px-4 text-slate-600">
                  {w.commonGndDetail}
                </td>
              </tr>
            </tbody>
          </table>
        </div>
      </section>

      {/* Bottom Split: Board-Specific Tips + Interactive Pre-Power Checklist */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
        <section className="bg-white border border-slate-200 rounded-xl p-6 space-y-4">
          <h2 className="text-lg font-bold text-slate-900">
            {w.boardTipsTitle} ({board.name})
          </h2>
          <p className="text-sm text-slate-700 leading-relaxed">{boardTip.pinoutNote}</p>
          <div className="pt-3 border-t border-slate-100 space-y-2.5 text-xs sm:text-sm">
            <div>
              <span className="font-semibold text-slate-900">{w.gndPinsLabel} </span>
              <span className="text-slate-600">{boardTip.gndPins}</span>
            </div>
            <div>
              <span className="font-semibold text-slate-900">{w.cautionLabel} </span>
              <span className="text-slate-600">{boardTip.caution}</span>
            </div>
          </div>

          <div className="pt-4 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={onGoToStudio}
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              <span>{w.goToSimulator}</span>
            </button>

            <a
              href={microblocksUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2 text-xs font-semibold text-white bg-teal-700 hover:bg-teal-800 rounded-lg transition-colors whitespace-nowrap focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-teal-700"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.scriptPanel.openInMicroBlocks}</span>
            </a>
          </div>
        </section>

        <section className="bg-white border border-slate-200 rounded-xl p-6 flex flex-col justify-between space-y-4">
          <div className="space-y-4">
            <div className="flex items-baseline justify-between gap-4">
              <h2 className="text-lg font-bold text-slate-900">{w.checklistTitle}</h2>
              <span className="text-xs font-mono font-semibold text-teal-700">
                {w.checklistProgress(completedCount, w.checklistSteps.length)}
              </span>
            </div>

            <ul className="space-y-2.5">
              {w.checklistSteps.map((stepText, idx) => {
                const isDone = checkedSteps[idx];
                return (
                  <li key={idx}>
                    <button
                      type="button"
                      onClick={() => toggleCheck(idx)}
                      aria-pressed={isDone}
                      className="w-full text-start flex items-start gap-3 py-1.5 rounded-md hover:bg-slate-50 transition-colors cursor-pointer"
                    >
                      {isDone ? (
                        <CheckSquare className="w-4 h-4 text-teal-700 shrink-0 mt-0.5" />
                      ) : (
                        <Square className="w-4 h-4 text-slate-400 shrink-0 mt-0.5" />
                      )}
                      <span
                        className={`text-sm leading-snug ${
                          isDone ? 'text-slate-400 line-through' : 'text-slate-700'
                        }`}
                      >
                        {stepText}
                      </span>
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </section>
      </div>
    </div>
  );
}
