import { BoardId, ProcedureId } from '../data/microblocksData';
import { Locale } from './translations';

export interface GuideObjective {
  num: string;
  title: string;
  detail: string;
}

export interface CompetencyGroup {
  axis: string;
  items: string[];
}

export interface ExperimentQuestion {
  num: string;
  level: string;
  question: string;
  hint: string;
  relatedProcedureId?: ProcedureId;
}

export interface BoardPinTip {
  pinoutNote: string;
  gndPins: string;
  caution: string;
}

export interface GuidePageTranslations {
  pageNav: {
    studio: string;
    wiring: string;
    pedagogy: string;
  };
  pedagogy: {
    kicker: string;
    title: string;
    subtitle: string;
    metaLine: string;
    sec1Title: string;
    sec1Intro: string;
    objectives: GuideObjective[];
    sec2Title: string;
    sec2Intro: string;
    competencies: CompetencyGroup[];
    sec3Title: string;
    sec3Intro: string;
    showHint: string;
    hideHint: string;
    tryInStudio: string;
    questions: ExperimentQuestion[];
  };
  wiring: {
    kicker: string;
    title: string;
    subtitle: string;
    boardSelectLabel: string;
    diagramTitle: string;
    diagramSubtitle: string;
    ribbonTitle: string;
    ribbonExplanation: string;
    moduleNoteTitle: string;
    moduleNoteBody: string;
    polarityTitle: string;
    anodeLabel: string;
    anodeDesc: string;
    cathodeLabel: string;
    cathodeDesc: string;
    tableTitle: string;
    colWire: string;
    colLed: string;
    colPin: string;
    colResistor: string;
    colConnection: string;
    wireLabel: (idx: number) => string;
    buttonRowLabel: string;
    commonGndRow: string;
    commonGndDetail: string;
    boardTipsTitle: string;
    gndPinsLabel: string;
    cautionLabel: string;
    checklistTitle: string;
    checklistProgress: (done: number, total: number) => string;
    checklistSteps: string[];
    goToSimulator: string;
    boardTips: Record<BoardId, BoardPinTip>;
  };
}

