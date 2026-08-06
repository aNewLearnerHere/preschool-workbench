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

// ===== 全局语音朗读（EdgeTTS 优先） =====
let zhVoice: SpeechSynthesisVoice | null = null;
let enVoice: SpeechSynthesisVoice | null = null;
let voicesReady = false;

function loadVoices() {
  const voices = window.speechSynthesis?.getVoices?.() || [];
  if (!voices.length) return;
  voicesReady = true;

  // 中文嗓音优先级：微软 Online Natural（EdgeTTS同款）> 其他
  const zhPreferred = [
    "Microsoft Xiaoxiao Online (Natural) - Chinese (Mainland)",  // 微软晓晓，最自然
    "Microsoft Yunxi Online (Natural) - Chinese (Mainland)",     // 微软云希
    "Microsoft Yunyang Online (Natural) - Chinese (Mainland)",   // 微软云扬
    "Microsoft Xiaoyi Online (Natural) - Chinese (Mainland)",    // 微软晓伊
    "Ting-Ting",        // macOS 台湾女声
    "Google 普通话（中国大陆）",
  ];
  for (const name of zhPreferred) {
    const v = voices.find((v) => v.name === name);
    if (v) { zhVoice = v; break; }
  }
  if (!zhVoice) {
    // 兜底：优先 Online Natural 的中文嗓音
    zhVoice = voices.find((v) => v.lang.startsWith("zh") && /online.*natural/i.test(v.name))
      || voices.find((v) => v.lang.startsWith("zh")) || null;
  }

  // 英文嗓音优先级：微软 Online Natural > Google > Samantha
  const enPreferred = [
    "Microsoft Aria Online (Natural) - English (United States)",   // 微软 Aria
    "Microsoft Jenny Online (Natural) - English (United States)",  // 微软 Jenny
    "Microsoft Michelle Online (Natural) - English (United States)",
    "Google UK English Female",
    "Google US English",
    "Samantha",
  ];
  for (const name of enPreferred) {
    const v = voices.find((v) => v.name === name);
    if (v) { enVoice = v; break; }
  }
  if (!enVoice) {
    enVoice = voices.find((v) => v.lang.startsWith("en") && /online.*natural/i.test(v.name))
      || voices.find((v) => v.lang.startsWith("en")) || null;
  }
}

if (typeof window !== "undefined" && "speechSynthesis" in window) {
  loadVoices();
  window.speechSynthesis.onvoiceschanged = loadVoices;
}

/** 检查是否有 EdgeTTS 神经网络嗓音可用 */
function hasEdgeVoice(isChinese: boolean): boolean {
  if (!voicesReady) loadVoices();
  const voice = isChinese ? zhVoice : enVoice;
  return !!voice && /online.*natural/i.test(voice.name);
}

let audioEl: HTMLAudioElement | null = null;
let chromeWarmed = false; // Chrome 语音引擎预热标记

/** Chrome 语音引擎预热（解决首次 speak 静默失败的 bug） */
function warmUpChrome() {
  if (chromeWarmed || !("speechSynthesis" in window)) return;
  chromeWarmed = true;
  // Chrome bug: 首次 speak 会静默失败，先用空文本预热
  window.speechSynthesis.cancel();
  const empty = new SpeechSynthesisUtterance("");
  window.speechSynthesis.speak(empty);
  console.log("[语音] Chrome 语音引擎已预热");
}

/** 朗读文本：使用系统 TTS（Chrome 兼容） */
export function speakText(text: string, opts?: { rate?: number; pitch?: number }) {
  const clean = text.trim();
  if (!clean) return;

  if (!("speechSynthesis" in window)) return;

  // 先预热 Chrome 语音引擎
  warmUpChrome();

  // 停止当前播放
  window.speechSynthesis.cancel();
  if (!voicesReady) loadVoices();

  const isChinese = /[\u4e00-\u9fa5]/.test(clean);
  const u = new SpeechSynthesisUtterance(clean);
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

  // Chrome 重试机制：如果 onstart 没触发，200ms 后重试一次
  let started = false;
  u.onstart = () => { started = true; console.log("[语音] 开始播放:", clean.slice(0, 20)); };
  u.onerror = (e) => console.warn("[语音] 播放错误", e);
  window.speechSynthesis.speak(u);

  setTimeout(() => {
    if (!started) {
      console.log("[语音] 首次 speak 未触发，重试...");
      window.speechSynthesis.cancel();
      const retry = new SpeechSynthesisUtterance(clean);
      const rv = isChinese ? zhVoice : enVoice;
      if (rv) { retry.voice = rv; retry.lang = rv.lang; }
      else { retry.lang = isChinese ? "zh-CN" : "en-US"; }
      retry.rate = u.rate;
      retry.pitch = u.pitch;
      retry.volume = 1;
      window.speechSynthesis.speak(retry);
    }
  }, 200);
}

/** 停止所有朗读 */
export function stopSpeak() {
  if (audioEl) { audioEl.pause(); audioEl = null; }
  if ("speechSynthesis" in window) window.speechSynthesis.cancel();
}

/** 去除 emoji 和符号，只保留可朗读的中英文文字 */
function stripEmoji(text: string): string {
  // 匹配 emoji 及各种符号字符，替换为空格
  return text
    .replace(/[\u{1F000}-\u{1FAFF}\u{2600}-\u{27BF}\u{2190}-\u{21FF}\u{2B00}-\u{2BFF}\u{FE00}-\u{FE0F}\u{1F1E6}-\u{1F1FF}\u{2702}-\u{27B0}\u{1F900}-\u{1F9FF}]/gu, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/** 判断元素是否包含可朗读的中文/英文文本（只读直接文本，不递归子元素） */
export function getReadableText(el: HTMLElement): string | null {
  // 排除 input/textarea
  if (el.tagName === "INPUT" || el.tagName === "TEXTAREA") return null;
  // 只读直接子文本节点（不递归到子元素，避免父子都读）
  const directText = Array.from(el.childNodes)
    .filter((n) => n.nodeType === Node.TEXT_NODE)
    .map((n) => n.textContent || "")
    .join("")
    .trim();
  if (!directText) return null;
  const cleaned = stripEmoji(directText);
  // 必须包含中文或英文字母才朗读（纯数字/符号/emoji不读）
  if (cleaned && /[\u4e00-\u9fa5a-zA-Z]/.test(cleaned)) {
    return cleaned;
  }
  return null;
}
