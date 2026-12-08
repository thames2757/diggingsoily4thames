import { DifficultyLevel, MathOperation } from '../types/game';

export type LanguageCode = 'en' | 'id' | 'th' | 'zh' | 'ja' | 'es' | 'fr';

export interface LanguageOption {
  code: LanguageCode;
  nativeLabel: string;
}

export const LANGUAGE_OPTIONS: LanguageOption[] = [
  { code: 'en', nativeLabel: 'English' },
  { code: 'id', nativeLabel: 'Bahasa Indonesia' },
  { code: 'th', nativeLabel: 'ไทย' },
  { code: 'zh', nativeLabel: '中文' },
  { code: 'ja', nativeLabel: '日本語' },
  { code: 'es', nativeLabel: 'Español' },
  { code: 'fr', nativeLabel: 'Français' },
];

export interface Translations {
  subtitle: string;
  soundOn: string;
  soundOff: string;
  restart: string;
  languageLabel: string;
  score: string;
  diamonds: string;
  correct: string;
  incorrect: string;
  chooseLevel: string;
  levels: Record<DifficultyLevel, { label: string; topic: string; summaryName: string }>;
  promptPlay: string;
  promptDone: string;
  promptDiamond: string;
  blockLeftSingular: string;
  blockLeftPlural: string;
  legendCorrect: string;
  legendWrong: string;
  legendFinish: (total: number) => string;
  digTileAria: (layer: string, row: number, col: number) => string;
  layers: string[];
  operations: Record<MathOperation, string>;
  challengeSuffix: string;
  diamondDiscovered: string;
  answerForPoints: string;
  questionTimer: string;
  hurry: string;
  answered: string;
  timesUp: string;
  whatIsAnswer: string;
  correctFeedback: string;
  timeoutFeedback: (expr: string, ans: number) => string;
  wrongFeedback: (expr: string, ans: number) => string;
  keepDigging: string;
  allSoilDug: string;
  encouragements: {
    perfect: string;
    great: string;
    good: string;
    default: string;
  };
  finalScore: string;
  accuracy: string;
  correctPointsLabel: string;
  incorrectPointsLabel: string;
  excavatedSummary: (total: number) => string;
  playAgain: string;
}