export const GUIDE_TRANSLATIONS: Record<Locale, GuidePageTranslations> = {
  fr: {
    pageNav: {
      studio: 'Studio & Simulateur',
      wiring: 'Montage',
      pedagogy: 'Guide pédagogique',
    },
    pedagogy: {
      kicker: 'QliiC Lab · Ressource enseignant & élève · Électronique programmable MicroBlocks',
      title: 'Guide pédagogique — Jeu de lumières 5 LEDs & bouton mode',
      subtitle:
        'Objectifs d’apprentissage, compétences visées et pistes de prolongement pour exploiter les 5 LEDs, le bouton de sélection de mode (1 à 10) et les 10 effets (5 numériques + 5 PWM).',
      metaLine:
        'Durée conseillée : 60 à 90 min · Public : Collège, Lycée, Atelier Maker · Cartes : ESP32, Raspberry PI Pico, micro:bit',
      sec1Title: '01. Objectifs pédagogiques',
      sec1Intro:
        'Cette séquence relie le câblage matériel réel à la structuration modulaire du code sous MicroBlocks.',
      objectives: [
        {
          num: '01',
          title: 'Maîtriser les sorties numériques (HIGH / LOW)',
          detail:
            'Commander trois broches GPIO indépendantes avec digitalWriteOp et synchroniser leurs transitions temporelles avec waitMillis.',
        },
        {
          num: '02',
          title: 'Découvrir la modulation PWM (0 à 1023)',
          detail:
            'Passer du clignotement tout-ou-rien à la variation progressive d’intensité lumineuse grâce à analogWriteOp sur 10 bits.',
        },
        {
          num: '03',
          title: 'Structurer un script par procédures réutilisables',
          detail:
            'Découper un comportement complexe en blocs personnalisés paramétrés (délai, cycles) et factoriser une routine utilitaire commune (eteindreToutes).',
        },
        {
          num: '04',
          title: 'Lire un chronogramme et vérifier un montage',
          detail:
            'Associer l’état électrique mesuré sur chaque fil Dupont à sa trace logique dans le temps et diagnostiquer une inversion de polarité ou de broche.',
        },
      ],
      sec2Title: '02. Compétences acquises',
      sec2Intro:
        'À l’issue de la séance, l’apprenant est capable de mobiliser les savoir-faire suivants en autonomie.',
      competencies: [
        {
          axis: 'Électronique & câblage',
          items: [
            'Identifier l’anode (+) et la cathode (−) d’une LED et insérer une résistance de protection (220 Ω) en série.',
            'Connecter une nappe Dupont à 3 fils sur les broches GPIO choisies et établir une masse commune (GND).',
            'Adapter le numéro de broche selon le microcontrôleur utilisé (ESP32, Raspberry PI Pico ou micro:bit).',
          ],
        },
        {
          axis: 'Algorithmique MicroBlocks',
          items: [
            'Créer et appeler des procédures personnalisées (to ...) acceptant des paramètres numériques.',
            'Combiner boucles répétitives (repeat), variables locales (local) et opérateurs arithmétiques (division entière, modulo).',
            'Importer, modifier et téléverser un fichier projet .ubp directement sur la carte.',
          ],
        },
        {
          axis: 'Expérimentation PWM & signaux',
          items: [
            'Expliquer le lien entre rapport cyclique PWM (0 à 1023) et luminosité perçue par l’œil.',
            'Concevoir une rampe linéaire, un fondu croisé (1023 − v) ou une onde déphasée de 120°.',
            'Analyser un chronogramme multi-voies étape par étape pour vérifier la synchronisation.',
          ],
        },
      ],
      sec3Title: '03. Questions pour poursuivre l’expérimentation',
      sec3Intro:
        'Utilisez ces défis ouverts pour prolonger l’activité, encourager l’esprit scientifique et différencier le rythme en classe.',
      showHint: 'Afficher une piste',
      hideHint: 'Masquer la piste',
      tryInStudio: 'Ouvrir cette procédure',
      questions: [
        {
          num: '01',
          level: 'Logique binaire',
          question:
            'Dans la procédure 04 (Compteur binaire), combien de combinaisons distinctes peut-on afficher en incluant l’état « toutes éteintes » ? Que faudrait-il modifier pour compter de 7 à 0 (décompteur) ?',
          hint: 'Avec 3 bits on obtient 2³ = 8 états (de 000 à 111). Pour décompter, initialisez n à 7 et utilisez n += -1 à chaque itération.',
          relatedProcedureId: 'compteurBinaire',
        },
        {
          num: '02',
          level: 'Perception optique PWM',
          question:
            'Dans la procédure 06 (Respiration alternée), l’augmentation de 0 à 512 paraît-elle aussi progressive à l’œil que celle de 512 à 1023 ? Comment obtenir un fondu visuellement plus doux près de zéro ?',
          hint: 'L’œil humain perçoit la lumière de manière logarithmique (correction gamma). Essayez des pas quadratiques comme (i * i) / 4 au lieu d’un pas linéaire de 128.',
          relatedProcedureId: 'respirationAlternee',
        },
        {
          num: '03',
          level: 'Énergie & crossfade',
          question:
            'Dans le Fondu enchaîné (procédure 07), quelle est la somme des deux valeurs PWM à chaque instant ? Quel est l’avantage électrique de maintenir cette somme constante ?',
          hint: 'La somme (1023 - v) + v vaut toujours 1023 : le courant total tiré sur l’alimentation 3,3 V reste quasiment constant pendant la transition.',
          relatedProcedureId: 'fonduEnchaine',
        },
        {
          num: '04',
          level: 'Déphasage & ondes',
          question:
            'La Vague triphasée (procédure 08) décale les LEDs de +0, +4 et +8 sur une période de 12. Que se passe-t-il si vous inversez l’ordre en +0, +8 et +4 ?',
          hint: 'Inverser les décalages inverse le sens de propagation apparent de la vague lumineuse (de la LED 3 vers la LED 1).',
          relatedProcedureId: 'vagueLumineuse',
        },
        {
          num: '05',
          level: 'Interaction capteur',
          question:
            'Comment modifier le script principal (whenStarted) pour changer de procédure uniquement lorsqu’un bouton-poussoir est pressé (ou via le bouton A du micro:bit / BOOT de l’ESP32) ?',
          hint: 'Créez une variable globale mode (1 à 10) incrémentée sur un événement whenButtonPressed, puis utilisez des conditions if (mode == 1) dans la boucle forever.',
          relatedProcedureId: 'cometeTrainee',
        },
        {
          num: '06',
          level: 'Extension matérielle',
          question:
            'Si vous remplacez les 3 LEDs séparées par une seule LED RGB à cathode commune reliée par un câble Dupont 3 fils (R, G, B) + GND, quel effet produisent les procédures 07 et 08 ?',
          hint: 'Les procédures PWM Fondu enchaîné et Vague triphasée transforment automatiquement votre script en arc-en-ciel fluide sur une LED RGB !',
          relatedProcedureId: 'battementCardiaque',
        },
      ],
    },
    wiring: {
      kicker: 'QliiC Lab · Câblage ESP32 · 5 LEDs + Bouton Pin 13 · Fils Dupont Blanc & Noir',
      title: 'Guide de montage — 5 LEDs (12, 14, 27, 33, 32) et bouton (Pin 13)',
      subtitle:
        'Chaque LED (rouge, jaune, verte, bleue, blanche) et le bouton-poussoir sont reliés à la carte ESP32 par un connecteur Dupont 3 pins : fil blanc sur la broche jaune (S), milieu libre (NC) et fil noir sur GND (G).',
      boardSelectLabel: 'Carte sélectionnée :',
      diagramTitle: 'Schéma ESP32 — 5 LEDs + Bouton Pin 13 (fil blanc sur pin jaune, noir sur GND)',
      diagramSubtitle:
        'Connecteurs Dupont 3 pins sans fil au milieu : fil blanc sur la broche jaune S (GPIO) et fil noir sur la masse G (GND).',
      ribbonTitle: 'Code couleur Dupont : Blanc sur pin jaune · Noir sur GND',
      ribbonExplanation:
        'Les 6 connecteurs Dupont conservent leurs 3 pins (S / V / G) sans fil au milieu : le fil blanc se branche sur la pin jaune Signal (GPIO 12, 14, 27, 33, 32 pour les LEDs et GPIO 13 pour le bouton), et le fil noir sur GND.',
      moduleNoteTitle: 'Fonctionnement du bouton sur la broche 13',
      moduleNoteBody:
        'Relié par un fil blanc sur GPIO 13 (pin jaune) et un fil noir sur GND, chaque appui incrémente la variable mode de 1 à 10 (puis revient à 1) pour sélectionner le jeu de lumières actif.',
      polarityTitle: 'Connecteur Dupont 3 pins (Blanc / Vide / Noir)',
      anodeLabel: 'Pin 1 · Fil blanc → Pin jaune (Signal S / GPIO)',
      anodeDesc: 'Pilote chaque LED (numérique ou PWM 0..1023) ou lit le bouton sur la pin 13.',
      cathodeLabel: 'Pin 2 (sans fil / NC) · Pin 3 · Fil noir → GND (G)',
      cathodeDesc: 'Broche centrale laissée vide ; fil noir relié à la masse commune (0 V).',
      tableTitle: 'Tableau de câblage — 5 LEDs + Bouton Pin 13',
      colWire: 'Câble Dupont (3 pins)',
      colLed: 'Composant',
      colPin: 'Pin 1 · Fil blanc (Jaune)',
      colResistor: 'Pin 2 · Milieu (V)',
      colConnection: 'Pin 3 · Fil noir (GND)',
      wireLabel: (idx) => `Câble 3 pins #${idx}`,
      buttonRowLabel: 'Bouton poussoir',
      commonGndRow: 'Rappel câblage',
      commonGndDetail: '6 fils blancs sur les pins jaunes (GPIO 12, 14, 27, 33, 32 et 13) · 6 fils noirs sur GND · milieu NC',
      boardTipsTitle: 'Points d’attention sur la carte ESP32',
      gndPinsLabel: 'Pins jaunes & GND :',
      cautionLabel: 'Précaution matérielle :',
      checklistTitle: 'Vérification avant mise sous tension USB',
      checklistProgress: (done, total) => `${done}/${total} vérifiées`,
      checklistSteps: [
        'Débrancher l’USB de l’ESP32 avant de brancher les 5 LEDs et le bouton-poussoir.',
        'Vérifier que chaque fil blanc est sur la pin jaune (S) et chaque fil noir sur GND (G), sans fil au milieu.',
        'Contrôler l’ordre des 5 LEDs : Rouge (12), Jaune (14), Verte (27), Bleue (33), Blanche (32).',
        'Vérifier le branchement du bouton-poussoir sur la pin 13 (fil blanc sur pin jaune 13, fil noir sur GND).',
        'Rebrancher l’USB, cliquer sur « Ouvrir dans MicroBlocks » et presser le bouton Pin 13 pour parcourir les modes 1 à 10.',
      ],
      goToSimulator: 'Retour au simulateur',
      boardTips: {
        esp32: {
          pinoutNote:
            'Sur votre carte d’extension ESP32, branchez les 5 LEDs sur les colonnes GPIO 12, 14, 27, 33 et 32, et le bouton-poussoir sur GPIO 13 (fil blanc sur la rangée jaune, fil noir sur la rangée noire GND).',
          gndPins: 'Rangée noire GND (G) commune à toutes les colonnes 3 pins de la carte',
          caution:
            'Évitez GPIO 34, 35, 36 et 39 (entrée seule) ainsi que GPIO 6 à 11 (mémoire Flash). Les broches 12, 14, 27, 33 et 32 supportent parfaitement le PWM, et GPIO 13 convient pour le bouton en pull-up.',
        },
        pico: {
          pinoutNote:
            'Les broches GP13 (pin physique 17), GP14 (pin 19) et GP15 (pin 20) se situent en bas à gauche du Pico, juste à côté d’une broche GND (pin 18).',
          gndPins: 'Pins physiques 3, 8, 13, 18, 23, 28, 33 ou 38',
          caution:
            'Attention à ne pas confondre le numéro de pin physique (1 à 40) et le numéro GP (GP0 à GP28) utilisé par MicroBlocks. Toutes les broches GP du Pico gèrent le PWM.',
        },
        microbit: {
          pinoutNote:
            'Utilisez une carte d’extension (breakout) à connecteurs Dupont pour accéder aux broches P0, P1 et P2 en ligne, ou des pinces crocodiles vers fils Dupont mâles.',
          gndPins: 'Anneau GND (à droite du connecteur de bord) ou ligne G du breakout',
          caution:
            'Sur micro:bit, le courant maximal par broche est limité (~5 mA recommandé) : une résistance de 220 Ω à 330 Ω est indispensable pour protéger le microcontrôleur.',
        },
      },
    },
  },

  en: {
    pageNav: {
      studio: 'Studio & Simulator',
      wiring: 'Wiring Guide',
      pedagogy: 'Teaching Guide',
    },
    pedagogy: {
      kicker: 'QliiC Lab · Teacher & Student Resource · MicroBlocks Physical Computing',
      title: 'Pedagogical Guide — 5-LED Light Show & Mode Button',
      subtitle:
        'Learning objectives, target competencies, and inquiry prompts for the 5-LED light show, Pin 13 mode selector (1 to 10), and 10 blinking patterns (5 digital + 5 PWM).',
      metaLine:
        'Suggested duration: 60–90 min · Level: Middle/High School & Maker Labs · Boards: ESP32, Raspberry PI Pico, micro:bit',
      sec1Title: '01. Learning Objectives',
      sec1Intro:
        'This activity bridges physical breadboard wiring with clean, modular procedure design in MicroBlocks.',
      objectives: [
        {
          num: '01',
          title: 'Control digital outputs (HIGH / LOW)',
          detail:
            'Drive three independent GPIO pins using digitalWriteOp and synchronize timing sequences with waitMillis.',
        },
        {
          num: '02',
          title: 'Explore 10-bit PWM intensity control (0 to 1023)',
          detail:
            'Move beyond on/off blinking to smooth brightness ramps, crossfades, and organic light curves using analogWriteOp.',
        },
        {
          num: '03',
          title: 'Structure programs with reusable procedures',
          detail:
            'Decompose complex patterns into parameterized custom blocks (delay, cycles) and a shared cleanup helper (eteindreToutes).',
        },
        {
          num: '04',
          title: 'Read timing diagrams & debug circuits',
          detail:
            'Correlate each Dupont wire voltage level with its live chronogram trace and troubleshoot pin or polarity mistakes.',
        },
      ],
      sec2Title: '02. Acquired Competencies',
      sec2Intro:
        'By the end of the session, learners can independently demonstrate the following skills.',
      competencies: [
        {
          axis: 'Electronics & Wiring',
          items: [
            'Identify LED anode (+) and cathode (−) and place a 220 Ω current-limiting resistor in series.',
            'Wire a 3-wire Dupont ribbon cable to the right GPIO pins and establish a common ground (GND).',
            'Adapt pin assignments across ESP32, Raspberry PI Pico, and BBC micro:bit.',
          ],
        },
        {
          axis: 'MicroBlocks Programming',
          items: [
            'Define and invoke parameterized custom procedures (to ...) with numeric arguments.',
            'Combine loops (repeat), local variables (local), and integer arithmetic (division, modulo).',
            'Import, customize, and run a native .ubp project file on real hardware.',
          ],
        },
        {
          axis: 'PWM & Signal Analysis',
          items: [
            'Explain the relationship between PWM duty cycle (0–1023) and perceived LED brightness.',
            'Design linear fades, complementary crossfades (1023 − v), and 120° phase-shifted waves.',
            'Step through a 3-channel waveform diagram to verify signal timing.',
          ],
        },
      ],
      sec3Title: '03. Questions for Further Experimentation',
      sec3Intro:
        'Use these open-ended inquiry challenges to deepen understanding and differentiate pacing.',
      showHint: 'Show hint',
      hideHint: 'Hide hint',
      tryInStudio: 'Open procedure',
      questions: [
        {
          num: '01',
          level: 'Binary Logic',
          question:
            'In Procedure 04 (Binary Counter), how many total states can 3 LEDs represent including all-off? How would you turn it into a countdown from 7 to 0?',
          hint: '3 bits encode 2³ = 8 states (000 to 111). Start local n at 7 and decrement with n += -1 on each iteration.',
          relatedProcedureId: 'compteurBinaire',
        },
        {
          num: '02',
          level: 'PWM Visual Perception',
          question:
            'In Procedure 06 (PWM Breathing), does the jump from 0 to 512 look as smooth to the eye as 512 to 1023? How could you make low-brightness dimming smoother?',
          hint: 'Human vision is logarithmic (gamma curve). Try a quadratic ramp such as (i * i) / 4 instead of equal +128 steps.',
          relatedProcedureId: 'respirationAlternee',
        },
        {
          num: '03',
          level: 'Power & Crossfading',
          question:
            'In Procedure 07 (Crossfade), what is the sum of the two active PWM values at any instant? Why is keeping that sum constant electrically helpful?',
          hint: '(1023 - v) + v always equals 1023, keeping the total current draw on the 3.3 V rail nearly constant.',
          relatedProcedureId: 'fonduEnchaine',
        },
        {
          num: '04',
          level: 'Wave Phase Shift',
          question:
            'Procedure 08 (3-Phase Wave) offsets channels by +0, +4, and +8 over period 12. What happens visually if you swap the offsets to +0, +8, and +4?',
          hint: 'Swapping the phase offsets reverses the apparent travel direction of the brightness wave.',
          relatedProcedureId: 'vagueLumineuse',
        },
        {
          num: '05',
          level: 'Interactive Input',
          question:
            'How could you modify the main script (whenStarted) so pressing a button switches from one procedure to the next instead of cycling automatically?',
          hint: 'Add a global variable mode (1 to 10) incremented inside a whenButtonPressed script, then branch with if (mode == ...) inside forever.',
          relatedProcedureId: 'cometeTrainee',
        },
        {
          num: '06',
          level: 'Hardware Extension',
          question:
            'If you replace the 3 separate LEDs with one common-cathode RGB LED wired via a 3-wire Dupont cable (R, G, B) + GND, what visual effect do Procedures 07 and 08 produce?',
          hint: 'Crossfade and 3-Phase Wave automatically blend Red, Green, and Blue into a smooth rainbow spectrum!',
          relatedProcedureId: 'battementCardiaque',
        },
      ],
    },
    wiring: {
      kicker: 'QliiC Lab · ESP32 Wiring · 5 LEDs + Pin 13 Button · White & Black Dupont Wires',
      title: 'Wiring Guide — 5 LEDs (12, 14, 27, 33, 32) & Button (Pin 13)',
      subtitle:
        'Each LED (red, yellow, green, blue, white) and the push button connect to the ESP32 via a 3-pin Dupont housing: white wire on yellow signal pin (S), empty middle pin (NC), and black wire on GND (G).',
      boardSelectLabel: 'Selected board:',
      diagramTitle: 'ESP32 Schematic — 5 LEDs + Pin 13 Button (White wire on Yellow pin, Black on GND)',
      diagramSubtitle:
        '3-pin Dupont connectors with no middle wire: white wire on yellow pin S (GPIO) and black wire on ground pin G (GND).',
      ribbonTitle: 'Dupont color convention: White on Yellow pin · Black on GND',
      ribbonExplanation:
        'All 6 Dupont connectors keep their 3-pin housing (S / V / G) with no middle wire: the white wire plugs onto the yellow Signal pin (GPIO 12, 14, 27, 33, 32 for LEDs and GPIO 13 for the button) and the black wire goes to GND.',
      moduleNoteTitle: 'How the Pin 13 push button works',
      moduleNoteBody:
        'Wired with a white wire to GPIO 13 (yellow pin) and black wire to GND, each button press increments the mode variable from 1 to 10 (wrapping back to 1) to select the active lighting pattern.',
      polarityTitle: '3-pin Dupont pinout (White / Empty / Black)',
      anodeLabel: 'Pin 1 · White wire → Yellow pin (Signal S / GPIO)',
      anodeDesc: 'Drives each LED (digital or 10-bit PWM 0–1023) or reads the button on pin 13.',
      cathodeLabel: 'Pin 2 (no wire / NC) · Pin 3 · Black wire → GND (G)',
      cathodeDesc: 'Center pin stays unwired; black wire connects to common ground (0 V).',
      tableTitle: 'Wiring table — 5 LEDs + Pin 13 Button',
      colWire: '3-Pin Dupont Cable',
      colLed: 'Component',
      colPin: 'Pin 1 · White wire (Yellow)',
      colResistor: 'Pin 2 · Center (V)',
      colConnection: 'Pin 3 · Black wire (GND)',
      wireLabel: (idx) => `3-pin cable #${idx}`,
      buttonRowLabel: 'Push button',
      commonGndRow: 'Wiring summary',
      commonGndDetail: '6 white wires on yellow pins (GPIO 12, 14, 27, 33, 32 & 13) · 6 black wires on GND · middle pin NC',
      boardTipsTitle: 'Board-specific wiring notes',
      gndPinsLabel: 'Yellow pins & GND:',
      cautionLabel: 'Hardware caution:',
      checklistTitle: 'Pre-power safety checklist',
      checklistProgress: (done, total) => `${done}/${total} checked`,
      checklistSteps: [
        'Unplug USB from the ESP32 before wiring the 5 LEDs and push button.',
        'Check that every white wire sits on the yellow pin (S) and every black wire sits on GND (G), with no middle wire.',
        'Confirm LED order: Red (12), Yellow (14), Green (27), Blue (33), White (32).',
        'Verify the push button on Pin 13 (white wire on yellow pin 13, black wire on GND).',
        'Reconnect USB, click "Open in MicroBlocks", and press Pin 13 to cycle modes 1 to 10.',
      ],
      goToSimulator: 'Back to simulator',
      boardTips: {
        esp32: {
          pinoutNote:
            'On your ESP32 expansion board, plug the 5 LEDs into GPIO columns 12, 14, 27, 33, and 32, and the push button into GPIO 13 (white wire on the yellow row, black wire on the black GND row).',
          gndPins: 'Black GND (G) row shared across all 3-pin columns on the board',
          caution:
            'Avoid GPIO 34, 35, 36, and 39 (input-only) and GPIO 6–11 (internal flash). GPIO 12, 14, 27, 33, and 32 support hardware PWM cleanly, and GPIO 13 reads the mode button with pull-up.',
        },
        pico: {
          pinoutNote:
            'GP13 (physical pin 17), GP14 (pin 19), and GP15 (pin 20) sit together at the bottom-left of the Pico right next to GND (pin 18).',
          gndPins: 'Physical pins 3, 8, 13, 18, 23, 28, 33, or 38',
          caution:
            'Do not mix up physical pin numbers (1–40) with GP numbers (GP0–GP28) used by MicroBlocks. Every GP pin on the Pico supports PWM.',
        },
        microbit: {
          pinoutNote:
            'Use a micro:bit edge breakout board with Dupont pin headers to access P0, P1, and P2 inline, or alligator-to-Dupont adapter leads.',
          gndPins: 'GND ring on edge connector or G rail on breakout board',
          caution:
            'Keep per-pin current low on micro:bit (~5 mA recommended): always use 220 Ω to 330 Ω resistors to protect the MCU.',
        },
      },
    },
  },

  es: {
    pageNav: {
      studio: 'Estudio y Simulador',
      wiring: 'Montaje',
      pedagogy: 'Guía pedagógica',
    },
    pedagogy: {
      kicker: 'Recurso docente y alumnado · Electrónica programable MicroBlocks',
      title: 'Guía pedagógica — 3 LEDs en digital y PWM',
      subtitle:
        'Objetivos de aprendizaje, competencias adquiridas y preguntas de investigación para trabajar los 10 procedimientos (5 digitales + 5 PWM) en el aula.',
      metaLine:
        'Duración sugerida: 60–90 min · Nivel: Secundaria / Bachillerato / Taller Maker · Placas: ESP32, Raspberry PI Pico, micro:bit',
      sec1Title: '01. Objetivos pedagógicos',
      sec1Intro:
        'Esta secuencia une el montaje eléctrico en protoboard con la programación modular mediante procedimientos en MicroBlocks.',
      objectives: [
        {
          num: '01',
          title: 'Dominar las salidas digitales (HIGH / LOW)',
          detail:
            'Controlar tres pines GPIO independientes con digitalWriteOp y coordinar tiempos precisos con waitMillis.',
        },
        {
          num: '02',
          title: 'Descubrir la modulación PWM (0 a 1023)',
          detail:
            'Pasar del encendido binario a la variación continua de brillo con analogWriteOp de 10 bits.',
        },
        {
          num: '03',
          title: 'Estructurar código mediante procedimientos reutilizables',
          detail:
            'Dividir secuencias en bloques propios con parámetros (retardo, ciclos) y una función auxiliar común (eteindreToutes).',
        },
        {
          num: '04',
          title: 'Interpretar cronogramas y depurar el circuito',
          detail:
            'Relacionar la señal física de cada hilo Dupont con su forma de onda y detectar errores de polaridad o pin.',
        },
      ],
      sec2Title: '02. Competencias adquiridas',
      sec2Intro:
        'Al finalizar la práctica, el estudiante podrá aplicar de forma autónoma las siguientes destrezas.',
      competencies: [
        {
          axis: 'Electrónica y cableado',
          items: [
            'Distinguir ánodo (+) y cátodo (−) de un LED e instalar una resistencia de 220 Ω en serie.',
            'Conectar un cable Dupont de 3 hilos en los pines GPIO correctos y compartir la masa común (GND).',
            'Adaptar la numeración de pines entre ESP32, Raspberry PI Pico y BBC micro:bit.',
          ],
        },
        {
          axis: 'Algoritmia en MicroBlocks',
          items: [
            'Crear e invocar procedimientos personalizados (to ...) con parámetros numéricos.',
            'Combinar bucles (repeat), variables locales (local) y aritmética entera (división y módulo).',
            'Importar, modificar y ejecutar archivos nativos .ubp en la placa física.',
          ],
        },
        {
          axis: 'Experimentación PWM y señales',
          items: [
            'Explicar cómo el ciclo de trabajo PWM (0 a 1023) regula la luminosidad percibida.',
            'Diseñar rampas lineales, fundidos cruzados (1023 − v) y ondas trifásicas desfasadas 120°.',
            'Analizar un cronograma multicanal paso a paso para comprobar la sincronización.',
          ],
        },
      ],
      sec3Title: '03. Preguntas para continuar la experimentación',
      sec3Intro:
        'Plantea estos retos abiertos para profundizar en el aprendizaje y fomentar la indagación científica.',
      showHint: 'Ver pista',
      hideHint: 'Ocultar pista',
      tryInStudio: 'Abrir procedimiento',
      questions: [
        {
          num: '01',
          level: 'Lógica binaria',
          question:
            'En el Procedimiento 04 (Contador binario), ¿cuántas combinaciones totales pueden mostrar 3 LEDs incluyendo todos apagados? ¿Cómo lo convertirías en cuenta regresiva de 7 a 0?',
          hint: '3 bits permiten 2³ = 8 estados (000 a 111). Inicia la variable local n en 7 y usa n += -1 en cada paso.',
          relatedProcedureId: 'compteurBinaire',
        },
        {
          num: '02',
          level: 'Percepción visual PWM',
          question:
            'En el Procedimiento 06 (Respiración PWM), ¿el cambio de 0 a 512 se percibe igual de gradual que de 512 a 1023? ¿Cómo suavizar el brillo en niveles bajos?',
          hint: 'El ojo percibe la luz de forma logarítmica (curva gamma). Prueba una rampa cuadrática como (i * i) / 4 en lugar de pasos lineales de 128.',
          relatedProcedureId: 'respirationAlternee',
        },
        {
          num: '03',
          level: 'Consumo y fundido',
          question:
            'En el Fundido encadenado (Procedimiento 07), ¿cuánto suman los dos valores PWM activos en cada instante? ¿Qué ventaja eléctrica aporta mantener esa suma constante?',
          hint: '(1023 - v) + v siempre suma 1023, manteniendo estable la corriente total en la línea de 3,3 V.',
          relatedProcedureId: 'fonduEnchaine',
        },
        {
          num: '04',
          level: 'Desfase de ondas',
          question:
            'La Onda trifásica (Procedimiento 08) desfasa los canales en +0, +4 y +8 sobre un periodo de 12. ¿Qué ocurre si inviertes el orden a +0, +8 y +4?',
          hint: 'Al intercambiar los desfases, la onda luminosa invierte su sentido aparente de propagación.',
          relatedProcedureId: 'vagueLumineuse',
        },
        {
          num: '05',
          level: 'Interacción con pulsador',
          question:
            '¿Cómo modificarías el script principal (whenStarted) para cambiar de patrón solo al pulsar un botón en lugar de rotar automáticamente?',
          hint: 'Usa una variable global modo (1 a 10) que aumente dentro de whenButtonPressed y selecciona el patrón con bloques if dentro de forever.',
          relatedProcedureId: 'cometeTrainee',
        },
        {
          num: '06',
          level: 'Ampliación hardware',
          question:
            'Si sustituyes los 3 LEDs por un único LED RGB de cátodo común con cable Dupont de 3 hilos (R, G, B) + GND, ¿qué efecto crean los procedimientos 07 y 08?',
          hint: 'Fundido encadenado y Onda trifásica generan automáticamente un arcoíris continuo en el LED RGB.',
          relatedProcedureId: 'battementCardiaque',
        },
      ],
    },
    wiring: {
      kicker: 'QliiC Lab · Cableado ESP32 · 5 LEDs + Botón Pin 13 · Hilos Dupont Blanco y Negro',
      title: 'Guía de montaje — 5 LEDs (12, 14, 27, 33, 32) y botón (Pin 13)',
      subtitle:
        'Cada LED (rojo, amarillo, verde, azul, blanco) y el pulsador se conectan al ESP32 con un conector Dupont de 3 pines: hilo blanco en el pin amarillo (S), centro libre (NC) e hilo negro en GND (G).',
      boardSelectLabel: 'Placa seleccionada:',
      diagramTitle: 'Esquema ESP32 — 5 LEDs + Botón Pin 13 (blanco en pin amarillo, negro en GND)',
      diagramSubtitle:
        'Conectores Dupont de 3 pines sin hilo central: hilo blanco en el pin amarillo S (GPIO) e hilo negro en GND (G).',
      ribbonTitle: 'Código Dupont: Blanco en pin amarillo · Negro en GND',
      ribbonExplanation:
        'Los 6 conectores Dupont mantienen sus 3 pines (S / V / G) sin hilo en el medio: el hilo blanco va al pin amarillo de Señal (GPIO 12, 14, 27, 33, 32 para LEDs y GPIO 13 para el botón) y el negro a GND.',
      moduleNoteTitle: 'Funcionamiento del botón en el pin 13',
      moduleNoteBody:
        'Conectado con hilo blanco en GPIO 13 (pin amarillo) y negro en GND, cada pulsación incrementa la variable mode de 1 a 10 para elegir el efecto luminoso activo.',
      polarityTitle: 'Conector Dupont 3 pines (Blanco / Vacío / Negro)',
      anodeLabel: 'Pin 1 · Hilo blanco → Pin amarillo (Señal S / GPIO)',
      anodeDesc: 'Controla cada LED (digital o PWM 0–1023) o lee el botón en el pin 13.',
      cathodeLabel: 'Pin 2 (sin hilo / NC) · Pin 3 · Hilo negro → GND (G)',
      cathodeDesc: 'Pin central vacío; hilo negro conectado a la masa común (0 V).',
      tableTitle: 'Tabla de cableado — 5 LEDs + Botón Pin 13',
      colWire: 'Cable Dupont (3 pines)',
      colLed: 'Componente',
      colPin: 'Pin 1 · Blanco (Amarillo)',
      colResistor: 'Pin 2 · Centro (V)',
      colConnection: 'Pin 3 · Negro (GND)',
      wireLabel: (idx) => `Cable 3 pines #${idx}`,
      buttonRowLabel: 'Botón pulsador',
      commonGndRow: 'Resumen cableado',
      commonGndDetail: '6 hilos blancos en pines amarillos (GPIO 12, 14, 27, 33, 32 y 13) · 6 hilos negros en GND · centro NC',
      boardTipsTitle: 'Recomendaciones específicas de la placa',
      gndPinsLabel: 'Pines amarillos y GND:',
      cautionLabel: 'Precaución hardware:',
      checklistTitle: 'Lista de verificación antes de conectar el USB',
      checklistProgress: (done, total) => `${done}/${total} comprobadas`,
      checklistSteps: [
        'Desconectar el USB del ESP32 antes de conectar los 5 LEDs y el pulsador.',
        'Comprobar que cada hilo blanco está en el pin amarillo (S) y cada negro en GND (G), sin hilo central.',
        'Confirmar el orden de los 5 LEDs: Rojo (12), Amarillo (14), Verde (27), Azul (33), Blanco (32).',
        'Verificar el pulsador en el Pin 13 (hilo blanco en pin amarillo 13, hilo negro en GND).',
        'Reconectar el USB, pulsar «Abrir en MicroBlocks» y usar el botón Pin 13 para recorrer los modos 1 a 10.',
      ],
      goToSimulator: 'Volver al simulador',
      boardTips: {
        esp32: {
          pinoutNote:
            'En tu placa de expansión ESP32 conecta los 5 LEDs en GPIO 12, 14, 27, 33 y 32, y el pulsador en GPIO 13 (hilo blanco en la fila amarilla, hilo negro en la fila negra GND).',
          gndPins: 'Fila negra GND (G) común a todas las columnas de 3 pines',
          caution:
            'Evita GPIO 34, 35, 36 y 39 (solo entrada) y GPIO 6–11 (memoria flash). GPIO 12, 14, 27, 33 y 32 admiten PWM por hardware sin problema.',
        },
        pico: {
          pinoutNote:
            'GP13 (pin físico 17), GP14 (pin 19) y GP15 (pin 20) se agrupan en la esquina inferior izquierda junto a GND (pin 18).',
          gndPins: 'Pines físicos 3, 8, 13, 18, 23, 28, 33 o 38',
          caution:
            'No confundas el número de pin físico (1–40) con el número GP (GP0–GP28) que utiliza MicroBlocks. Todos los pines GP del Pico admiten PWM.',
        },
        microbit: {
          pinoutNote:
            'Usa una placa de expansión (breakout) con pines Dupont para acceder en línea a P0, P1 y P2, o cables cocodrilo a Dupont.',
          gndPins: 'Anillo GND del conector inferior o línea G de la placa breakout',
          caution:
            'En micro:bit la corriente por pin es limitada (~5 mA recomendados): utiliza siempre resistencias de 220 Ω a 330 Ω.',
        },
      },
    },
  },

  pt: {
    pageNav: {
      studio: 'Estúdio e Simulador',
      wiring: 'Montagem',
      pedagogy: 'Guia pedagógico',
    },
    pedagogy: {
      kicker: 'Recurso para docentes e estudantes · Eletrônica programável MicroBlocks',
      title: 'Guia pedagógico — 3 LEDs em digital e PWM',
      subtitle:
        'Objetivos de aprendizagem, competências desenvolvidas e perguntas de investigação para explorar os 10 procedimentos (5 digitais e 5 PWM) em sala ou oficina.',
      metaLine:
        'Duração sugerida: 60–90 min · Nível: Ensino Fundamental II, Médio e Oficinas Maker · Placas: ESP32, Raspberry PI Pico, micro:bit',
      sec1Title: '01. Objetivos pedagógicos',
      sec1Intro:
        'Esta sequência conecta a montagem física em protoboard à programação modular com procedimentos no MicroBlocks.',
      objectives: [
        {
          num: '01',
          title: 'Dominar saídas digitais (HIGH / LOW)',
          detail:
            'Controlar três pinos GPIO independentes com digitalWriteOp e sincronizar tempos exatos usando waitMillis.',
        },
        {
          num: '02',
          title: 'Explorar a modulação PWM (0 a 1023)',
          detail:
            'Ir além do pisca-pisca binário para criar variações suaves de brilho e ondas luminosas com analogWriteOp de 10 bits.',
        },
        {
          num: '03',
          title: 'Estruturar código com procedimentos reutilizáveis',
          detail:
            'Dividir padrões complexos em blocos próprios com parâmetros (atraso, ciclos) e uma rotina auxiliar compartilhada (eteindreToutes).',
        },
        {
          num: '04',
          title: 'Ler cronogramas e depurar circuitos',
          detail:
            'Relacionar o sinal elétrico de cada fio Dupont à forma de onda temporal e corrigir erros de polaridade ou pino.',
        },
      ],
      sec2Title: '02. Competências adquiridas',
      sec2Intro:
        'Ao final da atividade, o estudante será capaz de aplicar de forma autônoma as seguintes habilidades.',
      competencies: [
        {
          axis: 'Eletrônica e montagem',
          items: [
            'Identificar ânodo (+) e cátodo (−) de um LED e ligar um resistor limitador de 220 Ω em série.',
            'Conectar um cabo Dupont de 3 fios nos pinos GPIO corretos e compartilhar o terra comum (GND).',
            'Adaptar o mapeamento de pinos entre ESP32, Raspberry PI Pico e BBC micro:bit.',
          ],
        },
        {
          axis: 'Algoritmos no MicroBlocks',
          items: [
            'Criar e chamar procedimentos personalizados (to ...) com parâmetros numéricos.',
            'Combinar laços (repeat), variáveis locais (local) e aritmética inteira (divisão e módulo).',
            'Importar, personalizar e executar arquivos nativos .ubp diretamente na placa.',
          ],
        },
        {
          axis: 'Experimentação PWM e sinais',
          items: [
            'Explicar a relação entre o ciclo de trabalho PWM (0 a 1023) e o brilho percebido pelo olho.',
            'Projetar rampas lineares, transições cruzadas (1023 − v) e ondas trifásicas defasadas em 120°.',
            'Analisar um cronograma de 3 canais passo a passo para validar a sincronização.',
          ],
        },
      ],
      sec3Title: '03. Perguntas para continuar a experimentação',
      sec3Intro:
        'Use estes desafios abertos para aprofundar a compreensão e incentivar a investigação científica.',
      showHint: 'Mostrar pista',
      hideHint: 'Ocultar pista',
      tryInStudio: 'Abrir procedimento',
      questions: [
        {
          num: '01',
          level: 'Lógica binária',
          question:
            'No Procedimento 04 (Contador binário), quantas combinações totais 3 LEDs conseguem exibir incluindo todos apagados? Como transformá-lo em contagem regressiva de 7 a 0?',
          hint: '3 bits codificam 2³ = 8 estados (000 a 111). Inicialize a variável local n em 7 e use n += -1 a cada iteração.',
          relatedProcedureId: 'compteurBinaire',
        },
        {
          num: '02',
          level: 'Percepção visual PWM',
          question:
            'No Procedimento 06 (Respiração PWM), o salto de 0 para 512 parece tão gradual ao olho quanto de 512 para 1023? Como suavizar a variação em brilhos baixos?',
          hint: 'A visão humana responde de forma logarítmica (curva gama). Experimente uma rampa quadrática como (i * i) / 4 em vez de passos lineares de 128.',
          relatedProcedureId: 'respirationAlternee',
        },
        {
          num: '03',
          level: 'Energia e crossfade',
          question:
            'Na Transição cruzada (Procedimento 07), qual é a soma dos dois valores PWM ativos a cada instante? Qual a vantagem elétrica de manter essa soma constante?',
          hint: '(1023 - v) + v sempre totaliza 1023, mantendo a corrente total na linha de 3,3 V quase constante durante a transição.',
          relatedProcedureId: 'fonduEnchaine',
        },
        {
          num: '04',
          level: 'Defasagem de ondas',
          question:
            'A Onda trifásica (Procedimento 08) defasa os canais em +0, +4 e +8 num período de 12. O que acontece visualmente se você trocar para +0, +8 e +4?',
          hint: 'Trocar os deslocamentos inverte o sentido aparente de propagação da onda luminosa (do LED 3 para o LED 1).',
          relatedProcedureId: 'vagueLumineuse',
        },
        {
          num: '05',
          level: 'Interação com botão',
          question:
            'Como alterar o script principal (whenStarted) para trocar de procedimento apenas ao pressionar um botão em vez de alternar automaticamente?',
          hint: 'Crie uma variável global modo (1 a 10) incrementada no bloco whenButtonPressed e selecione o padrão com condições if dentro do forever.',
          relatedProcedureId: 'cometeTrainee',
        },
        {
          num: '06',
          level: 'Expansão de hardware',
          question:
            'Se você substituir os 3 LEDs separados por um único LED RGB de cátodo comum ligado com cabo Dupont de 3 fios (R, G, B) + GND, qual efeito os procedimentos 07 e 08 criam?',
          hint: 'Os padrões Crossfade e Onda trifásica misturam R, G e B automaticamente em um arco-íris fluido no LED RGB!',
          relatedProcedureId: 'battementCardiaque',
        },
      ],
    },
    wiring: {
      kicker: 'QliiC Lab · Montagem ESP32 · 5 LEDs + Botão Pino 13 · Fios Dupont Branco e Preto',
      title: 'Guia de montagem — 5 LEDs (12, 14, 27, 33, 32) e botão (Pino 13)',
      subtitle:
        'Cada LED (vermelho, amarelo, verde, azul, branco) e o botão ligam-se ao ESP32 por um conector Dupont de 3 pinos: fio branco no pino amarelo (S), centro livre (NC) e fio preto no GND (G).',
      boardSelectLabel: 'Placa selecionada:',
      diagramTitle: 'Esquema ESP32 — 5 LEDs + Botão Pino 13 (branco no pino amarelo, preto no GND)',
      diagramSubtitle:
        'Conectores Dupont de 3 pinos sem fio no meio: fio branco no pino amarelo S (GPIO) e fio preto no GND (G).',
      ribbonTitle: 'Código Dupont: Branco no pino amarelo · Preto no GND',
      ribbonExplanation:
        'Os 6 conectores Dupont mantêm os 3 pinos (S / V / G) sem fio no centro: o fio branco conecta-se ao pino amarelo Sinal (GPIO 12, 14, 27, 33, 32 para LEDs e GPIO 13 para o botão) e o fio preto ao GND.',
      moduleNoteTitle: 'Como funciona o botão no pino 13',
      moduleNoteBody:
        'Ligado com fio branco em GPIO 13 (pino amarelo) e preto no GND, cada clique incrementa a variável mode de 1 a 10 para escolher o efeito luminoso ativo.',
      polarityTitle: 'Conector Dupont 3 pinos (Branco / Vazio / Preto)',
      anodeLabel: 'Pino 1 · Fio branco → Pino amarelo (Sinal S / GPIO)',
      anodeDesc: 'Aciona cada LED (digital ou PWM 0–1023) ou lê o botão no pino 13.',
      cathodeLabel: 'Pino 2 (sem fio / NC) · Pino 3 · Fio preto → GND (G)',
      cathodeDesc: 'Pino central livre; fio preto ligado ao terra comum (0 V).',
      tableTitle: 'Tabela de ligação — 5 LEDs + Botão Pino 13',
      colWire: 'Cabo Dupont (3 pinos)',
      colLed: 'Componente',
      colPin: 'Pino 1 · Branco (Amarelo)',
      colResistor: 'Pino 2 · Meio (V)',
      colConnection: 'Pino 3 · Preto (GND)',
      wireLabel: (idx) => `Cabo 3 pinos #${idx}`,
      buttonRowLabel: 'Botão de pressão',
      commonGndRow: 'Resumo da ligação',
      commonGndDetail: '6 fios brancos nos pinos amarelos (GPIO 12, 14, 27, 33, 32 e 13) · 6 fios pretos no GND · centro NC',
      boardTipsTitle: 'Observações específicas da placa',
      gndPinsLabel: 'Pinos amarelos e GND:',
      cautionLabel: 'Cuidado de hardware:',
      checklistTitle: 'Checklist de segurança antes de ligar o USB',
      checklistProgress: (done, total) => `${done}/${total} verificadas`,
      checklistSteps: [
        'Desconectar o USB do ESP32 antes de ligar os 5 LEDs e o botão.',
        'Conferir se cada fio branco está no pino amarelo (S) e cada preto no GND (G), sem fio no centro.',
        'Confirmar a ordem dos 5 LEDs: Vermelho (12), Amarelo (14), Verde (27), Azul (33), Branco (32).',
        'Verificar o botão no Pino 13 (fio branco no pino amarelo 13, fio preto no GND).',
        'Reconectar o USB, clicar em "Abrir no MicroBlocks" e apertar o Pino 13 para testar os modos 1 a 10.',
      ],
      goToSimulator: 'Voltar ao simulador',
      boardTips: {
        esp32: {
          pinoutNote:
            'Na placa expansora ESP32 ligue os 5 LEDs nas colunas GPIO 12, 14, 27, 33 e 32, e o botão em GPIO 13 (fio branco na fileira amarela, fio preto na fileira preta GND).',
          gndPins: 'Fileira preta GND (G) comum a todas as colunas de 3 pinos',
          caution:
            'Evite GPIO 34, 35, 36 e 39 (somente entrada) e GPIO 6–11 (memória flash). GPIO 12, 14, 27, 33 e 32 suportam PWM perfeitamente.',
        },
        pico: {
          pinoutNote:
            'GP13 (pino físico 17), GP14 (pino 19) e GP15 (pino 20) ficam juntos no canto inferior esquerdo do Pico, bem ao lado do GND (pino 18).',
          gndPins: 'Pinos físicos 3, 8, 13, 18, 23, 28, 33 ou 38',
          caution:
            'Não confunda o número do pino físico (1–40) com o número GP (GP0–GP28) usado pelo MicroBlocks. Todos os pinos GP do Pico suportam PWM.',
        },
        microbit: {
          pinoutNote:
            'Use uma placa expansora (breakout) com pinos Dupont para acessar P0, P1 e P2 em linha, ou cabos jacaré para Dupont.',
          gndPins: 'Anel GND no conector de borda ou barramento G da placa breakout',
          caution:
            'No micro:bit a corrente por pino é reduzida (~5 mA recomendados): use sempre resistores de 220 Ω a 330 Ω para proteger o microcontrolador.',
        },
      },
    },
  },

  de: {
    pageNav: {
      studio: 'Studio & Simulator',
      wiring: 'Aufbau',
      pedagogy: 'Lehrleitfaden',
    },
    pedagogy: {
      kicker: 'Ressource für Lehrkräfte & Lernende · MicroBlocks Physical Computing',
      title: 'Pädagogischer Leitfaden — 3 LEDs digital & mit PWM',
      subtitle:
        'Lernziele, erworbene Kompetenzen und weiterführende Forschungsfragen für den Einsatz der 10 Prozeduren (5 Digital + 5 PWM) im Unterricht oder Maker-Workshop.',
      metaLine:
        'Empfohlene Dauer: 60–90 Min. · Zielgruppe: Sekundarstufe & Maker-Labs · Boards: ESP32, Raspberry PI Pico, micro:bit',
      sec1Title: '01. Lernziele',
      sec1Intro:
        'Diese Unterrichtseinheit verbindet den realen Schaltungsaufbau auf dem Steckbrett mit modularer Programmierung in MicroBlocks.',
      objectives: [
        {
          num: '01',
          title: 'Digitale Ausgänge sicher ansteuern (HIGH / LOW)',
          detail:
            'Drei unabhängige GPIO-Pins mit digitalWriteOp schalten und Zeitabläufe präzise über waitMillis koordinieren.',
        },
        {
          num: '02',
          title: '10-Bit-PWM-Helligkeitssteuerung entdecken (0 bis 1023)',
          detail:
            'Über einfaches An/Aus-Blinken hinaus weiche Helligkeitsrampen, Überblendungen und Wellen mit analogWriteOp erzeugen.',
        },
        {
          num: '03',
          title: 'Programme durch wiederverwendbare Prozeduren strukturieren',
          detail:
            'Komplexe Muster in eigene parametrisierte Blöcke (Dauer, Zyklen) und eine gemeinsame Hilfsprozedur (eteindreToutes) aufteilen.',
        },
        {
          num: '04',
          title: 'Zeitdiagramme lesen und Schaltungen prüfen',
          detail:
            'Den elektrischen Zustand jeder Dupont-Leitung mit dem Signalverlauf abgleichen und Polungs- oder Pin-Fehler beheben.',
        },
      ],
      sec2Title: '02. Erworbene Kompetenzen',
      sec2Intro:
        'Am Ende der Einheit können die Lernenden die folgenden Fähigkeiten eigenständig anwenden.',
      competencies: [
        {
          axis: 'Elektronik & Verdrahtung',
          items: [
            'Anode (+) und Kathode (−) einer LED erkennen und einen 220-Ω-Vorwiderstand in Reihe schalten.',
            'Ein 3-adriges Dupont-Flachbandkabel an die gewählten GPIO-Pins anschließen und eine gemeinsame Masse (GND) herstellen.',
            'Pin-Belegungen gezielt an ESP32, Raspberry PI Pico oder BBC micro:bit anpassen.',
          ],
        },
        {
          axis: 'Algorithmik in MicroBlocks',
          items: [
            'Eigene Prozeduren (to ...) mit numerischen Parametern definieren und aufrufen.',
            'Schleifen (repeat), lokale Variablen (local) und Ganzzahlarithmetik (Division, Modulo) kombinieren.',
            'Eine native .ubp-Projektdatei importieren, anpassen und direkt auf dem Mikrocontroller ausführen.',
          ],
        },
        {
          axis: 'PWM-Experimente & Signalanalyse',
          items: [
            'Den Zusammenhang zwischen PWM-Tastverhältnis (0–1023) und wahrgenommener Helligkeit erklären.',
            'Lineare Rampen, komplementäre Überblendungen (1023 − v) und um 120° phasenverschobene Wellen entwerfen.',
            'Ein 3-Kanal-Zeitdiagramm Schritt für Schritt auswerten, um die Synchronisation zu prüfen.',
          ],
        },
      ],
      sec3Title: '03. Fragen zur weiteren Erforschung',
      sec3Intro:
        'Nutze diese offenen Impulse, um das Verständnis zu vertiefen und eigene Experimente anzuregen.',
      showHint: 'Hinweis anzeigen',
      hideHint: 'Hinweis ausblenden',
      tryInStudio: 'Prozedur öffnen',
      questions: [
        {
          num: '01',
          level: 'Binärlogik',
          question:
            'Wie viele Gesamtzustände können 3 LEDs in Prozedur 04 (Binärzähler) inklusive „alle aus“ darstellen? Wie baust du ihn zu einem Countdown von 7 auf 0 um?',
          hint: '3 Bit ergeben 2³ = 8 Zustände (000 bis 111). Starte die lokale Variable n bei 7 und nutze n += -1 in jedem Durchlauf.',
          relatedProcedureId: 'compteurBinaire',
        },
        {
          num: '02',
          level: 'PWM-Wahrnehmung',
          question:
            'Wirkt der Sprung von 0 auf 512 in Prozedur 06 (PWM-Atmen) für das Auge genauso gleichmäßig wie 512 auf 1023? Wie lässt sich das Dimmen im dunklen Bereich glätten?',
          hint: 'Das menschliche Auge nimmt Helligkeit logarithmisch wahr (Gammakurve). Teste eine quadratische Rampe wie (i * i) / 4 statt konstanter +128-Schritte.',
          relatedProcedureId: 'respirationAlternee',
        },
        {
          num: '03',
          level: 'Strom & Crossfade',
          question:
            'Welche Summe ergeben die beiden aktiven PWM-Werte in Prozedur 07 (Crossfade) zu jedem Zeitpunkt? Welchen elektrischen Vorteil hat eine konstante Summe?',
          hint: '(1023 - v) + v ergibt immer 1023 — der Gesamtstrom auf der 3,3-V-Leitung bleibt während der Überblendung nahezu konstant.',
          relatedProcedureId: 'fonduEnchaine',
        },
        {
          num: '04',
          level: 'Phasenversatz',
          question:
            'Prozedur 08 (3-Phasen-Welle) versetzt die Kanäle um +0, +4 und +8 bei Periode 12. Was passiert sichtbar, wenn du die Reihenfolge zu +0, +8 und +4 tauschst?',
          hint: 'Durch das Vertauschen kehrt sich die scheinbare Laufrichtung der Lichtwelle um (von LED 3 zu LED 1).',
          relatedProcedureId: 'vagueLumineuse',
        },
        {
          num: '05',
          level: 'Taster-Steuerung',
          question:
            'Wie lässt sich das Hauptskript (whenStarted) ändern, damit erst ein Tastendruck zur nächsten Prozedur wechselt statt des automatischen Durchlaufs?',
          hint: 'Lege eine globale Variable modus (1 bis 10) an, die per whenButtonPressed hochgezählt wird, und verzweige mit if-Blöcken in forever.',
          relatedProcedureId: 'cometeTrainee',
        },
        {
          num: '06',
          level: 'Hardware-Erweiterung',
          question:
            'Welcher Effekt entsteht bei den Prozeduren 07 und 08, wenn du die 3 einzelnen LEDs durch eine gemeinsame-Kathode-RGB-LED mit 3-adrigem Dupont-Kabel (R, G, B) + GND ersetzt?',
          hint: 'Crossfade und 3-Phasen-Welle mischen Rot, Grün und Blau automatisch zu einem fließenden Regenbogenverlauf!',
          relatedProcedureId: 'battementCardiaque',
        },
      ],
    },
    wiring: {
      kicker: 'QliiC Lab · ESP32-Aufbau · 5 LEDs + Taster Pin 13 · Weiße & Schwarze Dupont-Kabel',
      title: 'Aufbauanleitung — 5 LEDs (12, 14, 27, 33, 32) & Taster (Pin 13)',
      subtitle:
        'Jede LED (Rot, Gelb, Grün, Blau, Weiß) und der Taster werden per 3-Pin-Dupont-Stecker mit dem ESP32 verbunden: weiße Ader am gelben Pin (S), Mitte frei (NC) und schwarze Ader an GND (G).',
      boardSelectLabel: 'Ausgewähltes Board:',
      diagramTitle: 'ESP32-Schaltplan — 5 LEDs + Taster Pin 13 (Weiß auf Gelb, Schwarz auf GND)',
      diagramSubtitle:
        '3-Pin-Dupont-Stecker ohne mittlere Ader: weiße Ader am gelben Signal-Pin S (GPIO) und schwarze Ader an GND (G).',
      ribbonTitle: 'Dupont-Farbcode: Weiß auf gelbem Pin · Schwarz auf GND',
      ribbonExplanation:
        'Alle 6 Dupont-Stecker behalten das 3-Pin-Gehäuse (S / V / G) ohne mittlere Ader: die weiße Ader kommt auf den gelben Signal-Pin (GPIO 12, 14, 27, 33, 32 für LEDs und GPIO 13 für den Taster) und die schwarze Ader auf GND.',
      moduleNoteTitle: 'Funktion des Tasters an Pin 13',
      moduleNoteBody:
        'Mit weißer Ader an GPIO 13 (gelber Pin) und schwarzer Ader an GND zählt jeder Tastendruck die Variable mode von 1 bis 10 hoch und wählt so den aktiven Lichteffekt.',
      polarityTitle: '3-Pin-Dupont-Stecker (Weiß / Frei / Schwarz)',
      anodeLabel: 'Pin 1 · Weiße Ader → Gelber Pin (Signal S / GPIO)',
      anodeDesc: 'Steuert jede LED (digital oder PWM 0–1023) oder liest den Taster an Pin 13.',
      cathodeLabel: 'Pin 2 (ohne Ader / NC) · Pin 3 · Schwarze Ader → GND (G)',
      cathodeDesc: 'Mittlerer Pin bleibt leer; schwarze Ader führt zur gemeinsamen Masse (0 V).',
      tableTitle: 'Anschlusstabelle — 5 LEDs + Taster Pin 13',
      colWire: 'Dupont-Kabel (3 Pins)',
      colLed: 'Bauteil',
      colPin: 'Pin 1 · Weiß (Gelb)',
      colResistor: 'Pin 2 · Mitte (V)',
      colConnection: 'Pin 3 · Schwarz (GND)',
      wireLabel: (idx) => `3-Pin-Kabel #${idx}`,
      buttonRowLabel: 'Drucktaster',
      commonGndRow: 'Verdrahtungshinweis',
      commonGndDetail: '6 weiße Adern an gelben Pins (GPIO 12, 14, 27, 33, 32 & 13) · 6 schwarze Adern an GND · Mitte NC',
      boardTipsTitle: 'Board-spezifische Hinweise',
      gndPinsLabel: 'Gelbe Pins & GND:',
      cautionLabel: 'Hardware-Hinweis:',
      checklistTitle: 'Sicherheits-Check vor dem USB-Anschluss',
      checklistProgress: (done, total) => `${done}/${total} geprüft`,
      checklistSteps: [
        'USB-Kabel vom ESP32 trennen, bevor die 5 LEDs und der Taster gesteckt werden.',
        'Prüfen, dass jede weiße Ader am gelben Pin (S) und jede schwarze Ader an GND (G) liegt (Mitte frei).',
        'Reihenfolge der 5 LEDs prüfen: Rot (12), Gelb (14), Grün (27), Blau (33), Weiß (32).',
        'Taster an Pin 13 prüfen (weiße Ader auf gelbem Pin 13, schwarze Ader auf GND).',
        'USB einstecken, auf „In MicroBlocks öffnen“ klicken und mit Pin 13 durch die Modi 1 bis 10 schalten.',
      ],
      goToSimulator: 'Zurück zum Simulator',
      boardTips: {
        esp32: {
          pinoutNote:
            'Stecke auf deinem ESP32-Erweiterungsboard die 5 LEDs auf GPIO 12, 14, 27, 33 und 32 sowie den Taster auf GPIO 13 (weiße Ader auf gelber Reihe, schwarze Ader auf schwarzer GND-Reihe).',
          gndPins: 'Schwarze GND-Reihe (G) gemeinsam für alle 3-Pin-Spalten',
          caution:
            'Meide GPIO 34, 35, 36 und 39 (nur Eingang) sowie GPIO 6–11 (interner Flash). GPIO 12, 14, 27, 33 und 32 unterstützen Hardware-PWM problemlos.',
        },
        pico: {
          pinoutNote:
            'GP13 (physischer Pin 17), GP14 (Pin 19) und GP15 (Pin 20) liegen unten links auf dem Pico direkt neben GND (Pin 18).',
          gndPins: 'Physische Pins 3, 8, 13, 18, 23, 28, 33 oder 38',
          caution:
            'Verwechsle nicht die physische Pin-Nummer (1–40) mit der GP-Nummer (GP0–GP28) in MicroBlocks. Alle GP-Pins des Pico unterstützen PWM.',
        },
        microbit: {
          pinoutNote:
            'Nutze ein micro:bit Breakout-Board mit Dupont-Stiftleisten für P0, P1 und P2 in einer Reihe oder Krokodilklemmen-auf-Dupont-Adapter.',
          gndPins: 'GND-Ring am Randstecker oder G-Schiene auf dem Breakout-Board',
          caution:
            'Beim micro:bit ist der maximale Strom pro Pin begrenzt (~5 mA empfohlen): 220-Ω- bis 330-Ω-Widerstände schützen den Mikrocontroller zuverlässig.',
        },
      },
    },
  },

  ar: {
    pageNav: {
      studio: 'المحاكي والبرنامج',
      wiring: 'دليل التوصيل',
      pedagogy: 'الدليل التربوي',
    },
    pedagogy: {
      kicker: 'مرجع للمعلّم والمتعلّم · الإلكترونيات المبرمجة عبر MicroBlocks',
      title: 'الدليل التربوي — 3 مصابيح LED بالتحكم الرقمي و PWM',
      subtitle:
        'الأهداف التعليمية، الكفايات المكتسبة، وأسئلة استقصائية لمواصلة التجريب مع الإجراءات العشرة (5 رقمية و5 بتدرّج الإضاءة PWM).',
      metaLine:
        'المدة المقترحة: 60 إلى 90 دقيقة · المستوى: إعدادي، ثانوي وورش الصناع · اللوحات: ESP32 و Raspberry PI Pico و micro:bit',
      sec1Title: '01. الأهداف التربوية',
      sec1Intro:
        'تربط هذه الحصة بين التركيب الكهربائي العملي وهيكلة البرمجة المعيارية داخل بيئة MicroBlocks.',
      objectives: [
        {
          num: '01',
          title: 'إتقان المخارج الرقمية (HIGH / LOW)',
          detail:
            'التحكم في ثلاثة أطراف GPIO مستقلة عبر digitalWriteOp وضبط التوقيت الزمني بدقة باستخدام waitMillis.',
        },
        {
          num: '02',
          title: 'اكتشاف تعديل عرض النبضة PWM (0 إلى 1023)',
          detail:
            'الانتقال من الوميض الثنائي إلى تدرّج شدة الإضاءة السلس عبر analogWriteOp بدقة 10 بت.',
        },
        {
          num: '03',
          title: 'هيكلة الكود بإجراءات قابلة لإعادة الاستخدام',
          detail:
            'تقسيم الأنماط إلى دوال مخصّصة بمعاملات (التأخير، الدورات) ودالة مساعدة مشتركة لإطفاء المصابيح (eteindreToutes).',
        },
        {
          num: '04',
          title: 'قراءة المخطط الزمني وتشخيص الدارة',
          detail:
            'ربط الحالة الكهربائية على كل سلك Dupont بالموجة الزمنية واكتشاف أخطاء القطبية أو أرقام الأطراف.',
        },
      ],
      sec2Title: '02. الكفايات المكتسبة',
      sec2Intro:
        'في نهاية النشاط يصبح المتعلّم قادراً على توظيف المهارات التالية باستقلالية.',
      competencies: [
        {
          axis: 'الإلكترونيات والتوصيل',
          items: [
            'التمييز بين المصعد (+) والمهبط (−) لمصباح LED وإدراج مقاومة حماية 220 Ω على التوالي.',
            'توصيل كابل Dupont ثلاثي الأسلاك بالأطراف الصحيحة وتوحيد الأرضي المشترك (GND).',
            'ملاءمة أرقام الأطراف حسب اللوحة المستخدمة (ESP32 أو Raspberry PI Pico أو micro:bit).',
          ],
        },
        {
          axis: 'الخوارزميات في MicroBlocks',
          items: [
            'إنشاء واستدعاء إجراءات مخصّصة (to ...) تقبل معاملات عددية.',
            'الدمج بين الحلقات (repeat) والمتغيرات المحلية (local) والعمليات الحسابية (القسمة وباقي القسمة).',
            'استيراد ملف .ubp وتعديله وتشغيله مباشرة على المتحكّم الدقيق.',
          ],
        },
        {
          axis: 'تجريب PWM وتحليل الإشارات',
          items: [
            'تفسير العلاقة بين نسبة التشغيل PWM (من 0 إلى 1023) وشدة الإضاءة المدركة بصرياً.',
            'تصميم تدرّج خطي، تلاشي متقاطع (1023 − v)، وموجة ثلاثية الطور بفارق 120°.',
            'تحليل مخطط زمني ثلاثي القنوات خطوة بخطوة للتحقق من التزامن.',
          ],
        },
      ],
      sec3Title: '03. أسئلة لمواصلة التجريب',
      sec3Intro:
        'اعتمد هذه التحديات المفتوحة لتوسيع الاستكشاف وتنويع مستوى الصعوبة داخل الورشة.',
      showHint: 'إظهار تلميح',
      hideHint: 'إخفاء التلميح',
      tryInStudio: 'فتح هذا الإجراء',
      questions: [
        {
          num: '01',
          level: 'المنطق الثنائي',
          question:
            'في الإجراء 04 (العدّاد الثنائي)، كم عدد الحالات الممكنة مع 3 مصابيح عند احتساب حالة الإطفاء الكامل؟ كيف تحوّله إلى عدّاد تنازلي من 7 إلى 0؟',
          hint: 'ثلاثة بتات تعطي 2³ = 8 حالات (من 000 إلى 111). ابدأ المتغير المحلي n بالقيمة 7 واستخدم n += -1 في كل تكرار.',
          relatedProcedureId: 'compteurBinaire',
        },
        {
          num: '02',
          level: 'الإدراك البصري لـ PWM',
          question:
            'في الإجراء 06 (التنفّس الضوئي)، هل يبدو الانتقال من 0 إلى 512 سلساً للعين بقدر الانتقال من 512 إلى 1023؟ كيف نجعل التدرّج أنعم عند الإضاءة الخافتة؟',
          hint: 'تدرك العين الضوء بشكل لوغاريتمي (منحنى غاما). جرّب تدرّجاً تربيعياً مثل (i * i) / 4 بدلاً من خطوات خطية ثابتة.',
          relatedProcedureId: 'respirationAlternee',
        },
        {
          num: '03',
          level: 'الطاقة والتلاشي المتقاطع',
          question:
            'في التلاشي المتقاطع (الإجراء 07)، ما مجموع قيمتي PWM النشطتين في كل لحظة؟ وما الفائدة الكهربائية من ثبات هذا المجموع؟',
          hint: 'المجموع (1023 - v) + v يساوي دائماً 1023، مما يحافظ على تيار إجمالي شبه ثابت على خط 3.3 فولت.',
          relatedProcedureId: 'fonduEnchaine',
        },
        {
          num: '04',
          level: 'إزاحة الطور والموجات',
          question:
            'الموجة الثلاثية (الإجراء 08) تزيح القنوات بـ +0 و +4 و +8 خلال دورة من 12 خطوة. ماذا يحدث بصرياً إذا عكست الترتيب إلى +0 و +8 و +4؟',
          hint: 'تبديل الإزاحات يعكس اتجاه انتشار الموجة الضوئية الظاهري من المصباح 3 نحو المصباح 1.',
          relatedProcedureId: 'vagueLumineuse',
        },
        {
          num: '05',
          level: 'التفاعل بزر ضاغط',
          question:
            'كيف تعدّل البرنامج الرئيسي (whenStarted) لينتقل بين الإجراءات عند الضغط على زر بدلاً من التبديل التلقائي المستمر؟',
          hint: 'أنشئ متغيراً عاماً mode من 1 إلى 10 يزداد عند حدث whenButtonPressed، ثم استخدم شروط if داخل حلقة forever.',
          relatedProcedureId: 'cometeTrainee',
        },
        {
          num: '06',
          level: 'توسيع عتادي',
          question:
            'إذا استبدلت المصابيح الثلاثة بمصباح RGB واحد ذي مهبط مشترك موصول بكابل Dupont ثلاثي الأسلاك (R و G و B) مع GND، ما التأثير الناتج عن الإجراءين 07 و 08؟',
          hint: 'يحوّل التلاشي المتقاطع والموجة الثلاثية مصباح RGB تلقائياً إلى قوس قزح انسيابي متغيّر الألوان.',
          relatedProcedureId: 'battementCardiaque',
        },
      ],
    },
    wiring: {
      kicker: 'QliiC Lab · توصيل ESP32 · 5 مصابيح LED + زر الطرف 13 · أسلاك Dupont أبيض وأسود',
      title: 'دليل التركيب — 5 مصابيح LED (12، 14، 27، 33، 32) والزر (الطرف 13)',
      subtitle:
        'يُوصل كل مصباح LED (أحمر، أصفر، أخضر، أزرق، أبيض) والزر الضاغط بلوحة ESP32 عبر موصّل Dupont ثلاثي الأطراف: السلك الأبيض على الطرف الأصفر (S)، الوسط فارغ (NC)، والسلك الأسود على GND (G).',
      boardSelectLabel: 'اللوحة المختارة:',
      diagramTitle: 'مخطط ESP32 — 5 مصابيح + زر الطرف 13 (سلك أبيض على الأصفر وأسود على GND)',
      diagramSubtitle:
        'موصّلات Dupont ثلاثية الأطراف دون سلك أوسط: السلك الأبيض على الطرف الأصفر S (GPIO) والسلك الأسود على GND (G).',
      ribbonTitle: 'دليل ألوان Dupont: أبيض على الطرف الأصفر · أسود على GND',
      ribbonExplanation:
        'تحافظ الموصّلات الستة على أطرافها الثلاثة (S / V / G) دون سلك في المنتصف: يتصل السلك الأبيض بالطرف الأصفر للإشارة (GPIO 12 و 14 و 27 و 33 و 32 للمصابيح و GPIO 13 للزر) والسلك الأسود بالأرضي GND.',
      moduleNoteTitle: 'مبدأ عمل الزر على الطرف 13',
      moduleNoteBody:
        'عند الضغط على الزر الموصول بالطرف 13 (سلك أبيض على الطرف الأصفر وأسود على GND)، يزداد المتغير mode من 1 إلى 10 لاختيار نمط الإضاءة النشط.',
      polarityTitle: 'موصّل Dupont ثلاثي الأطراف (أبيض / فارغ / أسود)',
      anodeLabel: 'الطرف 1 · سلك أبيض ← الطرف الأصفر (إشارة S / GPIO)',
      anodeDesc: 'يتحكم في كل مصباح LED (رقمي أو PWM) أو يقرأ حالة الزر على الطرف 13.',
      cathodeLabel: 'الطرف 2 (دون سلك / NC) · الطرف 3 · سلك أسود ← GND (G)',
      cathodeDesc: 'الطرف الأوسط فارغ، والسلك الأسود متصل بالأرضي المشترك (0 V).',
      tableTitle: 'جدول التوصيل — 5 مصابيح LED + زر الطرف 13',
      colWire: 'كابل Dupont (3 أطراف)',
      colLed: 'المكوّن',
      colPin: 'الطرف 1 · أبيض (أصفر)',
      colResistor: 'الطرف 2 · الوسط (V)',
      colConnection: 'الطرف 3 · أسود (GND)',
      wireLabel: (idx) => `كابل 3 أطراف #${idx}`,
      buttonRowLabel: 'زر ضاغط',
      commonGndRow: 'ملخص التوصيل',
      commonGndDetail: '6 أسلاك بيضاء على الأطراف الصفراء (GPIO 12 و 14 و 27 و 33 و 32 و 13) · 6 أسلاك سوداء على GND · الوسط NC',
      boardTipsTitle: 'ملاحظات خاصة بهذه اللوحة',
      gndPinsLabel: 'الأطراف الصفراء و GND:',
      cautionLabel: 'تنبيه عتادي:',
      checklistTitle: 'قائمة التحقق قبل توصيل كابل USB',
      checklistProgress: (done, total) => `تم التحقق من ${done}/${total}`,
      checklistSteps: [
        'فصل كابل USB عن لوحة ESP32 قبل توصيل المصابيح الخمسة والزر.',
        'التحقق من وضع كل سلك أبيض على الطرف الأصفر (S) وكل سلك أسود على GND (G) دون سلك أوسط.',
        'مراجعة ترتيب المصابيح الخمسة: أحمر (12)، أصفر (14)، أخضر (27)، أزرق (33)، أبيض (32).',
        'التحقق من توصيل الزر الضاغط على الطرف 13 (أبيض على الأصفر 13 وأسود على GND).',
        'إعادة توصيل USB والضغط على «فتح في MicroBlocks» وتجربة الزر للتنقل بين الأوضاع 1 إلى 10.',
      ],
      goToSimulator: 'العودة إلى المحاكي',
      boardTips: {
        esp32: {
          pinoutNote:
            'على لوحة توسعة ESP32، وصّل المصابيح الخمسة بالأعمدة GPIO 12 و 14 و 27 و 33 و 32، والزر بالعمود GPIO 13 (السلك الأبيض على الصف الأصفر والأسود على صف GND الأسود).',
          gndPins: 'صف GND الأسود (G) المشترك لكل الأعمدة ثلاثية الأطراف',
          caution:
            'تجنّب الأطراف 34 و 35 و 36 و 39 (إدخال فقط) وكذلك 6 إلى 11 (ذاكرة الفلاش). الأطراف 12 و 14 و 27 و 33 و 32 تدعم PWM العتادي بكفاءة.',
        },
        pico: {
          pinoutNote:
            'تقع الأطراف GP13 (الطرف 17) و GP14 (الطرف 19) و GP15 (الطرف 20) أسفل يسار اللوحة بجوار طرف GND (الطرف 18).',
          gndPins: 'الأطراف الفيزيائية 3 أو 8 أو 13 أو 18 أو 23 أو 28 أو 33 أو 38',
          caution:
            'لا تخلط بين رقم الطرف الفيزيائي (1 إلى 40) ورقم GP (من GP0 إلى GP28) المستخدم في MicroBlocks. جميع أطراف GP تدعم PWM.',
        },
        microbit: {
          pinoutNote:
            'استخدم لوحة توسعة (Breakout) بمخارج Dupont للوصول إلى P0 و P1 و P2 بانتظام، أو مشابك تمساح محوّلة إلى Dupont.',
          gndPins: 'حلقة GND على الحافة السفلية أو صف G على لوحة التوسعة',
          caution:
            'تيار المخرج محدود في micro:bit (يُفضّل أقل من 5 مللي أمبير): استخدام مقاومة 220 Ω إلى 330 Ω ضروري لحماية الشريحة.',
        },
      },
    },
  },
};
