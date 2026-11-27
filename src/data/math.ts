// 数学练习题库 + 出题引擎
import { randInt } from "@/lib/utils";

export interface MathQuestion {
  id: string;
  text: string; // 题面
  answer: number;
  type: "add" | "sub" | "break10" | "make10";
  typeLabel: string;
  // 破十法/凑十法的拆解步骤
  steps?: string[];
}

/** 生成 max 以内加法 */
function genAdd(max: number): MathQuestion {
  const minOp = max <= 20 ? 2 : 5;
  const a = randInt(minOp, max - minOp);
  const b = randInt(minOp, max - a);
  return {
    id: Math.random().toString(36).slice(2),
    text: `${a} + ${b} = ?`,
    answer: a + b,
    type: "add",
    typeLabel: "加法",
  };
}

/** 生成 max 以内减法 */
function genSub(max: number): MathQuestion {
  const a = randInt(Math.max(5, Math.ceil(max / 2)), max);
  const b = randInt(1, a);
  return {
    id: Math.random().toString(36).slice(2),
    text: `${a} − ${b} = ?`,
    answer: a - b,
    type: "sub",
    typeLabel: "减法",
  };
}

/** 破十法：十几减几，把十几拆成10和几，用10减 */
function genBreak10(): MathQuestion {
  // 12 - 7 之类的：被减数 11~18，减数大于被减数个位
  const ones = randInt(2, 8);
  const a = 10 + ones;
  const b = randInt(ones + 1, 9);
  const steps = [
    `${a} = 10 + ${ones}`,
    `10 − ${b} = ${10 - b}`,
    `${10 - b} + ${ones} = ${10 - b + ones}`,
  ];
  return {
    id: Math.random().toString(36).slice(2),
    text: `${a} − ${b} = ?`,
    answer: a - b,
    type: "break10",
    typeLabel: "破十法",
    steps,
  };
}

/** 凑十法：两个数相加，把其中一个凑成10 */
function genMake10(): MathQuestion {
  // 比如 8 + 7：把7拆成2和5，8+2=10，10+5=15
  const a = randInt(6, 9);
  const complement = 10 - a;
  const b = randInt(complement + 1, 9);
  const steps = [
    `${b} = ${complement} + ${b - complement}`,
    `${a} + ${complement} = 10`,
    `10 + ${b - complement} = ${10 + b - complement}`,
  ];
  return {
    id: Math.random().toString(36).slice(2),
    text: `${a} + ${b} = ?`,
    answer: a + b,
    type: "make10",
    typeLabel: "凑十法",
    steps,
  };
}

/** 生成一组题目（max 为数值范围上限；破十/凑十法仅在 max>=20 时加入） */
export function genQuestions(
  count: number,
  type?: MathQuestion["type"],
  max = 40,
): MathQuestion[] {
  const pool: MathQuestion["type"][] =
    max >= 20 ? ["add", "sub", "break10", "make10"] : ["add", "sub"];
  const realTypes: MathQuestion["type"][] = type ? [type] : pool;
  const result: MathQuestion[] = [];
  for (let i = 0; i < count; i++) {
    const t = realTypes[i % realTypes.length];
    if (t === "add") result.push(genAdd(max));
    else if (t === "sub") result.push(genSub(max));
    else if (t === "break10") result.push(genBreak10());
    else result.push(genMake10());
  }
  return result;
}

// 思维练习题
export interface ThinkingQuestion {
  question: string;
  options: string[];
  answer: number; // 正确选项索引
  hint: string;
  emoji: string;
}

export const thinkingQuestions: ThinkingQuestion[] = [
  {
    question: "下面的图形中，哪个和其他不一样？",
    options: ["⚪", "⭕", "🔺", "🔵"],
    answer: 2,
    hint: "看看它们的形状",
    emoji: "🔷",
  },
  {
    question: "找出规律：1, 3, 5, ?, 9",
    options: ["6", "7", "8", "10"],
    answer: 1,
    hint: "每次多几？",
    emoji: "🔢",
  },
  {
    question: "找出规律：2, 4, 6, ?, 10",
    options: ["7", "8", "9", "11"],
    answer: 1,
    hint: "每次多2",
    emoji: "🔢",
  },
  {
    question: "小红有3个苹果，妈妈又给她2个，现在她有几个苹果？",
    options: ["4", "5", "6", "3"],
    answer: 1,
    hint: "用加法",
    emoji: "🍎",
  },
  {
    question: "找出规律：🔺🔵🔺🔵🔺?",
    options: ["🔺", "🔵", "⭐", "🟡"],
    answer: 1,
    hint: "看看是按什么顺序排列的",
    emoji: "🔁",
  },
  {
    question: "哪个数最大？",
    options: ["12", "21", "18", "9"],
    answer: 1,
    hint: "比较十位",
    emoji: "📊",
  },
  {
    question: "一星期有几天？",
    options: ["5", "6", "7", "8"],
    answer: 2,
    hint: "从星期一到星期日",
    emoji: "📅",
  },
  {
    question: "找出规律：⚫⚪⚫⚪⚫⚪?",
    options: ["⚫", "⚪", "🟤", "⬜"],
    answer: 0,
    hint: "黑白交替",
    emoji: "🔁",
  },
  {
    question: "小明排队，他前面有3人，后面有2人，一共有几人？",
    options: ["5", "6", "7", "4"],
    answer: 1,
    hint: "别忘了小明自己",
    emoji: "🧍",
  },
  {
    question: "哪个是圆柱体？",
    options: ["⚽", "📦", "🥫", "🔷"],
    answer: 2,
    hint: "上下是圆的",
    emoji: "圆柱",
  },
];

export const exerciseTypes = [
  { name: "跳绳", emoji: "🤸", duration: 15, desc: "连续跳绳100下" },
  { name: "拍球", emoji: "🏀", duration: 15, desc: "左右手交替拍球" },
  { name: "平衡", emoji: "🧘", duration: 10, desc: "金鸡独立30秒" },
  { name: "开合跳", emoji: "⭐", duration: 10, desc: "做30个开合跳" },
  { name: "高抬腿", emoji: "🏃", duration: 10, desc: "原地高抬腿" },
];
