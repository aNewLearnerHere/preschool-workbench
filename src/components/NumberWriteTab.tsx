// 写数字：0-100 任意数字，点击进入田字格书写教学与描红
import { useState } from "react";
import { digitsOf } from "@/data/digits";
import { useCheckin } from "@/hooks/useCheckin";
import ProximityGrid from "@/components/ProximityGrid";
import GlyphPractice from "@/components/GlyphPractice";
import { randInt } from "@/lib/utils";

export default function NumberWriteTab() {
  const { check, isDone } = useCheckin();
  const [num, setNum] = useState(() => randInt(0, 20));
  const [practice, setPractice] = useState<number | null>(null);

  const quick = Array.from({ length: 21 }, (_, i) => i); // 0-20 快捷卡

  const step = (d: number) => setNum((n) => Math.min(100, Math.max(0, n + d)));

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <h2 className="font-cute text-xl text-ink">✍️ 写数字（0~100）</h2>
        <button
          onClick={() => check("t13", "写数字")}
          className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
            isDone("t13") ? "bg-grass text-white" : "bg-sky text-white"
          }`}
        >
          {isDone("t13") ? "✅ 已练" : "标记完成"}
        </button>
      </div>

      {/* 任意数字选择器 */}
      <div className="card flex items-center justify-center gap-4 p-5">
        <button
          onClick={() => step(-10)}
          className="h-11 w-11 rounded-full bg-cream font-cute text-lg text-sky-dark shadow-pop-sm btn-3d"
        >
          −10
        </button>
        <button
          onClick={() => step(-1)}
          className="h-11 w-11 rounded-full bg-cream font-cute text-2xl text-sky-dark shadow-pop-sm btn-3d"
        >
          −
        </button>
        <div className="w-28 rounded-blob bg-gradient-to-br from-sky to-sky-dark py-3 text-center font-cute text-5xl text-white shadow-pop">
          {num}
        </div>
        <button
          onClick={() => step(1)}
          className="h-11 w-11 rounded-full bg-cream font-cute text-2xl text-sky-dark shadow-pop-sm btn-3d"
        >
          +
        </button>
        <button
          onClick={() => step(10)}
          className="h-11 w-11 rounded-full bg-cream font-cute text-lg text-sky-dark shadow-pop-sm btn-3d"
        >
          +10
        </button>
        <button
          onClick={() => setPractice(num)}
          className="rounded-mega bg-peach px-6 py-3 font-bold text-white shadow-pop-sm btn-3d"
        >
          ✍️ 学写这个数
        </button>
      </div>

      {/* 0-20 快捷卡片 */}
      <ProximityGrid className="grid grid-cols-7 gap-3">
        {quick.map((n) => (
          <div
            key={n}
            onClick={() => setPractice(n)}
            className="card cursor-pointer p-3 text-center"
          >
            <div className="font-cute text-3xl text-sky-dark">{n}</div>
            <div className="mt-1 rounded-full bg-peach/10 px-1 py-0.5 text-[10px] font-bold text-peach-dark">
              ✍️ 练写
            </div>
          </div>
        ))}
      </ProximityGrid>

      {practice !== null && (
        <GlyphPractice
          title={String(practice)}
          glyphs={digitsOf(practice)}
          grid="digit"
          onClose={() => setPractice(null)}
        />
      )}
    </div>
  );
}
