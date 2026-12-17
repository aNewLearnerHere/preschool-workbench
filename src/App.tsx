import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import gsap from "gsap";
import Layout from "@/components/Layout";
import Home from "@/pages/Home";
import Chinese from "@/pages/Chinese";
import Math from "@/pages/Math";
import English from "@/pages/English";
import Exercise from "@/pages/Exercise";
import Games from "@/pages/Games";
import PinyinMatch from "@/pages/PinyinMatch";
import CatchGoose from "@/pages/CatchGoose";
import Rewards from "@/pages/Rewards";
import { speakText, stopSpeak, getReadableText } from "@/lib/utils";
import { useVoiceOn, setVoiceOn } from "@/lib/voiceState";

export default function App() {
  const voiceOn = useVoiceOn();

  // 全局按钮点击效果：按下回缩，松开 easeReverse 弹性回弹
  useEffect(() => {
    let pressed: HTMLElement | null = null;
    const down = (e: PointerEvent) => {
      const el = (e.target as HTMLElement).closest(
        ".btn-3d",
      ) as HTMLElement | null;
      if (!el || (el as HTMLButtonElement).disabled) return;
      if (el.closest("[data-proximity]")) return; // 交给 proximity 缩放，避免打架
      pressed = el;
      gsap.to(el, { scale: 0.92, duration: 0.12, ease: "power2.in" });
    };
    const release = () => {
      if (!pressed) return;
      gsap.to(pressed, {
        scale: 1,
        duration: 0.6,
        ease: "elastic.out(1, 0.35)",
      });
      pressed = null;
    };
    document.addEventListener("pointerdown", down);
    document.addEventListener("pointerup", release);
    document.addEventListener("pointercancel", release);
    return () => {
      document.removeEventListener("pointerdown", down);
      document.removeEventListener("pointerup", release);
      document.removeEventListener("pointercancel", release);
    };
  }, []);

  const lastSpokenRef = useRef<string>("");
  const lastElRef = useRef<HTMLElement | null>(null);
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // hover 朗读（仅在语音开关开启时生效）
  useEffect(() => {
    if (!voiceOn) return;

    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const el = target.closest("span, p, div, h1, h2, h3, h4, li, td, label, button, a") as HTMLElement | null;
      if (!el) return;

      // 同一个元素不重复读
      if (el === lastElRef.current) return;
      lastElRef.current = el;

      const text = getReadableText(el);
      if (!text) return;
      if (text === lastSpokenRef.current) return;

      // 防抖 500ms：停留后才朗读，划过不读
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = setTimeout(() => {
        if (text !== lastSpokenRef.current) {
          lastSpokenRef.current = text;
          speakText(text);
        }
      }, 500);
    };

    // 鼠标移出元素时取消待朗读 + 停止当前朗读
    const handleMouseOut = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      // 只有真正移出元素（不是进入子元素）才停止
      const related = e.relatedTarget as HTMLElement | null;
      if (related && target.contains(related)) return;
      if (hoverTimerRef.current) {
        clearTimeout(hoverTimerRef.current);
        hoverTimerRef.current = null;
      }
      stopSpeak();
      lastSpokenRef.current = "";
      lastElRef.current = null;
    };

    document.addEventListener("mouseover", handleMouseOver);
    document.addEventListener("mouseout", handleMouseOut);
    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("mouseout", handleMouseOut);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, [voiceOn]);

  // 开关语音：点击即解锁浏览器音频策略
  const toggleVoice = () => {
    if (!voiceOn) {
      console.log("[语音] 开启语音，调用 speakText");
      // 同步调用 speakText，必须在用户手势同步栈内
      speakText("语音朗读已开启");
      // 解锁 Chrome 音频策略（异步，不影响上方同步调用）
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        audioCtx.resume();
        console.log("[语音] AudioContext 已解锁");
      } catch (e) {
        console.warn("[语音] AudioContext 解锁失败", e);
      }
      setVoiceOn(true);
    } else {
      console.log("[语音] 关闭语音");
      stopSpeak();
      setVoiceOn(false);
    }
  };

  return (
    <BrowserRouter>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/chinese" element={<Chinese />} />
          <Route path="/math" element={<Math />} />
          <Route path="/english" element={<English />} />
          <Route path="/exercise" element={<Exercise />} />
          <Route path="/games" element={<Games />} />
          <Route path="/games/pinyin-match" element={<PinyinMatch />} />
          <Route path="/games/catch-goose" element={<CatchGoose />} />
          <Route path="/rewards" element={<Rewards />} />
        </Route>
      </Routes>
      {/* 语音朗读开关 */}
      <button
        onClick={toggleVoice}
        className={`fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-full px-5 py-3 font-bold shadow-pop-sm btn-3d transition-all ${
          voiceOn
            ? "bg-grass text-white animate-pulse"
            : "bg-white text-ink-soft hover:bg-cream"
        }`}
        title={voiceOn ? "点击关闭语音朗读" : "点击开启语音朗读"}
      >
        <span className="text-xl">{voiceOn ? "🔊" : "🔇"}</span>
        <span className="text-sm">{voiceOn ? "语音开" : "语音关"}</span>
      </button>
    </BrowserRouter>
  );
}
