// 比大小动画解析：空天平 → 左右轮流放积木（3 个一摞）→ 超过对方时天平逐级倾斜
import { useEffect, useRef, useState } from "react";
import gsap from "gsap";

interface Props {
  a: number;
  b: number;
}

const COL = 3; // 每摞 3 个

export default function CompareExplainer({ a, b }: Props) {
  const rootRef = useRef<HTMLDivElement>(null);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const [speed, setSpeed] = useState(1);
  const [playing, setPlaying] = useState(false);

  const maxN = Math.max(a, b);
  const minN = Math.min(a, b);
  // 积木尺寸：数少时大一点
  const sizeCls = maxN <= 12 ? "h-5 w-5" : "h-4 w-4";
  const resultText = a > b ? `${a} > ${b}` : a < b ? `${a} < ${b}` : `${a} = ${b}`;
  const resultHint =
    a === b
      ? "两边一样多，天平保持平衡"
      : `${Math.max(a, b)} 个比 ${Math.min(a, b)} 个多 ${Math.abs(a - b)} 个，天平向多的一边倾斜`;

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    tlRef.current?.kill();

    const leftBlocks = Array.from(root.querySelectorAll<HTMLElement>("[data-lb]"));
    const rightBlocks = Array.from(root.querySelectorAll<HTMLElement>("[data-rb]"));
    const balance = root.querySelector<HTMLElement>("[data-balance]");
    const beam = root.querySelector<HTMLElement>("[data-beam]");
    const counterL = root.querySelector<HTMLElement>("[data-cl]");
    const counterR = root.querySelector<HTMLElement>("[data-cr]");
    const resultEl = root.querySelector<HTMLElement>("[data-result]");

    gsap.set([...leftBlocks, ...rightBlocks], { opacity: 0, y: -26 });
    if (balance) gsap.set(balance, { opacity: 0 });
    if (beam) gsap.set(beam, { rotation: 0 });
    if (resultEl) gsap.set(resultEl, { scale: 0, opacity: 0 });
    if (counterL) counterL.textContent = "0";
    if (counterR) counterR.textContent = "0";

    const tl = gsap.timeline({ paused: true, onComplete: () => setPlaying(false) });

    // 1. 空天平出现
    if (balance) tl.to(balance, { opacity: 1, duration: 0.3 });

    // 2. 左右轮流放积木
    const tiltOf = (l: number, r: number) =>
      gsap.utils.clamp(-18, 18, (r - l) * 6); // 左重为负（左下沉），右重为正
    for (let r = 0; r < maxN; r++) {
      if (r < a) {
        tl.to(leftBlocks[r], {
          opacity: 1, y: 0, duration: 0.32, ease: "bounce.out",
        });
        if (counterL) tl.call(() => { counterL.textContent = String(r + 1); });
      }
      if (r < b) {
        tl.to(rightBlocks[r], {
          opacity: 1, y: 0, duration: 0.32, ease: "bounce.out",
        });
        if (counterR) tl.call(() => { counterR.textContent = String(r + 1); });
      }
      // 两边数量开始不相等时，天平逐级倾斜
      if (r + 1 > minN && beam) {
        const tilt = tiltOf(Math.min(r + 1, a), Math.min(r + 1, b));
        tl.to(beam, { rotation: tilt, duration: 0.4, ease: "back.out(1.6)" });
      }
    }

    // 3. 结果弹出
    if (resultEl) {
      tl.to(resultEl, {
        scale: 1, opacity: 1, duration: 0.4, ease: "back.out(2.5)",
      }, "+=0.2");
    }

    tl.timeScale(speed);
    tlRef.current = tl;
    setPlaying(true);
    tl.play();
    return () => { tl.kill(); };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [a, b]);

  const applySpeed = (s: number) => {
    setSpeed(s);
    tlRef.current?.timeScale(s);
  };

  const replay = () => {
    setPlaying(true);
    tlRef.current?.timeScale(speed);
    tlRef.current?.restart();
  };

  /** 摞积木：每 3 个一摞，从下往上、从左往右码放（DOM 顺序即放置顺序） */
  const stack = (n: number, attr: "data-lb" | "data-rb", colorCls: string) => {
    const cols = Math.ceil(n / COL);
    return (
      <div className="flex items-end gap-1">
        {Array.from({ length: cols }).map((_, c) => (
          <div key={c} className="flex flex-col-reverse gap-1">
            {Array.from({ length: COL }).map((_, r) => {
              const idx = c * COL + r;
              if (idx >= n) return null;
              return (
                <span
                  key={r}
                  {...{ [attr]: true }}
                  className={`${sizeCls} rounded-md border border-white/40 bg-gradient-to-br ${colorCls} shadow-sm will-change-transform inline-block`}
                />
              );
            })}
          </div>
        ))}
      </div>
    );
  };

  return (
    <div ref={rootRef} className="w-full rounded-mega bg-grape/5 p-4 space-y-3">
      <div data-balance className="flex flex-col items-center">
        {/* 积木摞（对齐天平两端） */}
        <div className="flex w-72 items-end justify-between px-1">
          {stack(a, "data-lb", "from-sky to-sky-dark")}
          {stack(b, "data-rb", "from-peach to-peach-dark")}
        </div>
        {/* 实时计数 */}
        <div className="mt-1 flex w-72 justify-between px-1 text-xs font-bold">
          <span className="text-sky-dark"><span data-cl>0</span> 个</span>
          <span className="text-peach-dark"><span data-cr>0</span> 个</span>
        </div>
        {/* 天平 */}
        <div className="mt-1 flex w-72 items-end justify-between px-1 text-sm font-bold">
          <span className="text-sky-dark">{a}</span>
          <span className="text-peach-dark">{b}</span>
        </div>
        <div data-beam className="h-2.5 w-72 origin-center rounded-full bg-ink/70" />
        <div className="h-0 w-0 border-x-8 border-b-[14px] border-x-transparent border-b-ink/70" />
        <div className="h-1.5 w-10 rounded bg-ink/40" />
      </div>

      {/* 结果 */}
      <div data-result className="text-center">
        <span className="font-cute text-3xl text-grass-dark">{resultText}</span>
        <p className="mt-1 text-xs font-bold text-ink-soft">{resultHint}</p>
      </div>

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
