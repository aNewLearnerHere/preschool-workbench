import { useEffect, useRef } from "react";
import { BrowserRouter, Routes, Route } from "react-router-dom";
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
import { speakText, getReadableText } from "@/lib/utils";

export default function App() {
  const lastSpokenRef = useRef<string>("");
  const hoverTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    // 首次点击解锁语音（浏览器要求用户交互后才能播放音频）
    const unlock = () => {
      if ("speechSynthesis" in window) {
        try {
          const u = new SpeechSynthesisUtterance(" ");
          window.speechSynthesis.speak(u);
        } catch (err) {
          console.error("[语音] 解锁失败", err);
        }
      }
      document.removeEventListener("click", unlock);
      document.removeEventListener("touchstart", unlock);
    };
    document.addEventListener("click", unlock);
    document.addEventListener("touchstart", unlock);

    // hover 朗读（带防抖，避免快速划过时频繁触发）
    const handleMouseOver = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      if (!target) return;
      const el = target.closest("span, p, div, h1, h2, h3, h4, li, td, label, button, a") as HTMLElement | null;
      if (!el) return;
      const text = getReadableText(el);
      if (!text) return;
      if (text === lastSpokenRef.current) return;

      // 防抖：鼠标停留 250ms 后再朗读，划过不读
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
      hoverTimerRef.current = setTimeout(() => {
        if (text !== lastSpokenRef.current) {
          lastSpokenRef.current = text;
          speakText(text);
        }
      }, 250);
    };

    document.addEventListener("mouseover", handleMouseOver);
    return () => {
      document.removeEventListener("mouseover", handleMouseOver);
      document.removeEventListener("click", unlock);
      document.removeEventListener("touchstart", unlock);
      if (hoverTimerRef.current) clearTimeout(hoverTimerRef.current);
    };
  }, []);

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
    </BrowserRouter>
  );
}
