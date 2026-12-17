// 拼音字母库 + 手写笔画路径（教学棍棒体，viewBox 0 0 60 120，四线三格坐标）
// 中格主体 y≈48-78，上伸到 y≈14，下延到 y≈108

/** 单个字母的笔画路径（按笔顺排列） */
export const letterStrokes: Record<string, string[]> = {
  a: [
    "M40 50 C28 44 14 50 14 63 C14 76 28 80 40 72",
    "M40 48 L40 76 C40 80 44 81 47 79",
  ],
  o: ["M40 51 C28 45 15 51 15 63 C15 75 28 80 40 74 C50 69 50 56 40 51"],
  e: ["M16 62 L44 62 C46 52 36 46 28 50 C18 55 16 66 24 73 C30 78 38 78 43 74"],
  i: ["M30 48 L30 78", "M29 16 L31 18"],
  u: ["M18 48 L18 64 C18 74 26 78 34 73", "M38 48 L38 78"],
  ü: [
    "M18 48 L18 64 C18 74 26 78 34 73",
    "M38 48 L38 78",
    "M23 16 L25 18",
    "M35 16 L37 18",
  ],
  b: [
    "M22 14 L22 78",
    "M22 52 C22 47 30 44 36 48 C44 53 44 68 36 74 C30 78 22 76 22 70",
  ],
  p: [
    "M22 48 L22 108",
    "M22 52 C22 47 30 44 36 48 C44 53 44 68 36 74 C30 78 22 76 22 70",
  ],
  m: [
    "M14 48 L14 78",
    "M14 58 C14 50 24 47 27 54 L28 78",
    "M28 58 C28 50 38 47 41 54 L42 78",
  ],
  f: ["M40 16 C34 10 24 14 24 26 L24 78", "M16 48 L36 48"],
  d: [
    "M38 52 C38 47 30 44 24 48 C16 53 16 68 24 74 C30 78 38 76 38 70",
    "M38 14 L38 78",
  ],
  t: ["M26 16 L26 66 C26 74 30 78 36 76", "M16 46 L38 46"],
  n: ["M16 48 L16 78", "M16 56 C16 48 28 45 34 52 C36 55 36 58 36 62 L36 78"],
  l: ["M28 14 L28 78"],
  g: [
    "M38 52 C38 47 30 44 24 48 C16 53 16 68 24 74 C30 78 38 76 38 70",
    "M38 48 L38 96 C38 106 30 112 22 108",
  ],
  k: ["M22 14 L22 78", "M40 50 L24 62 L42 78"],
  h: ["M22 14 L22 78", "M22 58 C22 50 32 46 38 52 L40 56 L40 78"],
  j: ["M34 48 L34 96 C34 106 26 112 18 108", "M33 16 L35 18"],
  q: [
    "M38 52 C38 47 30 44 24 48 C16 53 16 68 24 74 C30 78 38 76 38 70",
    "M38 48 L38 108",
  ],
  x: ["M16 50 L44 76", "M44 50 L16 76"],
  z: ["M16 50 L44 50 L16 76 L46 76"],
  c: ["M42 52 C36 46 24 46 18 54 C12 62 16 72 24 76 C30 79 38 77 42 72"],
  s: ["M42 52 C36 46 24 48 22 56 C20 62 26 64 32 66 C40 68 44 72 40 76 C34 80 22 79 17 73"],
  r: ["M22 48 L22 78", "M22 58 C22 50 30 46 38 48"],
  y: ["M18 48 L32 74", "M46 48 L24 102 C20 110 12 108 12 104"],
  w: ["M12 48 L20 78 L28 52", "M28 52 L36 78 L44 48"],
};

export interface PinyinLetter {
  text: string; // 显示文本（如 zh、ang、üe）
  letters: string[]; // 组成的单字母（取笔画用）
  example: string; // 示例字
  emoji: string;
}

