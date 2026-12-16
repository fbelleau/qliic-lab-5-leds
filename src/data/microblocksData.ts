export type ProcedureId =
  | 'chenillard'
  | 'allerRetour'
  | 'extremsCentre'
  | 'compteurBinaire'
  | 'doubleFlash'
  | 'respirationAlternee'
  | 'fonduEnchaine'
  | 'vagueLumineuse'
  | 'battementCardiaque'
  | 'cometeTrainee';

export type ProcedureMode = 'digital' | 'pwm';

export type BoardId = 'esp32' | 'pico' | 'microbit';

export type LedColorId = 'red' | 'amber' | 'emerald' | 'blue' | 'white';

export type FivePins = [number, number, number, number, number];
export type FiveLedColors = [LedColorId, LedColorId, LedColorId, LedColorId, LedColorId];
export type FiveLedLevels = [number, number, number, number, number];

export interface LedColorSpec {
  id: LedColorId;
  label: string;
  onFill: string;
  onStroke: string;
  glowColor: string;
  glowRgba: string;
  offFill: string;
  offStroke: string;
  wireColor: string;
  textClass: string;
}

export interface BoardPreset {
  id: BoardId;
  name: string;
  shortName: string;
  defaultPins: FivePins;
  defaultButtonPin: number;
  voltage: string;
  gndLabel: string;
  pinRange: [number, number];
}

export interface SimulationStep {
  index: number;
  procedureId: ProcedureId;
  mode: ProcedureMode;
  /** PWM intensity 0..1023 for each of the 5 LEDs (0 = OFF, 1023 = 100% HIGH) */
  leds: FiveLedLevels;
  durationMs: number;
  label: string;
  codeHint: string;
  blockKey: string;
}

export type MicroBlockSegment =
  | { type: 'text'; value: string }
  | { type: 'input'; value: string }
  | { type: 'var'; value: string }
  | { type: 'bool'; value: boolean }
  | { type: 'expr'; value: string }
  | { type: 'pinRead'; pin: string; pullup: boolean }
  | { type: 'notPinRead'; pin: string; pullup: boolean };

export interface MicroBlockLine {
  key: string;
  category: 'controlHat' | 'customHat' | 'control' | 'pins' | 'variables' | 'custom';
  segments: MicroBlockSegment[];
  children?: MicroBlockLine[];
}

export interface ProcedureDefinition {
  id: ProcedureId;
  mode: ProcedureMode;
  modeNumber: number;
  number: string;
  ubpName: string;
  title: string;
  shortTitle: string;
  rhythmLabel: string;
  summary: string;
  pedagogicalNote: string;
  /** 0..1 normalized brightness preview matrix (5 LEDs per column) for the selector card */
  patternPreview: Array<FiveLedLevels>;
  buildSteps: (delayMs: number, cycles: number, pins: FivePins) => SimulationStep[];
  buildBlocks: (pins: FivePins, delayMs: number, cycles: number) => MicroBlockLine;
  buildUbpSpec: (delayMs: number, cycles: number) => string;
  buildUbpBody: () => string;
}

export const PWM_MAX = 1023;
export const DEFAULT_BUTTON_PIN = 13;

export const LED_COLORS: Record<LedColorId, LedColorSpec> = {
  red: {
    id: 'red',
    label: 'Rouge',
    onFill: '#EF4444',
    onStroke: '#B91C1C',
    glowColor: '#EF4444',
    glowRgba: 'rgba(239, 68, 68, 0.55)',
    offFill: '#FCA5A5',
    offStroke: '#991B1B',
    wireColor: '#DC2626',
    textClass: 'text-red-700',
  },
  amber: {
    id: 'amber',
    label: 'Jaune',
    onFill: '#F59E0B',
    onStroke: '#B45309',
    glowColor: '#F59E0B',
    glowRgba: 'rgba(245, 158, 11, 0.55)',
    offFill: '#FDE68A',
    offStroke: '#92400E',
    wireColor: '#D97706',
    textClass: 'text-amber-700',
  },
  emerald: {
    id: 'emerald',
    label: 'Verte',
    onFill: '#10B981',
    onStroke: '#047857',
    glowColor: '#10B981',
    glowRgba: 'rgba(16, 185, 129, 0.52)',
    offFill: '#A7F3D0',
    offStroke: '#065F46',
    wireColor: '#059669',
    textClass: 'text-emerald-700',
  },
  blue: {
    id: 'blue',
    label: 'Bleue',
    onFill: '#2563EB',
    onStroke: '#1D4ED8',
    glowColor: '#3B82F6',
    glowRgba: 'rgba(37, 99, 235, 0.52)',
    offFill: '#BFDBFE',
    offStroke: '#1E3A8A',
    wireColor: '#2563EB',
    textClass: 'text-blue-700',
  },
  white: {
    id: 'white',
    label: 'Blanche',
    onFill: '#FFFFFF',
    onStroke: '#475569',
    glowColor: '#93C5FD',
    glowRgba: 'rgba(147, 197, 253, 0.65)',
    offFill: '#E2E8F0',
    offStroke: '#64748B',
    wireColor: '#64748B',
    textClass: 'text-slate-700',
  },
};

export const LED_COLOR_LIST: LedColorSpec[] = [
  LED_COLORS.red,
  LED_COLORS.amber,
  LED_COLORS.emerald,
  LED_COLORS.blue,
  LED_COLORS.white,
];

export const BOARD_PRESETS: BoardPreset[] = [
  {
    id: 'esp32',
    name: 'ESP32 DevKit',
    shortName: 'ESP32',
    defaultPins: [12, 14, 27, 33, 32],
    defaultButtonPin: 13,
    voltage: '3,3 V',
    gndLabel: 'GND',
    pinRange: [0, 33],
  },
  {
    id: 'pico',
    name: 'Raspberry PI Pico',
    shortName: 'Raspberry PI Pico',
    defaultPins: [13, 12, 14, 15, 16],
    defaultButtonPin: 2,
    voltage: '3,3 V',
    gndLabel: 'GND',
    pinRange: [0, 28],
  },
  {
    id: 'microbit',
    name: 'BBC micro:bit v2',
    shortName: 'micro:bit',
    defaultPins: [0, 1, 2, 8, 12],
    defaultButtonPin: 5,
    voltage: '3,3 V',
    gndLabel: 'GND',
    pinRange: [0, 16],
  },
];

