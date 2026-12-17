// 思维题动画讲解：数列规律题用积木推演（每项 = 前一项 + d，新增积木高亮），其余题用提示动画
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { thinkingQuestions, type ThinkingQuestion } from "@/data/math";
import { useVoiceOn } from "@/lib/voiceState";
import { playVoiceFile, stopVoiceFile } from "@/lib/feedbackVoice";

interface Seq {
  terms: (number | null)[]; // null 为问号位
  diff: number;
  answer: number;
  unknownIdx: number;
}

/** 从"找出规律：1, 3, 5, ?, 9"解析出等差数列 */
function parseSequence(question: string): Seq | null {
  const m = question.match(/找出规律[：:]\s*([\d\s,，?？]+)/);
  if (!m) return null;
  const tokens = m[1].split(/[,，]/).map((t) => t.trim()).filter(Boolean);
  const terms = tokens.map((t) => (/^\d+$/.test(t) ? parseInt(t, 10) : null));
  const knownIdx = terms.map((t, i) => (t !== null ? i : -1)).filter((i) => i >= 0);
  if (knownIdx.length < 3 || !terms.includes(null)) return null;
  const first = terms[knownIdx[0]]!;
  const d = terms[knownIdx[1]]! - first;
  if (d === 0) return null;
  // 验证所有已知项符合等差
  for (const i of knownIdx) {
    if (terms[i] !== first + (i - knownIdx[0]) * d) return null;
  }
  const unknownIdx = terms.indexOf(null);
  return { terms, diff: d, answer: first + (unknownIdx - knownIdx[0]) * d, unknownIdx };
}

