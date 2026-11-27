import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { getCharData } from "@/data/hanzi";

gsap.registerPlugin(MotionPathPlugin);

interface Props {
  char: string;
  size?: number;
}

// hanzi-writer-data 坐标系：x 0~1024，y -124~900，y 轴向上（渲染时需翻转）
const BOUNDS = { width: 1024, height: 1024, minY: -124 };

function medianToPath(median: number[][]): string {
  return (
    "M " +
    median.map(([x, y]) => `${x} ${y}`).join(" L ")
  );
}

/** 笔顺演示：GSAP 时间线驱动——笔尖沿笔画中线路径行笔，笔画同步显现 */
export default function StrokeAnimator({ char, size = 300 }: Props) {
  const svgRef = useRef<SVGSVGElement>(null);
  const penRef = useRef<SVGGElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const drawnRef = useRef<SVGPathElement[]>([]);
  const [total, setTotal] = useState(0);
  const [current, setCurrent] = useState(-1);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);

  const data = getCharData(char);
  const padding = 10;
  const scale = (size - 2 * padding) / BOUNDS.width;
  const xOffset = padding;
  const yOffset = -BOUNDS.minY * scale + padding;
  // 与 hanzi-writer 同款变换：translate(x, height - yOffset) scale(s, -s)
  const groupTransform = `translate(${xOffset}, ${size - yOffset}) scale(${scale}, ${-scale})`;

  const lengthsRef = useRef<number[]>([]);

  useEffect(() => {
    // 数据变化后，等 SVG 渲染完量取每条中线长度
    if (!svgRef.current || !data) return;
    drawnRef.current = Array.from(
      svgRef.current.querySelectorAll<SVGPathElement>(".median-stroke"),
    );
    lengthsRef.current = drawnRef.current.map((p) => p.getTotalLength());
    drawnRef.current.forEach((p, i) => {
      gsap.set(p, {
        strokeDasharray: lengthsRef.current[i],
        strokeDashoffset: lengthsRef.current[i],
      });
    });
    gsap.set(penRef.current, { x: -9999, y: -9999, opacity: 0 });
    setTotal(data.strokes.length);
    setCurrent(-1);
    tlRef.current?.kill();
    tlRef.current = null;
    setPlaying(false);
  }, [data]);

  /** 向时间线追加一笔的动画（笔画擦除 + 笔尖沿中线运动，进度严格一致） */
  const appendStroke = (tl: gsap.core.Timeline, i: number) => {
    const path = drawnRef.current[i];
    const len = lengthsRef.current[i];
    const dur = len / 400;
    tl.to(path, { strokeDashoffset: 0, duration: dur, ease: "none" });
    tl.to(
      penRef.current,
      {
        motionPath: { path, align: path, alignOrigin: [0.5, 0.5] },
        duration: dur,
        ease: "none",
      },
      "<",
    );
  };

  const resetStrokes = () => {
    drawnRef.current.forEach((p, i) =>
      gsap.set(p, { strokeDashoffset: lengthsRef.current[i] }),
    );
  };

  const playAll = () => {
    if (playing || !data) return;
    setPlaying(true);
    tlRef.current?.kill();
    resetStrokes();
    setCurrent(-1);
    gsap.set(penRef.current, { opacity: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        setPlaying(false);
        setCurrent(total - 1);
        gsap.to(penRef.current, { opacity: 0, duration: 0.3 });
      },
    });
    drawnRef.current.forEach((_, i) => {
      tl.call(() => setCurrent(i));
      appendStroke(tl, i);
      tl.to({}, { duration: 0.35 }); // 笔间停顿
    });
    tl.timeScale(speed);
    tlRef.current = tl;
  };

  const loop = () => {
    if (!data) return;
    tlRef.current?.kill();
    resetStrokes();
    setPlaying(true);
    gsap.set(penRef.current, { opacity: 1 });

    const tl = gsap.timeline({ repeat: -1, repeatDelay: 1.2 });
    drawnRef.current.forEach((_, i) => {
      appendStroke(tl, i);
      tl.to({}, { duration: 0.35 });
    });
    tl.timeScale(speed);
    tlRef.current = tl;
  };

  const step = () => {
    if (playing || !data) return;
    const next = current + 1 >= total ? 0 : current + 1;
    if (next === 0) resetStrokes(); // 回到第一笔前清空全部笔画
    setPlaying(true);
    gsap.set(penRef.current, { opacity: 1 });

    const tl = gsap.timeline({
      onComplete: () => {
        setPlaying(false);
        setCurrent(next);
        if (next === total - 1) {
          gsap.to(penRef.current, { opacity: 0, duration: 0.3 });
        }
      },
    });
    appendStroke(tl, next);
    tl.timeScale(speed);
    tlRef.current = tl;
  };

  const reset = () => {
    tlRef.current?.kill();
    tlRef.current = null;
    setPlaying(false);
    drawnRef.current.forEach((p, i) =>
      gsap.set(p, { strokeDashoffset: lengthsRef.current[i] }),
    );
    gsap.set(penRef.current, { x: -9999, y: -9999, opacity: 0 });
    setCurrent(-1);
  };

  useEffect(() => {
    tlRef.current?.timeScale(speed);
  }, [speed]);

  useEffect(() => {
    return () => {
      tlRef.current?.kill();
    };
  }, []);

  if (!data) return <p className="text-sm text-ink-light">暂无笔画数据</p>;

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative rounded-blob overflow-hidden border-4 border-peach/20 bg-white">
        <svg
          ref={svgRef}
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
        >
          {/* 米字格辅助线 */}
          <line x1={size / 2} y1={0} x2={size / 2} y2={size} stroke="#FFD8A8" strokeWidth={1.5} strokeDasharray="6 6" />
          <line x1={0} y1={size / 2} x2={size} y2={size / 2} stroke="#FFD8A8" strokeWidth={1.5} strokeDasharray="6 6" />
          <line x1={0} y1={0} x2={size} y2={size} stroke="#FFD8A8" strokeWidth={1} strokeDasharray="4 6" />
          <line x1={size} y1={0} x2={0} y2={size} stroke="#FFD8A8" strokeWidth={1} strokeDasharray="4 6" />

          <g transform={groupTransform}>
            {/* 字形轮廓底稿 */}
            {data.strokes.map((d, i) => (
              <path key={`g-${i}`} d={d} fill="#FFE8CC" stroke="none" />
            ))}
            {/* 中线笔画（动画显现层） */}
            {data.medians.map((m, i) => (
              <path
                key={`m-${i}`}
                className="median-stroke"
                d={medianToPath(m)}
                fill="none"
                stroke="#F76707"
                strokeWidth={90}
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            ))}
          </g>
          {/* 笔尖（放在外层坐标系，MotionPath 自动对齐路径坐标） */}
          <g ref={penRef}>
            <circle r={12} fill="#FF6B9D" opacity={0.3} />
            <circle r={5.5} fill="#FF6B9D" />
          </g>
        </svg>
      </div>

      <p className="text-sm text-ink-soft font-bold">
        共 {total} 笔{current >= 0 && `，已演示第 ${current + 1} 笔`}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={playAll}
          disabled={playing}
          className="rounded-mega bg-peach px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d disabled:opacity-50"
        >
          ▶️ 播放笔顺
        </button>
        <button
          onClick={loop}
          className="rounded-mega bg-sky px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d"
        >
          🔁 循环播放
        </button>
        <button
          onClick={step}
          disabled={playing}
          className="rounded-mega bg-grass px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d disabled:opacity-50"
        >
          👣 逐笔演示
        </button>
        <button
          onClick={reset}
          className="rounded-mega bg-white px-4 py-2 text-sm font-bold text-ink-soft shadow-pop-sm btn-3d"
        >
          ↺ 重置
        </button>
      </div>

      <label className="flex items-center gap-2 text-xs text-ink-soft font-bold">
        速度
        <input
          type="range"
          min={0.5}
          max={2}
          step={0.5}
          value={speed}
          onChange={(e) => setSpeed(parseFloat(e.target.value))}
          className="w-20"
        />
        {speed}x
      </label>
    </div>
  );
}