function clampPwm(value: number): number {
  return Math.max(0, Math.min(PWM_MAX, Math.round(value)));
}

/** Triangle wave helper matching MicroBlocks integer math (phase 0..11 -> 0..1023) */
function triangleWave12(phase: number): number {
  const p = ((phase % 12) + 12) % 12;
  const level = p <= 6 ? p : 12 - p;
  return clampPwm(level * 170);
}

function makeFive(idx: number, val: number): FiveLedLevels {
  const arr: FiveLedLevels = [0, 0, 0, 0, 0];
  arr[idx] = val;
  return arr;
}

export const PROCEDURES: ProcedureDefinition[] = [
  // =========================================================================
  // 5 PROCÉDURES NUMÉRIQUES (TOUT OU RIEN : digitalWriteOp)
  // =========================================================================
  {
    id: 'chenillard',
    mode: 'digital',
    modeNumber: 1,
    number: '01',
    ubpName: 'chenillard',
    title: 'Chenillard séquentiel',
    shortTitle: 'Chenillard',
    rhythmLabel: 'Numérique · 5 temps',
    summary:
      'Allume les 5 LEDs à tour de rôle de gauche à droite (1 → 2 → 3 → 4 → 5) en garantissant qu’une seule LED brille à chaque instant.',
    pedagogicalNote:
      'Idéal pour découvrir la boucle for sur une liste de 5 broches : chaque sortie passe à HIGH puis repasse à LOW avant la suivante.',
    patternPreview: [
      [1, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const steps: SimulationStep[] = [];
      let idx = 0;
      for (let c = 0; c < cycles; c++) {
        for (let led = 0; led < 5; led++) {
          steps.push({
            index: idx++,
            procedureId: 'chenillard',
            mode: 'digital',
            leds: makeFive(led, PWM_MAX),
            durationMs: delayMs,
            label: `LED ${led + 1} allumée (cycle ${c + 1}/${cycles})`,
            codeHint: `digitalWriteOp ${pins[led]} true`,
            blockKey: `ch-led${led + 1}`,
          });
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'ch-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir chenillard' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'ch-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [0, 1, 2, 3, 4].map((i) => ({
            key: `ch-led${i + 1}`,
            category: 'pins' as const,
            segments: [
              { type: 'text' as const, value: 'broche' },
              { type: 'input' as const, value: `pin${i + 1}` },
              { type: 'text' as const, value: '→' },
              { type: 'bool' as const, value: true },
              { type: 'text' as const, value: '· attendre délai ·' },
              { type: 'bool' as const, value: false },
            ],
          })),
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'chenillard' 'mode 1 : chenillard délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to chenillard delai cycles {
  repeat cycles {
    eteindreToutes
    for broche (makeList pin1 pin2 pin3 pin4 pin5) {
      digitalWriteOp broche true
      waitMillis delai
      digitalWriteOp broche false
    }
  }
}`,
  },
  {
    id: 'allerRetour',
    mode: 'digital',
    modeNumber: 2,
    number: '02',
    ubpName: 'allerRetour',
    title: 'Aller-retour pendulaire',
    shortTitle: 'Aller-retour',
    rhythmLabel: 'Numérique · 8 temps',
    summary:
      'Crée un mouvement de va-et-vient fluide sur les 5 LEDs (1 → 2 → 3 → 4 → 5 → 4 → 3 → 2) sans double allumage aux extrémités.',
    pedagogicalNote:
      'En omettant la répétition de la LED 1 en fin de boucle, la transition d’un cycle au suivant reste parfaitement régulière.',
    patternPreview: [
      [1, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const order = [0, 1, 2, 3, 4, 3, 2, 1];
      const steps: SimulationStep[] = [];
      let idx = 0;
      for (let c = 0; c < cycles; c++) {
        order.forEach((led, pos) => {
          const dir = pos <= 4 ? 'Aller' : 'Retour';
          steps.push({
            index: idx++,
            procedureId: 'allerRetour',
            mode: 'digital',
            leds: makeFive(led, PWM_MAX),
            durationMs: delayMs,
            label: `${dir} : LED ${led + 1} (cycle ${c + 1}/${cycles})`,
            codeHint: `digitalWriteOp ${pins[led]} true`,
            blockKey: pos <= 4 ? 'ar-aller' : 'ar-retour',
          });
        });
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'ar-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir allerRetour' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'ar-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [
            {
              key: 'ar-aller',
              category: 'pins',
              segments: [
                { type: 'text', value: 'aller :' },
                { type: 'expr', value: 'pin1 → pin2 → pin3 → pin4 → pin5' },
                { type: 'text', value: '· attendre délai' },
              ],
            },
            {
              key: 'ar-retour',
              category: 'pins',
              segments: [
                { type: 'text', value: 'retour :' },
                { type: 'expr', value: 'pin4 → pin3 → pin2' },
                { type: 'text', value: '· attendre délai' },
              ],
            },
          ],
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'allerRetour' 'mode 2 : aller-retour délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to allerRetour delai cycles {
  repeat cycles {
    eteindreToutes
    for broche (makeList pin1 pin2 pin3 pin4 pin5 pin4 pin3 pin2) {
      digitalWriteOp broche true
      waitMillis delai
      digitalWriteOp broche false
    }
  }
}`,
  },
  {
    id: 'extremsCentre',
    mode: 'digital',
    modeNumber: 3,
    number: '03',
    ubpName: 'extremsCentre',
    title: 'Extrémités et centre',
    shortTitle: 'Extrémités / Centre',
    rhythmLabel: 'Numérique · 4 temps symétriques',
    summary:
      'Fait converger puis repartir la lumière en miroir des extrémités vers le centre : (1 & 5) → (2 & 4) → (3) → (2 & 4).',
    pedagogicalNote:
      'Montre comment piloter simultanément des paires symétriques de sorties numériques dans le même pas d’horloge.',
    patternPreview: [
      [1, 0, 0, 0, 1],
      [0, 1, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 1, 0],
      [1, 0, 0, 0, 1],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const steps: SimulationStep[] = [];
      let idx = 0;
      for (let c = 0; c < cycles; c++) {
        steps.push({
          index: idx++,
          procedureId: 'extremsCentre',
          mode: 'digital',
          leds: [PWM_MAX, 0, 0, 0, PWM_MAX],
          durationMs: delayMs,
          label: `Extrémités 1 & 5 allumées (cycle ${c + 1}/${cycles})`,
          codeHint: `pins ${pins[0]}, ${pins[4]} = true`,
          blockKey: 'ec-outer',
        });
        steps.push({
          index: idx++,
          procedureId: 'extremsCentre',
          mode: 'digital',
          leds: [0, PWM_MAX, 0, PWM_MAX, 0],
          durationMs: delayMs,
          label: `Intermédiaires 2 & 4 allumées (cycle ${c + 1}/${cycles})`,
          codeHint: `pins ${pins[1]}, ${pins[3]} = true`,
          blockKey: 'ec-mid',
        });
        steps.push({
          index: idx++,
          procedureId: 'extremsCentre',
          mode: 'digital',
          leds: [0, 0, PWM_MAX, 0, 0],
          durationMs: delayMs,
          label: `Centre 3 allumé (cycle ${c + 1}/${cycles})`,
          codeHint: `pin ${pins[2]} = true`,
          blockKey: 'ec-center',
        });
        steps.push({
          index: idx++,
          procedureId: 'extremsCentre',
          mode: 'digital',
          leds: [0, PWM_MAX, 0, PWM_MAX, 0],
          durationMs: delayMs,
          label: `Ouverture 2 & 4 allumées (cycle ${c + 1}/${cycles})`,
          codeHint: `pins ${pins[1]}, ${pins[3]} = true`,
          blockKey: 'ec-mid2',
        });
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'ec-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir extremsCentre' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'ec-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [
            {
              key: 'ec-outer',
              category: 'pins',
              segments: [
                { type: 'text', value: 'extrémités pin1 & pin5 →' },
                { type: 'bool', value: true },
                { type: 'text', value: '· attendre délai' },
              ],
            },
            {
              key: 'ec-mid',
              category: 'pins',
              segments: [
                { type: 'text', value: 'paire pin2 & pin4 →' },
                { type: 'bool', value: true },
                { type: 'text', value: '· attendre délai' },
              ],
            },
            {
              key: 'ec-center',
              category: 'pins',
              segments: [
                { type: 'text', value: 'centre pin3 →' },
                { type: 'bool', value: true },
                { type: 'text', value: '· attendre délai' },
              ],
            },
            {
              key: 'ec-mid2',
              category: 'pins',
              segments: [
                { type: 'text', value: 'ouverture pin2 & pin4 →' },
                { type: 'bool', value: true },
                { type: 'text', value: '· attendre délai' },
              ],
            },
          ],
        },
        {
          key: 'ec-off',
          category: 'custom',
          segments: [{ type: 'text', value: 'eteindreToutes' }],
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'extremsCentre' 'mode 3 : extrémités et centre délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to extremsCentre delai cycles {
  repeat cycles {
    eteindreToutes
    digitalWriteOp pin1 true
    digitalWriteOp pin5 true
    waitMillis delai
    eteindreToutes
    digitalWriteOp pin2 true
    digitalWriteOp pin4 true
    waitMillis delai
    eteindreToutes
    digitalWriteOp pin3 true
    waitMillis delai
    eteindreToutes
    digitalWriteOp pin2 true
    digitalWriteOp pin4 true
    waitMillis delai
  }
  eteindreToutes
}`,
  },
  {
    id: 'compteurBinaire',
    mode: 'digital',
    modeNumber: 4,
    number: '04',
    ubpName: 'compteurBinaire',
    title: 'Compteur binaire 5 bits',
    shortTitle: 'Compteur binaire',
    rhythmLabel: 'Numérique · 31 états (00001→11111)',
    summary:
      'Utilise les 5 LEDs pour compter en binaire de 1 à 31 grâce aux opérateurs division entière et modulo dans MicroBlocks.',
    pedagogicalNote:
      'Relie l’électronique à l’informatique : les 5 LEDs portent les puissances de 2 (16, 8, 4, 2 et 1).',
    patternPreview: [
      [0, 0, 0, 0, 1],
      [0, 0, 0, 1, 0],
      [0, 0, 1, 0, 0],
      [0, 1, 0, 1, 0],
      [1, 1, 1, 1, 1],
    ],
    buildSteps: (delayMs, cycles) => {
      const steps: SimulationStep[] = [];
      let idx = 0;
      for (let c = 0; c < cycles; c++) {
        for (let n = 1; n <= 31; n++) {
          const b4 = Math.floor(n / 16) % 2 === 1;
          const b3 = Math.floor(n / 8) % 2 === 1;
          const b2 = Math.floor(n / 4) % 2 === 1;
          const b1 = Math.floor(n / 2) % 2 === 1;
          const b0 = n % 2 === 1;
          const bin = `${b4 ? 1 : 0}${b3 ? 1 : 0}${b2 ? 1 : 0}${b1 ? 1 : 0}${b0 ? 1 : 0}`;
          steps.push({
            index: idx++,
            procedureId: 'compteurBinaire',
            mode: 'digital',
            leds: [
              b4 ? PWM_MAX : 0,
              b3 ? PWM_MAX : 0,
              b2 ? PWM_MAX : 0,
              b1 ? PWM_MAX : 0,
              b0 ? PWM_MAX : 0,
            ],
            durationMs: delayMs,
            label: `Valeur ${n} → binaire ${bin} (cycle ${c + 1}/${cycles})`,
            codeHint: `n = ${n} → (${bin}₂)`,
            blockKey: 'cb-write',
          });
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'cb-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir compteurBinaire' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'cb-repeat-cycles',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [
            {
              key: 'cb-local',
              category: 'variables',
              segments: [
                { type: 'text', value: 'initialiser variable locale' },
                { type: 'input', value: 'n' },
                { type: 'text', value: 'à' },
                { type: 'input', value: '1' },
              ],
            },
            {
              key: 'cb-repeat-31',
              category: 'control',
              segments: [
                { type: 'text', value: 'répéter' },
                { type: 'input', value: '31' },
                { type: 'text', value: 'fois' },
              ],
              children: [
                {
                  key: 'cb-write',
                  category: 'pins',
                  segments: [
                    { type: 'text', value: 'pin1..pin5 =' },
                    { type: 'expr', value: 'bits 16 · 8 · 4 · 2 · 1 de n' },
                  ],
                },
                {
                  key: 'cb-wait',
                  category: 'control',
                  segments: [
                    { type: 'text', value: 'attendre' },
                    { type: 'input', value: 'délai' },
                    { type: 'text', value: 'ms · ajouter 1 à n' },
                  ],
                },
              ],
            },
          ],
        },
        {
          key: 'cb-off',
          category: 'custom',
          segments: [{ type: 'text', value: 'eteindreToutes' }],
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'compteurBinaire' 'mode 4 : compteur binaire 5 bits délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to compteurBinaire delai cycles {
  repeat cycles {
    local 'n' 1
    repeat 31 {
      digitalWriteOp pin1 (((n / 16) % 2) == 1)
      digitalWriteOp pin2 (((n / 8) % 2) == 1)
      digitalWriteOp pin3 (((n / 4) % 2) == 1)
      digitalWriteOp pin4 (((n / 2) % 2) == 1)
      digitalWriteOp pin5 ((n % 2) == 1)
      waitMillis delai
      n += 1
    }
  }
  eteindreToutes
}`,
  },
  {
    id: 'doubleFlash',
    mode: 'digital',
    modeNumber: 5,
    number: '05',
    ubpName: 'doubleFlash',
    title: 'Double flash alterné',
    shortTitle: 'Double flash',
    rhythmLabel: 'Numérique · 2 impulsions/LED',
    summary:
      'Émet deux flashs brefs successifs sur chacune des 5 LEDs l’une après l’autre (1 → 2 → 3 → 4 → 5) à cadence doublée.',
    pedagogicalNote:
      'Exploite une boucle for imbriquée avec repeat 2 et un demi-délai (délai / 2) pour rythmer les 5 sorties.',
    patternPreview: [
      [1, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0],
      [0, 0, 0, 1, 0],
      [0, 0, 0, 0, 1],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const half = Math.max(50, Math.round(delayMs / 2));
      const steps: SimulationStep[] = [];
      let idx = 0;
      for (let c = 0; c < cycles; c++) {
        for (let led = 0; led < 5; led++) {
          for (let f = 1; f <= 2; f++) {
            steps.push({
              index: idx++,
              procedureId: 'doubleFlash',
              mode: 'digital',
              leds: makeFive(led, PWM_MAX),
              durationMs: half,
              label: `LED ${led + 1} · Flash ${f}/2 (cycle ${c + 1}/${cycles})`,
              codeHint: `digitalWriteOp ${pins[led]} true (${half} ms)`,
              blockKey: `df-led${led + 1}`,
            });
            steps.push({
              index: idx++,
              procedureId: 'doubleFlash',
              mode: 'digital',
              leds: [0, 0, 0, 0, 0],
              durationMs: half,
              label: `LED ${led + 1} · Pause inter-flash`,
              codeHint: `digitalWriteOp ${pins[led]} false (${half} ms)`,
              blockKey: `df-led${led + 1}`,
            });
          }
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'df-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir doubleFlash' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'df-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [0, 1, 2, 3, 4].map((i) => ({
            key: `df-led${i + 1}`,
            category: 'pins' as const,
            segments: [
              { type: 'text' as const, value: `répéter 2 fois : pin${i + 1} →` },
              { type: 'bool' as const, value: true },
              { type: 'text' as const, value: '· attendre' },
              { type: 'expr' as const, value: 'délai / 2' },
              { type: 'text' as const, value: '·' },
              { type: 'bool' as const, value: false },
            ],
          })),
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'doubleFlash' 'mode 5 : double flash délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to doubleFlash delai cycles {
  repeat cycles {
    eteindreToutes
    for broche (makeList pin1 pin2 pin3 pin4 pin5) {
      repeat 2 {
        digitalWriteOp broche true
        waitMillis (delai / 2)
        digitalWriteOp broche false
        waitMillis (delai / 2)
      }
    }
  }
}`,
  },

  // =========================================================================
  // 5 PROCÉDURES PWM (VARIATION D'INTENSITÉ 0..1023 : analogWriteOp)
  // =========================================================================
  {
    id: 'respirationAlternee',
    mode: 'pwm',
    modeNumber: 6,
    number: '06',
    ubpName: 'respirationAlternee',
    title: 'Respiration alternée (PWM)',
    shortTitle: 'Respiration PWM',
    rhythmLabel: 'PWM 0→1023 · rampe douce',
    summary:
      'Fait monter puis redescendre progressivement l’intensité lumineuse de chacune des 5 LEDs l’une après l’autre via analogWriteOp.',
    pedagogicalNote:
      'Introduit la modulation PWM 10 bits (0 à 1023) en factorisant la rampe montante et descendante dans une boucle sur les 5 broches.',
    patternPreview: [
      [0.95, 0, 0, 0, 0],
      [0, 0.95, 0, 0, 0],
      [0, 0, 0.95, 0, 0],
      [0, 0, 0, 0.95, 0],
      [0, 0, 0, 0, 0.95],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const stepMs = Math.max(22, Math.round(delayMs / 5));
      const ramp = [128, 384, 640, 896, 1023, 768, 512, 256, 0];
      const steps: SimulationStep[] = [];
      let idx = 0;

      for (let c = 0; c < cycles; c++) {
        for (let led = 0; led < 5; led++) {
          for (const val of ramp) {
            const pct = Math.round((val / PWM_MAX) * 100);
            steps.push({
              index: idx++,
              procedureId: 'respirationAlternee',
              mode: 'pwm',
              leds: makeFive(led, val),
              durationMs: stepMs,
              label: `LED ${led + 1} · PWM ${val} (${pct} %)`,
              codeHint: `analogWriteOp ${pins[led]} ${val}`,
              blockKey: `ra-led${led + 1}`,
            });
          }
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'ra-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir respirationAlternee' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'ra-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [0, 1, 2, 3, 4].map((i) => ({
            key: `ra-led${i + 1}`,
            category: 'pins' as const,
            segments: [
              { type: 'text' as const, value: `PWM pin${i + 1} : rampe` },
              { type: 'expr' as const, value: '0 → 1023 → 0' },
              { type: 'text' as const, value: 'pas 128 · attendre délai / 8' },
            ],
          })),
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'respirationAlternee' 'mode 6 : respiration PWM délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to respirationAlternee delai cycles {
  local 'pas' (delai / 8)
  repeat cycles {
    eteindreToutes
    for broche (makeList pin1 pin2 pin3 pin4 pin5) {
      local 'v' 0
      repeat 8 {
        v += 128
        if (v > 1023) { v = 1023 }
        analogWriteOp broche v
        waitMillis pas
      }
      repeat 8 {
        v += -128
        if (v < 0) { v = 0 }
        analogWriteOp broche v
        waitMillis pas
      }
    }
  }
}`,
  },
  {
    id: 'fonduEnchaine',
    mode: 'pwm',
    modeNumber: 7,
    number: '07',
    ubpName: 'fonduEnchaine',
    title: 'Fondu enchaîné (Crossfade)',
    shortTitle: 'Fondu enchaîné',
    rhythmLabel: 'PWM · transition croisée 5 LEDs',
    summary:
      'Transfère la lumière en continu d’une LED à la suivante (1 → 2 → 3 → 4 → 5 → 1) : l’une baisse (1023 → 0) pendant que la suivante monte (0 → 1023).',
    pedagogicalNote:
      'Illustre la complémentarité arithmétique (1023 - v) et v : la somme des intensités reste constante tout au long de la chaîne.',
    patternPreview: [
      [1, 0, 0, 0, 0],
      [0.4, 0.6, 0, 0, 0],
      [0, 0.4, 0.6, 0, 0],
      [0, 0, 0.4, 0.6, 0],
      [0, 0, 0, 0.4, 0.6],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const stepMs = Math.max(24, Math.round(delayMs / 5));
      const levels = [0, 170, 341, 512, 682, 853, 1023];
      const pairs: Array<[number, number, string]> = [
        [0, 1, 'fe-12'],
        [1, 2, 'fe-23'],
        [2, 3, 'fe-34'],
        [3, 4, 'fe-45'],
        [4, 0, 'fe-51'],
      ];
      const steps: SimulationStep[] = [];
      let idx = 0;

      for (let c = 0; c < cycles; c++) {
        for (const [from, to, key] of pairs) {
          for (const v of levels) {
            const down = PWM_MAX - v;
            const leds: FiveLedLevels = [0, 0, 0, 0, 0];
            leds[from] = down;
            leds[to] = v;
            steps.push({
              index: idx++,
              procedureId: 'fonduEnchaine',
              mode: 'pwm',
              leds,
              durationMs: stepMs,
              label: `Fondu LED ${from + 1} (${Math.round((down / PWM_MAX) * 100)} %) → LED ${to + 1} (${Math.round((v / PWM_MAX) * 100)} %)`,
              codeHint: `analogWriteOp ${pins[from]} ${down} · ${pins[to]} ${v}`,
              blockKey: key,
            });
          }
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'fe-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir fonduEnchaine' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'fe-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [
            {
              key: 'fe-12',
              category: 'pins',
              segments: [
                { type: 'text', value: 'fondu pin1 → pin2 :' },
                { type: 'expr', value: '(1023 - v) / v' },
              ],
            },
            {
              key: 'fe-23',
              category: 'pins',
              segments: [
                { type: 'text', value: 'fondu pin2 → pin3 :' },
                { type: 'expr', value: '(1023 - v) / v' },
              ],
            },
            {
              key: 'fe-34',
              category: 'pins',
              segments: [
                { type: 'text', value: 'fondu pin3 → pin4 :' },
                { type: 'expr', value: '(1023 - v) / v' },
              ],
            },
            {
              key: 'fe-45',
              category: 'pins',
              segments: [
                { type: 'text', value: 'fondu pin4 → pin5 :' },
                { type: 'expr', value: '(1023 - v) / v' },
              ],
            },
            {
              key: 'fe-51',
              category: 'pins',
              segments: [
                { type: 'text', value: 'fondu pin5 → pin1 :' },
                { type: 'expr', value: '(1023 - v) / v' },
              ],
            },
          ],
        },
        {
          key: 'fe-off',
          category: 'custom',
          segments: [{ type: 'text', value: 'eteindreToutes' }],
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'fonduEnchaine' 'mode 7 : fondu enchaîné PWM délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to fonduEnchaine delai cycles {
  local 'pas' (delai / 8)
  local 'liste' (makeList pin1 pin2 pin3 pin4 pin5)
  repeat cycles {
    eteindreToutes
    for i 5 {
      local 'courante' (at i liste)
      local 'suivante' (at ((i % 5) + 1) liste)
      local 'v' 0
      repeat 8 {
        analogWriteOp courante (1023 - v)
        analogWriteOp suivante v
        waitMillis pas
        v += 128
        if (v > 1023) { v = 1023 }
      }
      analogWriteOp courante 0
    }
  }
  eteindreToutes
}`,
  },
  {
    id: 'vagueLumineuse',
    mode: 'pwm',
    modeNumber: 8,
    number: '08',
    ubpName: 'vagueLumineuse',
    title: 'Vague lumineuse 5 phases (PWM)',
    shortTitle: 'Vague 5 phases',
    rhythmLabel: 'PWM · onde déphasée',
    summary:
      'Propage une onde lumineuse continue à travers les 5 LEDs avec un décalage de phase régulier entre chaque canal.',
    pedagogicalNote:
      'Utilise une fonction onde triangulaire entière (modulo 12) décalée de +0, +2, +5, +7 et +10 pour animer les 5 broches simultanément.',
    patternPreview: [
      [0.2, 0.5, 0.9, 0.7, 0.3],
      [0.5, 0.9, 0.7, 0.3, 0.2],
      [0.9, 0.7, 0.3, 0.2, 0.5],
      [0.7, 0.3, 0.2, 0.5, 0.9],
      [0.3, 0.2, 0.5, 0.9, 0.7],
    ],
    buildSteps: (delayMs, cycles) => {
      const stepMs = Math.max(30, Math.round(delayMs / 4));
      const steps: SimulationStep[] = [];
      let idx = 0;

      for (let c = 0; c < cycles; c++) {
        for (let t = 0; t < 12; t++) {
          const leds: FiveLedLevels = [
            triangleWave12(t),
            triangleWave12(t + 2),
            triangleWave12(t + 5),
            triangleWave12(t + 7),
            triangleWave12(t + 10),
          ];
          steps.push({
            index: idx++,
            procedureId: 'vagueLumineuse',
            mode: 'pwm',
            leds,
            durationMs: stepMs,
            label: `Phase ${t + 1}/12 · PWM [${leds.join(', ')}]`,
            codeHint: `ondeTri(t=${t}) → 5 canaux`,
            blockKey: 'vl-write',
          });
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'vl-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir vagueLumineuse' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'vl-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois · pour t de 0 à 11' },
          ],
          children: [
            {
              key: 'vl-write',
              category: 'pins',
              segments: [
                { type: 'text', value: 'pin1..pin5 =' },
                { type: 'expr', value: 'ondeTri(t + 0, +2, +5, +7, +10)' },
              ],
            },
            {
              key: 'vl-wait',
              category: 'control',
              segments: [
                { type: 'text', value: 'attendre' },
                { type: 'expr', value: 'délai / 4' },
                { type: 'text', value: 'ms · t ← t + 1' },
              ],
            },
          ],
        },
        {
          key: 'vl-off',
          category: 'custom',
          segments: [{ type: 'text', value: 'eteindreToutes' }],
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'vagueLumineuse' 'mode 8 : vague 5 phases PWM délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to vagueLumineuse delai cycles {
  local 'pas' (delai / 4)
  repeat cycles {
    local 't' 0
    repeat 12 {
      analogWriteOp pin1 (ondeTri t)
      analogWriteOp pin2 (ondeTri (t + 2))
      analogWriteOp pin3 (ondeTri (t + 5))
      analogWriteOp pin4 (ondeTri (t + 7))
      analogWriteOp pin5 (ondeTri (t + 10))
      waitMillis pas
      t += 1
    }
  }
  eteindreToutes
}`,
  },
  {
    id: 'battementCardiaque',
    mode: 'pwm',
    modeNumber: 9,
    number: '09',
    ubpName: 'battementCardiaque',
    title: 'Battement cardiaque (PWM)',
    shortTitle: 'Battement cardiaque',
    rhythmLabel: 'PWM · double pic asymétrique',
    summary:
      'Reproduit une double pulsation cardiaque (pic fort, rebond doux et extinction lente) en alternant sur chacune des 5 LEDs.',
    pedagogicalNote:
      'Démontre qu’un motif organique convaincant repose sur des paliers asymétriques appliqués en boucle sur la liste des 5 broches.',
    patternPreview: [
      [1, 0, 0, 0, 0],
      [0.3, 0, 0, 0, 0],
      [0.75, 0, 0, 0, 0],
      [0, 1, 0, 0, 0],
      [0, 0, 1, 0, 0],
    ],
    buildSteps: (delayMs, cycles, pins) => {
      const fast = Math.max(36, Math.round(delayMs / 3));
      const slow = Math.max(54, Math.round(delayMs / 2));
      const envelope: Array<{ v: number; d: number; tag: string }> = [
        { v: 320, d: fast, tag: 'Montée' },
        { v: 1023, d: fast, tag: 'Pic 1 (100 %)' },
        { v: 260, d: fast, tag: 'Creux' },
        { v: 740, d: fast, tag: 'Pic 2 (72 %)' },
        { v: 240, d: slow, tag: 'Décroissance' },
        { v: 0, d: slow, tag: 'Repos' },
      ];
      const steps: SimulationStep[] = [];
      let idx = 0;

      for (let c = 0; c < cycles; c++) {
        for (let led = 0; led < 5; led++) {
          for (const pt of envelope) {
            steps.push({
              index: idx++,
              procedureId: 'battementCardiaque',
              mode: 'pwm',
              leds: makeFive(led, pt.v),
              durationMs: pt.d,
              label: `LED ${led + 1} · ${pt.tag} (PWM ${pt.v})`,
              codeHint: `analogWriteOp ${pins[led]} ${pt.v}`,
              blockKey: `bc-led${led + 1}`,
            });
          }
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'bc-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir battementCardiaque' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'bc-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [0, 1, 2, 3, 4].map((i) => ({
            key: `bc-led${i + 1}`,
            category: 'pins' as const,
            segments: [
              { type: 'text' as const, value: 'pulsation sur' },
              { type: 'input' as const, value: `pin${i + 1}` },
              { type: 'expr' as const, value: '320 → 1023 → 260 → 740 → 0' },
            ],
          })),
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'battementCardiaque' 'mode 9 : battement cardiaque PWM délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to battementCardiaque delai cycles {
  local 'court' (delai / 3)
  local 'lent' (delai / 2)
  repeat cycles {
    eteindreToutes
    for broche (makeList pin1 pin2 pin3 pin4 pin5) {
      analogWriteOp broche 320
      waitMillis court
      analogWriteOp broche 1023
      waitMillis court
      analogWriteOp broche 260
      waitMillis court
      analogWriteOp broche 740
      waitMillis court
      analogWriteOp broche 240
      waitMillis lent
      analogWriteOp broche 0
      waitMillis lent
    }
  }
}`,
  },
  {
    id: 'cometeTrainee',
    mode: 'pwm',
    modeNumber: 10,
    number: '10',
    ubpName: 'cometeTrainee',
    title: 'Comète à traînée (PWM)',
    shortTitle: 'Comète à traînée',
    rhythmLabel: 'PWM · rémanence 5 LEDs',
    summary:
      'Balaye les 5 LEDs en aller-retour avec une tête brillante (1023) suivie d’une traînée dégressive (420 → 140 → 40) sur les LEDs précédentes.',
    pedagogicalNote:
      'Comparez avec le mode 02 (Aller-retour) : sur 5 LEDs, la traînée PWM crée un effet de vitesse et d’inertie lumineuse saisissant.',
    patternPreview: [
      [1, 0.3, 0.08, 0, 0],
      [0.4, 1, 0.25, 0.05, 0],
      [0.14, 0.4, 1, 0.2, 0],
      [0.04, 0.14, 0.4, 1, 0.2],
      [0, 0.04, 0.14, 0.4, 1],
    ],
    buildSteps: (delayMs, cycles) => {
      const stepMs = Math.max(50, Math.round(delayMs * 0.6));
      const frames: Array<{ leds: FiveLedLevels; label: string; key: string }> = [
        { leds: [1023, 240, 60, 0, 0], label: 'Aller : tête LED 1 (1023)', key: 'ct-f1' },
        { leds: [420, 1023, 120, 0, 0], label: 'Aller : tête LED 2 (1023) · traînée 420', key: 'ct-f2' },
        { leds: [140, 420, 1023, 120, 0], label: 'Aller : tête LED 3 (1023) · traînée 420 / 140', key: 'ct-f3' },
        { leds: [40, 140, 420, 1023, 120], label: 'Aller : tête LED 4 (1023) · traînée 420 / 140', key: 'ct-f4' },
        { leds: [0, 40, 140, 420, 1023], label: 'Extrémité LED 5 (1023) · longue traînée', key: 'ct-f5' },
        { leds: [0, 0, 120, 1023, 420], label: 'Retour : tête LED 4 (1023) · queue LED 5', key: 'ct-f6' },
        { leds: [0, 120, 1023, 420, 140], label: 'Retour : tête LED 3 (1023) · traînée 420 / 140', key: 'ct-f7' },
        { leds: [120, 1023, 420, 140, 40], label: 'Retour : tête LED 2 (1023) · traînée 420 / 140', key: 'ct-f8' },
      ];
      const steps: SimulationStep[] = [];
      let idx = 0;

      for (let c = 0; c < cycles; c++) {
        for (const f of frames) {
          steps.push({
            index: idx++,
            procedureId: 'cometeTrainee',
            mode: 'pwm',
            leds: f.leds,
            durationMs: stepMs,
            label: `${f.label} (cycle ${c + 1}/${cycles})`,
            codeHint: `PWM [${f.leds.join(', ')}]`,
            blockKey: f.key,
          });
        }
      }
      return steps;
    },
    buildBlocks: (_pins, delayMs, cycles) => ({
      key: 'ct-hat',
      category: 'customHat',
      segments: [
        { type: 'text', value: 'définir cometeTrainee' },
        { type: 'input', value: `délai (${delayMs})` },
        { type: 'input', value: `cycles (${cycles})` },
      ],
      children: [
        {
          key: 'ct-repeat',
          category: 'control',
          segments: [
            { type: 'text', value: 'répéter' },
            { type: 'input', value: 'cycles' },
            { type: 'text', value: 'fois' },
          ],
          children: [
            {
              key: 'ct-f1',
              category: 'pins',
              segments: [
                { type: 'text', value: 'aller LED 1 → 5 :' },
                { type: 'expr', value: 'tête 1023 · queue 420 · 140 · 40' },
              ],
            },
            {
              key: 'ct-f5',
              category: 'pins',
              segments: [
                { type: 'text', value: 'rebond LED 5 → 2 :' },
                { type: 'expr', value: 'tête 1023 · queue inversée' },
              ],
            },
          ],
        },
        {
          key: 'ct-off',
          category: 'custom',
          segments: [{ type: 'text', value: 'eteindreToutes' }],
        },
      ],
    }),
    buildUbpSpec: (delayMs, cycles) =>
      `spec ' ' 'cometeTrainee' 'mode 10 : comète à traînée PWM délai _ ms cycles _' 'num num' ${delayMs} ${cycles}`,
    buildUbpBody: () => `to cometeTrainee delai cycles {
  local 'pas' ((delai * 3) / 5)
  repeat cycles {
    analogWriteOp pin1 1023
    analogWriteOp pin2 240
    analogWriteOp pin3 60
    analogWriteOp pin4 0
    analogWriteOp pin5 0
    waitMillis pas
    analogWriteOp pin1 420
    analogWriteOp pin2 1023
    analogWriteOp pin3 120
    analogWriteOp pin4 0
    analogWriteOp pin5 0
    waitMillis pas
    analogWriteOp pin1 140
    analogWriteOp pin2 420
    analogWriteOp pin3 1023
    analogWriteOp pin4 120
    analogWriteOp pin5 0
    waitMillis pas
    analogWriteOp pin1 40
    analogWriteOp pin2 140
    analogWriteOp pin3 420
    analogWriteOp pin4 1023
    analogWriteOp pin5 120
    waitMillis pas
    analogWriteOp pin1 0
    analogWriteOp pin2 40
    analogWriteOp pin3 140
    analogWriteOp pin4 420
    analogWriteOp pin5 1023
    waitMillis pas
    analogWriteOp pin1 0
    analogWriteOp pin2 0
    analogWriteOp pin3 120
    analogWriteOp pin4 1023
    analogWriteOp pin5 420
    waitMillis pas
    analogWriteOp pin1 0
    analogWriteOp pin2 120
    analogWriteOp pin3 1023
    analogWriteOp pin4 420
    analogWriteOp pin5 140
    waitMillis pas
    analogWriteOp pin1 120
    analogWriteOp pin2 1023
    analogWriteOp pin3 420
    analogWriteOp pin4 140
    analogWriteOp pin5 40
    waitMillis pas
  }
  eteindreToutes
}`,
  },
];

export const DIGITAL_PROCEDURES = PROCEDURES.filter((p) => p.mode === 'digital');
export const PWM_PROCEDURES = PROCEDURES.filter((p) => p.mode === 'pwm');

export const HELPER_BLOCKS: MicroBlockLine = {
  key: 'helper-off',
  category: 'customHat',
  segments: [{ type: 'text', value: 'définir eteindreToutes (5 LEDs · PWM = 0)' }],
  children: [0, 1, 2, 3, 4].map((i) => ({
    key: `helper-p${i + 1}`,
    category: 'pins' as const,
    segments: [
      { type: 'text' as const, value: 'mettre broche PWM' },
      { type: 'input' as const, value: `pin${i + 1}` },
      { type: 'text' as const, value: 'à' },
      { type: 'input' as const, value: '0' },
    ],
  })),
};

export function buildMainScriptBlocks(
  pins: FivePins,
  buttonPin: number,
  activeMode: number,
  delayMs: number,
  cycles: number,
  list: ProcedureDefinition[] = PROCEDURES
): MicroBlockLine {
  return {
    key: 'main-start',
    category: 'controlHat',
    segments: [{ type: 'text', value: 'au démarrage (whenStarted)' }],
    children: [
      {
        key: 'main-init-pin1',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'pin1' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(pins[0]) },
        ],
      },
      {
        key: 'main-init-pin2',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'pin2' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(pins[1]) },
        ],
      },
      {
        key: 'main-init-pin3',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'pin3' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(pins[2]) },
        ],
      },
      {
        key: 'main-init-pin4',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'pin4' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(pins[3]) },
        ],
      },
      {
        key: 'main-init-pin5',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'pin5' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(pins[4]) },
        ],
      },
      {
        key: 'main-init-btn',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'pinBouton' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(buttonPin) },
        ],
      },
      {
        key: 'main-init-mode',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'mode' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(activeMode) },
        ],
      },
      {
        key: 'main-init-delai',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'delai' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(delayMs) },
        ],
      },
      {
        key: 'main-init-cycles',
        category: 'variables',
        segments: [
          { type: 'text', value: 'mettre' },
          { type: 'var', value: 'cycles' },
          { type: 'text', value: 'à' },
          { type: 'input', value: String(cycles) },
        ],
      },
      {
        key: 'main-forever',
        category: 'control',
        segments: [{ type: 'text', value: 'répéter indéfiniment' }],
        children: list.map((proc) => ({
          key: `if-${proc.id}`,
          category: 'control' as const,
          segments: [
            { type: 'text' as const, value: 'si' },
            { type: 'expr' as const, value: `mode = ${proc.modeNumber}` },
            { type: 'text' as const, value: 'alors' },
          ],
          children: [
            {
              key: `call-${proc.id}`,
              category: 'custom' as const,
              segments: [
                { type: 'text' as const, value: proc.ubpName },
                { type: 'var' as const, value: 'delai' },
                { type: 'var' as const, value: 'cycles' },
              ],
            },
          ],
        })),
      },
    ],
  };
}

export function buildButtonScriptBlocks(buttonPin: number): MicroBlockLine {
  return {
    key: 'btn-start',
    category: 'controlHat',
    segments: [
      { type: 'text', value: 'au démarrage (bouton pin' },
      { type: 'input', value: String(buttonPin) },
      { type: 'text', value: ')' },
    ],
    children: [
      {
        key: 'btn-forever',
        category: 'control',
        segments: [{ type: 'text', value: 'répéter indéfiniment' }],
        children: [
          {
            key: 'btn-if',
            category: 'control',
            segments: [
              { type: 'text', value: 'si' },
              { type: 'notPinRead', pin: 'pinBouton', pullup: true },
              { type: 'text', value: 'alors' },
            ],
            children: [
              {
                key: 'btn-inc',
                category: 'variables',
                segments: [
                  { type: 'text', value: 'ajouter' },
                  { type: 'input', value: '1' },
                  { type: 'text', value: 'à' },
                  { type: 'var', value: 'mode' },
                ],
              },
              {
                key: 'btn-if-wrap',
                category: 'control',
                segments: [
                  { type: 'text', value: 'si' },
                  { type: 'expr', value: 'mode > 10' },
                  { type: 'text', value: 'alors' },
                ],
                children: [
                  {
                    key: 'btn-reset-mode',
                    category: 'variables',
                    segments: [
                      { type: 'text', value: 'mettre' },
                      { type: 'var', value: 'mode' },
                      { type: 'text', value: 'à' },
                      { type: 'input', value: '1' },
                    ],
                  },
                ],
              },
              {
                key: 'btn-off',
                category: 'custom',
                segments: [{ type: 'text', value: 'eteindreToutes' }],
              },
              {
                key: 'btn-debounce',
                category: 'control',
                segments: [
                  { type: 'text', value: 'attendre' },
                  { type: 'input', value: '250' },
                  { type: 'text', value: 'ms' },
                ],
              },
              {
                key: 'btn-wait-release',
                category: 'control',
                segments: [
                  { type: 'text', value: 'attendre jusqu’à' },
                  { type: 'pinRead', pin: 'pinBouton', pullup: true },
                ],
              },
            ],
          },
        ],
      },
    ],
  };
}
