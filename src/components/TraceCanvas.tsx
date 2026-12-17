// 自由描红画布：网格背景 + 淡色字形模板 + 手指/鼠标自由书写 + 覆盖率判分
import { useEffect, useRef, useState } from "react";
import { cheerScreen } from "@/components/FullScreenFeedback";
import { playEncourageVoice } from "@/lib/feedbackVoice";

interface Props {
  width: number;
  height: number;
  template?: React.ReactNode; // 淡色模板层（绝对定位在画布下方）
  grid: "pinyin" | "digit";
  templateGlyphs?: string[][]; // 模板笔画路径（viewBox 60x120/字形），传入后启用"写好啦"判分
}

export default function TraceCanvas({ width, height, template, grid, templateGlyphs }: Props) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const drawing = useRef(false);
  const last = useRef<{ x: number; y: number } | null>(null);
  const [hasInk, setHasInk] = useState(false);
  const [verdict, setVerdict] = useState<"good" | "retry" | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const dpr = window.devicePixelRatio || 1;
    canvas.width = width * dpr;
    canvas.height = height * dpr;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.scale(dpr, dpr);
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
    ctx.strokeStyle = "#54A0FF";
    ctx.lineWidth = 6;
  }, [width, height]);

  const pos = (e: React.PointerEvent) => {
    const rect = canvasRef.current!.getBoundingClientRect();
    return { x: e.clientX - rect.left, y: e.clientY - rect.top };
  };

  const down = (e: React.PointerEvent) => {
    drawing.current = true;
    last.current = pos(e);
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing.current || !last.current) return;
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;
    const p = pos(e);
    ctx.beginPath();
    ctx.moveTo(last.current.x, last.current.y);
    ctx.lineTo(p.x, p.y);
    ctx.stroke();
    last.current = p;
    setHasInk(true);
    setVerdict(null); // 继续动笔就清掉上一次的判定
  };

  const up = () => {
    drawing.current = false;
    last.current = null;
  };

  const clear = () => {
    const canvas = canvasRef.current;
    const ctx = canvas?.getContext("2d");
    if (canvas && ctx) {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      setHasInk(false);
      setVerdict(null);
    }
  };

  /** 判分：模板笔画被孩子的笔迹覆盖的比例 ≥ 50% 算写对 */
  const check = () => {
    const canvas = canvasRef.current;
    if (!canvas || !templateGlyphs || !hasInk) return;
    const dpr = window.devicePixelRatio || 1;

    // 1) 把模板笔画渲染到离屏画布（与显示模板同样的缩放/居中）
    const tpl = document.createElement("canvas");
    tpl.width = canvas.width;
    tpl.height = canvas.height;
    const tctx = tpl.getContext("2d")!;
    tctx.scale(dpr, dpr);
    const s = height / 120;
    const offsetX = (width - 60 * templateGlyphs.length * s) / 2;
    tctx.translate(offsetX, 0);
    tctx.scale(s, s);
    tctx.lineCap = "round";
    tctx.lineJoin = "round";
    tctx.lineWidth = 8;
    tctx.strokeStyle = "#000";
    templateGlyphs.forEach((strokes, gi) => {
      tctx.save();
      tctx.translate(gi * 60, 0);
      strokes.forEach((d) => tctx.stroke(new Path2D(d)));
      tctx.restore();
    });

    // 2) 双向判分：
    //    召回 = 模板笔画有多少被孩子笔迹盖住（漏写会拉低）
    //    精确 = 孩子的笔迹有多少落在模板附近（写错字/画出界会拉低）
    const tData = tctx.getImageData(0, 0, tpl.width, tpl.height).data;
    const uData = canvas.getContext("2d")!.getImageData(0, 0, canvas.width, canvas.height).data;
    const W = canvas.width;
    const H = canvas.height;
    const step = 3 * dpr;
    const radius = Math.round(12 * dpr);

    /** src 的每个采样像素附近 radius 内有没有 tgt 的墨迹，返回覆盖率 */
    const ratio = (src: Uint8ClampedArray, tgt: Uint8ClampedArray) => {
      let total = 0;
      let hit = 0;
      for (let y = 0; y < H; y += step) {
        for (let x = 0; x < W; x += step) {
          if (src[(y * W + x) * 4 + 3] < 128) continue;
          total++;
          let found = false;
          outer: for (let dy = -radius; dy <= radius; dy += step) {
            for (let dx = -radius; dx <= radius; dx += step) {
              const nx = x + dx;
              const ny = y + dy;
              if (nx < 0 || ny < 0 || nx >= W || ny >= H) continue;
              if (tgt[(ny * W + nx) * 4 + 3] > 128) { found = true; break outer; }
            }
          }
          if (found) hit++;
        }
      }
      return total ? hit / total : 0;
    };

    const recall = ratio(tData, uData);   // 模板 → 笔迹
    const precision = ratio(uData, tData); // 笔迹 → 模板

    if (recall >= 0.55 && precision >= 0.7) {
      setVerdict("good");
      cheerScreen(); // 撒花 + "恭喜你，答对啦！"
    } else {
      setVerdict("retry");
      playEncourageVoice(); // "诶呀，答错了，不要气馁，继续加油！"
    }
  };

  return (
    <div className="space-y-2">
      <div className="relative mx-auto" style={{ width, height }}>
        {/* 网格背景 */}
        <svg className="absolute inset-0" width={width} height={height}>
          {grid === "pinyin" ? (
            // 一组四线三格，按高度等比缩放（基准高 118）
            <>
              {[8, 42, 76, 110].map((base, i) => (
                <line
                  key={i}
                  x1="0"
                  y1={(base / 118) * height}
                  x2={width}
                  y2={(base / 118) * height}
                  stroke="#cbd5e1"
                  strokeWidth="1"
                  strokeDasharray={i === 1 || i === 2 ? "4 4" : undefined}
                />
              ))}
            </>
          ) : (
            <>
              {Array.from({ length: Math.ceil(width / 104) }).map((_, c) => (
                <g key={c}>
                  <rect x={4 + c * 104} y="4" width="96" height={height - 8} fill="none" stroke="#cbd5e1" strokeWidth="1" />
                  <line x1={4 + c * 104} y1={height / 2} x2={100 + c * 104} y2={height / 2} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                  <line x1={52 + c * 104} y1="4" x2={52 + c * 104} y2={height - 4} stroke="#cbd5e1" strokeWidth="1" strokeDasharray="4 4" />
                </g>
              ))}
            </>
          )}
        </svg>
        {/* 淡色模板 */}
        {template && (
          <div className="absolute inset-0 flex items-center justify-center opacity-25 pointer-events-none">
            {template}
          </div>
        )}
        {/* 画布 */}
        <canvas
          ref={canvasRef}
          className="absolute inset-0 touch-none cursor-crosshair rounded-xl"
          style={{ width, height }}
          onPointerDown={down}
          onPointerMove={move}
          onPointerUp={up}
          onPointerLeave={up}
        />
      </div>
      <div className="flex flex-col items-center gap-2">
        <div className="flex justify-center gap-2">
          {templateGlyphs && (
            <button
              onClick={check}
              disabled={!hasInk}
              className="rounded-full bg-grass px-4 py-1.5 text-xs font-bold text-white shadow-sm btn-3d disabled:opacity-40"
            >
              ✅ 写好啦，检查！
            </button>
          )}
          <button
            onClick={clear}
            disabled={!hasInk}
            className="rounded-full bg-cream px-4 py-1.5 text-xs font-bold text-ink-soft hover:bg-peach/20 disabled:opacity-40"
          >
            🧽 擦干净重写
          </button>
        </div>
        {verdict === "good" && (
          <p className="text-sm font-bold text-grass-dark">🎉 写得真棒！</p>
        )}
        {verdict === "retry" && (
          <p className="text-sm font-bold text-peach-dark">
            💪 再描一遍，要盖住灰色的笔画哦！
          </p>
        )}
      </div>
    </div>
  );
}
