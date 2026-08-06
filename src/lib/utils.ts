import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 获取今日日期 YYYY-MM-DD */
export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

/** 根据日期生成种子，用于每日内容轮换 */
export function dayIndex(dateStr?: string, poolSize: number = 1): number {
  const d = dateStr ? new Date(dateStr) : new Date();
  const epoch = new Date(2024, 0, 1).getTime();
  const diff = Math.floor((d.getTime() - epoch) / 86400000);
  return ((diff % poolSize) + poolSize) % poolSize;
}

/** 从池子里按日取出今日内容 */
export function pickByDay<T>(pool: T[], dateStr?: string): T {
  if (pool.length === 0) throw new Error("池子为空");
  return pool[dayIndex(dateStr, pool.length)];
}

/** 随机整数 [min, max] */
export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** 打乱数组 */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 简单 id 生成 */
export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}

// ===== 全局语音朗读 =====
let zhVoice: SpeechSynthesisVoice | null = null;
let enVoice: SpeechSynthesisVoice | null = null;
let voicesReady = false;

function loadVoices() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  if (!voices.length) return;
  voicesReady = true;
  // 中文嗓音优先级
  const zhPreferred = [
    "Ting-Ting",
    "Google 普通话（中国大陆）",
    "Google Mandarin Chinese",
    "Microsoft Yaoyao - Chinese (Simplified, PRC)",
    "Microsoft Huihui - Chinese (Simplified, PRC)",
  ];
  for (const name of zhPreferred) {
    const v = voices.find((v) => v.name === name);
    if (v) { zhVoice = v; break; }
  }
  if (!zhVoice) zhVoice = voices.find((v) => v.lang.startsWith("zh")) || null;
  // 英文嗓音优先级
  const enPreferred = [
    "Google UK English Female",
    "Google US English",
    "Samantha",
    "Microsoft Aria Online (Natural) - English (United States)",
  ];
  for (const name of enPreferred) {
    const v = voices.find((v) => v.name === name);
    if (v) { enVoice = v; break; }
  }
  if (!enVoice) enVoice = voices.find((v) => v.lang.startsWith("en")) || null;
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

/** 朗读文本：自动按语言（中文/英文）选择嗓音 */
export function speakText(text: string, opts?: { rate?: number; pitch?: number }) {
  if (!("speechSynthesis" in window)) return;
  if (!voicesReady) loadVoices();
  window.speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(text);
  const isChinese = /[\u4e00-\u9fa5]/.test(text);
  const voice = isChinese ? zhVoice : enVoice;
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  } else {
    u.lang = isChinese ? "zh-CN" : "en-US";
  }
  u.rate = opts?.rate ?? (isChinese ? 0.9 : 0.85);
  u.pitch = opts?.pitch ?? 1.1;
  u.volume = 1;
  window.speechSynthesis.speak(u);
}

/** 去除 emoji 和符号，只保留可朗读的中英文文字 */
function stripEmoji(text: string): string {
  // 匹配 emoji 及各种符号字符，替换为空格
  return text
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{1F1E6}-\u{1F1FF}\u{2702}-\u{27B0}\u{1F900}-\u{1F9FF}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** 判断元素是否包含可朗读的中文/英文文本 */
export function getReadableText(el: HTMLElement): string | null {
  // 排除 input/textarea
  if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return null;
  // 只读直接子文本（不递归到子元素，避免朗读整段）
  const directText = Array.from(el.childNodes)
    .filter((n) => n.nodeType === Node.TEXT_NODE)
    .map((n) => n.textContent || "")
    .join("")
    .trim();
  if (directText) {
    const cleaned = stripEmoji(directText);
    // 必须包含中文或英文字母才朗读（纯数字/符号不读）
    if (cleaned && /[\u4e00-\u9fa5a-zA-Z]/.test(cleaned)) {
      return cleaned;
    }
  }
  // 如果没有直接文本，尝试整体 textContent（最多 80 字，避免长段落）
  const fullText = el.textContent?.trim() || "";
  if (fullText && fullText.length <= 80) {
    const cleaned = stripEmoji(fullText);
    if (cleaned && /[\u4e00-\u9fa5a-zA-Z]/.test(cleaned)) {
      return cleaned;
    }
  }
  return null;
}
