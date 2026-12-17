// 通用字形书写演示：按笔顺播放 SVG 笔画（dashoffset 显现 + 笔尖沿路径移动）
// 适用于拼音字母（四线三格）与数字（田字格）
import { useEffect, useMemo, useRef, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";

gsap.registerPlugin(MotionPathPlugin);

interface Props {
  glyphs: string[][]; // 每个字形 = 若干笔画路径（viewBox 0 0 60 120）
  grid: "pinyin" | "digit";
  autoPlay?: boolean;
}

const VW = 60;
const VH = 120;

export default function GlyphWriter({ glyphs, grid, autoPlay = true }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);

  const flat = useMemo(() => {
    // [glyphIdx, strokeIdx, d]
    const arr: { g: number; s: number; d: string }[] = [];
    glyphs.forEach((strokes, g) =>
      strokes.forEach((d, s) => arr.push({ g, s, d })),
    );
    return arr;
  }, [glyphs]);

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();

    const strokes = Array.from(root.querySelectorAll<SVGPathElement>("[data-stroke]"));
    const pen = root.querySelector<SVGGElement>("[data-pen]");
    const lengths = strokes.map((p) => p.getTotalLength());

    strokes.forEach((p, i) => {
      gsap.set(p, { strokeDasharray: lengths[i], strokeDashoffset: lengths[i] });
    });
    if (pen) gsap.set(pen, { opacity: 0 });

    const tl = gsap.timeline({ paused: true, onComplete: () => setPlaying(false) });

    strokes.forEach((path, i) => {
      const dur = Math.max(lengths[i] / 220, 0.15);
      tl.to(path, { strokeDashoffset: 0, duration: dur, ease: "none" });
      if (pen) {
        tl.set(pen, { opacity: 1 }, "<");
        tl.to(
          pen,
          {
            motionPath: { path, align: path, alignOrigin: [0.5, 0.9] },
            duration: dur,
            ease: "none",
          },
          "<",
        );
      }
      tl.to({}, { duration: 0.25 }); // 笔间停顿
    });
    if (pen) tl.to(pen, { opacity: 0, duration: 0.3 });

    tl.timeScale(speed);
    tlRef.current = tl;
    if (autoPlay) {
      setPlaying(true);
      tl.play();
    }
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [flat]);

  const applySpeed = (s: number) => {
    setSpeed(s);
    tlRef.current?.timeScale(s);
  };

  const replay = () => {
    setPlaying(true);
    tlRef.current?.timeScale(speed);
    tlRef.current?.restart();
  };

  return (
    <div className="space-y-2">
      <div ref={rootRef} className="relative flex justify-center gap-3">
        {glyphs.map((strokes, gi) => (
          <svg
            key={gi}
            viewBox={`0 0 ${VW} ${VH}`}
            className={`rounded-xl bg-white shadow-sm ${
              grid === "pinyin" ? "h-60 w-32" : "h-44 w-24"
            }`}
          >
            {grid === "pinyin" ? (
              <>
                {/* 四线三格 */}
                <line x1="4" y1="8" x2="56" y2="8" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="4" y1="42" x2="56" y2="42" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="4" y1="76" x2="56" y2="76" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="4" y1="110" x2="56" y2="110" stroke="#cbd5e1" strokeWidth="1" />
              </>
            ) : (
              <>
                {/* 田字格 */}
                <rect x="4" y="8" width="52" height="104" fill="none" stroke="#cbd5e1" strokeWidth="1" />
                <line x1="4" y1="60" x2="56" y2="60" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
                <line x1="30" y1="8" x2="30" y2="112" stroke="#cbd5e1" strokeWidth="1" strokeDasharray="3 3" />
              </>
            )}
            {/* 底稿（淡色完整字形） */}
            {strokes.map((d, si) => (
              <path
                key={`g${si}`}
                d={d}
                fill="none"
                stroke="#e2e8f0"
                strokeWidth="7"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
            {/* 动态笔画 */}
            {strokes.map((d, si) => {
              const flatIdx = flat.findIndex((f) => f.g === gi && f.s === si);
              return (
                <path
                  key={si}
                  data-stroke
                  d={d}
                  fill="none"
                  stroke="#FF6B9D"
                  strokeWidth="7"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  style={{ opacity: flatIdx >= 0 ? 1 : 0 }}
                />
              );
            })}
            {/* 笔尖 */}
            <g data-pen opacity="0">
              <circle r="7" fill="#A55EEA" opacity="0.35" />
              <circle r="3.5" fill="#A55EEA" />
            </g>
          </svg>
        ))}
      </div>

      {/* 控制条 */}
      <div className="flex items-center justify-center gap-2">
        {[0.5, 1, 2].map((s) => (
          <button
            key={s}
            onClick={() => applySpeed(s)}
            className={`rounded-full px-3 py-1 text-xs font-bold transition-colors ${
              speed === s
                ? "bg-peach text-white"
                : "bg-white text-ink-light hover:bg-cream"
            }`}
          >
            {s}x
          </button>
        ))}
        <button
          onClick={replay}
          disabled={playing}
          className="rounded-full bg-sky px-3 py-1 text-xs font-bold text-white disabled:opacity-40"
        >
          🔁 {playing ? "播放中…" : "再写一遍"}
        </button>
      </div>
    </div>
  );
}
