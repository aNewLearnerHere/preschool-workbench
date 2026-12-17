// 全局语音开关状态：localStorage 持久化 + 订阅通知（供 App 开关与各页面读取）
import { useSyncExternalStore } from "react";

type Listener = () => void;

let voiceOn =
  typeof localStorage !== "undefined" &&
  localStorage.getItem("voiceOn") === "1";

const listeners = new Set<Listener>();

export function isVoiceOn() {
  return voiceOn;
}

export function setVoiceOn(v: boolean) {
  voiceOn = v;
  try {
    localStorage.setItem("voiceOn", v ? "1" : "0");
  } catch {
    /* ignore */
  }
  listeners.forEach((l) => l());
}

function subscribe(l: Listener) {
  listeners.add(l);
  return () => {
    listeners.delete(l);
  };
}

/** React hook：订阅全局语音开关 */
export function useVoiceOn() {
  return useSyncExternalStore(subscribe, isVoiceOn);
}
