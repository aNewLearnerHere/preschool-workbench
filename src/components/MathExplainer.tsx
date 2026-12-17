// 计算题动画解析：用物品演示算式过程（GSAP 时间线 + 自动语音讲解，可调速）
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import type { MathQuestion } from "@/data/math";
import { speakText, stopSpeak } from "@/lib/utils";

const EMOJIS = ["🍎", "🍊", "🐤", "⭐", "🎈", "🍓", "🐠", "🌸"];

interface Parsed {
  a: number;
  op: "+" | "-";
  b: number;
}

export default function MathExplainer({ q }: { q: MathQuestion }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const speedRef = useRef(1);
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
  const answerText = `${q.text.replace("?", "")}${q.answer}`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();

    const items = Array.from(root.querySelectorAll<HTMLElement>("[data-item]"));
    const nums = Array.from(root.querySelectorAll<HTMLElement>("[data-num]"));
    const answerEl = root.querySelector<HTMLElement>("[data-answer]");
    const stepEls = Array.from(root.querySelectorAll<HTMLElement>("[data-step]"));

    // 初始状态
    gsap.set(items, { scale: 0, opacity: 0, y: 0, rotation: 0 });
    gsap.set(nums, { scale: 0, opacity: 0 });
    gsap.set(stepEls, { y: 14, opacity: 0 });
    if (answerEl) gsap.set(answerEl, { scale: 0, opacity: 0 });

    /** 语音：语速跟随当前倍速 */
    const say = (text: string) => () =>
      speakText(text, { rate: Math.min(1.6, 0.95 * speedRef.current) });

    const tl = gsap.timeline({
      paused: true,
      onComplete: () => setPlaying(false),
    });

    if (useObjects && parsed) {
      const { a, b, op } = parsed;
      if (op === "+") {
        // 加法：第一行 a 个 → 写 a → 语音；第二行 b 个 → 写 b → 语音；合起来数 → 答案
        const groupA = items.slice(0, a);
        const groupB = items.slice(a);
        tl.to(groupA, {
          scale: 1, opacity: 1, duration: 0.3,
          ease: "back.out(2)", stagger: Math.min(0.25, 3 / a),
        });
        tl.to(nums[0], { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.5)" });
        tl.call(say(`先来了 ${a} 个`));
        tl.to({}, { duration: 1.2 }); // 留出语音时间

        tl.to(groupB, {
          scale: 1, opacity: 1, duration: 0.3,
          ease: "back.out(2)", stagger: Math.min(0.25, 2 / b),
        });
        tl.to(nums[1], { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.5)" });
        tl.call(say(`又来了 ${b} 个`));
        tl.to({}, { duration: 1.2 });

        // 合起来：全部一起弹跳
        tl.to(items, {
          scale: 1.25, duration: 0.18,
          yoyo: true, repeat: 1, stagger: 0.05,
        });
        tl.call(say("合起来数一数"));
        tl.to({}, { duration: 1.2 });
        if (answerEl) {
          tl.to(answerEl, {
            scale: 1, opacity: 1, duration: 0.45,
            ease: "back.out(2.5)",
          });
          tl.call(say(`${a} 加 ${b} 等于 ${q.answer}`));
        }
      } else {
        // 减法：一共 a 个 → 飞走 b 个 → 剩下数一数
        const away = items.slice(a - b);
        const rest = items.slice(0, a - b);
        tl.to(items, {
          scale: 1, opacity: 1, duration: 0.3,
          ease: "back.out(2)", stagger: Math.min(0.15, 3 / a),
        });
        tl.to(nums[0], { scale: 1, opacity: 1, duration: 0.35, ease: "back.out(2.5)" });
        tl.call(say(`一共有 ${a} 个`));
        tl.to({}, { duration: 1.2 });

        tl.to(away, {
          y: -46, rotation: 25, scale: 0, opacity: 0,
          duration: 0.4, ease: "power2.in", stagger: 0.3,
        });
        tl.call(say(`飞走了 ${b} 个`));
        tl.to({}, { duration: 1.2 });

        tl.to(rest, {
          scale: 1.25, duration: 0.18,
          yoyo: true, repeat: 1, stagger: 0.08,
        });
        tl.call(say(`还剩 ${q.answer} 个`));
        tl.to({}, { duration: 1 });
        if (answerEl) {
          tl.to(answerEl, {
            scale: 1, opacity: 1, duration: 0.45,
            ease: "back.out(2.5)",
          });
          tl.call(say(`${a} 减 ${b} 等于 ${q.answer}`));
        }
      }
    } else if (q.steps) {
      // 破十法/凑十法：步骤卡片逐条弹出 + 逐条朗读
      stepEls.forEach((el, i) => {
        tl.to(el, {
          y: 0, opacity: 1, duration: 0.4, ease: "back.out(1.8)",
        }, i === 0 ? 0 : "+=0.6");
        tl.call(say(`第 ${i + 1} 步，${q.steps![i]}`));
        tl.to({}, { duration: 1.4 });
      });
      if (answerEl) {
        tl.to(answerEl, {
          scale: 1, opacity: 1, duration: 0.45,
          ease: "back.out(2.5)",
        }, "+=0.2");
        tl.call(say(answerText));
      }
    }

    tl.timeScale(speed);
    tlRef.current = tl;
    setPlaying(true);
    tl.play();
    return () => { tl.kill(); stopSpeak(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q]);

  const applySpeed = (s: number) => {
    setSpeed(s);
    speedRef.current = s;
    tlRef.current?.timeScale(s);
  };

  const replay = () => {
    stopSpeak();
    setPlaying(true);
    tlRef.current?.timeScale(speed);
    tlRef.current?.restart();
  };

  return (
    <div ref={rootRef} className="w-full rounded-mega bg-sky/5 p-4">
      {/* 加法：两行物品，每行末尾写数字 */}
      {useObjects && parsed && parsed.op === "+" && (
        <div className="space-y-3 py-2">
          {[
            { count: parsed.a, offset: 0 },
            { count: parsed.b, offset: parsed.a },
          ].map((row, ri) => (
            <div
              key={ri}
              className="flex flex-wrap items-center justify-center gap-1.5 rounded-mega bg-white/60 px-3 py-2"
            >
              {Array.from({ length: row.count }).map((_, i) => (
                <span
                  key={i}
                  data-item
                  className="text-2xl will-change-transform"
                >
                  {emoji}
                </span>
              ))}
              <span
                data-num
                className="ml-2 rounded-full bg-sky px-3 py-1 font-cute text-lg text-white shadow-sm"
              >
                {row.count} 个
              </span>
            </div>
          ))}
        </div>
      )}

      {/* 减法：一行物品 */}
      {useObjects && parsed && parsed.op === "-" && (
        <div className="flex flex-wrap items-center justify-center gap-1.5 py-2">
          {Array.from({ length: parsed.a }).map((_, i) => (
            <span key={i} data-item className="text-2xl will-change-transform">
              {emoji}
            </span>
          ))}
          <span
            data-num
            className="ml-2 rounded-full bg-sky px-3 py-1 font-cute text-lg text-white shadow-sm"
          >
            {parsed.a} 个
          </span>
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
        <span className="font-cute text-3xl text-grass-dark">{answerText}</span>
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