export const TRANSLATIONS: Record<LanguageCode, Translations> = {
  en: {
    subtitle: 'Dig the earth · Find sparkling diamonds · Solve math to score!',
    soundOn: 'Sound On',
    soundOff: 'Sound Off',
    restart: 'Restart',
    languageLabel: 'Language',
    score: 'Score',
    diamonds: 'Diamonds',
    correct: 'Correct',
    incorrect: 'Incorrect',
    chooseLevel: 'Choose Level:',
    levels: {
      easy: {
        label: 'Easy',
        topic: 'Ones & Tens (+)',
        summaryName: 'Easy (Addition · Ones & Tens)',
      },
      medium: {
        label: 'Medium',
        topic: 'Subtraction (−)',
        summaryName: 'Medium (Subtraction)',
      },
      hard: {
        label: 'Hard',
        topic: 'Multiply & Divide (× ÷)',
        summaryName: 'Hard (Multiplication & Division)',
      },
    },
    promptPlay: 'Click or tap any soil block to dig!',
    promptDone: 'All soil excavated!',
    promptDiamond: 'Diamond found! Solve the math question to keep digging.',
    blockLeftSingular: 'block left',
    blockLeftPlural: 'blocks left',
    legendCorrect: 'Correct Answer: +2 pts',
    legendWrong: 'Wrong Answer: -1 pt (min 0)',
    legendFinish: (total) => `Dig all ${total} blocks to finish`,
    digTileAria: (layer, row, col) => `Dig ${layer} block at row ${row}, column ${col}`,
    layers: ['Topsoil', 'Sandy Loam', 'Clay Layer', 'Deep Umber', 'Mineral Earth', 'Deep Bedrock'],
    operations: {
      addition: 'Addition',
      subtraction: 'Subtraction',
      multiplication: 'Multiplication',
      division: 'Division',
    },
    challengeSuffix: 'Challenge',
    diamondDiscovered: 'Diamond Discovered!',
    answerForPoints: 'Answer correctly for +2 points',
    questionTimer: 'Question Timer',
    hurry: 'Hurry!',
    answered: 'Answered',
    timesUp: "Time's Up",
    whatIsAnswer: 'What is the answer?',
    correctFeedback: 'Awesome job! You earned +2 points!',
    timeoutFeedback: (expr, ans) => `Time's up (-1 point). ${expr} = ${ans}.`,
    wrongFeedback: (expr, ans) => `Not quite (-1 point). ${expr} = ${ans}.`,
    keepDigging: 'Keep Digging',
    allSoilDug: 'All Soil Dug!',
    encouragements: {
      perfect: 'Perfect Math Master!',
      great: 'Super Treasure Hunter!',
      good: 'Awesome Effort, Miner!',
      default: 'Great digging, Explorer!',
    },
    finalScore: 'Final Score',
    accuracy: 'Accuracy',
    correctPointsLabel: 'Correct (+2)',
    incorrectPointsLabel: 'Incorrect (-1)',
    excavatedSummary: (total) => `You excavated all ${total} soil blocks across the mine!`,
    playAgain: 'Play Again',
  },
  th: {
    subtitle: 'ขุดดิน · ค้นหาเพชรระยิบระยับ · ตอบคำถามคณิตศาสตร์เพื่อสะสมคะแนน!',
    soundOn: 'เปิดเสียง',
    soundOff: 'ปิดเสียง',
    restart: 'เริ่มใหม่',
    languageLabel: 'ภาษา',
    score: 'คะแนน',
    diamonds: 'เพชร',
    correct: 'ตอบถูก',
    incorrect: 'ตอบผิด',
    chooseLevel: 'เลือกระดับ:',
    levels: {
      easy: {
        label: 'ง่าย',
        topic: 'หลักหน่วยและหลักสิบ (+)',
        summaryName: 'ง่าย (บวก · หลักหน่วยและหลักสิบ)',
      },
      medium: {
        label: 'ปานกลาง',
        topic: 'การลบ (−)',
        summaryName: 'ปานกลาง (การลบ)',
      },
      hard: {
        label: 'ยาก',
        topic: 'คูณและหาร (× ÷)',
        summaryName: 'ยาก (การคูณและการหาร)',
      },
    },
    promptPlay: 'คลิกหรือแตะบล็อกดินเพื่อขุด!',
    promptDone: 'ขุดดินครบทั้งหมดแล้ว!',
    promptDiamond: 'เจอเพชรแล้ว! ตอบคำถามคณิตเพื่อขุดต่อ',
    blockLeftSingular: 'ช่องที่เหลือ',
    blockLeftPlural: 'ช่องที่เหลือ',
    legendCorrect: 'ตอบถูก: +2 คะแนน',
    legendWrong: 'ตอบผิด: -1 คะแนน (ต่ำสุด 0)',
    legendFinish: (total) => `ขุดให้ครบทั้ง ${total} ช่องเพื่อจบเกม`,
    digTileAria: (layer, row, col) => `ขุดดินชั้น ${layer} แถวที่ ${row} คอลัมน์ที่ ${col}`,
    layers: ['หน้าดิน', 'ดินร่วนปนทราย', 'ชั้นดินเหนียว', 'ดินน้ำตาลเข้ม', 'ดินแร่ธาตุ', 'ชั้นหินลึก'],
    operations: {
      addition: 'การบวก',
      subtraction: 'การลบ',
      multiplication: 'การคูณ',
      division: 'การหาร',
    },
    challengeSuffix: 'ท้าทาย',
    diamondDiscovered: 'ค้นพบเพชร!',
    answerForPoints: 'ตอบถูกเพื่อรับ +2 คะแนน',
    questionTimer: 'เวลาตอบคำถาม',
    hurry: 'เร็วเข้า!',
    answered: 'ตอบแล้ว',
    timesUp: 'หมดเวลา',
    whatIsAnswer: 'คำตอบคือเท่าไร?',
    correctFeedback: 'เก่งมาก! คุณได้รับ +2 คะแนน!',
    timeoutFeedback: (expr, ans) => `หมดเวลา (-1 คะแนน) ${expr} = ${ans}`,
    wrongFeedback: (expr, ans) => `ยังไม่ถูกนะ (-1 คะแนน) ${expr} = ${ans}`,
    keepDigging: 'ขุดต่อ',
    allSoilDug: 'ขุดดินครบหมดแล้ว!',
    encouragements: {
      perfect: 'สุดยอดปรมาจารย์คณิตศาสตร์!',
      great: 'นักล่าสมบัติตัวจริง!',
      good: 'พยายามได้ดีมาก นักขุด!',
      default: 'ขุดได้เยี่ยมมาก นักสำรวจ!',
    },
    finalScore: 'คะแนนรวม',
    accuracy: 'ความแม่นยำ',
    correctPointsLabel: 'ตอบถูก (+2)',
    incorrectPointsLabel: 'ตอบผิด (-1)',
    excavatedSummary: (total) => `คุณขุดบล็อกดินครบทั้ง ${total} ช่องในเหมืองแล้ว!`,
    playAgain: 'เล่นอีกครั้ง',
  },
  zh: {
    subtitle: '挖掘泥土 · 寻找闪亮钻石 · 解答数学题赢取积分！',
    soundOn: '声音开启',
    soundOff: '声音关闭',
    restart: '重新开始',
    languageLabel: '语言',
    score: '分数',
    diamonds: '钻石',
    correct: '答对',
    incorrect: '答错',
    chooseLevel: '选择难度：',
    levels: {
      easy: {
        label: '简单',
        topic: '个位与十位 (+)',
        summaryName: '简单（个位与十位加法）',
      },
      medium: {
        label: '中等',
        topic: '减法 (−)',
        summaryName: '中等（减法）',
      },
      hard: {
        label: '困难',
        topic: '乘法与除法 (× ÷)',
        summaryName: '困难（乘法与除法）',
      },
    },
    promptPlay: '点击或轻触任意土块开始挖掘！',
    promptDone: '所有泥土已挖完！',
    promptDiamond: '发现钻石！解答数学题后继续挖掘。',
    blockLeftSingular: '块剩余',
    blockLeftPlural: '块剩余',
    legendCorrect: '答对：+2 分',
    legendWrong: '答错：-1 分（最低 0）',
    legendFinish: (total) => `挖完所有 ${total} 个土块即可完成`,
    digTileAria: (layer, row, col) => `挖掘第 ${row} 行第 ${col} 列的${layer}土块`,
    layers: ['表层土', '沙壤土', '黏土层', '深褐土', '矿物土', '深层基岩'],
    operations: {
      addition: '加法',
      subtraction: '减法',
      multiplication: '乘法',
      division: '除法',
    },
    challengeSuffix: '挑战',
    diamondDiscovered: '发现钻石！',
    answerForPoints: '答对可得 +2 分',
    questionTimer: '答题计时',
    hurry: '抓紧时间！',
    answered: '已作答',
    timesUp: '时间到',
    whatIsAnswer: '答案是多少？',
    correctFeedback: '太棒了！你获得了 +2 分！',
    timeoutFeedback: (expr, ans) => `时间到（-1 分）。${expr} = ${ans}。`,
    wrongFeedback: (expr, ans) => `差一点（-1 分）。${expr} = ${ans}。`,
    keepDigging: '继续挖掘',
    allSoilDug: '全部挖完啦！',
    encouragements: {
      perfect: '完美的数学大师！',
      great: '超级寻宝猎人！',
      good: '干得不错，小矿工！',
      default: '挖得真棒，探险家！',
    },
    finalScore: '最终得分',
    accuracy: '正确率',
    correctPointsLabel: '答对 (+2)',
    incorrectPointsLabel: '答错 (-1)',
    excavatedSummary: (total) => `你已经挖完了矿洞里的全部 ${total} 个土块！`,
    playAgain: '再玩一次',
  },
  ja: {
    subtitle: '土を掘って · キラキラのダイヤを見つけて · 算数クイズで得点しよう！',
    soundOn: 'サウンドオン',
    soundOff: 'サウンドオフ',
    restart: 'やり直す',
    languageLabel: '言語',
    score: 'スコア',
    diamonds: 'ダイヤ',
    correct: '正解',
    incorrect: '不正解',
    chooseLevel: 'レベル選択:',
    levels: {
      easy: {
        label: 'かんたん',
        topic: '一の位と十の位 (+)',
        summaryName: 'かんたん（たし算・一の位と十の位）',
      },
      medium: {
        label: 'ふつう',
        topic: 'ひき算 (−)',
        summaryName: 'ふつう（ひき算）',
      },
      hard: {
        label: 'むずかしい',
        topic: 'かけ算とわり算 (× ÷)',
        summaryName: 'むずかしい（かけ算とわり算）',
      },
    },
    promptPlay: '土ブロックをクリックまたはタップして掘ろう！',
    promptDone: 'すべての土を掘り終えました！',
    promptDiamond: 'ダイヤ発見！算数問題に答えて掘り続けよう。',
    blockLeftSingular: 'ブロック残り',
    blockLeftPlural: 'ブロック残り',
    legendCorrect: '正解: +2 点',
    legendWrong: '不正解: -1 点（最小 0）',
    legendFinish: (total) => `全 ${total} ブロックを掘ると終了`,
    digTileAria: (layer, row, col) => `${row}行${col}列の${layer}ブロックを掘る`,
    layers: ['表土', '砂質土', '粘土層', '深層土', '鉱物層', '岩盤層'],
    operations: {
      addition: 'たし算',
      subtraction: 'ひき算',
      multiplication: 'かけ算',
      division: 'わり算',
    },
    challengeSuffix: 'チャレンジ',
    diamondDiscovered: 'ダイヤを発見！',
    answerForPoints: '正解すると +2 点！',
    questionTimer: '残り時間',
    hurry: '急いで！',
    answered: '回答済み',
    timesUp: '時間切れ',
    whatIsAnswer: '答えはいくつ？',
    correctFeedback: 'すごい！+2 点獲得！',
    timeoutFeedback: (expr, ans) => `時間切れ（-1 点）。${expr} = ${ans} です。`,
    wrongFeedback: (expr, ans) => `おしい！（-1 点）。${expr} = ${ans} です。`,
    keepDigging: '掘り続ける',
    allSoilDug: 'すべて掘り終えました！',
    encouragements: {
      perfect: 'パーフェクトな算数マスター！',
      great: 'スーパートレジャーハンター！',
      good: 'よくがんばったね！',
      default: '素晴らしい発掘でした！',
    },
    finalScore: '最終スコア',
    accuracy: '正答率',
    correctPointsLabel: '正解 (+2)',
    incorrectPointsLabel: '不正解 (-1)',
    excavatedSummary: (total) => `鉱山の全 ${total} 個の土ブロックを掘り切りました！`,
    playAgain: 'もう一度遊ぶ',
  },
  es: {
    subtitle: 'Cava la tierra · Encuentra diamantes brillantes · ¡Resuelve mates para sumar!',
    soundOn: 'Sonido Sí',
    soundOff: 'Sonido No',
    restart: 'Reiniciar',
    languageLabel: 'Idioma',
    score: 'Puntos',
    diamonds: 'Diamantes',
    correct: 'Correctas',
    incorrect: 'Incorrectas',
    chooseLevel: 'Elige nivel:',
    levels: {
      easy: {
        label: 'Fácil',
        topic: 'Unidades y Decenas (+)',
        summaryName: 'Fácil (Suma · Unidades y Decenas)',
      },
      medium: {
        label: 'Medio',
        topic: 'Resta (−)',
        summaryName: 'Medio (Resta)',
      },
      hard: {
        label: 'Difícil',
        topic: 'Multiplicar y Dividir (× ÷)',
        summaryName: 'Difícil (Multiplicación y División)',
      },
    },
    promptPlay: '¡Haz clic o toca cualquier bloque de tierra para cavar!',
    promptDone: '¡Toda la tierra excavada!',
    promptDiamond: '¡Diamante encontrado! Resuelve la pregunta para seguir cavando.',
    blockLeftSingular: 'bloque restante',
    blockLeftPlural: 'bloques restantes',
    legendCorrect: 'Correcta: +2 pts',
    legendWrong: 'Incorrecta: -1 pt (mín 0)',
    legendFinish: (total) => `Cava los ${total} bloques para terminar`,
    digTileAria: (layer, row, col) => `Cavar bloque de ${layer} en fila ${row}, columna ${col}`,
    layers: ['Capa superior', 'Tierra arenosa', 'Capa de arcilla', 'Tierra oscura', 'Tierra mineral', 'Roca profunda'],
    operations: {
      addition: 'Suma',
      subtraction: 'Resta',
      multiplication: 'Multiplicación',
      division: 'División',
    },
    challengeSuffix: 'Desafío',
    diamondDiscovered: '¡Diamante Descubierto!',
    answerForPoints: 'Responde bien para ganar +2 puntos',
    questionTimer: 'Tiempo',
    hurry: '¡Rápido!',
    answered: 'Respondida',
    timesUp: '¡Tiempo agotado!',
    whatIsAnswer: '¿Cuál es la respuesta?',
    correctFeedback: '¡Genial! ¡Ganaste +2 puntos!',
    timeoutFeedback: (expr, ans) => `Se acabó el tiempo (-1 punto). ${expr} = ${ans}.`,
    wrongFeedback: (expr, ans) => `Casi (-1 punto). ${expr} = ${ans}.`,
    keepDigging: 'Seguir Cavando',
    allSoilDug: '¡Toda la Tierra Excavada!',
    encouragements: {
      perfect: '¡Maestro Perfecto de Mates!',
      great: '¡Súper Cazador de Tesoros!',
      good: '¡Buen Esfuerzo, Minero!',
      default: '¡Gran excavación, Explorador!',
    },
    finalScore: 'Puntuación Final',
    accuracy: 'Precisión',
    correctPointsLabel: 'Correctas (+2)',
    incorrectPointsLabel: 'Incorrectas (-1)',
    excavatedSummary: (total) => `¡Excavaste los ${total} bloques de tierra de la mina!`,
    playAgain: 'Jugar de Nuevo',
  },
  fr: {
    subtitle: 'Creuse la terre · Trouve des diamants étincelants · Résous des maths !',
    soundOn: 'Son Activé',
    soundOff: 'Son Coupé',
    restart: 'Rejouer',
    languageLabel: 'Langue',
    score: 'Score',
    diamonds: 'Diamants',
    correct: 'Justes',
    incorrect: 'Erreurs',
    chooseLevel: 'Choisir niveau :',
    levels: {
      easy: {
        label: 'Facile',
        topic: 'Unités & Dizaines (+)',
        summaryName: 'Facile (Addition · Unités & Dizaines)',
      },
      medium: {
        label: 'Moyen',
        topic: 'Soustraction (−)',
        summaryName: 'Moyen (Soustraction)',
      },
      hard: {
        label: 'Difficile',
        topic: 'Multiplier & Diviser (× ÷)',
        summaryName: 'Difficile (Multiplication & Division)',
      },
    },
    promptPlay: 'Clique ou touche un bloc de terre pour creuser !',
    promptDone: 'Toute la terre est creusée !',
    promptDiamond: 'Diamant trouvé ! Résous le calcul pour continuer.',
    blockLeftSingular: 'bloc restant',
    blockLeftPlural: 'blocs restants',
    legendCorrect: 'Bonne réponse : +2 pts',
    legendWrong: 'Erreur : -1 pt (min 0)',
    legendFinish: (total) => `Creuse les ${total} blocs pour finir`,
    digTileAria: (layer, row, col) => `Creuser le bloc ${layer} ligne ${row}, colonne ${col}`,
    layers: ['Terre végétale', 'Limon sableux', 'Couche argile', 'Terre sombre', 'Terre minérale', 'Roche profonde'],
    operations: {
      addition: 'Addition',
      subtraction: 'Soustraction',
      multiplication: 'Multiplication',
      division: 'Division',
    },
    challengeSuffix: 'Défi',
    diamondDiscovered: 'Diamant Découvert !',
    answerForPoints: 'Réponds juste pour +2 points',
    questionTimer: 'Chrono',
    hurry: 'Vite !',
    answered: 'Répondu',
    timesUp: 'Temps écoulé',
    whatIsAnswer: 'Quelle est la réponse ?',
    correctFeedback: 'Bravo ! Tu gagnes +2 points !',
    timeoutFeedback: (expr, ans) => `Temps écoulé (-1 point). ${expr} = ${ans}.`,
    wrongFeedback: (expr, ans) => `Pas tout à fait (-1 point). ${expr} = ${ans}.`,
    keepDigging: 'Continuer',
    allSoilDug: 'Tout est Creusé !',
    encouragements: {
      perfect: 'Maître Parfait des Maths !',
      great: 'Super Chasseur de Trésors !',
      good: 'Bel Effort, Mineur !',
      default: 'Superbe fouille, Explorateur !',
    },
    finalScore: 'Score Final',
    accuracy: 'Précision',
    correctPointsLabel: 'Justes (+2)',
    incorrectPointsLabel: 'Erreurs (-1)',
    excavatedSummary: (total) => `Tu as creusé les ${total} blocs de terre de la mine !`,
    playAgain: 'Rejouer',
  },
  id: {
    subtitle: 'Gali tanah · Temukan berlian berkilau · Jawab soal matematika untuk poin!',
    soundOn: 'Suara Aktif',
    soundOff: 'Suara Mati',
    restart: 'Ulangi',
    languageLabel: 'Bahasa',
    score: 'Skor',
    diamonds: 'Berlian',
    correct: 'Benar',
    incorrect: 'Salah',
    chooseLevel: 'Pilih Level:',
    levels: {
      easy: {
        label: 'Mudah',
        topic: 'Satuan & Puluhan (+)',
        summaryName: 'Mudah (Penjumlahan · Satuan & Puluhan)',
      },
      medium: {
        label: 'Sedang',
        topic: 'Pengurangan (−)',
        summaryName: 'Sedang (Pengurangan)',
      },
      hard: {
        label: 'Sulit',
        topic: 'Kali & Bagi (× ÷)',
        summaryName: 'Sulit (Perkalian & Pembagian)',
      },
    },
    promptPlay: 'Klik atau ketuk balok tanah mana saja untuk menggali!',
    promptDone: 'Semua tanah selesai digali!',
    promptDiamond: 'Berlian ditemukan! Jawab soal matematika untuk lanjut menggali.',
    blockLeftSingular: 'balok tersisa',
    blockLeftPlural: 'balok tersisa',
    legendCorrect: 'Jawaban Benar: +2 poin',
    legendWrong: 'Jawaban Salah: -1 poin (min 0)',
    legendFinish: (total) => `Gali semua ${total} balok untuk selesai`,
    digTileAria: (layer, row, col) => `Gali balok ${layer} pada baris ${row}, kolom ${col}`,
    layers: ['Tanah Atas', 'Lempung Berpasir', 'Lapisan Liat', 'Tanah Gelap', 'Tanah Mineral', 'Batuan Dalam'],
    operations: {
      addition: 'Penjumlahan',
      subtraction: 'Pengurangan',
      multiplication: 'Perkalian',
      division: 'Pembagian',
    },
    challengeSuffix: 'Tantangan',
    diamondDiscovered: 'Berlian Ditemukan!',
    answerForPoints: 'Jawab benar untuk mendapatkan +2 poin',
    questionTimer: 'Waktu Soal',
    hurry: 'Cepat!',
    answered: 'Terjawab',
    timesUp: 'Waktu Habis',
    whatIsAnswer: 'Berapa jawabannya?',
    correctFeedback: 'Hebat! Kamu mendapatkan +2 poin!',
    timeoutFeedback: (expr, ans) => `Waktu habis (-1 poin). ${expr} = ${ans}.`,
    wrongFeedback: (expr, ans) => `Kurang tepat (-1 poin). ${expr} = ${ans}.`,
    keepDigging: 'Lanjut Menggali',
    allSoilDug: 'Semua Tanah Digali!',
    encouragements: {
      perfect: 'Master Matematika Sempurna!',
      great: 'Pemburu Harta Karun Hebat!',
      good: 'Usaha Bagus, Penambang!',
      default: 'Galian yang hebat, Penjelajah!',
    },
    finalScore: 'Skor Akhir',
    accuracy: 'Akurasi',
    correctPointsLabel: 'Benar (+2)',
    incorrectPointsLabel: 'Salah (-1)',
    excavatedSummary: (total) => `Kamu telah menggali semua ${total} balok tanah di tambang!`,
    playAgain: 'Main Lagi',
  },
};
