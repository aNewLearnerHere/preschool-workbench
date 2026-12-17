// 拼音拼读：全量声母/韵母卡片，点击进入四线三格书写练习
import { useState } from "react";
import { shengmuList, yunmuList, letterStrokes, type PinyinLetter } from "@/data/pinyin";
import { useCheckin } from "@/hooks/useCheckin";
import ProximityGrid from "@/components/ProximityGrid";
import GlyphPractice from "@/components/GlyphPractice";

export default function PinyinTab() {
  const { check, isDone } = useCheckin();
  const [practice, setPractice] = useState<PinyinLetter | null>(null);

  const glyphsOf = (p: PinyinLetter) =>
    p.letters.map((l) => letterStrokes[l] ?? []);

  const renderSection = (title: string, icon: string, list: PinyinLetter[], cols: string) => (
    <div className="space-y-2">
      <h3 className="font-cute text-lg text-ink">
        {icon} {title}
        <span className="ml-2 text-sm font-normal text-ink-light">（{list.length} 个 · 点卡片练写）</span>
      </h3>
      <ProximityGrid className={`grid ${cols} gap-3`}>
        {list.map((p) => (
          <div
            key={p.text}
            onClick={() => setPractice(p)}
            className="card cursor-pointer p-3 text-center"
          >
            <div className="font-cute text-3xl text-peach-dark">{p.text}</div>
            <div className="mt-1 flex items-center justify-center gap-1 text-xs text-ink-light">
              <span>{p.emoji}</span>
              <span>{p.example}</span>
            </div>
            <div className="mt-1.5 rounded-full bg-sky/10 px-2 py-0.5 text-[10px] font-bold text-sky-dark">
              ✍️ 练写
            </div>
          </div>
        ))}
      </ProximityGrid>
    </div>
  );

  return (
    <div className="space-y-5 animate-slide-up">
      <div className="flex items-center justify-between">
        <h2 className="font-cute text-xl text-ink">拼音字母表</h2>
        <button
          onClick={() => check("t5", "拼音拼读")}
          className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
            isDone("t5") ? "bg-grass text-white" : "bg-peach text-white"
          }`}
        >
          {isDone("t5") ? "✅ 已读" : "标记完成"}
        </button>
      </div>

      {renderSection("声母", "🔤", shengmuList, "grid-cols-6")}
      {renderSection("韵母", "🎵", yunmuList, "grid-cols-6")}

      {practice && (
        <GlyphPractice
          title={practice.text}
          glyphs={glyphsOf(practice)}
          grid="pinyin"
          onClose={() => setPractice(null)}
        />
      )}
    </div>
  );
}
