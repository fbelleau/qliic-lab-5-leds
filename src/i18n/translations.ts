import { LedColorId, ProcedureId } from '../data/microblocksData';

export type Locale = 'fr' | 'en' | 'es' | 'pt' | 'de' | 'ar';

export interface LocaleOption {
  id: Locale;
  shortLabel: string;
  nativeLabel: string;
  dir: 'ltr' | 'rtl';
}

export const LOCALE_OPTIONS: LocaleOption[] = [
  { id: 'fr', shortLabel: 'FR', nativeLabel: 'Français', dir: 'ltr' },
  { id: 'en', shortLabel: 'EN', nativeLabel: 'English', dir: 'ltr' },
  { id: 'es', shortLabel: 'ES', nativeLabel: 'Español', dir: 'ltr' },
  { id: 'pt', shortLabel: 'PT', nativeLabel: 'Português', dir: 'ltr' },
  { id: 'de', shortLabel: 'DE', nativeLabel: 'Deutsch', dir: 'ltr' },
  { id: 'ar', shortLabel: 'AR', nativeLabel: 'العربية', dir: 'rtl' },
];

export interface ProcedureCopy {
  title: string;
  shortTitle: string;
  rhythmLabel: string;
  summary: string;
  pedagogicalNote: string;
  ubpSpecLabel: string;
}

export interface TranslationBundle {
  nav: {
    simulator: string;
    procedures: string;
    blocks: string;
    script: string;
    downloadUbp: string;
  };
  hero: {
    kicker: string;
    title: string;
    subtitle: string;
    languageLabel: string;
    intro: {
      projectTitle: string;
      projectBody: string;
      wiringTitle: string;
      wiringBody: string;
      experimentTitle: string;
      experimentBody: string;
      motivation: string;
      viewWiringLink: string;
    };
  };
  simulator: {
    benchKicker: string;
    modeSingle: string;
    modeSequence: string;
    play: string;
    pause: string;
    stepForward: string;
    reset: string;
    delayLabel: string;
    buttonTitle: (pin: number) => string;
    buttonClickHint: string;
    buttonPressLabel: string;
    chronogramTitleDigital: string;
    chronogramTitlePwm: string;
    chronogramHint: string;
    stepLabel: string;
    timeAxis: string;
    ledOnDigital: string;
    ledOffDigital: string;
    pwmOff: string;
    boardBinaryTitle: string;
    boardPwmTitle: string;
    pinPrefix: string;
    gndRail: string;
    transitionPrefix: string;
  };
  proceduresPanel: {
    kicker: string;
    title: string;
    filterAll: string;
    filterDigital: string;
    filterPwm: string;
    hwTitle: string;
    hwSubtitle: (min: number, max: number, voltage: string) => string;
    defaultPinsBtn: (pins: string) => string;
    ledPinLabel: (idx: number) => string;
    buttonPinLabel: string;
    cyclesLabel: string;
    cycleSingular: string;
    cyclePlural: string;
  };
  blocks: {
    kicker: string;
    title: string;
    scopeFocused: string;
    scopeAll: string;
    definitionPrefix: string;
    mainScriptTitle: string;
    buttonScriptTitle: (pin: number) => string;
    helperTitle: string;
    testInSim: string;
    pedagogicalPrefix: string;
    whenStarted: string;
    forever: string;
    repeat: string;
    times: string;
    definePrefix: string;
  };
  scriptPanel: {
    kicker: (lineCount: number) => string;
    title: string;
    scopeComplete: string;
    scopePwmOnly: string;
    scopeSingle: (num: string) => string;
    copyBtn: string;
    copiedBtn: string;
    downloadBtn: string;
    openInMicroBlocks: string;
    importTitle: string;
    importStep1: (filename: string) => string;
    importStep2: string;
    importStep3: (boardName: string, pinsText: string) => string;
    descComplete: string;
    descPwmOnly: string;
    descSingle: (num: string, title: string) => string;
    specHelperOff: string;
    specOndeTri: string;
  };
  footer: {
    left: string;
    right: string;
  };
  ledColors: Record<LedColorId, string>;
  procedures: Record<ProcedureId, ProcedureCopy>;
}