export const shengmuList: PinyinLetter[] = [
  { text: "b", letters: ["b"], example: "爸", emoji: "👨" },
  { text: "p", letters: ["p"], example: "爬", emoji: "🐢" },
  { text: "m", letters: ["m"], example: "妈", emoji: "👩" },
  { text: "f", letters: ["f"], example: "佛", emoji: "🙏" },
  { text: "d", letters: ["d"], example: "大", emoji: "🐘" },
  { text: "t", letters: ["t"], example: "兔", emoji: "🐰" },
  { text: "n", letters: ["n"], example: "鸟", emoji: "🐦" },
  { text: "l", letters: ["l"], example: "鹿", emoji: "🦌" },
  { text: "g", letters: ["g"], example: "狗", emoji: "🐶" },
  { text: "k", letters: ["k"], example: "口", emoji: "👄" },
  { text: "h", letters: ["h"], example: "虎", emoji: "🐯" },
  { text: "j", letters: ["j"], example: "鸡", emoji: "🐔" },
  { text: "q", letters: ["q"], example: "七", emoji: "7️⃣" },
  { text: "x", letters: ["x"], example: "西", emoji: "🍉" },
  { text: "zh", letters: ["z", "h"], example: "猪", emoji: "🐷" },
  { text: "ch", letters: ["c", "h"], example: "车", emoji: "🚗" },
  { text: "sh", letters: ["s", "h"], example: "蛇", emoji: "🐍" },
  { text: "r", letters: ["r"], example: "日", emoji: "☀️" },
  { text: "z", letters: ["z"], example: "字", emoji: "📝" },
  { text: "c", letters: ["c"], example: "草", emoji: "🌿" },
  { text: "s", letters: ["s"], example: "四", emoji: "4️⃣" },
  { text: "y", letters: ["y"], example: "鸭", emoji: "🦆" },
  { text: "w", letters: ["w"], example: "蛙", emoji: "🐸" },
];

export const yunmuList: PinyinLetter[] = [
  { text: "a", letters: ["a"], example: "阿", emoji: "👧" },
  { text: "o", letters: ["o"], example: "鹅", emoji: "🦢" },
  { text: "e", letters: ["e"], example: "鳄", emoji: "🐊" },
  { text: "i", letters: ["i"], example: "衣", emoji: "👕" },
  { text: "u", letters: ["u"], example: "屋", emoji: "🏠" },
  { text: "ü", letters: ["ü"], example: "鱼", emoji: "🐟" },
  { text: "ai", letters: ["a", "i"], example: "爱", emoji: "❤️" },
  { text: "ei", letters: ["e", "i"], example: "杯", emoji: "🥤" },
  { text: "ui", letters: ["u", "i"], example: "龟", emoji: "🐢" },
  { text: "ao", letters: ["a", "o"], example: "猫", emoji: "🐱" },
  { text: "ou", letters: ["o", "u"], example: "鸥", emoji: "🕊️" },
  { text: "iu", letters: ["i", "u"], example: "牛", emoji: "🐮" },
  { text: "ie", letters: ["i", "e"], example: "叶", emoji: "🍃" },
  { text: "üe", letters: ["ü", "e"], example: "月", emoji: "🌙" },
  { text: "er", letters: ["e", "r"], example: "耳", emoji: "👂" },
  { text: "an", letters: ["a", "n"], example: "安", emoji: "🏡" },
  { text: "en", letters: ["e", "n"], example: "恩", emoji: "🙇" },
  { text: "in", letters: ["i", "n"], example: "音", emoji: "🎵" },
  { text: "un", letters: ["u", "n"], example: "云", emoji: "☁️" },
  { text: "ün", letters: ["ü", "n"], example: "裙", emoji: "👗" },
  { text: "ang", letters: ["a", "n", "g"], example: "羊", emoji: "🐑" },
  { text: "eng", letters: ["e", "n", "g"], example: "灯", emoji: "💡" },
  { text: "ing", letters: ["i", "n", "g"], example: "鹰", emoji: "🦅" },
  { text: "ong", letters: ["o", "n", "g"], example: "龙", emoji: "🐉" },
];