export default function ThinkExplainer({ q }: { q: ThinkingQuestion }) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);

  const seq = useMemo(() => parseSequence(q.question), [q]);

  // 语音开启时：讲解动画同步播放预录讲解词
  const voiceOn = useVoiceOn();
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const qIndex = useMemo(() => thinkingQuestions.indexOf(q), [q]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();

    const groups = Array.from(root.querySelectorAll<HTMLElement>("[data-group]"));
    const resultEl = root.querySelector<HTMLElement>("[data-result]");
    const hintBox = root.querySelector<HTMLElement>("[data-hintbox]");

    const tl = gsap.timeline({ paused: true, onComplete: () => setPlaying(false) });

    if (seq) {
      // 初始隐藏
      groups.forEach((g) => {
        const blues = Array.from(g.querySelectorAll<HTMLElement>("[data-blue]"));
        const oranges = Array.from(g.querySelectorAll<HTMLElement>("[data-orange]"));
        const badge = g.querySelector<HTMLElement>("[data-badge]");
        const label = g.querySelector<HTMLElement>("[data-glabel]");
        gsap.set([...blues, ...oranges], { scale: 0, opacity: 0 });
        if (badge) gsap.set(badge, { scale: 0, opacity: 0 });
        if (label) gsap.set(label, { scale: 0, opacity: 0 });
      });
      if (resultEl) gsap.set(resultEl, { scale: 0, opacity: 0 });

      groups.forEach((g, gi) => {
        const blues = Array.from(g.querySelectorAll<HTMLElement>("[data-blue]"));
        const oranges = Array.from(g.querySelectorAll<HTMLElement>("[data-orange]"));
        const badge = g.querySelector<HTMLElement>("[data-badge]");
        const label = g.querySelector<HTMLElement>("[data-glabel]");
        // 旧积木（前一项已数过）快速出现
        if (blues.length) {
          tl.to(blues, { scale: 1, opacity: 1, duration: 0.15, stagger: 0.05 });
        }
        // 新增积木逐个弹入 —— "增加了几个"一目了然
        if (oranges.length) {
          tl.to(oranges, {
            scale: 1, opacity: 1, duration: 0.35,
            ease: "back.out(2.2)", stagger: 0.35,
          });
          if (badge) {
            tl.to(badge, { scale: 1, opacity: 1, duration: 0.3, ease: "back.out(2)" });
            tl.to(badge, { scale: 0, opacity: 0, duration: 0.3 }, "+=0.6");
          }
        }
        if (label) {
          if (gi === seq.unknownIdx) {
            // 问号位：先显示 ?，积木码完后翻转为答案
            tl.call(() => { label.textContent = "?"; });
            tl.to(label, { scale: 1, opacity: 1, duration: 0.2 });
            tl.call(() => { label.textContent = String(seq.answer); });
            tl.to(label, { scale: 1.4, duration: 0.2, yoyo: true, repeat: 1 });
          } else {
            tl.to(label, { scale: 1, opacity: 1, duration: 0.2 });
          }
        }
      });
      if (resultEl) {
        tl.to(resultEl, {
          scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)",
        }, "+=0.3");
      }
    } else if (hintBox) {
      // 非数列题：提示卡片动画
      gsap.set(hintBox, { y: 16, opacity: 0 });
      if (resultEl) gsap.set(resultEl, { scale: 0, opacity: 0 });
      tl.to(hintBox, { y: 0, opacity: 1, duration: 0.5, ease: "back.out(1.8)" });
      if (resultEl) {
        tl.to(resultEl, { scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)" }, "+=0.3");
      }
    }

    tl.timeScale(speed);
    tlRef.current = tl;
    setPlaying(true);
    tl.play();
    // 同步播放讲解语音
    if (voiceOn && qIndex >= 0) {
      audioRef.current = playVoiceFile(
        `${import.meta.env.BASE_URL}audio/think/q${qIndex}_explain.mp3`,
      );
    }
    return () => { tl.kill(); stopVoiceFile(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [q, voiceOn]);

  const applySpeed = (s: number) => {
    setSpeed(s);
    tlRef.current?.timeScale(s);
  };

  const replay = () => {
    setPlaying(true);
    tlRef.current?.timeScale(speed);
    tlRef.current?.restart();
    if (voiceOn && qIndex >= 0) {
      audioRef.current = playVoiceFile(
        `${import.meta.env.BASE_URL}audio/think/q${qIndex}_explain.mp3`,
      );
    }
  };

  const block = (cls: string, attr: "data-blue" | "data-orange", key: number) => (
    <span
      key={key}
      {...{ [attr]: true }}
      className={`h-5 w-5 rounded-md border border-white/40 bg-gradient-to-br ${cls} shadow-sm inline-block will-change-transform`}
    />
  );

  // 每个数字项的积木组：前一项数量为蓝色旧积木，diff 个橙色新积木
  const groupsView = seq
    ? seq.terms.map((t, i) => {
        const value = i === seq.unknownIdx ? seq.answer : t!;
        const oldCount = i === 0 ? value : Math.max(value - seq.diff, 0);
        const newCount = i === 0 ? 0 : value - oldCount;
        return (
          <div key={i} data-group className="flex flex-col items-center gap-1">
            <div className="flex flex-wrap justify-center gap-1 max-w-28">
              {Array.from({ length: oldCount }).map((_, k) => block("from-sky to-sky-dark", "data-blue", k))}
              {Array.from({ length: newCount }).map((_, k) => block("from-sun to-peach", "data-orange", k))}
            </div>
            {i > 0 && (
              <span data-badge className="rounded-full bg-sun px-2 py-0.5 text-[10px] font-bold text-white">
                +{seq.diff}
              </span>
            )}
            <span data-glabel className="font-cute text-xl text-ink">
              {i === seq.unknownIdx ? "?" : value}
            </span>
          </div>
        );
      })
    : null;

  return (
    <div ref={rootRef} className="w-full rounded-mega bg-grape/5 p-4 space-y-3">
      {seq ? (
        <>
          <p className="text-center text-xs font-bold text-ink-soft">
            蓝色是上一项已有的积木，橙色是新增的积木
          </p>
          <div className="flex flex-wrap items-start justify-center gap-5">
            {groupsView}
          </div>
          <div data-result className="text-center">
            <span className="font-cute text-2xl text-grass-dark">
              🎉 答案是 {seq.answer}！每次都多 {seq.diff} 个
            </span>
          </div>
        </>
      ) : (
        <div data-hintbox className="flex items-center gap-3 rounded-mega bg-white p-4 shadow-sm">
          <span className="text-4xl">{q.emoji}</span>
          <div>
            <p className="text-xs font-bold text-grape-dark">💡 想想提示</p>
            <p className="font-bold text-ink">{q.hint}</p>
            <p className="mt-1 text-xs text-ink-light">看懂了再选答案哦！</p>
          </div>
        </div>
      )}

      {/* 控制条 */}
      <div className="flex items-center justify-center gap-2">
        {[0.5, 1, 2].map((s) => (
          <button
            key={s}
            onClick={() => applySpeed(s)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              speed === s
                ? "bg-grape text-white"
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