export const TRANSLATIONS: Record<Locale, TranslationBundle> = {
  fr: {
    nav: {
      simulator: 'Simulateur',
      procedures: 'Modes',
      blocks: 'Blocs visuels',
      script: 'Script .ubp',
      downloadUbp: 'Télécharger .ubp',
    },
    hero: {
      kicker: 'MicroBlocks · ESP32 (pins 12, 14, 27, 33, 32) · Bouton mode Pin 13 (1 à 10)',
      title: 'QliiC Lab :: Jeu de lumières avec 5 LEDs',
      subtitle:
        'Testez en direct dix modes de clignotement sur 5 LEDs différentes (rouge, jaune, verte, bleue, blanche) pilotés par un bouton sur la broche 13, puis ouvrez ou téléchargez le script .ubp dans MicroBlocks.',
      languageLabel: 'Langue',
      intro: {
        projectTitle: 'Le projet',
        projectBody:
          'Bienvenue dans ce projet où tu vas créer ton propre jeu de lumières avec 5 LEDs de couleurs différentes : rouge, jaune, verte, bleue et blanche. Grâce à une petite carte électronique ESP32, tu vas programmer 10 animations lumineuses super cool, du chenillard classique jusqu’à la comète et au battement de cœur qui changent doucement d’intensité.',
        wiringTitle: 'Le montage du circuit',
        wiringBody:
          'Pour construire ton circuit, rien de compliqué ! Tu branches chaque LED sur les broches 12, 14, 27, 33 et 32 de ta carte ESP32 avec un câble Dupont à trois broches : le fil blanc va sur la broche jaune du signal, le fil noir va sur GND, et rien au milieu. Tu ajoutes ensuite un bouton-poussoir sur la broche 13.',
        experimentTitle: 'L’expérimentation',
        experimentBody:
          'Avant même de toucher aux vrais fils, teste tout ici dans le simulateur ! Appuie sur le bouton de la broche 13 pour faire passer la variable mode de 1 à 10 et observer chaque effet en direct. Change la vitesse avec le curseur, regarde les blocs MicroBlocks s’illuminer, puis envoie ton programme sur la carte pour voir la magie opérer.',
        motivation:
          'Prêt à relever le défi ? Lance-toi, bidouille les réglages, invente tes propres rythmes et découvre à quel point l’électronique et le code peuvent être amusants !',
        viewWiringLink: 'Voir le schéma de montage',
      },
    },
    simulator: {
      benchKicker: 'Banc de test interactif 5 LEDs',
      modeSingle: 'Mode actif (bouton)',
      modeSequence: 'Démo auto (10)',
      play: 'Démarrer',
      pause: 'Pause',
      stepForward: 'Étape suivante',
      reset: 'Réinitialiser',
      delayLabel: 'Délai :',
      buttonTitle: (pin) => `Bouton poussoir · Broche ${pin}`,
      buttonClickHint: 'cliquer = mode +1',
      buttonPressLabel: 'Appuyer bouton Pin 13',
      chronogramTitleDigital: 'Chronogramme logique (5 voies · HIGH / LOW)',
      chronogramTitlePwm: 'Oscillogramme d’intensité PWM (5 voies · 0 à 1023)',
      chronogramHint: 'Cliquez sur une étape pour inspecter l’état exact des 5 broches.',
      stepLabel: 'Étape',
      timeAxis: 'Temps (t)',
      ledOnDigital: '▲ ALLUMÉE (HIGH)',
      ledOffDigital: '○ ÉTEINTE (LOW)',
      pwmOff: '○ PWM 0 (0 %)',
      boardBinaryTitle: 'ÉTAT 5 BITS',
      boardPwmTitle: 'PWM 10 BITS',
      pinPrefix: 'Broche',
      gndRail: 'RAIL GND (0 V)',
      transitionPrefix: 'Transition après',
    },
    proceduresPanel: {
      kicker: 'Variable mode (1 à 10) · 5 numériques + 5 PWM',
      title: 'Modes de clignotement',
      filterAll: 'Tous (10)',
      filterDigital: 'Numérique (5)',
      filterPwm: 'PWM (5)',
      hwTitle: 'Configuration matérielle',
      hwSubtitle: (min, max, voltage) =>
        `Broches ${min} à ${max} · ${voltage} · Mise à jour directe du script .ubp.`,
      defaultPinsBtn: (pins) => `Défaut (${pins})`,
      ledPinLabel: (idx) => `LED ${idx} (GPIO)`,
      buttonPinLabel: 'Bouton (GPIO)',
      cyclesLabel: 'Cycles par appel :',
      cycleSingular: 'cycle',
      cyclePlural: 'cycles',
    },
    blocks: {
      kicker: 'Représentation visuelle · Synchronisée avec la simulation',
      title: 'Blocs MicroBlocks',
      scopeFocused: 'Mode actif',
      scopeAll: 'Tous (10)',
      definitionPrefix: 'Définition :',
      mainScriptTitle: 'Script principal (sélection selon mode 1..10)',
      buttonScriptTitle: (pin) => `Bouton Pin ${pin} (incrémente mode de 1 à 10)`,
      helperTitle: 'Utilitaire partagé : eteindreToutes (5 LEDs)',
      testInSim: 'Tester dans le simulateur',
      pedagogicalPrefix: 'Principe pédagogique :',
      whenStarted: 'au démarrage (whenStarted)',
      forever: 'répéter indéfiniment (forever)',
      repeat: 'répéter',
      times: 'fois',
      definePrefix: 'définir',
    },
    scriptPanel: {
      kicker: (count) => `Format natif MicroBlocks · ${count} lignes · Prêt à importer`,
      title: 'Script source (.ubp)',
      scopeComplete: 'Complet (10)',
      scopePwmOnly: 'PWM seul (5)',
      scopeSingle: (num) => `Mode ${num}`,
      copyBtn: 'Copier le script',
      copiedBtn: 'Copié',
      downloadBtn: 'Télécharger .ubp',
      openInMicroBlocks: 'Ouvrir dans MicroBlocks',
      importTitle: 'Importer dans MicroBlocks IDE',
      importStep1: (filename) => `Téléchargez ${filename} ou cliquez sur « Ouvrir dans MicroBlocks ».`,
      importStep2:
        'Connectez votre carte ESP32 en USB dans microblocks.fun puis démarrez le script.',
      importStep3: (boardName, pinsText) =>
        `Câblez les 5 LEDs + le bouton sur ${boardName} (broches ${pinsText}) et appuyez sur le bouton Pin 13 pour changer de mode.`,
      descComplete: 'QliiC Lab :: Jeu de lumières 5 LEDs (10 modes par bouton Pin 13)',
      descPwmOnly: 'QliiC Lab :: 5 modes PWM pour 5 LEDs',
      descSingle: (num, title) => `Mode ${num} : ${title}`,
      specHelperOff: 'éteindre les 5 LEDs',
      specOndeTri: 'onde triangulaire phase _',
    },
    footer: {
      left: 'QliiC Lab :: Jeu de lumières avec 5 LEDs — Générateur et simulateur MicroBlocks (.ubp)',
      right: 'ESP32 DevKit (pins 12, 14, 27, 33, 32 + bouton pin 13) · Raspberry PI Pico · micro:bit',
    },
    ledColors: {
      red: 'Rouge',
      amber: 'Jaune',
      emerald: 'Verte',
      blue: 'Bleue',
      white: 'Blanche',
    },
    procedures: {
      chenillard: {
        title: 'Chenillard séquentiel',
        shortTitle: 'Chenillard',
        rhythmLabel: 'Numérique · 5 temps',
        summary:
          'Allume les 5 LEDs à tour de rôle (1 → 2 → 3 → 4 → 5) en garantissant qu’une seule LED brille à chaque instant.',
        pedagogicalNote:
          'Parcourt la liste des 5 broches avec une boucle for : chaque sortie passe à HIGH puis à LOW avant la suivante.',
        ubpSpecLabel: 'mode 1 : chenillard délai _ ms cycles _',
      },
      allerRetour: {
        title: 'Aller-retour pendulaire',
        shortTitle: 'Aller-retour',
        rhythmLabel: 'Numérique · 8 temps',
        summary:
          'Crée un va-et-vient fluide sur les 5 LEDs (1 → 2 → 3 → 4 → 5 → 4 → 3 → 2) sans double allumage sur les bords.',
        pedagogicalNote:
          'Une liste de 8 positions assure une boucle continue sans temps mort aux extrémités.',
        ubpSpecLabel: 'mode 2 : aller-retour délai _ ms cycles _',
      },
      extremsCentre: {
        title: 'Extrémités et centre',
        shortTitle: 'Extrémités / Centre',
        rhythmLabel: 'Numérique · 4 temps symétriques',
        summary:
          'Fait converger puis repartir la lumière en miroir : (1 & 5) → (2 & 4) → (3) → (2 & 4).',
        pedagogicalNote:
          'Pilote des paires symétriques de sorties numériques sur le même pas d’horloge.',
        ubpSpecLabel: 'mode 3 : extrémités et centre délai _ ms cycles _',
      },
      compteurBinaire: {
        title: 'Compteur binaire 5 bits',
        shortTitle: 'Compteur binaire',
        rhythmLabel: 'Numérique · 31 états (00001→11111)',
        summary:
          'Compte en binaire de 1 à 31 sur les 5 LEDs grâce aux opérateurs division entière et modulo.',
        pedagogicalNote:
          'Les 5 LEDs portent les puissances de 2 : 16, 8, 4, 2 et 1.',
        ubpSpecLabel: 'mode 4 : compteur binaire 5 bits délai _ ms cycles _',
      },
      doubleFlash: {
        title: 'Double flash alterné',
        shortTitle: 'Double flash',
        rhythmLabel: 'Numérique · 2 impulsions/LED',
        summary:
          'Émet deux flashs brefs successifs sur chacune des 5 LEDs l’une après l’autre à cadence doublée.',
        pedagogicalNote:
          'Combine une boucle for sur les 5 LEDs, une boucle repeat 2 et un demi-délai (délai / 2).',
        ubpSpecLabel: 'mode 5 : double flash délai _ ms cycles _',
      },
      respirationAlternee: {
        title: 'Respiration alternée (PWM)',
        shortTitle: 'Respiration PWM',
        rhythmLabel: 'PWM 0→1023 · rampe douce',
        summary:
          'Fait monter puis redescendre progressivement l’intensité de chacune des 5 LEDs via analogWriteOp.',
        pedagogicalNote:
          'Introduit le PWM 10 bits (0 à 1023) avec rampes montante et descendante sur chaque broche.',
        ubpSpecLabel: 'mode 6 : respiration PWM délai _ ms cycles _',
      },
      fonduEnchaine: {
        title: 'Fondu enchaîné (Crossfade)',
        shortTitle: 'Fondu enchaîné',
        rhythmLabel: 'PWM · transition croisée 5 LEDs',
        summary:
          'Transfère la lumière en continu (1 → 2 → 3 → 4 → 5 → 1) : l’une baisse (1023 → 0) pendant que la suivante monte (0 → 1023).',
        pedagogicalNote:
          'Illustre la complémentarité (1023 - v) et v pour conserver une luminosité totale stable.',
        ubpSpecLabel: 'mode 7 : fondu enchaîné PWM délai _ ms cycles _',
      },
      vagueLumineuse: {
        title: 'Vague lumineuse 5 phases (PWM)',
        shortTitle: 'Vague 5 phases',
        rhythmLabel: 'PWM · onde déphasée',
        summary:
          'Propage une onde lumineuse continue à travers les 5 LEDs avec un décalage de phase régulier entre chaque canal.',
        pedagogicalNote:
          'Calcule une onde triangulaire entière (modulo 12) décalée sur les 5 broches sans nombres flottants.',
        ubpSpecLabel: 'mode 8 : vague 5 phases PWM délai _ ms cycles _',
      },
      battementCardiaque: {
        title: 'Battement cardiaque (PWM)',
        shortTitle: 'Battement cardiaque',
        rhythmLabel: 'PWM · double pic asymétrique',
        summary:
          'Reproduit une double pulsation cardiaque (pic fort, rebond doux et extinction lente) sur chacune des 5 LEDs.',
        pedagogicalNote:
          'Démontre comment des paliers asymétriques (320 → 1023 → 260 → 740 → 0) produisent un effet organique.',
        ubpSpecLabel: 'mode 9 : battement cardiaque PWM délai _ ms cycles _',
      },
      cometeTrainee: {
        title: 'Comète à traînée (PWM)',
        shortTitle: 'Comète à traînée',
        rhythmLabel: 'PWM · rémanence 5 LEDs',
        summary:
          'Balaye les 5 LEDs en aller-retour avec une tête brillante (1023) suivie d’une traînée dégressive (420 → 140 → 40).',
        pedagogicalNote:
          'Comparez avec le mode 02 : sur 5 LEDs, la traînée PWM crée une sensation de vitesse et d’inertie.',
        ubpSpecLabel: 'mode 10 : comète à traînée PWM délai _ ms cycles _',
      },
    },
  },

  en: {
    nav: {
      simulator: 'Simulator',
      procedures: 'Modes',
      blocks: 'Visual Blocks',
      script: '.ubp Script',
      downloadUbp: 'Download .ubp',
    },
    hero: {
      kicker: 'MicroBlocks · ESP32 (pins 12, 14, 27, 33, 32) · Mode Button Pin 13 (1 to 10)',
      title: 'QliiC Lab :: 5-LED Light Show',
      subtitle:
        'Test ten blinking modes live across 5 distinct LEDs (red, yellow, green, blue, white) switched by a push button on pin 13, then open or download the ready-to-run .ubp script in MicroBlocks.',
      languageLabel: 'Language',
      intro: {
        projectTitle: 'The Project',
        projectBody:
          'Welcome to this project where you get to build your own light show with 5 different colored LEDs: red, yellow, green, blue, and white. Using a tiny ESP32 electronics board, you will code 10 awesome light animations, from a classic chaser to a glowing comet and a gentle heartbeat that smoothly fade in and out.',
        wiringTitle: 'Building the Circuit',
        wiringBody:
          'Putting the circuit together is super easy! You plug each LED into pins 12, 14, 27, 33, and 32 on your ESP32 using a 3-pin Dupont cable: the white wire goes on the yellow signal pin, the black wire goes on GND, and the middle pin stays empty. Then you connect a push button to pin 13.',
        experimentTitle: 'Time to Experiment',
        experimentBody:
          'Before even touching real wires, try everything right here in the simulator! Press the pin 13 button to step the mode variable from 1 to 10 and watch each effect live. Slide the speed control, see the MicroBlocks light up in sync, and send your code to the board to watch the magic happen.',
        motivation:
          'Ready for the challenge? Jump in, tweak the settings, invent your own rhythms, and discover how much fun electronics and coding can really be!',
        viewWiringLink: 'View wiring diagram',
      },
    },
    simulator: {
      benchKicker: 'Interactive 5-LED hardware workbench',
      modeSingle: 'Active mode (button)',
      modeSequence: 'Auto demo (10)',
      play: 'Start',
      pause: 'Pause',
      stepForward: 'Next step',
      reset: 'Reset',
      delayLabel: 'Delay:',
      buttonTitle: (pin) => `Push button · Pin ${pin}`,
      buttonClickHint: 'click = mode +1',
      buttonPressLabel: 'Press Pin 13 Button',
      chronogramTitleDigital: 'Logic timing diagram (5 channels · HIGH / LOW)',
      chronogramTitlePwm: 'PWM intensity waveform (5 channels · 0 to 1023)',
      chronogramHint: 'Click any step to inspect the exact state of all 5 pins.',
      stepLabel: 'Step',
      timeAxis: 'Time (t)',
      ledOnDigital: '▲ ON (HIGH)',
      ledOffDigital: '○ OFF (LOW)',
      pwmOff: '○ PWM 0 (0%)',
      boardBinaryTitle: '5-BIT STATE',
      boardPwmTitle: '10-BIT PWM',
      pinPrefix: 'Pin',
      gndRail: 'GND RAIL (0 V)',
      transitionPrefix: 'Transition after',
    },
    proceduresPanel: {
      kicker: 'Variable mode (1 to 10) · 5 digital + 5 PWM',
      title: 'Blinking modes',
      filterAll: 'All (10)',
      filterDigital: 'Digital (5)',
      filterPwm: 'PWM (5)',
      hwTitle: 'Hardware configuration',
      hwSubtitle: (min, max, voltage) =>
        `Pins ${min} to ${max} · ${voltage} · Updates the .ubp script immediately.`,
      defaultPinsBtn: (pins) => `Default (${pins})`,
      ledPinLabel: (idx) => `LED ${idx} (GPIO)`,
      buttonPinLabel: 'Button (GPIO)',
      cyclesLabel: 'Cycles per call:',
      cycleSingular: 'cycle',
      cyclePlural: 'cycles',
    },
    blocks: {
      kicker: 'Visual block layout · Synced with live simulation',
      title: 'MicroBlocks Blocks',
      scopeFocused: 'Active mode',
      scopeAll: 'All (10)',
      definitionPrefix: 'Definition:',
      mainScriptTitle: 'Main script (dispatch by mode 1..10)',
      buttonScriptTitle: (pin) => `Pin ${pin} Button (increments mode 1 to 10)`,
      helperTitle: 'Shared helper: eteindreToutes (5 LEDs)',
      testInSim: 'Test in simulator',
      pedagogicalPrefix: 'Learning concept:',
      whenStarted: 'when started (whenStarted)',
      forever: 'forever',
      repeat: 'repeat',
      times: 'times',
      definePrefix: 'define',
    },
    scriptPanel: {
      kicker: (count) => `Native MicroBlocks format · ${count} lines · Ready to import`,
      title: 'Source script (.ubp)',
      scopeComplete: 'Complete (10)',
      scopePwmOnly: 'PWM only (5)',
      scopeSingle: (num) => `Mode ${num}`,
      copyBtn: 'Copy script',
      copiedBtn: 'Copied',
      downloadBtn: 'Download .ubp',
      openInMicroBlocks: 'Open in MicroBlocks',
      importTitle: 'Import into MicroBlocks IDE',
      importStep1: (filename) => `Download ${filename} or click "Open in MicroBlocks".`,
      importStep2:
        'Connect your ESP32 board over USB in microblocks.fun and start the script.',
      importStep3: (boardName, pinsText) =>
        `Wire the 5 LEDs + push button on ${boardName} (pins ${pinsText}) and press the Pin 13 button to cycle modes.`,
      descComplete: 'QliiC Lab :: 5-LED Light Show (10 modes selected via Pin 13 button)',
      descPwmOnly: 'QliiC Lab :: 5 PWM modes for 5 LEDs',
      descSingle: (num, title) => `Mode ${num}: ${title}`,
      specHelperOff: 'turn off all 5 LEDs',
      specOndeTri: 'triangle wave phase _',
    },
    footer: {
      left: 'QliiC Lab :: 5-LED Light Show — MicroBlocks Script Generator & Simulator (.ubp)',
      right: 'ESP32 DevKit (pins 12, 14, 27, 33, 32 + button pin 13) · Raspberry PI Pico · micro:bit',
    },
    ledColors: {
      red: 'Red',
      amber: 'Yellow',
      emerald: 'Green',
      blue: 'Blue',
      white: 'White',
    },
    procedures: {
      chenillard: {
        title: 'Sequential chaser',
        shortTitle: 'Chaser',
        rhythmLabel: 'Digital · 5 steps',
        summary:
          'Lights the 5 LEDs one by one (1 → 2 → 3 → 4 → 5) ensuring only a single LED is on at a time.',
        pedagogicalNote:
          'Iterates across a 5-pin list using a for loop, toggling each pin HIGH then LOW in sequence.',
        ubpSpecLabel: 'mode 1: chaser delay _ ms cycles _',
      },
      allerRetour: {
        title: 'Pendulum sweep',
        shortTitle: 'Pendulum',
        rhythmLabel: 'Digital · 8 steps',
        summary:
          'Sweeps smoothly back and forth across all 5 LEDs (1 → 2 → 3 → 4 → 5 → 4 → 3 → 2) with zero edge pause.',
        pedagogicalNote:
          'An 8-element pin list keeps transitions uniform from cycle to cycle without repeating endpoints.',
        ubpSpecLabel: 'mode 2: pendulum delay _ ms cycles _',
      },
      extremsCentre: {
        title: 'Outer & center wave',
        shortTitle: 'Outer / Center',
        rhythmLabel: 'Digital · 4 symmetric steps',
        summary:
          'Converges light from edges to center and back out: (1 & 5) → (2 & 4) → (3) → (2 & 4).',
        pedagogicalNote:
          'Shows how to drive symmetric pairs of digital outputs simultaneously on the same clock tick.',
        ubpSpecLabel: 'mode 3: outer and center delay _ ms cycles _',
      },
      compteurBinaire: {
        title: '5-bit binary counter',
        shortTitle: 'Binary counter',
        rhythmLabel: 'Digital · 31 states (00001→11111)',
        summary:
          'Counts from 1 to 31 in binary across the 5 LEDs using integer division and modulo operators.',
        pedagogicalNote:
          'The 5 LEDs represent powers of 2: 16, 8, 4, 2, and 1.',
        ubpSpecLabel: 'mode 4: 5-bit binary counter delay _ ms cycles _',
      },
      doubleFlash: {
        title: 'Alternating double flash',
        shortTitle: 'Double flash',
        rhythmLabel: 'Digital · 2 pulses/LED',
        summary:
          'Fires two rapid pulses on each of the 5 LEDs in turn at double tempo.',
        pedagogicalNote:
          'Combines a 5-pin for loop, nested repeat 2, and half-delay arithmetic (delay / 2).',
        ubpSpecLabel: 'mode 5: double flash delay _ ms cycles _',
      },
      respirationAlternee: {
        title: 'Alternating breathing (PWM)',
        shortTitle: 'PWM breathing',
        rhythmLabel: 'PWM 0→1023 · smooth ramp',
        summary:
          'Smoothly fades each of the 5 LEDs up and down in turn using 10-bit PWM via analogWriteOp.',
        pedagogicalNote:
          'Introduces 10-bit PWM (0 to 1023) with rising and falling linear ramps across all 5 channels.',
        ubpSpecLabel: 'mode 6: PWM breathing delay _ ms cycles _',
      },
      fonduEnchaine: {
        title: 'Crossfade transition (PWM)',
        shortTitle: 'Crossfade',
        rhythmLabel: 'PWM · 5-LED handoff',
        summary:
          'Transfers light continuously (1 → 2 → 3 → 4 → 5 → 1) as one LED dims (1023 → 0) and the next rises (0 → 1023).',
        pedagogicalNote:
          'Uses complementary intensity (1023 - v) and v so total light output stays constant.',
        ubpSpecLabel: 'mode 7: PWM crossfade delay _ ms cycles _',
      },
      vagueLumineuse: {
        title: '5-phase light wave (PWM)',
        shortTitle: '5-phase wave',
        rhythmLabel: 'PWM · traveling wave',
        summary:
          'Propagates a continuous traveling brightness wave across all 5 LEDs with evenly spaced phase offsets.',
        pedagogicalNote:
          'Computes an integer triangle wave (modulo 12) offset across all 5 pins with zero floating-point math.',
        ubpSpecLabel: 'mode 8: PWM 5-phase wave delay _ ms cycles _',
      },
      battementCardiaque: {
        title: 'Heartbeat pulse (PWM)',
        shortTitle: 'Heartbeat',
        rhythmLabel: 'PWM · asymmetric double peak',
        summary:
          'Simulates a realistic double heartbeat (strong peak, soft echo, slow decay) rotating across all 5 LEDs.',
        pedagogicalNote:
          'Demonstrates how organic light effects rely on asymmetric brightness envelopes.',
        ubpSpecLabel: 'mode 9: PWM heartbeat delay _ ms cycles _',
      },
      cometeTrainee: {
        title: 'Comet trail sweep (PWM)',
        shortTitle: 'Comet trail',
        rhythmLabel: 'PWM · 5-LED afterglow',
        summary:
          'Sweeps a full-brightness head (1023) back and forth across 5 LEDs trailing a fading tail (420 → 140 → 40).',
        pedagogicalNote:
          'Compare with Mode 02: on 5 LEDs, PWM persistence tails create a vivid sense of motion.',
        ubpSpecLabel: 'mode 10: PWM comet trail delay _ ms cycles _',
      },
    },
  },

  es: {
    nav: {
      simulator: 'Simulador',
      procedures: 'Modos',
      blocks: 'Bloques visuales',
      script: 'Script .ubp',
      downloadUbp: 'Descargar .ubp',
    },
    hero: {
      kicker: 'MicroBlocks · ESP32 (pines 12, 14, 27, 33, 32) · Botón de modo Pin 13 (1 a 10)',
      title: 'QliiC Lab :: Juego de luces con 5 LEDs',
      subtitle:
        'Prueba en vivo diez modos de parpadeo en 5 LEDs diferentes (rojo, amarillo, verde, azul, blanco) controlados por un botón en el pin 13 y abre o descarga el archivo .ubp en MicroBlocks.',
      languageLabel: 'Idioma',
      intro: {
        projectTitle: 'El proyecto',
        projectBody:
          '¡Bienvenido a este proyecto donde vas a crear tu propio juego de luces con 5 LEDs de colores diferentes: rojo, amarillo, verde, azul y blanco! Con una pequeña placa ESP32 vas a programar 10 animaciones geniales, desde la cascada clásica hasta un cometa luminoso y un latido que cambian suavemente de brillo.',
        wiringTitle: 'Montaje del circuito',
        wiringBody:
          'Armar tu circuito es súper fácil. Conectas cada LED a los pines 12, 14, 27, 33 y 32 de tu ESP32 con un cable Dupont de tres pines: el cable blanco va en el pin amarillo de señal, el cable negro en GND y el centro queda vacío. Después conectas un botón pulsador en el pin 13.',
        experimentTitle: 'Experimentación',
        experimentBody:
          'Antes de tocar los cables reales, ¡pruébalo todo aquí en el simulador! Pulsa el botón del pin 13 para cambiar la variable mode del 1 al 10 y ver cada efecto en directo. Cambia la velocidad, mira cómo se iluminan los bloques MicroBlocks y carga tu programa en la placa para ver la magia.',
        motivation:
          '¿Listo para el reto? ¡Anímate, juega con los controles, inventa tus propios ritmos y descubre lo divertido que puede ser programar electrónica!',
        viewWiringLink: 'Ver el esquema de montaje',
      },
    },
    simulator: {
      benchKicker: 'Banco de pruebas interactivo 5 LEDs',
      modeSingle: 'Modo activo (botón)',
      modeSequence: 'Demo auto (10)',
      play: 'Iniciar',
      pause: 'Pausar',
      stepForward: 'Paso siguiente',
      reset: 'Reiniciar',
      delayLabel: 'Retardo:',
      buttonTitle: (pin) => `Botón pulsador · Pin ${pin}`,
      buttonClickHint: 'clic = modo +1',
      buttonPressLabel: 'Pulsar botón Pin 13',
      chronogramTitleDigital: 'Cronograma lógico (5 canales · HIGH / LOW)',
      chronogramTitlePwm: 'Forma de onda de intensidad PWM (5 canales · 0 a 1023)',
      chronogramHint: 'Haz clic en cualquier paso para inspeccionar el estado exacto de los 5 pines.',
      stepLabel: 'Paso',
      timeAxis: 'Tiempo (t)',
      ledOnDigital: '▲ ENCENDIDO (HIGH)',
      ledOffDigital: '○ APAGADO (LOW)',
      pwmOff: '○ PWM 0 (0 %)',
      boardBinaryTitle: 'ESTADO 5 BITS',
      boardPwmTitle: 'PWM 10 BITS',
      pinPrefix: 'Pin',
      gndRail: 'RIEL GND (0 V)',
      transitionPrefix: 'Transición tras',
    },
    proceduresPanel: {
      kicker: 'Variable mode (1 a 10) · 5 digitales + 5 PWM',
      title: 'Modos de parpadeo',
      filterAll: 'Todos (10)',
      filterDigital: 'Digital (5)',
      filterPwm: 'PWM (5)',
      hwTitle: 'Configuración hardware',
      hwSubtitle: (min, max, voltage) =>
        `Pines ${min} a ${max} · ${voltage} · Actualiza el script .ubp al instante.`,
      defaultPinsBtn: (pins) => `Por defecto (${pins})`,
      ledPinLabel: (idx) => `LED ${idx} (GPIO)`,
      buttonPinLabel: 'Botón (GPIO)',
      cyclesLabel: 'Ciclos por llamada:',
      cycleSingular: 'ciclo',
      cyclePlural: 'ciclos',
    },
    blocks: {
      kicker: 'Vista de bloques · Sincronizada con la simulación',
      title: 'Bloques MicroBlocks',
      scopeFocused: 'Modo activo',
      scopeAll: 'Todos (10)',
      definitionPrefix: 'Definición:',
      mainScriptTitle: 'Script principal (selección según mode 1..10)',
      buttonScriptTitle: (pin) => `Botón Pin ${pin} (incrementa mode de 1 a 10)`,
      helperTitle: 'Utilidad compartida: eteindreToutes (5 LEDs)',
      testInSim: 'Probar en simulador',
      pedagogicalPrefix: 'Concepto pedagógico:',
      whenStarted: 'al iniciar (whenStarted)',
      forever: 'por siempre (forever)',
      repeat: 'repetir',
      times: 'veces',
      definePrefix: 'definir',
    },
    scriptPanel: {
      kicker: (count) => `Formato nativo MicroBlocks · ${count} líneas · Listo para importar`,
      title: 'Script fuente (.ubp)',
      scopeComplete: 'Completo (10)',
      scopePwmOnly: 'Solo PWM (5)',
      scopeSingle: (num) => `Modo ${num}`,
      copyBtn: 'Copiar script',
      copiedBtn: 'Copiado',
      downloadBtn: 'Descargar .ubp',
      openInMicroBlocks: 'Abrir en MicroBlocks',
      importTitle: 'Importar en MicroBlocks IDE',
      importStep1: (filename) => `Descarga ${filename} o pulsa «Abrir en MicroBlocks».`,
      importStep2:
        'Conecta tu placa ESP32 por USB en microblocks.fun y ejecuta el programa.',
      importStep3: (boardName, pinsText) =>
        `Conecta los 5 LEDs y el botón en ${boardName} (pines ${pinsText}) y pulsa el botón del Pin 13 para cambiar de modo.`,
      descComplete: 'QliiC Lab :: Juego de luces 5 LEDs (10 modos con botón Pin 13)',
      descPwmOnly: 'QliiC Lab :: 5 modos PWM para 5 LEDs',
      descSingle: (num, title) => `Modo ${num}: ${title}`,
      specHelperOff: 'apagar los 5 LEDs',
      specOndeTri: 'onda triangular fase _',
    },
    footer: {
      left: 'QliiC Lab :: Juego de luces con 5 LEDs — Generador y simulador MicroBlocks (.ubp)',
      right: 'ESP32 DevKit (pines 12, 14, 27, 33, 32 + botón pin 13) · Raspberry PI Pico · micro:bit',
    },
    ledColors: {
      red: 'Rojo',
      amber: 'Amarillo',
      emerald: 'Verde',
      blue: 'Azul',
      white: 'Blanco',
    },
    procedures: {
      chenillard: {
        title: 'Secuencia en cascada',
        shortTitle: 'Cascada',
        rhythmLabel: 'Digital · 5 pasos',
        summary:
          'Enciende los 5 LEDs uno por uno (1 → 2 → 3 → 4 → 5), asegurando un solo LED activo cada vez.',
        pedagogicalNote:
          'Recorre la lista de 5 pines con un bucle for encendiendo y apagando cada salida en orden.',
        ubpSpecLabel: 'modo 1: cascada retardo _ ms ciclos _',
      },
      allerRetour: {
        title: 'Barrido pendular',
        shortTitle: 'Vaivén',
        rhythmLabel: 'Digital · 8 pasos',
        summary:
          'Crea un movimiento fluido de ida y vuelta en los 5 LEDs (1 → 2 → 3 → 4 → 5 → 4 → 3 → 2).',
        pedagogicalNote:
          'Una lista de 8 pasos evita repetir los extremos y mantiene un ritmo constante.',
        ubpSpecLabel: 'modo 2: vaivén retardo _ ms ciclos _',
      },
      extremsCentre: {
        title: 'Extremos y centro',
        shortTitle: 'Extremos / Centro',
        rhythmLabel: 'Digital · 4 pasos simétricos',
        summary:
          'Converge la luz desde los bordes hacia el centro en espejo: (1 y 5) → (2 y 4) → (3) → (2 y 4).',
        pedagogicalNote:
          'Muestra cómo activar pares simétricos de salidas digitales en el mismo instante.',
        ubpSpecLabel: 'modo 3: extremos y centro retardo _ ms ciclos _',
      },
      compteurBinaire: {
        title: 'Contador binario de 5 bits',
        shortTitle: 'Contador binario',
        rhythmLabel: 'Digital · 31 estados (00001→11111)',
        summary:
          'Cuenta en binario del 1 al 31 en los 5 LEDs usando división entera y módulo.',
        pedagogicalNote:
          'Los 5 LEDs representan las potencias de 2: 16, 8, 4, 2 y 1.',
        ubpSpecLabel: 'modo 4: contador binario 5 bits retardo _ ms ciclos _',
      },
      doubleFlash: {
        title: 'Doble destello alterno',
        shortTitle: 'Doble destello',
        rhythmLabel: 'Digital · 2 pulsos/LED',
        summary:
          'Emite dos destellos rápidos en cada uno de los 5 LEDs consecutivamente al doble de cadencia.',
        pedagogicalNote:
          'Combina un bucle for de 5 pines, repeat 2 y medio retardo (retardo / 2).',
        ubpSpecLabel: 'modo 5: doble destello retardo _ ms ciclos _',
      },
      respirationAlternee: {
        title: 'Respiración alterna (PWM)',
        shortTitle: 'Respiración PWM',
        rhythmLabel: 'PWM 0→1023 · rampa suave',
        summary:
          'Aumenta y atenúa gradualmente el brillo de cada uno de los 5 LEDs con analogWriteOp.',
        pedagogicalNote:
          'Introduce la modulación PWM de 10 bits (0 a 1023) mediante rampas suaves en cada pin.',
        ubpSpecLabel: 'modo 6: respiración PWM retardo _ ms ciclos _',
      },
      fonduEnchaine: {
        title: 'Fundido encadenado (PWM)',
        shortTitle: 'Fundido encadenado',
        rhythmLabel: 'PWM · cruce 5 LEDs',
        summary:
          'Transfiere la luz sin cortes (1 → 2 → 3 → 4 → 5 → 1) atenuando un LED mientras sube el siguiente.',
        pedagogicalNote:
          'Emplea valores complementarios (1023 - v) y v para mantener la luminosidad global estable.',
        ubpSpecLabel: 'modo 7: fundido PWM retardo _ ms ciclos _',
      },
      vagueLumineuse: {
        title: 'Onda luminosa 5 fases (PWM)',
        shortTitle: 'Onda 5 fases',
        rhythmLabel: 'PWM · onda continua',
        summary:
          'Propaga una onda luminosa continua en los 5 LEDs con desfase uniforme entre canales.',
        pedagogicalNote:
          'Usa una onda triangular entera (módulo 12) desfasada sobre los 5 pines sin decimales.',
        ubpSpecLabel: 'modo 8: onda 5 fases PWM retardo _ ms ciclos _',
      },
      battementCardiaque: {
        title: 'Latido cardíaco (PWM)',
        shortTitle: 'Latido cardíaco',
        rhythmLabel: 'PWM · doble pico asimétrico',
        summary:
          'Imita un doble latido cardíaco (pico fuerte, eco suave y caída lenta) rotando en los 5 LEDs.',
        pedagogicalNote:
          'Demuestra cómo las envolventes asimétricas logran un pulso orgánico realista.',
        ubpSpecLabel: 'modo 9: latido cardíaco PWM retardo _ ms ciclos _',
      },
      cometeTrainee: {
        title: 'Cometa con estela (PWM)',
        shortTitle: 'Cometa con estela',
        rhythmLabel: 'PWM · estela 5 LEDs',
        summary:
          'Recorre los 5 LEDs con una cabeza brillante (1023) seguida de una estela decreciente (420 → 140 → 40).',
        pedagogicalNote:
          'Compáralo con el modo 02: en 5 LEDs la estela PWM aporta sensación de velocidad e inercia.',
        ubpSpecLabel: 'modo 10: cometa PWM retardo _ ms ciclos _',
      },
    },
  },

  pt: {
    nav: {
      simulator: 'Simulador',
      procedures: 'Modos',
      blocks: 'Blocos visuais',
      script: 'Script .ubp',
      downloadUbp: 'Baixar .ubp',
    },
    hero: {
      kicker: 'MicroBlocks · ESP32 (pinos 12, 14, 27, 33, 32) · Botão de modo Pino 13 (1 a 10)',
      title: 'QliiC Lab :: Jogo de luzes com 5 LEDs',
      subtitle:
        'Teste ao vivo dez modos de piscar em 5 LEDs diferentes (vermelho, amarelo, verde, azul, branco) trocados por um botão no pino 13, depois abra ou baixe o arquivo .ubp no MicroBlocks.',
      languageLabel: 'Idioma',
      intro: {
        projectTitle: 'O projeto',
        projectBody:
          'Bem-vindo a este projeto onde você vai criar o seu próprio jogo de luzes com 5 LEDs de cores diferentes: vermelho, amarelo, verde, azul e branco. Usando uma pequena placa ESP32, você vai programar 10 animações muito legais, da cascata clássica até o cometa e o batimento cardíaco que variam de brilho suavemente.',
        wiringTitle: 'Montagem do circuito',
        wiringBody:
          'Montar o circuito não tem segredo! Você liga cada LED nos pinos 12, 14, 27, 33 e 32 da placa ESP32 com um cabo Dupont de três pinos: o fio branco vai no pino amarelo de sinal, o fio preto vai no GND e nada no meio. Depois é só adicionar um botão no pino 13.',
        experimentTitle: 'Experimentação',
        experimentBody:
          'Antes mesmo de mexer nos fios reais, teste tudo aqui no simulador! Aperte o botão do pino 13 para mudar a variável mode de 1 a 10 e ver cada efeito ao vivo. Altere a velocidade, acompanhe os blocos MicroBlocks acendendo e envie o código para a placa para ver a mágica acontecer.',
        motivation:
          'Pronto para o desafio? Mergulhe nessa aventura, mexa nos ajustes, invente seus próprios ritmos e descubra como eletrônica e programação são divertidas!',
        viewWiringLink: 'Ver esquema de montagem',
      },
    },
    simulator: {
      benchKicker: 'Bancada interativa de 5 LEDs',
      modeSingle: 'Modo ativo (botão)',
      modeSequence: 'Demo auto (10)',
      play: 'Iniciar',
      pause: 'Pausar',
      stepForward: 'Próximo passo',
      reset: 'Reiniciar',
      delayLabel: 'Atraso:',
      buttonTitle: (pin) => `Botão de pressão · Pino ${pin}`,
      buttonClickHint: 'clicar = modo +1',
      buttonPressLabel: 'Pressionar botão Pino 13',
      chronogramTitleDigital: 'Cronograma lógico (5 canais · HIGH / LOW)',
      chronogramTitlePwm: 'Forma de onda de intensidade PWM (5 canais · 0 a 1023)',
      chronogramHint: 'Clique em qualquer etapa para inspecionar o estado exato dos 5 pinos.',
      stepLabel: 'Etapa',
      timeAxis: 'Tempo (t)',
      ledOnDigital: '▲ ACESO (HIGH)',
      ledOffDigital: '○ APAGADO (LOW)',
      pwmOff: '○ PWM 0 (0%)',
      boardBinaryTitle: 'ESTADO 5 BITS',
      boardPwmTitle: 'PWM 10 BITS',
      pinPrefix: 'Pino',
      gndRail: 'BARRAMENTO GND (0 V)',
      transitionPrefix: 'Transição após',
    },
    proceduresPanel: {
      kicker: 'Variável mode (1 a 10) · 5 digitais + 5 PWM',
      title: 'Modos de piscar',
      filterAll: 'Todos (10)',
      filterDigital: 'Digital (5)',
      filterPwm: 'PWM (5)',
      hwTitle: 'Configuração de hardware',
      hwSubtitle: (min, max, voltage) =>
        `Pinos ${min} a ${max} · ${voltage} · Atualiza o script .ubp na hora.`,
      defaultPinsBtn: (pins) => `Padrão (${pins})`,
      ledPinLabel: (idx) => `LED ${idx} (GPIO)`,
      buttonPinLabel: 'Botão (GPIO)',
      cyclesLabel: 'Ciclos por chamada:',
      cycleSingular: 'ciclo',
      cyclePlural: 'ciclos',
    },
    blocks: {
      kicker: 'Visualização de blocos · Sincronizada com a simulação',
      title: 'Blocos MicroBlocks',
      scopeFocused: 'Modo ativo',
      scopeAll: 'Todos (10)',
      definitionPrefix: 'Definição:',
      mainScriptTitle: 'Script principal (seleção por mode 1..10)',
      buttonScriptTitle: (pin) => `Botão Pino ${pin} (incrementa mode de 1 a 10)`,
      helperTitle: 'Auxiliar compartilhado: eteindreToutes (5 LEDs)',
      testInSim: 'Testar no simulador',
      pedagogicalPrefix: 'Conceito pedagógico:',
      whenStarted: 'ao iniciar (whenStarted)',
      forever: 'para sempre (forever)',
      repeat: 'repetir',
      times: 'vezes',
      definePrefix: 'definir',
    },
    scriptPanel: {
      kicker: (count) => `Formato nativo MicroBlocks · ${count} linhas · Pronto para importar`,
      title: 'Código-fonte (.ubp)',
      scopeComplete: 'Completo (10)',
      scopePwmOnly: 'Só PWM (5)',
      scopeSingle: (num) => `Modo ${num}`,
      copyBtn: 'Copiar script',
      copiedBtn: 'Copiado',
      downloadBtn: 'Baixar .ubp',
      openInMicroBlocks: 'Abrir no MicroBlocks',
      importTitle: 'Importar no MicroBlocks IDE',
      importStep1: (filename) => `Baixe ${filename} ou clique em "Abrir no MicroBlocks".`,
      importStep2:
        'Conecte sua placa ESP32 via USB em microblocks.fun e inicie o programa.',
      importStep3: (boardName, pinsText) =>
        `Ligue os 5 LEDs e o botão na placa ${boardName} (pinos ${pinsText}) e pressione o botão no Pino 13 para trocar de modo.`,
      descComplete: 'QliiC Lab :: Jogo de luzes 5 LEDs (10 modos via botão Pino 13)',
      descPwmOnly: 'QliiC Lab :: 5 modos PWM para 5 LEDs',
      descSingle: (num, title) => `Modo ${num}: ${title}`,
      specHelperOff: 'apagar todos os 5 LEDs',
      specOndeTri: 'onda triangular fase _',
    },
    footer: {
      left: 'QliiC Lab :: Jogo de luzes com 5 LEDs — Gerador e simulador MicroBlocks (.ubp)',
      right: 'ESP32 DevKit (pinos 12, 14, 27, 33, 32 + botão pino 13) · Raspberry PI Pico · micro:bit',
    },
    ledColors: {
      red: 'Vermelho',
      amber: 'Amarelo',
      emerald: 'Verde',
      blue: 'Azul',
      white: 'Branco',
    },
    procedures: {
      chenillard: {
        title: 'Sequência em cascata',
        shortTitle: 'Cascata',
        rhythmLabel: 'Digital · 5 tempos',
        summary:
          'Acende os 5 LEDs um de cada vez (1 → 2 → 3 → 4 → 5), mantendo apenas um LED aceso por instante.',
        pedagogicalNote:
          'Percorre a lista de 5 pinos com um laço for acionando HIGH e depois LOW em ordem.',
        ubpSpecLabel: 'modo 1: cascata atraso _ ms ciclos _',
      },
      allerRetour: {
        title: 'Varredura pendular',
        shortTitle: 'Vai e vem',
        rhythmLabel: 'Digital · 8 tempos',
        summary:
          'Cria um movimento contínuo de ida e volta nos 5 LEDs (1 → 2 → 3 → 4 → 5 → 4 → 3 → 2).',
        pedagogicalNote:
          'A lista de 8 posições mantém o ritmo regular sem repetir as extremidades.',
        ubpSpecLabel: 'modo 2: vai e vem atraso _ ms ciclos _',
      },
      extremsCentre: {
        title: 'Extremos e centro',
        shortTitle: 'Extremos / Centro',
        rhythmLabel: 'Digital · 4 tempos simétricos',
        summary:
          'Faz a luz convergir em espelho das bordas para o centro: (1 e 5) → (2 e 4) → (3) → (2 e 4).',
        pedagogicalNote:
          'Mostra como acionar pares simétricos de saídas digitais no mesmo instante.',
        ubpSpecLabel: 'modo 3: extremos e centro atraso _ ms ciclos _',
      },
      compteurBinaire: {
        title: 'Contador binário de 5 bits',
        shortTitle: 'Contador binário',
        rhythmLabel: 'Digital · 31 estados (00001→11111)',
        summary:
          'Conta em binário de 1 a 31 nos 5 LEDs usando divisão inteira e operador módulo.',
        pedagogicalNote:
          'Os 5 LEDs representam as potências de 2: 16, 8, 4, 2 e 1.',
        ubpSpecLabel: 'modo 4: contador binário 5 bits atraso _ ms ciclos _',
      },
      doubleFlash: {
        title: 'Duplo flash alternado',
        shortTitle: 'Duplo flash',
        rhythmLabel: 'Digital · 2 pulsos/LED',
        summary:
          'Dispara dois pulsos rápidos em cada um dos 5 LEDs consecutivamente com o dobro da cadência.',
        pedagogicalNote:
          'Combina laço for nos 5 pinos, repeat 2 e metade do atraso (atraso / 2).',
        ubpSpecLabel: 'modo 5: duplo flash atraso _ ms ciclos _',
      },
      respirationAlternee: {
        title: 'Respiração alternada (PWM)',
        shortTitle: 'Respiração PWM',
        rhythmLabel: 'PWM 0→1023 · rampa suave',
        summary:
          'Aumenta e reduz gradualmente o brilho de cada um dos 5 LEDs com analogWriteOp.',
        pedagogicalNote:
          'Introduz o PWM de 10 bits (0 a 1023) com rampas suaves ascendente e descendente.',
        ubpSpecLabel: 'modo 6: respiração PWM atraso _ ms ciclos _',
      },
      fonduEnchaine: {
        title: 'Transição cruzada (Crossfade)',
        shortTitle: 'Crossfade PWM',
        rhythmLabel: 'PWM · transição 5 LEDs',
        summary:
          'Transfere o brilho continuamente (1 → 2 → 3 → 4 → 5 → 1) sem interrupções entre os LEDs.',
        pedagogicalNote:
          'Usa valores complementares (1023 - v) e v para manter a luminosidade global constante.',
        ubpSpecLabel: 'modo 7: crossfade PWM atraso _ ms ciclos _',
      },
      vagueLumineuse: {
        title: 'Onda luminosa 5 fases (PWM)',
        shortTitle: 'Onda 5 fases',
        rhythmLabel: 'PWM · onda contínua',
        summary:
          'Propaga uma onda luminosa contínua pelos 5 LEDs com defasagem regular entre canais.',
        pedagogicalNote:
          'Calcula uma onda triangular inteira (módulo 12) defasada nos 5 pinos sem ponto flutuante.',
        ubpSpecLabel: 'modo 8: onda 5 fases PWM atraso _ ms ciclos _',
      },
      battementCardiaque: {
        title: 'Batimento cardíaco (PWM)',
        shortTitle: 'Batimento cardíaco',
        rhythmLabel: 'PWM · duplo pico assimétrico',
        summary:
          'Simula um duplo pulso cardíaco (pico forte, eco suave e queda lenta) alternando nos 5 LEDs.',
        pedagogicalNote:
          'Mostra como envoltórias assimétricas criam um efeito luminoso orgânico.',
        ubpSpecLabel: 'modo 9: batimento PWM atraso _ ms ciclos _',
      },
      cometeTrainee: {
        title: 'Cometa com rastro (PWM)',
        shortTitle: 'Cometa com rastro',
        rhythmLabel: 'PWM · rastro 5 LEDs',
        summary:
          'Varre os 5 LEDs com uma cabeça brilhante (1023) seguida de um rastro decrescente (420 → 140 → 40).',
        pedagogicalNote:
          'Compare com o modo 02: em 5 LEDs o rastro PWM cria sensação de velocidade e inércia.',
        ubpSpecLabel: 'modo 10: cometa PWM atraso _ ms ciclos _',
      },
    },
  },

  de: {
    nav: {
      simulator: 'Simulator',
      procedures: 'Modi',
      blocks: 'Visuelle Blöcke',
      script: '.ubp-Skript',
      downloadUbp: '.ubp herunterladen',
    },
    hero: {
      kicker: 'MicroBlocks · ESP32 (Pins 12, 14, 27, 33, 32) · Modus-Taster Pin 13 (1 bis 10)',
      title: 'QliiC Lab :: Lichtspiel mit 5 LEDs',
      subtitle:
        'Teste zehn Blinkmodi live auf 5 verschiedenen LEDs (Rot, Gelb, Grün, Blau, Weiß), umschaltbar per Taster an Pin 13, und öffne oder exportiere die fertige .ubp-Datei direkt in MicroBlocks.',
      languageLabel: 'Sprache',
      intro: {
        projectTitle: 'Das Projekt',
        projectBody:
          'Willkommen zu diesem Projekt, bei dem du dein eigenes Lichtspiel mit 5 bunten LEDs baust: Rot, Gelb, Grün, Blau und Weiß. Mit einer kleinen ESP32-Platine programmierst du 10 coole Lichteffekte – vom klassischen Lauflicht bis zum Kometen und Herzschlag, die ganz sanft heller und dunkler leuchten.',
        wiringTitle: 'Schaltung aufbauen',
        wiringBody:
          'Der Aufbau ist kinderleicht! Du steckst jede LED mit einem 3-Pin-Dupont-Kabel an die Pins 12, 14, 27, 33 und 32 deines ESP32: Das weiße Kabel kommt auf den gelben Signal-Pin, das schwarze auf GND und die Mitte bleibt frei. Zum Schluss schließt du noch einen Drucktaster an Pin 13 an.',
        experimentTitle: 'Ausprobieren & Tüfteln',
        experimentBody:
          'Bevor du echte Kabel anfasst, teste alles direkt hier im Simulator! Drücke den Taster an Pin 13, um die Variable mode von 1 bis 10 durchzuschalten und jeden Effekt live zu sehen. Ändere das Tempo, beobachte die MicroBlocks-Blöcke und lade dein Programm auf die Platine, um echte Magie zu erleben.',
        motivation:
          'Bereit für die Challenge? Leg einfach los, probiere alles aus, erfinde eigene Rhythmen und entdecke, wie viel Spaß Elektronik und Programmieren machen!',
        viewWiringLink: 'Zum Schaltplan',
      },
    },
    simulator: {
      benchKicker: 'Interaktive 5-LED-Testbank',
      modeSingle: 'Aktiver Modus (Taster)',
      modeSequence: 'Auto-Demo (10)',
      play: 'Starten',
      pause: 'Pause',
      stepForward: 'Nächster Schritt',
      reset: 'Zurücksetzen',
      delayLabel: 'Verzögerung:',
      buttonTitle: (pin) => `Drucktaster · Pin ${pin}`,
      buttonClickHint: 'Klick = Modus +1',
      buttonPressLabel: 'Taster Pin 13 drücken',
      chronogramTitleDigital: 'Logik-Zeitdiagramm (5 Kanäle · HIGH / LOW)',
      chronogramTitlePwm: 'PWM-Intensitätsverlauf (5 Kanäle · 0 bis 1023)',
      chronogramHint: 'Klicke auf einen Schritt, um den genauen Zustand aller 5 Pins zu prüfen.',
      stepLabel: 'Schritt',
      timeAxis: 'Zeit (t)',
      ledOnDigital: '▲ AN (HIGH)',
      ledOffDigital: '○ AUS (LOW)',
      pwmOff: '○ PWM 0 (0 %)',
      boardBinaryTitle: '5-BIT-ZUSTAND',
      boardPwmTitle: '10-BIT-PWM',
      pinPrefix: 'Pin',
      gndRail: 'GND-SCHIENE (0 V)',
      transitionPrefix: 'Übergang nach',
    },
    proceduresPanel: {
      kicker: 'Variable mode (1 bis 10) · 5 Digital + 5 PWM',
      title: 'Blinkmodi',
      filterAll: 'Alle (10)',
      filterDigital: 'Digital (5)',
      filterPwm: 'PWM (5)',
      hwTitle: 'Hardware-Konfiguration',
      hwSubtitle: (min, max, voltage) =>
        `Pins ${min} bis ${max} · ${voltage} · Aktualisiert das .ubp-Skript sofort.`,
      defaultPinsBtn: (pins) => `Standard (${pins})`,
      ledPinLabel: (idx) => `LED ${idx} (GPIO)`,
      buttonPinLabel: 'Taster (GPIO)',
      cyclesLabel: 'Zyklen pro Aufruf:',
      cycleSingular: 'Zyklus',
      cyclePlural: 'Zyklen',
    },
    blocks: {
      kicker: 'Blockansicht · Synchronisiert mit der Simulation',
      title: 'MicroBlocks-Blöcke',
      scopeFocused: 'Aktiver Modus',
      scopeAll: 'Alle (10)',
      definitionPrefix: 'Definition:',
      mainScriptTitle: 'Hauptskript (Auswahl per Variable mode 1..10)',
      buttonScriptTitle: (pin) => `Taster Pin ${pin} (zählt mode von 1 bis 10 hoch)`,
      helperTitle: 'Gemeinsame Hilfsprozedur: eteindreToutes (5 LEDs)',
      testInSim: 'Im Simulator testen',
      pedagogicalPrefix: 'Lernprinzip:',
      whenStarted: 'beim Start (whenStarted)',
      forever: 'fortlaufend (forever)',
      repeat: 'wiederhole',
      times: 'Mal',
      definePrefix: 'definiere',
    },
    scriptPanel: {
      kicker: (count) => `Natives MicroBlocks-Format · ${count} Zeilen · Importbereit`,
      title: 'Quellskript (.ubp)',
      scopeComplete: 'Komplett (10)',
      scopePwmOnly: 'Nur PWM (5)',
      scopeSingle: (num) => `Modus ${num}`,
      copyBtn: 'Skript kopieren',
      copiedBtn: 'Kopiert',
      downloadBtn: '.ubp herunterladen',
      openInMicroBlocks: 'In MicroBlocks öffnen',
      importTitle: 'In MicroBlocks IDE importieren',
      importStep1: (filename) => `Lade ${filename} herunter oder klicke auf „In MicroBlocks öffnen“.`,
      importStep2:
        'Verbinde dein ESP32 per USB in microblocks.fun und starte das Skript.',
      importStep3: (boardName, pinsText) =>
        `Schließe die 5 LEDs und den Taster am ${boardName} an (Pins ${pinsText}) und drücke Pin 13 zum Umschalten der Modi.`,
      descComplete: 'QliiC Lab :: Lichtspiel 5 LEDs (10 Modi per Taster Pin 13)',
      descPwmOnly: 'QliiC Lab :: 5 PWM-Modi für 5 LEDs',
      descSingle: (num, title) => `Modus ${num}: ${title}`,
      specHelperOff: 'alle 5 LEDs ausschalten',
      specOndeTri: 'Dreieckswelle Phase _',
    },
    footer: {
      left: 'QliiC Lab :: Lichtspiel mit 5 LEDs — MicroBlocks-Generator & Simulator (.ubp)',
      right: 'ESP32 DevKit (Pins 12, 14, 27, 33, 32 + Taster Pin 13) · Raspberry PI Pico · micro:bit',
    },
    ledColors: {
      red: 'Rot',
      amber: 'Gelb',
      emerald: 'Grün',
      blue: 'Blau',
      white: 'Weiß',
    },
    procedures: {
      chenillard: {
        title: 'Sequenzielles Lauflicht',
        shortTitle: 'Lauflicht',
        rhythmLabel: 'Digital · 5 Schritte',
        summary:
          'Schaltet die 5 LEDs nacheinander ein (1 → 2 → 3 → 4 → 5), sodass stets nur eine LED leuchtet.',
        pedagogicalNote:
          'Durchläuft eine Liste aus 5 Pins per for-Schleife und schaltet jeden Ausgang der Reihe nach.',
        ubpSpecLabel: 'Modus 1: Lauflicht Dauer _ ms Zyklen _',
      },
      allerRetour: {
        title: 'Pendel-Lauflicht',
        shortTitle: 'Hin und her',
        rhythmLabel: 'Digital · 8 Schritte',
        summary:
          'Erzeugt eine flüssige Hin-und-her-Bewegung über alle 5 LEDs (1 → 2 → 3 → 4 → 5 → 4 → 3 → 2).',
        pedagogicalNote:
          'Eine 8-Element-Liste hält den Rhythmus ohne doppeltes Aufleuchten an den Rändern konstant.',
        ubpSpecLabel: 'Modus 2: Pendel Dauer _ ms Zyklen _',
      },
      extremsCentre: {
        title: 'Außen & Mitte symmetrisch',
        shortTitle: 'Außen / Mitte',
        rhythmLabel: 'Digital · 4 symmetrische Schritte',
        summary:
          'Lässt das Licht spiegelbildlich von außen nach innen wandern: (1 & 5) → (2 & 4) → (3) → (2 & 4).',
        pedagogicalNote:
          'Zeigt das gleichzeitige Schalten symmetrischer Ausgangspaare im selben Takt.',
        ubpSpecLabel: 'Modus 3: Außen und Mitte Dauer _ ms Zyklen _',
      },
      compteurBinaire: {
        title: '5-Bit-Binärzähler',
        shortTitle: 'Binärzähler',
        rhythmLabel: 'Digital · 31 Zustände (00001→11111)',
        summary:
          'Zählt binär von 1 bis 31 über alle 5 LEDs mithilfe von Ganzzahldivision und Modulo.',
        pedagogicalNote:
          'Die 5 LEDs stehen für die Zweierpotenzen 16, 8, 4, 2 und 1.',
        ubpSpecLabel: 'Modus 4: 5-Bit-Binärzähler Dauer _ ms Zyklen _',
      },
      doubleFlash: {
        title: 'Wechselnder Doppelblitz',
        shortTitle: 'Doppelblitz',
        rhythmLabel: 'Digital · 2 Impulse/LED',
        summary:
          'Sendet zwei schnelle Blitze auf jeder der 5 LEDs der Reihe nach im doppelten Tempo.',
        pedagogicalNote:
          'Kombiniert eine 5-Pin-for-Schleife mit repeat 2 und halber Dauer (Dauer / 2).',
        ubpSpecLabel: 'Modus 5: Doppelblitz Dauer _ ms Zyklen _',
      },
      respirationAlternee: {
        title: 'Wechselndes Atmen (PWM)',
        shortTitle: 'PWM-Atmen',
        rhythmLabel: 'PWM 0→1023 · sanfte Rampe',
        summary:
          'Dimmt jede der 5 LEDs der Reihe nach weich hoch und herunter mit 10-Bit-PWM (analogWriteOp).',
        pedagogicalNote:
          'Führt die 10-Bit-Pulsweitenmodulation (0 bis 1023) mit sanften Rampen auf allen 5 Pins ein.',
        ubpSpecLabel: 'Modus 6: PWM-Atmen Dauer _ ms Zyklen _',
      },
      fonduEnchaine: {
        title: 'Überblendung (Crossfade)',
        shortTitle: 'Crossfade PWM',
        rhythmLabel: 'PWM · 5-LED-Übergang',
        summary:
          'Blendet nahtlos von einer LED zur nächsten über (1 → 2 → 3 → 4 → 5 → 1) ohne Dunkelphase.',
        pedagogicalNote:
          'Nutzt komplementäre Werte (1023 - v) und v für konstante Gesamthelligkeit.',
        ubpSpecLabel: 'Modus 7: PWM-Crossfade Dauer _ ms Zyklen _',
      },
      vagueLumineuse: {
        title: '5-Phasen-Lichtwelle (PWM)',
        shortTitle: '5-Phasen-Welle',
        rhythmLabel: 'PWM · laufende Welle',
        summary:
          'Lässt eine kontinuierliche Helligkeitswelle gleichmäßig versetzt über alle 5 LEDs wandern.',
        pedagogicalNote:
          'Berechnet eine ganzzahlige Dreieckswelle (Modulo 12) über alle 5 Kanäle ohne Fließkomma.',
        ubpSpecLabel: 'Modus 8: PWM-5-Phasen-Welle Dauer _ ms Zyklen _',
      },
      battementCardiaque: {
        title: 'Herzschlag-Puls (PWM)',
        shortTitle: 'Herzschlag',
        rhythmLabel: 'PWM · asymmetrischer Doppelpuls',
        summary:
          'Imitiert einen doppelten Herzschlag (starker Peak, sanftes Echo, langsames Ausklingen) über alle 5 LEDs.',
        pedagogicalNote:
          'Veranschaulicht organische Lichteffekte durch asymmetrische Helligkeitsstufen.',
        ubpSpecLabel: 'Modus 9: PWM-Herzschlag Dauer _ ms Zyklen _',
      },
      cometeTrainee: {
        title: 'Komet mit Schweif (PWM)',
        shortTitle: 'Kometenschweif',
        rhythmLabel: 'PWM · 5-LED-Schweif',
        summary:
          'Schwenkt eine voll helle Spitze (1023) über 5 LEDs hin und her mit abklingendem Schweif (420 → 140 → 40).',
        pedagogicalNote:
          'Im Vergleich zu Modus 02 verleiht der PWM-Schweif auf 5 LEDs spürbare Dynamik.',
        ubpSpecLabel: 'Modus 10: PWM-Komet Dauer _ ms Zyklen _',
      },
    },
  },

  ar: {
    nav: {
      simulator: 'المحاكي',
      procedures: 'الأوضاع',
      blocks: 'اللبنات المرئية',
      script: 'ملف .ubp',
      downloadUbp: 'تنزيل .ubp',
    },
    hero: {
      kicker: 'MicroBlocks · لوحة ESP32 (الأطراف 12، 14، 27، 33، 32) · زر الوضع على الطرف 13 (1 إلى 10)',
      title: 'QliiC Lab :: لعبة الأضواء بـ 5 مصابيح LED',
      subtitle:
        'جرّب مباشرة عشرة أوضاع للوميض على 5 مصابيح LED مختلفة (أحمر، أصفر، أخضر، أزرق، أبيض) يتم التبديل بينها بزر على الطرف 13، ثم افتح أو نزّل ملف .ubp في MicroBlocks.',
      languageLabel: 'اللغة',
      intro: {
        projectTitle: 'وصف المشروع',
        projectBody:
          'مرحباً بك في هذا المشروع الممتع حيث ستصنع بنفسك لعبة أضواء رائعة بـ 5 مصابيح LED ملونة: أحمر وأصفر وأخضر وأزرق وأبيض. باستخدام لوحة ESP32 الصغيرة، ستبرمج 10 تأثيرات ضوئية مدهشة، من التتابع السريع حتى المذنّب ونبض القلب الذي يتغيّر سطوعه بنعومة.',
        wiringTitle: 'تركيب الدائرة',
        wiringBody:
          'تركيب الدائرة سهل جداً! ستصل كل مصباح LED بالأطراف 12 و14 و27 و33 و32 على لوحة ESP32 بكابل Dupont ثلاثي الأطراف: السلك الأبيض في الطرف الأصفر للإشارة، والسلك الأسود في GND، دون أي سلك في الوسط. ثم تضيف زراً ضاغطاً على الطرف 13.',
        experimentTitle: 'التجربة والاكتشاف',
        experimentBody:
          'حتى قبل لمس الأسلاك الحقيقية، جرّب كل شيء هنا في المحاكي! اضغط على زر الطرف 13 لتبديل المتغير mode من 1 إلى 10 ومشاهدة كل تأثير مباشرة. غيّر السرعة، راقب لبنات MicroBlocks تضيء مع كل خطوة، ثم أرسل برنامجك إلى اللوحة لترى النتيجة بعينيك.',
        motivation:
          'هل أنت مستعد للتحدي؟ انطلق الآن، جرّب الإعدادات، ابتكر إيقاعاتك الخاصة واكتشف كم هي ممتعة الإلكترونيات والبرمجة!',
        viewWiringLink: 'عرض مخطط التوصيل',
      },
    },
    simulator: {
      benchKicker: 'منصة اختبار تفاعلية لـ 5 مصابيح LED',
      modeSingle: 'الوضع النشط (الزر)',
      modeSequence: 'عرض تلقائي (10)',
      play: 'تشغيل',
      pause: 'إيقاف مؤقت',
      stepForward: 'الخطوة التالية',
      reset: 'إعادة ضبط',
      delayLabel: 'التأخير:',
      buttonTitle: (pin) => `زر ضاغط · الطرف ${pin}`,
      buttonClickHint: 'نقر = mode +1',
      buttonPressLabel: 'اضغط زر الطرف 13',
      chronogramTitleDigital: 'المخطط الزمني المنطقي (5 قنوات · HIGH / LOW)',
      chronogramTitlePwm: 'موجة شدة الإضاءة PWM (5 قنوات · 0 إلى 1023)',
      chronogramHint: 'انقر على أي خطوة لفحص الحالة الدقيقة للأطراف الخمسة.',
      stepLabel: 'الخطوة',
      timeAxis: 'الزمن (t)',
      ledOnDigital: '▲ مضاء (HIGH)',
      ledOffDigital: '○ مطفأ (LOW)',
      pwmOff: '○ PWM 0 (0%)',
      boardBinaryTitle: 'حالة 5 بت',
      boardPwmTitle: 'PWM 10-BIT',
      pinPrefix: 'طرف',
      gndRail: 'خط GND (0 V)',
      transitionPrefix: 'انتقال بعد',
    },
    proceduresPanel: {
      kicker: 'المتغير mode (من 1 إلى 10) · 5 رقمية + 5 PWM',
      title: 'أوضاع الوميض',
      filterAll: 'الكل (10)',
      filterDigital: 'رقمي (5)',
      filterPwm: 'PWM (5)',
      hwTitle: 'إعدادات اللوحة والأطراف',
      hwSubtitle: (min, max, voltage) =>
        `الأطراف ${min} إلى ${max} · ${voltage} · يتم تحديث ملف .ubp فورياً.`,
      defaultPinsBtn: (pins) => `الافتراضي (${pins})`,
      ledPinLabel: (idx) => `LED ${idx} (GPIO)`,
      buttonPinLabel: 'الزر (GPIO)',
      cyclesLabel: 'الدورات لكل استدعاء:',
      cycleSingular: 'دورة',
      cyclePlural: 'دورات',
    },
    blocks: {
      kicker: 'عرض مرئي للّبنات · متزامن مع المحاكاة',
      title: 'لبنات MicroBlocks',
      scopeFocused: 'الوضع النشط',
      scopeAll: 'الكل (10)',
      definitionPrefix: 'التعريف:',
      mainScriptTitle: 'البرنامج الرئيسي (اختيار الوضع حسب mode 1..10)',
      buttonScriptTitle: (pin) => `زر الطرف ${pin} (يزيد mode من 1 إلى 10)`,
      helperTitle: 'دالة مساعدة مشتركة: eteindreToutes (5 مصابيح)',
      testInSim: 'اختبار في المحاكي',
      pedagogicalPrefix: 'الفكرة التعليمية:',
      whenStarted: 'عند البدء (whenStarted)',
      forever: 'كرّر باستمرار (forever)',
      repeat: 'كرّر',
      times: 'مرات',
      definePrefix: 'تعريف',
    },
    scriptPanel: {
      kicker: (count) => `صيغة MicroBlocks الأصلية · ${count} سطراً · جاهز للاستيراد`,
      title: 'الكود المصدري (.ubp)',
      scopeComplete: 'كامل (10)',
      scopePwmOnly: 'PWM فقط (5)',
      scopeSingle: (num) => `وضع ${num}`,
      copyBtn: 'نسخ الكود',
      copiedBtn: 'تم النسخ',
      downloadBtn: 'تنزيل .ubp',
      openInMicroBlocks: 'فتح في MicroBlocks',
      importTitle: 'الاستيراد داخل بيئة MicroBlocks',
      importStep1: (filename) => `نزّل الملف ${filename} أو اضغط «فتح في MicroBlocks».`,
      importStep2:
        'وصّل لوحة ESP32 عبر USB داخل microblocks.fun وشغّل البرنامج.',
      importStep3: (boardName, pinsText) =>
        `وصّل المصابيح الخمسة والزر بلوحة ${boardName} (الأطراف ${pinsText}) واضغط الزر على الطرف 13 لتبديل الأوضاع.`,
      descComplete: 'QliiC Lab :: 5 LEDs Light Show (10 modes via Pin 13 button)',
      descPwmOnly: 'QliiC Lab :: 5 PWM modes for 5 LEDs',
      descSingle: (num, title) => `Mode ${num}: ${title}`,
      specHelperOff: 'إطفاء المصابيح الخمسة',
      specOndeTri: 'موجة مثلثية طور _',
    },
    footer: {
      left: 'QliiC Lab :: لعبة الأضواء بـ 5 مصابيح LED — محاكي ومولّد MicroBlocks (.ubp)',
      right: 'ESP32 DevKit (الأطراف 12، 14، 27، 33، 32 + زر الطرف 13) · Raspberry PI Pico · micro:bit',
    },
    ledColors: {
      red: 'أحمر',
      amber: 'أصفر',
      emerald: 'أخضر',
      blue: 'أزرق',
      white: 'أبيض',
    },
    procedures: {
      chenillard: {
        title: 'تتابع تسلسلي',
        shortTitle: 'تتابع',
        rhythmLabel: 'رقمي · 5 خطوات',
        summary:
          'يضيء المصابيح الخمسة بالتناوب (1 ← 2 ← 3 ← 4 ← 5) بحيث يضيء مصباح واحد فقط في كل لحظة.',
        pedagogicalNote:
          'يمرّ على قائمة الأطراف الخمسة عبر حلقة for لتشغيل كل مخرج ثم إطفائه بالتسلسل.',
        ubpSpecLabel: 'وضع 1: تتابع تأخير _ مللي ثانية دورات _',
      },
      allerRetour: {
        title: 'ذهاب وإياب بندولي',
        shortTitle: 'ذهاب وإياب',
        rhythmLabel: 'رقمي · 8 خطوات',
        summary:
          'يولّد حركة انسيابية ذهاباً وإياباً عبر المصابيح الخمسة (1 ← 2 ← 3 ← 4 ← 5 ← 4 ← 3 ← 2).',
        pedagogicalNote:
          'قائمة من 8 خطوات تحافظ على إيقاع منتظم دون تكرار الأطراف.',
        ubpSpecLabel: 'وضع 2: ذهاب وإياب تأخير _ مللي ثانية دورات _',
      },
      extremsCentre: {
        title: 'الأطراف والمركز',
        shortTitle: 'الأطراف / المركز',
        rhythmLabel: 'رقمي · 4 خطوات متماثلة',
        summary:
          'يتقارب الضوء بتماثل من الأطراف نحو الوسط ثم يعود: (1 و 5) ← (2 و 4) ← (3) ← (2 و 4).',
        pedagogicalNote:
          'يوضّح كيفية التحكم في أزواج متماثلة من المخارج الرقمية معاً.',
        ubpSpecLabel: 'وضع 3: الأطراف والمركز تأخير _ مللي ثانية دورات _',
      },
      compteurBinaire: {
        title: 'عدّاد ثنائي 5 بت',
        shortTitle: 'عدّاد ثنائي',
        rhythmLabel: 'رقمي · 31 حالة (00001→11111)',
        summary:
          'يعدّ بالنظام الثنائي من 1 إلى 31 عبر المصابيح الخمسة باستخدام القسمة الصحيحة وباقي القسمة.',
        pedagogicalNote:
          'تمثّل المصابيح الخمسة قوى العدد 2: 16 و 8 و 4 و 2 و 1.',
        ubpSpecLabel: 'وضع 4: عدّاد ثنائي 5 بت تأخير _ مللي ثانية دورات _',
      },
      doubleFlash: {
        title: 'وميض مزدوج متناوب',
        shortTitle: 'وميض مزدوج',
        rhythmLabel: 'رقمي · نبضتان لكل LED',
        summary:
          'يُصدر ومضتين سريعتين على كل مصباح من المصابيح الخمسة بالتتابع وبإيقاع مضاعف.',
        pedagogicalNote:
          'يجمع بين حلقة for على 5 أطراف وتكرار مرتين ونصف التأخير.',
        ubpSpecLabel: 'وضع 5: وميض مزدوج تأخير _ مللي ثانية دورات _',
      },
      respirationAlternee: {
        title: 'تنفّس ضوئي متناوب (PWM)',
        shortTitle: 'تنفّس PWM',
        rhythmLabel: 'PWM 0→1023 · تدرّج ناعم',
        summary:
          'يرفع شدة إضاءة كل مصباح من الخمسة تدريجياً ثم يخفضها بنعومة عبر analogWriteOp.',
        pedagogicalNote:
          'يعرّف بتعديل عرض النبضة PWM بدقة 10 بت عبر منحدر صاعد وآخر هابط.',
        ubpSpecLabel: 'وضع 6: تنفّس PWM تأخير _ مللي ثانية دورات _',
      },
      fonduEnchaine: {
        title: 'تلاشي متقاطع (PWM)',
        shortTitle: 'تلاشي متقاطع',
        rhythmLabel: 'PWM · انتقال بين 5 مصابيح',
        summary:
          'ينقل الضوء بانسيابية (1 ← 2 ← 3 ← 4 ← 5 ← 1) مع خفوت مصباح واشتداد التالي.',
        pedagogicalNote:
          'يعتمد على القيمة المكمّلة (1023 - v) و v للحفاظ على إجمالي إضاءة ثابت.',
        ubpSpecLabel: 'وضع 7: تلاشي متقاطع PWM تأخير _ مللي ثانية دورات _',
      },
      vagueLumineuse: {
        title: 'موجة ضوئية خماسية (PWM)',
        shortTitle: 'موجة خماسية',
        rhythmLabel: 'PWM · موجة متتالية',
        summary:
          'يبثّ موجة إضاءة مستمرة عبر المصابيح الخمسة بفارق طور منتظم بين كل قناة.',
        pedagogicalNote:
          'يستخدم موجة مثلثية صحيحة (باقي القسمة على 12) مزاحة عبر الأطراف الخمسة.',
        ubpSpecLabel: 'وضع 8: موجة خماسية PWM تأخير _ مللي ثانية دورات _',
      },
      battementCardiaque: {
        title: 'نبض قلبي (PWM)',
        shortTitle: 'نبض قلبي',
        rhythmLabel: 'PWM · قمتان غير متماثلتين',
        summary:
          'يحاكي نبض القلب المزدوج (ذروة قوية ثم ارتداد ناعم وخفوت بطيء) بالتناوب على المصابيح الخمسة.',
        pedagogicalNote:
          'يبرز كيف تنتج التأثيرات الطبيعية عن مستويات سطوع غير متماثلة.',
        ubpSpecLabel: 'وضع 9: نبض قلبي PWM تأخير _ مللي ثانية دورات _',
      },
      cometeTrainee: {
        title: 'مذنّب بذيل ضوئي (PWM)',
        shortTitle: 'مذنّب بذيول',
        rhythmLabel: 'PWM · ذيل على 5 مصابيح',
        summary:
          'يمسح المصابيح الخمسة ذهاباً وإياباً برأس ساطع (1023) يتبعه ذيل متدرّج (420 ← 140 ← 40).',
        pedagogicalNote:
          'قارن مع الوضع 02: على 5 مصابيح يمنح ذيل PWM إحساساً واضحاً بالسرعة.',
        ubpSpecLabel: 'وضع 10: مذنّب PWM تأخير _ مللي ثانية دورات _',
      },
    },
  },
};
