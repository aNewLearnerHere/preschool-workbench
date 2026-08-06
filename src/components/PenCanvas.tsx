import { useEffect, useRef, useState } from "react";

/** 控笔描红画板 */
export default function PenCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [drawing, setDrawing] = useState(false);
  const [color, setColor] = useState("#FF6B9D");

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;
    ctx.lineWidth = 6;
    ctx.lineCap = "round";
    ctx.lineJoin = "round";
  }, []);

  const getPos = (e: React.PointerEvent) => {
    const canvas = canvasRef.current!;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) / rect.width) * canvas.width,
      y: ((e.clientY - rect.top) / rect.height) * canvas.height,
    };
  };

  const start = (e: React.PointerEvent) => {
    setDrawing(true);
    const ctx = canvasRef.current!.getContext("2d")!;
    const { x, y } = getPos(e);
    ctx.beginPath();
    ctx.moveTo(x, y);
  };

  const move = (e: React.PointerEvent) => {
    if (!drawing) return;
    const ctx = canvasRef.current!.getContext("2d")!;
    const { x, y } = getPos(e);
    ctx.strokeStyle = color;
    ctx.lineTo(x, y);
    ctx.stroke();
  };

  const end = () => setDrawing(false);

  const clear = () => {
    const canvas = canvasRef.current!;
    canvas.getContext("2d")!.clearRect(0, 0, canvas.width, canvas.height);
  };

  const colors = ["#FF6B9D", "#54A0FF", "#1DD1A1", "#FFB84D", "#A55EEA"];

  return (
    <div className="space-y-4">
      <div className="flex items-center gap-3">
        <span className="text-sm font-bold text-ink-soft">画笔颜色：</span>
        {colors.map((c) => (
          <button
            key={c}
            onClick={() => setColor(c)}
            className={`h-8 w-8 rounded-full border-4 transition-all ${
              color === c ? "scale-125 border-ink" : "border-white"
            }`}
            style={{ backgroundColor: c }}
          />
        ))}
        <button
          onClick={clear}
          className="ml-auto rounded-mega bg-peach px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d"
        >
          🧹 清空
        </button>
      </div>
      <div className="relative rounded-blob overflow-hidden border-4 border-sun/30">
        <div className="canvas-grid absolute inset-0" />
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <span className="text-[180px] font-cute text-sun/15 select-none">
            永
          </span>
        </div>
        <canvas
          ref={canvasRef}
          width={800}
          height={400}
          className="relative block w-full cursor-crosshair touch-none"
          onPointerDown={start}
          onPointerMove={move}
          onPointerUp={end}
          onPointerLeave={end}
        />
      </div>
      <p className="text-center text-sm text-ink-light">
        ✏️ 沿着"永"字笔画描红，练习控笔！
      </p>
    </div>
  );
}
