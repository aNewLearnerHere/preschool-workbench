import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PageHeader from "@/components/PageHeader";
import PenCanvas from "@/components/PenCanvas";
import CharPractice from "@/components/CharPractice";
import ProximityGrid from "@/components/ProximityGrid";
import PoemTab from "@/components/PoemTab";
import IdiomTab from "@/components/IdiomTab";
import PinyinTab from "@/components/PinyinTab";
import { useCheckin } from "@/hooks/useCheckin";
import { today } from "@/lib/utils";
import { dailyCharacters, type Character } from "@/data/chinese";

const tabs = [
  { key: "poem", label: "古诗背诵", icon: "📜" },
  { key: "idiom", label: "成语故事", icon: "📖" },
  { key: "char", label: "每日识字", icon: "✍️" },
  { key: "pen", label: "控笔训练", icon: "🖌️" },
  { key: "pinyin", label: "拼音拼读", icon: "🔤" },
];

export default function Chinese() {
  const [tab, setTab] = useState("poem");
  const [practiceChar, setPracticeChar] = useState<Character | null>(null);
  const date = today();
  const chars = dailyCharacters(date);
  const { check, isDone } = useCheckin();
  const charGridRef = useRef<HTMLDivElement>(null);

  // GSAP stagger 入场：字卡像发牌一样逐个弹入
  useEffect(() => {
    const el = tab === "char" ? charGridRef.current : null;
    if (el) {
      gsap.fromTo(
        el.children,
        { scale: 0, opacity: 0, rotation: -6 },
        {
          scale: 1,
          opacity: 1,
          rotation: 0,
          duration: 0.45,
          ease: "back.out(1.7)",
          stagger: 0.06,
          clearProps: "scale,rotation,opacity", // 播完清理内联样式，避免污染后续动效
        },
      );
    }
  }, [tab]);

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="📖"
        title="语文乐园"
        subtitle="每天30分钟，古诗·成语·识字·拼音"
        color="peach"
      />

      {/* Tab 导航 */}
      <div className="flex gap-2 overflow-x-auto pb-1">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 rounded-mega px-5 py-3 font-bold whitespace-nowrap transition-all btn-3d ${
              tab === t.key
                ? "bg-peach text-white shadow-pop-sm scale-105"
                : "bg-white text-ink-soft hover:bg-cream"
            }`}
          >
            <span className="text-xl">{t.icon}</span>
            <span className="text-sm">{t.label}</span>
          </button>
        ))}
      </div>

      {tab === "poem" && <PoemTab />}
      {tab === "idiom" && <IdiomTab />}

      {/* 识字 */}
      {tab === "char" && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="font-cute text-xl text-ink">今日10个新字</h2>
            <button
              onClick={() => check("t3", "认汉字")}
              className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
                isDone("t3") ? "bg-grass text-white" : "bg-peach text-white"
              }`}
            >
              {isDone("t3") ? "✅ 已认完" : "标记完成"}
            </button>
          </div>
          <ProximityGrid ref={charGridRef} className="grid grid-cols-5 gap-3">
            {chars.map((c, i) => (
              <div
                key={i}
                onClick={() => setPracticeChar(c)}
                className="card p-4 text-center cursor-pointer"
              >
                <div className="font-cute text-5xl text-peach-dark">{c.char}</div>
                <div className="text-sm text-sky-dark mt-1 font-mono">
                  {c.pinyin}
                </div>
                <div className="text-xs text-ink-soft mt-1 font-bold">
                  {c.word}
                </div>
                <div className="text-[10px] text-ink-light mt-1">
                  {c.sentence}
                </div>
                <div className="mt-2 rounded-full bg-peach/10 px-2 py-0.5 text-[10px] font-bold text-peach-dark">
                  ✍️ 点我练笔顺
                </div>
              </div>
            ))}
          </ProximityGrid>
          {practiceChar && (
            <CharPractice
              charInfo={practiceChar}
              onClose={() => setPracticeChar(null)}
            />
          )}
        </div>
      )}

      {/* 控笔训练 */}
      {tab === "pen" && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="font-cute text-xl text-ink">控笔描红训练</h2>
            <button
              onClick={() => check("t4", "控笔训练")}
              className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
                isDone("t4") ? "bg-grass text-white" : "bg-peach text-white"
              }`}
            >
              {isDone("t4") ? "✅ 已练" : "标记完成"}
            </button>
          </div>
          <div className="card p-4">
            <div className="mb-4 rounded-mega bg-sky/10 p-3 flex items-center gap-3">
              <span className="text-2xl">📹</span>
              <div className="flex-1">
                <p className="text-sm font-bold text-sky-dark">
                  抖音控笔跟练视频
                </p>
                <p className="text-xs text-ink-light">
                  请家长打开抖音搜索"幼小衔接控笔训练"跟练
                </p>
              </div>
              <a
                href="https://www.douyin.com/search/%E5%B9%BC%E5%B0%8F%E8%A1%94%E6%8E%A5%E6%8E%A7%E7%AC%94%E8%AE%AD%E7%BB%83"
                target="_blank"
                rel="noreferrer"
                className="rounded-mega bg-sky px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d"
              >
                去搜索
              </a>
            </div>
            <PenCanvas />
          </div>
        </div>
      )}

      {tab === "pinyin" && <PinyinTab />}
    </div>
  );
}
