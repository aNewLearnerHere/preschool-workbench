// 字形练习弹窗：上半演示笔画（GlyphWriter），下半自由描红（TraceCanvas）
import GlyphWriter from "@/components/GlyphWriter";
import TraceCanvas from "@/components/TraceCanvas";

interface Props {
  title: string; // 如 "zh" / "25"
  glyphs: string[][]; // 每个字形的笔画组
  grid: "pinyin" | "digit";
  onClose: () => void;
}

export default function GlyphPractice({ title, glyphs, grid, onClose }: Props) {
  // 描红模板：静态淡色字形
  const template = (
    <svg
      viewBox={`0 0 ${60 * glyphs.length} 120`}
      style={{ height: "100%", maxWidth: "100%" }}
    >
      {glyphs.map((strokes, gi) =>
        strokes.map((d, si) => (
          <path
            key={`${gi}-${si}`}
            d={d}
            transform={`translate(${gi * 60}, 0)`}
            fill="none"
            stroke="#94a3b8"
            strokeWidth="7"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        )),
      )}
    </svg>
  );

  // 拼音：大一倍方便书写；数字：田字格两格高
  const traceW = grid === "pinyin"
    ? glyphs.length * 128 + 16
    : Math.min(glyphs.length * 104 + 8, 320);
  const traceH = grid === "pinyin" ? 236 : 200;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
    >
      <div
        className={`w-full rounded-blob bg-cream shadow-pop ${
          grid === "pinyin" ? "max-w-xl" : "max-w-md"
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between border-b-2 border-ink/5 px-5 py-3">
          <h3 className="font-cute text-xl text-ink">
            ✍️ 学写「{title}」
          </h3>
          <button
            onClick={onClose}
            className="h-8 w-8 rounded-full bg-white text-ink-light shadow-sm btn-3d"
          >
            ✕
          </button>
        </div>

        <div className="max-h-[75vh] space-y-4 overflow-y-auto p-5">
          <div>
            <p className="mb-2 text-center text-xs font-bold text-ink-soft">
              👀 先看老师怎么写（{grid === "pinyin" ? "四线三格" : "田字格"}）
            </p>
            <GlyphWriter glyphs={glyphs} grid={grid} />
          </div>
          <div>
            <p className="mb-2 text-center text-xs font-bold text-ink-soft">
              ✏️ 轮到你了，照着描一描
            </p>
            <TraceCanvas
              width={traceW}
              height={traceH}
              grid={grid}
              template={template}
              templateGlyphs={glyphs}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
