// 真人预录语音反馈：答对/答错播放可爱的预录音频，失败时回退到 TTS
import { speakText, stopSpeak } from "@/lib/utils";

const praiseSrc = `${import.meta.env.BASE_URL}audio/praise.mp3`;
const encourageSrc = `${import.meta.env.BASE_URL}audio/encourage.mp3`;

let praiseEl: HTMLAudioElement | null = null;
let encourageEl: HTMLAudioElement | null = null;

function play(src: string, fallbackText: string, el: HTMLAudioElement | null) {
  stopSpeak(); // 停掉可能正在播放的 TTS，避免叠音
  if (!el) {
    el = new Audio(src);
    el.preload = "auto";
  }
  el.currentTime = 0;
  el.play().catch(() => {
    // 音频文件缺失或被浏览器拦截时，回退到 TTS
    speakText(fallbackText);
  });
  return el;
}

/** 答对：播放"恭喜你，答对啦！"（真人预录） */
export function playPraiseVoice() {
  praiseEl = play(praiseSrc, "恭喜你，答对啦！", praiseEl);
}

/** 答错：播放"诶呀，答错了，不要气馁，继续加油！"（真人预录） */
export function playEncourageVoice() {
  encourageEl = play(encourageSrc, "诶呀，答错了，不要气馁，继续加油！", encourageEl);
}

// ===== 通用预录语音播放（题干/讲解等），同时只有一路在播 =====
let currentEl: HTMLAudioElement | null = null;

/** 播放一条预录语音（自动停掉上一条和 TTS） */
export function playVoiceFile(src: string) {
  stopSpeak();
  if (currentEl) {
    currentEl.pause();
    currentEl = null;
  }
  const el = new Audio(src);
  el.preload = "auto";
  el.play().catch(() => {});
  currentEl = el;
  return el;
}

/** 停止当前预录语音 */
export function stopVoiceFile() {
  if (currentEl) {
    currentEl.pause();
    currentEl = null;
  }
}
