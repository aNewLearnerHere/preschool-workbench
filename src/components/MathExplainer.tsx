// 计算题动画解析：用物品演示算式过程（GSAP 时间线，可调速）
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import type { MathQuestion } from "@/data/math";

const EMOJIS = ["🍎", "🍊", "🐤", "⭐", "🎈", "🍓", "🐠", "🌸"];

interface Parsed {
  a: number;
  op: "+" | "-";
  b: number;
}

export default function MathExplainer({ q }: { q: MathQuestion }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);

  // 从题面解析出 a、b 和运算符
  const parsed = useMemo<Parsed | null>(() => {
    const m = q.text.match(/(\d+)\s*([+−])\s*(\d+)/);
    if (!m) return null;
    return { a: +m[1], op: m[2] === "+" ? "+" : "-", b: +m[3] };
  }, [q]);

  // 每题随机一种物品
  const emoji = useMemo(
    () => EMOJIS[Math.floor(Math.random() * EMOJIS.length)],
    [q],
  );

  const useObjects = parsed !== null && !q.steps; // 加减法用物品动画，破十/凑十用步骤动画
  const itemCount = parsed ? (parsed.op === "+" ? parsed.a + parsed.b : parsed.a) : 0;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-item]"));
    const labels = Array.from(root.querySelectorAll<HTMLElement>("[data-label]"));
    const answerEl = root.querySelector<HTMLElement>("[data-answer]");
    const stepEls = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));

    // 初始状态
    gsap.set(items, { scale: 0, opacity: 0, y: 0, rotation: 0 });
    gsap.set(labels, { opacity: 0 });
    gsap.set(stepEls, { y: 14, opacity: 0 });
    if (answerEl) gsap.set(answerEl, { scale: 0, opacity: 0 });

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => setPlaying(false),
    });

    if (useObjects && parsed) {
      if (parsed.op === "+") {
        // 加法：先来 a 个，再来 b 个，合起来数一数
        const groupA = items.slice(0, parsed.a);
        const groupB = items.slice(parsed.a);
        tl.to(labels[0], { opacity: 1, duration: 0.2 });
        tl.to(groupA, {
          scale: 1, opacity: 1, duration: 0.3,
          ease: "back.out(2)", stagger: 0.25,
        });
        tl.to(labels[1], { opacity: 1, duration: 0.2 }, "+=0.2");
        tl.to(groupB, {
          scale: 1, opacity: 1, duration: 0.3,
          ease: "back.out(2)", stagger: 0.25,
        });
        // 合起来：全部一起弹跳
        tl.to(labels[2], { opacity: 1, duration: 0.2 }, "+=0.3");
        tl.to(items, {
          scale: 1.25, duration: 0.18,
          yoyo: true, repeat: 1, stagger: 0.06,
        });
      } else {
        // 减法：一共 a 个，飞走 b 个，剩下数一数
        const away = items.slice(parsed.a - parsed.b);
        const rest = items.slice(0, parsed.a - parsed.b);
        tl.to(labels[0], { opacity: 1, duration: 0.2 });
        tl.to(items, {
          scale: 1, opacity: 1, duration: 0.3,
          ease: "back.out(2)", stagger: 0.15,
        });
        tl.to(labels[1], { opacity: 1, duration: 0.2 }, "+=0.3");
        tl.to(away, {
          y: -46, rotation: 25, scale: 0, opacity: 0,
          duration: 0.4, ease: "power2.in", stagger: 0.3,
        });
        tl.to(labels[2], { opacity: 1, duration: 0.2 }, "+=0.3");
        tl.to(rest, {
          scale: 1.25, duration: 0.18,
          yoyo: true, repeat: 1, stagger: 0.08,
        });
      }
      if (answerEl) {
        tl.to(answerEl, {
          scale: 1, opacity: 1, duration: 0.45,
          ease: "back.out(2.5)",
        }, "+=0.1");
      }
    } else if (q.steps) {
      // 破十法/凑十法：步骤卡片逐条弹出
      stepEls.forEach((el, i) => {
        tl.to(el, {
          y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.8)",
        }, i === 0 ? 0 : "+=0.35");
      });
      if (answerEl) {
        tl.to(answerEl, {
          scale: 1, opacity: 1, duration: 0.45,
          ease: "back.out(2.5)",
        }, "+=0.2");
      }
    }

    tl.timeScale(speed);
    tlRef.current = tl;
    setPlaying(true);
    tl.play();
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const applySpeed = (s: number) => {
    setSpeed(s);
    tlRef.current?.timeScale(s);
  };

  const replay = () => {
    setPlaying(true);
    tlRef.current?.timeScale(speed);
    tlRef.current?.restart();
  };

  const labelsText =
    useObjects && parsed
      ? parsed.op === "+"
        ? [`先来了 ${parsed.a} 个`, `又来了 ${parsed.b} 个`, "合起来数一数…"]
        : [`一共有 ${parsed.a} 个`, `飞走了 ${parsed.b} 个`, "剩下数一数…"]
      : [];

  return (
    <div ref={rootRef} className="w-full rounded-mega bg-sky/5 p-4">
      {/* 物品区 */}
      {useObjects && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
          {Array.from({ length: itemCount }).map((_, i) => (
            <span key={i} data-item className="text-3xl will-change-transform">
              {emoji}
            </span>
          ))}
        </div>
      )}

      {/* 过程标签 */}
      {useObjects && (
        <div className="mt-1 flex flex-wrap justify-center gap-2">
          {labelsText.map((t, i) => (
            <span
              key={i}
              data-label
              className="rounded-full bg-white px-3 py-1 text-xs font-bold text-sky-dark shadow-sm"
            >
              {t}
            </span>
          ))}
        </div>
      )}

      {/* 破十/凑十步骤卡片 */}
      {q.steps && (
        <div className="space-y-2 py-2">
          {q.steps.map((s, i) => (
            <div
              key={i}
              data-step
              className="rounded-mega bg-white px-4 py-2 text-center font-mono text-lg font-bold text-grape-dark shadow-sm"
            >
              第 {i + 1} 步：{s}
            </div>
          ))}
        </div>
      )}

      {/* 答案 */}
      <div data-answer className="mt-2 text-center">
        <span className="font-cute text-3xl text-grass-dark">
          {q.text.replace("?", "")}{q.answer}
        </span>
      </div>

      {/* 控制条：速度 + 重播 */}
      <div className="mt-3 flex items-center justify-center gap-2">
        {[0.5, 1, 2].map((s) => (
          <button
            key={s}
            onClick={() => applySpeed(s)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              speed === s
                ? "bg-sky text-white"
                : "bg-white text-ink-light hover:bg-cream"
            }`}
          >
            {s}x
          </button>
        ))}
        <button
          onClick={replay}
          disabled={playing}
          className="rounded-full bg-peach px-3 py-1 text-xs font-bold text-white disabled:opacity-40"
        >
          🔁 {playing ? "播放中…" : "重播"}
        </button>
      </div>
    </div>
  );
}
