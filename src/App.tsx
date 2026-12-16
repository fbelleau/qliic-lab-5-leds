import { ArrowRight, Download, ExternalLink, Globe } from 'lucide-react';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { BreadboardSimulator } from './components/BreadboardSimulator';
import { MicroBlocksVisual } from './components/MicroBlocksVisual';
import { PedagogicalGuidePage } from './components/PedagogicalGuidePage';
import {
  ScriptCodePanel,
  buildLocalizedUbp,
  buildMicroBlocksUrl,
} from './components/ScriptCodePanel';
import { WiringGuidePage } from './components/WiringGuidePage';
import {
  BOARD_PRESETS,
  BoardId,
  DEFAULT_BUTTON_PIN,
  FiveLedColors,
  FivePins,
  LED_COLORS,
  LED_COLOR_LIST,
  LedColorId,
  PROCEDURES,
  ProcedureId,
  SimulationStep,
} from './data/microblocksData';
import { GUIDE_TRANSLATIONS } from './i18n/guideTranslations';
import { LOCALE_OPTIONS, Locale, TRANSLATIONS } from './i18n/translations';

type PageId = 'studio' | 'wiring' | 'pedagogy';

export default function App() {
  const [activePage, setActivePage] = useState<PageId>('studio');
  const [locale, setLocale] = useState<Locale>('fr');
  const [boardId, setBoardId] = useState<BoardId>('esp32');
  const [pins, setPins] = useState<FivePins>([12, 14, 27, 33, 32]);
  const [buttonPin, setButtonPin] = useState<number>(DEFAULT_BUTTON_PIN);
  const [ledColors, setLedColors] = useState<FiveLedColors>([
    'red',
    'amber',
    'emerald',
    'blue',
    'white',
  ]);
  const [procFilter, setProcFilter] = useState<'all' | 'digital' | 'pwm'>('all');
  const [selectedProcId, setSelectedProcId] = useState<ProcedureId>('chenillard');
  const [delayMs, setDelayMs] = useState<number>(240);
  const [cycles, setCycles] = useState<number>(1);
  const [playMode, setPlayMode] = useState<'single' | 'sequence'>('single');
  const [isPlaying, setIsPlaying] = useState<boolean>(true);
  const [stepIndex, setStepIndex] = useState<number>(0);

  const t = TRANSLATIONS[locale];
  const gt = GUIDE_TRANSLATIONS[locale];
  const localeMeta = LOCALE_OPTIONS.find((l) => l.id === locale) ?? LOCALE_OPTIONS[0];

  useEffect(() => {
    document.documentElement.lang = locale;
    document.documentElement.dir = localeMeta.dir;
  }, [locale, localeMeta.dir]);

  const board = useMemo(
    () => BOARD_PRESETS.find((b) => b.id === boardId) ?? BOARD_PRESETS[0],
    [boardId]
  );

  const visibleProcedures = useMemo(() => {
    if (procFilter === 'all') return PROCEDURES;
    return PROCEDURES.filter((p) => p.mode === procFilter);
  }, [procFilter]);

  const steps: SimulationStep[] = useMemo(() => {
    if (playMode === 'single') {
      const proc = PROCEDURES.find((p) => p.id === selectedProcId) ?? PROCEDURES[0];
      return proc.buildSteps(delayMs, cycles, pins);
    }

    const all: SimulationStep[] = [];
    let runningIdx = 0;
    for (const proc of PROCEDURES) {
      const procSteps = proc.buildSteps(delayMs, cycles, pins);
      for (const s of procSteps) {
        all.push({ ...s, index: runningIdx++ });
      }
      all.push({
        index: runningIdx++,
        procedureId: proc.id,
        mode: proc.mode,
        leds: [0, 0, 0, 0, 0],
        durationMs: 320,
        label: `${t.simulator.transitionPrefix} ${t.procedures[proc.id].shortTitle}`,
        codeHint: 'waitMillis 320',
        blockKey: `call-${proc.id}`,
      });
    }
    return all;
  }, [playMode, selectedProcId, delayMs, cycles, pins, t]);

  const safeStepIndex = steps.length > 0 ? stepIndex % steps.length : 0;
  const currentStep = steps[safeStepIndex];

  const activeProcedure = useMemo(() => {
    const id = playMode === 'sequence' && currentStep ? currentStep.procedureId : selectedProcId;
    return PROCEDURES.find((p) => p.id === id) ?? PROCEDURES[0];
  }, [playMode, currentStep, selectedProcId]);

  const activeMode = activeProcedure.modeNumber;

  useEffect(() => {
    if (!isPlaying || steps.length === 0 || activePage !== 'studio') return;
    const duration = currentStep?.durationMs ?? delayMs;
    const timer = window.setTimeout(() => {
      setStepIndex((prev) => (prev + 1) % steps.length);
    }, duration);
    return () => window.clearTimeout(timer);
  }, [isPlaying, safeStepIndex, steps.length, currentStep?.durationMs, delayMs, activePage]);

  const handleNavigate = (page: PageId) => {
    setActivePage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleOpenProcedureFromGuide = (id: ProcedureId) => {
    setSelectedProcId(id);
    setProcFilter('all');
    setPlayMode('single');
    setStepIndex(0);
    setIsPlaying(true);
    setActivePage('studio');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectBoard = (nextBoardId: BoardId) => {
    setBoardId(nextBoardId);
    const preset = BOARD_PRESETS.find((b) => b.id === nextBoardId);
    if (preset) {
      setPins([...preset.defaultPins]);
      setButtonPin(preset.defaultButtonPin);
    }
  };

  const handleResetPins = () => {
    setPins([...board.defaultPins]);
    setButtonPin(board.defaultButtonPin);
  };

  const handlePinChange = (ledIdx: 0 | 1 | 2 | 3 | 4, rawValue: string) => {
    const parsed = parseInt(rawValue, 10);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(board.pinRange[0], Math.min(board.pinRange[1], parsed));
    setPins((prev) => {
      const next: FivePins = [...prev];
      next[ledIdx] = clamped;
      return next;
    });
  };

  const handleButtonPinChange = (rawValue: string) => {
    const parsed = parseInt(rawValue, 10);
    if (Number.isNaN(parsed)) return;
    const clamped = Math.max(board.pinRange[0], Math.min(board.pinRange[1], parsed));
    setButtonPin(clamped);
  };

  const handleColorChange = (ledIdx: 0 | 1 | 2 | 3 | 4, color: LedColorId) => {
    setLedColors((prev) => {
      const next: FiveLedColors = [...prev];
      next[ledIdx] = color;
      return next;
    });
  };

  const handleSelectProcedure = (id: ProcedureId) => {
    setSelectedProcId(id);
    if (playMode === 'sequence') {
      const targetIdx = steps.findIndex((s) => s.procedureId === id);
      setStepIndex(targetIdx >= 0 ? targetIdx : 0);
    } else {
      setStepIndex(0);
    }
  };

  /** Hardware push-button press on Pin 2: increments variable mode from 1 to 10 (wrapping to 1) */
  const handlePressModeButton = () => {
    const nextMode = activeMode >= 10 ? 1 : activeMode + 1;
    const nextProc = PROCEDURES[nextMode - 1] ?? PROCEDURES[0];
    setProcFilter('all');
    setPlayMode('single');
    setSelectedProcId(nextProc.id);
    setStepIndex(0);
    setIsPlaying(true);
  };

  const handleChangeFilter = (nextFilter: 'all' | 'digital' | 'pwm') => {
    setProcFilter(nextFilter);
    const matching =
      nextFilter === 'all'
        ? PROCEDURES
        : PROCEDURES.filter((p) => p.mode === nextFilter);
    if (!matching.some((p) => p.id === selectedProcId) && matching.length > 0) {
      setSelectedProcId(matching[0].id);
      setStepIndex(0);
    }
  };

  const handleChangePlayMode = (mode: 'single' | 'sequence') => {
    setPlayMode(mode);
    setStepIndex(0);
  };

  const handleStepForward = () => {
    setIsPlaying(false);
    setStepIndex((prev) => (steps.length > 0 ? (prev + 1) % steps.length : 0));
  };

  const handleReset = () => {
    setStepIndex(0);
  };

  const handleSelectStep = (idx: number) => {
    setIsPlaying(false);
    setStepIndex(idx);
  };

  const handleDownloadUbp = useCallback((content: string, filename: string) => {
    const blob = new Blob([content], { type: 'text/plain;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  }, []);

  const completeScriptText = useMemo(
    () =>
      buildLocalizedUbp(
        PROCEDURES,
        pins,
        buttonPin,
        activeMode,
        delayMs,
        cycles,
        board.name,
        t.scriptPanel.descComplete,
        t
      ),
    [pins, buttonPin, activeMode, delayMs, cycles, board.name, t]
  );

  const completeMicroBlocksUrl = useMemo(
    () => buildMicroBlocksUrl(completeScriptText),
    [completeScriptText]
  );

  const handleHeaderDownload = () => {
    handleDownloadUbp(completeScriptText, 'qliic_lab_5_leds_10_modes.ubp');
  };

  const navItems: Array<{ id: PageId; label: string }> = [
    { id: 'studio', label: gt.pageNav.studio },
    { id: 'wiring', label: gt.pageNav.wiring },
    { id: 'pedagogy', label: gt.pageNav.pedagogy },
  ];

  return (
    <div
      dir={localeMeta.dir}
      className="min-h-screen flex flex-col bg-[#F7F9FB] text-slate-900"
    >
      {/* Strict 3-Zone Top Bar Contract */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-xs border-b border-slate-200">
        <div className="max-w-[1360px] mx-auto px-6 h-16 flex items-center justify-between gap-6">
          <button
            type="button"
            onClick={() => handleNavigate('studio')}
            className="text-base sm:text-lg font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 truncate max-w-[230px] sm:max-w-none cursor-pointer"
            style={{ fontFamily: 'var(--font-display)' }}
          >
            QliiC Lab :: Jeu de lumières avec 5 LEDs
          </button>

          <nav
            aria-label="Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-slate-600"
          >
            {navItems.map((item) => {
              const isCurrent = activePage === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => handleNavigate(item.id)}
                  aria-current={isCurrent ? 'page' : undefined}
                  className={`py-1 transition-colors whitespace-nowrap shrink-0 cursor-pointer border-b-2 ${
                    isCurrent
                      ? 'text-blue-700 border-blue-700 font-semibold'
                      : 'text-slate-600 border-transparent hover:text-slate-900 hover:border-slate-300'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={handleHeaderDownload}
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-700 bg-white border border-slate-300 hover:bg-slate-50 rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <Download className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">{t.nav.downloadUbp}</span>
              <span className="sm:hidden">.ubp</span>
            </button>

            <a
              href={completeMicroBlocksUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-white bg-blue-700 hover:bg-blue-800 rounded-lg transition-colors whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span>{t.scriptPanel.openInMicroBlocks}</span>
            </a>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 max-w-[1360px] w-full mx-auto px-6 py-8 space-y-8">
        {/* Compact Page Navigation (tablet/mobile) + Hardware Summary + 6-Language Switcher */}
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div
            role="group"
            aria-label="Navigation"
            className="flex lg:hidden items-center p-1 bg-slate-200/70 rounded-lg"
          >
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNavigate(item.id)}
                className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  activePage === item.id
                    ? 'bg-white text-slate-900 shadow-xs'
                    : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                {item.label}
              </button>
            ))}
          </div>

          <div className="hidden lg:block text-xs text-slate-500">
            {board.name} · LEDs GPIO {pins.join(', ')} · BTN Pin {buttonPin} · mode = {activeMode}/10 · {delayMs} ms
          </div>

          {/* 6-Language Switcher (FR / EN / ES / PT / DE / AR) */}
          <div className="flex items-center gap-2 shrink-0">
            <Globe className="w-4 h-4 text-slate-500 shrink-0" aria-hidden="true" />
            <div
              role="group"
              aria-label={t.hero.languageLabel}
              className="inline-flex items-center p-1 bg-slate-200/70 rounded-lg"
            >
              {LOCALE_OPTIONS.map((opt) => (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setLocale(opt.id)}
                  aria-pressed={locale === opt.id}
                  title={opt.nativeLabel}
                  className={`px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    locale === opt.id
                      ? 'bg-white text-slate-900 shadow-xs'
                      : 'text-slate-600 hover:text-slate-900'
                  }`}
                >
                  {opt.id === 'ar' ? opt.nativeLabel : opt.shortLabel}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* PAGE 1: STUDIO & SIMULATEUR */}
        {activePage === 'studio' && (
          <div className="space-y-8">
            <section
              aria-labelledby="studio-hero-title"
              className="bg-white border border-slate-200 rounded-xl p-6 sm:p-7 space-y-5"
            >
              <div className="max-w-3xl">
                <p className="text-xs font-medium text-slate-500">{t.hero.kicker}</p>
                <h1
                  id="studio-hero-title"
                  className="text-2xl sm:text-3xl font-bold tracking-tight text-slate-900 mt-1 text-balance"
                >
                  {t.hero.title}
                </h1>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-5 border-t border-slate-100">
                <div className="space-y-1.5">
                  <h2 className="text-sm font-semibold text-slate-900">
                    01. {t.hero.intro.projectTitle}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.hero.intro.projectBody}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-sm font-semibold text-slate-900">
                    02. {t.hero.intro.wiringTitle}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.hero.intro.wiringBody}
                  </p>
                </div>

                <div className="space-y-1.5">
                  <h2 className="text-sm font-semibold text-slate-900">
                    03. {t.hero.intro.experimentTitle}
                  </h2>
                  <p className="text-sm text-slate-600 leading-relaxed">
                    {t.hero.intro.experimentBody}
                  </p>
                </div>
              </div>

              <div className="pt-4 border-t border-slate-100 flex flex-wrap items-center justify-between gap-4">
                <p className="text-sm font-medium text-blue-900 max-w-3xl leading-relaxed">
                  {t.hero.intro.motivation}
                </p>
                <button
                  type="button"
                  onClick={() => handleNavigate('wiring')}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-blue-700 hover:text-blue-900 transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-700"
                >
                  <span>{t.hero.intro.viewWiringLink}</span>
                  <ArrowRight className="w-3.5 h-3.5 rtl:rotate-180" aria-hidden="true" />
                </button>
              </div>
            </section>

            {/* Two-Zone Sandbox */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <BreadboardSimulator
                  board={board}
                  pins={pins}
                  buttonPin={buttonPin}
                  ledColors={ledColors}
                  activeMode={activeMode}
                  activeProcedure={activeProcedure}
                  steps={steps}
                  currentStepIndex={safeStepIndex}
                  isPlaying={isPlaying}
                  playMode={playMode}
                  delayMs={delayMs}
                  t={t}
                  onTogglePlay={() => setIsPlaying((p) => !p)}
                  onStepForward={handleStepForward}
                  onReset={handleReset}
                  onPressModeButton={handlePressModeButton}
                  onSelectStep={handleSelectStep}
                  onChangePlayMode={handleChangePlayMode}
                  onChangeDelay={setDelayMs}
                />
              </div>

              <aside
                id="procedures"
                aria-label={t.proceduresPanel.title}
                className="lg:col-span-5 bg-white border border-slate-200 rounded-xl overflow-hidden"
              >
                <div className="px-6 py-5 border-b border-slate-200 space-y-3">
                  <div>
                    <p className="text-xs font-medium text-slate-500">
                      {t.proceduresPanel.kicker}
                    </p>
                    <h2 className="text-lg font-bold text-slate-900 mt-0.5">
                      {t.proceduresPanel.title}
                    </h2>
                  </div>

                  <div
                    role="group"
                    aria-label={t.proceduresPanel.title}
                    className="grid grid-cols-3 gap-1 p-1 bg-slate-100 rounded-lg"
                  >
                    <button
                      type="button"
                      onClick={() => handleChangeFilter('all')}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        procFilter === 'all'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.proceduresPanel.filterAll}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChangeFilter('digital')}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        procFilter === 'digital'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.proceduresPanel.filterDigital}
                    </button>
                    <button
                      type="button"
                      onClick={() => handleChangeFilter('pwm')}
                      className={`px-2 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                        procFilter === 'pwm'
                          ? 'bg-white text-slate-900 shadow-xs'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {t.proceduresPanel.filterPwm}
                    </button>
                  </div>
                </div>

                <div className="divide-y divide-slate-100 max-h-[410px] overflow-y-auto">
                  {visibleProcedures.map((proc) => {
                    const isActive = activeProcedure.id === proc.id;
                    const copy = t.procedures[proc.id];
                    return (
                      <button
                        key={proc.id}
                        type="button"
                        onClick={() => handleSelectProcedure(proc.id)}
                        aria-pressed={isActive}
                        className={`w-full text-start px-6 py-3.5 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-blue-700 ${
                          isActive ? 'bg-blue-50/70' : 'hover:bg-slate-50'
                        }`}
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="min-w-0">
                            <span
                              className={`text-sm font-semibold block ${
                                isActive ? 'text-blue-800' : 'text-slate-900'
                              }`}
                            >
                              mode {proc.modeNumber} · {copy.title}
                            </span>
                            <p className="text-xs text-slate-500 mt-0.5">
                              <span className="font-mono text-slate-600" dir="ltr">
                                {proc.ubpName}
                              </span>
                              <span aria-hidden="true"> · </span>
                              <span>{copy.rhythmLabel}</span>
                            </p>
                          </div>

                          {/* 5-LED Pattern Preview Matrix */}
                          <div
                            className="flex items-center gap-1 pt-0.5 shrink-0"
                            aria-hidden="true"
                            dir="ltr"
                          >
                            {proc.patternPreview.slice(0, 5).map((frame, fIdx) => (
                              <div key={fIdx} className="flex flex-col gap-0.5">
                                {frame.map((level, lIdx) => {
                                  const colId = ledColors[lIdx];
                                  const isWhite = colId === 'white';
                                  return (
                                    <span
                                      key={lIdx}
                                      className="w-1.5 h-1.5 rounded-full"
                                      style={{
                                        backgroundColor:
                                          level > 0
                                            ? isWhite
                                              ? '#60A5FA'
                                              : LED_COLORS[colId].onFill
                                            : '#E2E8F0',
                                        opacity: level > 0 ? 0.28 + level * 0.72 : 1,
                                      }}
                                    />
                                  );
                                })}
                              </div>
                            ))}
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 mt-1.5 leading-relaxed">
                          {copy.summary}
                        </p>
                      </button>
                    );
                  })}
                </div>

                {/* Hardware & Pin Configuration (5 LEDs + Pin 2 Button in symmetric 3x2 grid) */}
                <div className="px-6 py-5 border-t border-slate-200 bg-[#F8FAFC] space-y-5">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <h3 className="text-sm font-semibold text-slate-900">
                        {t.proceduresPanel.hwTitle} ({board.shortName})
                      </h3>
                      <p className="text-xs text-slate-500 mt-0.5">
                        {t.proceduresPanel.hwSubtitle(
                          board.pinRange[0],
                          board.pinRange[1],
                          board.voltage
                        )}
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleResetPins}
                      className="text-xs font-medium text-blue-700 hover:text-blue-900 underline underline-offset-2 whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {t.proceduresPanel.defaultPinsBtn(board.defaultPins.join(','))}
                    </button>
                  </div>

                  <div
                    role="group"
                    aria-label={t.proceduresPanel.hwTitle}
                    className="flex flex-wrap items-center gap-1 p-1 bg-slate-200/70 rounded-lg"
                    dir="ltr"
                  >
                    {BOARD_PRESETS.map((preset) => (
                      <button
                        key={preset.id}
                        type="button"
                        onClick={() => handleSelectBoard(preset.id)}
                        className={`flex-1 px-2.5 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap cursor-pointer ${
                          boardId === preset.id
                            ? 'bg-white text-slate-900 shadow-xs'
                            : 'text-slate-600 hover:text-slate-900'
                        }`}
                      >
                        {preset.shortName}
                      </button>
                    ))}
                  </div>

                  {/* Symmetric 3x2 Grid: 5 LEDs + 1 Push Button Pin */}
                  <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                    {([0, 1, 2, 3, 4] as const).map((idx) => (
                      <div key={idx} className="space-y-1.5">
                        <label
                          htmlFor={`pin-input-${idx}`}
                          className="block text-xs font-medium text-slate-700"
                        >
                          {t.proceduresPanel.ledPinLabel(idx + 1)}
                        </label>
                        <input
                          id={`pin-input-${idx}`}
                          type="number"
                          min={board.pinRange[0]}
                          max={board.pinRange[1]}
                          value={pins[idx]}
                          onChange={(e) => handlePinChange(idx, e.target.value)}
                          dir="ltr"
                          className="w-full px-2.5 py-1.5 text-sm font-mono bg-white border border-slate-300 rounded-md text-slate-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                        />
                        <select
                          aria-label={`LED ${idx + 1}`}
                          value={ledColors[idx]}
                          onChange={(e) => handleColorChange(idx, e.target.value as LedColorId)}
                          className="w-full px-2 py-1 text-xs bg-white border border-slate-300 rounded-md text-slate-700 focus:outline-none focus:ring-2 focus:ring-blue-600"
                        >
                          {LED_COLOR_LIST.map((col) => (
                            <option key={col.id} value={col.id}>
                              {t.ledColors[col.id]}
                            </option>
                          ))}
                        </select>
                      </div>
                    ))}

                    {/* 6th cell: Push Button Pin (mode 1..10) */}
                    <div className="space-y-1.5">
                      <label
                        htmlFor="button-pin-input"
                        className="block text-xs font-semibold text-blue-800"
                      >
                        {t.proceduresPanel.buttonPinLabel}
                      </label>
                      <input
                        id="button-pin-input"
                        type="number"
                        min={board.pinRange[0]}
                        max={board.pinRange[1]}
                        value={buttonPin}
                        onChange={(e) => handleButtonPinChange(e.target.value)}
                        dir="ltr"
                        className="w-full px-2.5 py-1.5 text-sm font-mono bg-blue-50/70 border border-blue-300 rounded-md text-blue-900 focus:outline-none focus:ring-2 focus:ring-blue-600 focus:border-blue-600"
                      />
                      <p className="text-[11px] font-mono text-blue-700 leading-tight pt-0.5">
                        mode : 1 → 10
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-1">
                    <label
                      htmlFor="cycles-slider"
                      className="text-xs font-medium text-slate-700 whitespace-nowrap"
                    >
                      {t.proceduresPanel.cyclesLabel}{' '}
                      <span className="font-mono font-semibold text-slate-900">
                        {cycles}{' '}
                        {cycles > 1
                          ? t.proceduresPanel.cyclePlural
                          : t.proceduresPanel.cycleSingular}
                      </span>
                    </label>
                    <input
                      id="cycles-slider"
                      type="range"
                      min={1}
                      max={5}
                      step={1}
                      value={cycles}
                      onChange={(e) => {
                        setCycles(Number(e.target.value));
                        setStepIndex(0);
                      }}
                      className="lab-slider w-36"
                    />
                  </div>
                </div>
              </aside>
            </div>

            {/* Visual MicroBlocks + Native .ubp Script */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
              <MicroBlocksVisual
                pins={pins}
                buttonPin={buttonPin}
                activeMode={activeMode}
                delayMs={delayMs}
                cycles={cycles}
                activeProcedure={activeProcedure}
                activeBlockKey={currentStep?.blockKey ?? ''}
                isPlaying={isPlaying}
                t={t}
                onSelectProcedure={handleSelectProcedure}
              />

              <ScriptCodePanel
                boardName={board.name}
                pins={pins}
                buttonPin={buttonPin}
                activeMode={activeMode}
                delayMs={delayMs}
                cycles={cycles}
                activeProcedure={activeProcedure}
                t={t}
                onDownloadUbp={handleDownloadUbp}
              />
            </div>
          </div>
        )}

        {/* PAGE 2: MONTAGE (5 LEDs + Pin 2 Button · White/Black Dupont Wires) */}
        {activePage === 'wiring' && (
          <WiringGuidePage
            board={board}
            boardId={boardId}
            pins={pins}
            buttonPin={buttonPin}
            ledColors={ledColors}
            microblocksUrl={completeMicroBlocksUrl}
            t={t}
            gt={gt}
            onSelectBoard={handleSelectBoard}
            onGoToStudio={() => handleNavigate('studio')}
          />
        )}

        {/* PAGE 3: GUIDE PÉDAGOGIQUE */}
        {activePage === 'pedagogy' && (
          <PedagogicalGuidePage
            gt={gt}
            onOpenProcedureInStudio={handleOpenProcedureFromGuide}
          />
        )}
      </main>

      {/* Quiet Footer */}
      <footer className="border-t border-slate-200 bg-white mt-12">
        <div className="max-w-[1360px] mx-auto px-6 py-5 flex flex-wrap items-center justify-between gap-4 text-xs text-slate-500">
          <span>{t.footer.left}</span>
          <span>{t.footer.right}</span>
        </div>
      </footer>
    </div>
  );
}
