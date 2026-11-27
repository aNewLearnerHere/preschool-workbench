import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import PageHeader from "@/components/PageHeader";
import PenCanvas from "@/components/PenCanvas";
import CharPractice from "@/components/CharPractice";
import ProximityGrid from "@/components/ProximityGrid";
import { useCheckin } from "@/hooks/useCheckin";
import { pickByDay, today } from "@/lib/utils";
import {
  poems,
  idioms,
  dailyCharacters,
  pinyinItems,
  books,
  type Character,
} from "@/data/chinese";

const tabs = [
  { key: "poem", label: "古诗背诵", icon: "📜" },
  { key: "idiom", label: "成语故事", icon: "📖" },
  { key: "char", label: "每日识字", icon: "✍️" },
  { key: "pen", label: "控笔训练", icon: "🖌️" },
  { key: "pinyin", label: "拼音拼读", icon: "🔤" },
  { key: "book", label: "绘本阅读", icon: "📚" },
];

export default function Chinese() {
  const [tab, setTab] = useState("poem");
  const [practiceChar, setPracticeChar] = useState<Character | null>(null);
  const date = today();
  const poem = pickByDay(poems, date);
  const idiom = pickByDay(idioms, date);
  const chars = dailyCharacters(date);
  const book = pickByDay(books, date);
  const { check, isDone } = useCheckin();
  const charGridRef = useRef<HTMLDivElement>(null);
  const pinyinGridRef = useRef<HTMLDivElement>(null);

  // GSAP stagger 入场：字卡像发牌一样逐个弹入
  useEffect(() => {
    const el =
      tab === "char"
        ? charGridRef.current
        : tab === "pinyin"
          ? pinyinGridRef.current
          : null;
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
        subtitle="每天30分钟，古诗·成语·识字·拼音·阅读"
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

      {/* 古诗 */}
      {tab === "poem" && (
        <div className="space-y-4 animate-slide-up">
          <div className="card overflow-hidden">
            <div className="bg-gradient-to-r from-peach to-sun p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <h2 className="font-cute text-3xl drop-shadow">{poem.title}</h2>
                  <p className="text-sm text-white/85">
                    【{poem.dynasty}】{poem.author}
                  </p>
                </div>
                <button
                  onClick={() => check("t1", "背古诗")}
                  className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
                    isDone("t1") ? "bg-grass text-white" : "bg-white text-peach"
                  }`}
                >
                  {isDone("t1") ? "✅ 已背诵" : "标记已背"}
                </button>
              </div>
            </div>
            <div className="p-8 space-y-4">
              {poem.lines.map((line, i) => (
                <div key={i} className="text-center">
                  <p className="text-lg text-sky-dark tracking-wider font-mono">
                    {poem.pinyin[i]}
                  </p>
                  <p className="font-cute inline-block cursor-pointer select-none text-3xl text-ink mt-1 transition-all duration-300 hover:scale-125 hover:text-peach-dark active:scale-125 active:text-peach-dark">
                    {line}
                  </p>
                </div>
              ))}
              <div className="mt-4 rounded-mega bg-cream p-4">
                <p className="text-sm text-ink-soft">
                  <span className="font-bold text-peach-dark">💡 释义：</span>
                  {poem.meaning}
                </p>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 成语 */}
      {tab === "idiom" && (
        <div className="card overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-peach to-peach-dark p-5 text-white">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{idiom.emoji}</span>
              <div>
                <h2 className="font-cute text-3xl drop-shadow">{idiom.name}</h2>
                <p className="text-sm text-white/85">成语故事</p>
              </div>
              <button
                onClick={() => check("t2", "学成语")}
                className={`ml-auto rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
                  isDone("t2") ? "bg-grass text-white" : "bg-white text-peach"
                }`}
              >
                {isDone("t2") ? "✅ 已学" : "已学会"}
              </button>
            </div>
          </div>
          <div className="p-6 space-y-4">
            <div className="rounded-mega bg-cream p-5">
              <h3 className="font-bold text-peach-dark mb-2">📖 故事</h3>
              <p className="text-ink-soft leading-relaxed">{idiom.story}</p>
            </div>
            <div className="rounded-mega bg-sun/10 p-5">
              <h3 className="font-bold text-sun-dark mb-2">💡 寓意</h3>
              <p className="text-ink-soft leading-relaxed">{idiom.meaning}</p>
            </div>
          </div>
        </div>
      )}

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

      {/* 拼音 */}
      {tab === "pinyin" && (
        <div className="space-y-4 animate-slide-up">
          <div className="flex items-center justify-between">
            <h2 className="font-cute text-xl text-ink">拼音拼读卡</h2>
            <button
              onClick={() => check("t5", "拼音拼读")}
              className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
                isDone("t5") ? "bg-grass text-white" : "bg-peach text-white"
              }`}
            >
              {isDone("t5") ? "✅ 已读" : "标记完成"}
            </button>
          </div>
          <ProximityGrid
            ref={pinyinGridRef}
            className="grid grid-cols-4 gap-3"
          >
            {pinyinItems.map((p, i) => (
              <div key={i} className="card p-4 text-center">
                <div className="text-3xl mb-1">{p.emoji}</div>
                <div className="flex items-center justify-center gap-1">
                  <span className="font-mono text-lg text-sky-dark font-bold">
                    {p.initial}
                  </span>
                  <span className="text-ink-light">+</span>
                  <span className="font-mono text-lg text-peach-dark font-bold">
                    {p.final}
                  </span>
                </div>
                <div className="font-cute text-3xl text-ink mt-1">{p.word}</div>
              </div>
            ))}
          </ProximityGrid>
        </div>
      )}

      {/* 绘本 */}
      {tab === "book" && (
        <div className="card overflow-hidden animate-slide-up">
          <div className="bg-gradient-to-r from-peach to-grape p-5 text-white">
            <div className="flex items-center gap-4">
              <span className="text-5xl">{book.emoji}</span>
              <div>
                <h2 className="font-cute text-3xl drop-shadow">{book.title}</h2>
                <p className="text-sm text-white/85">作者：{book.author}</p>
              </div>
              <button
                onClick={() => check("t6", "绘本阅读")}
                className={`ml-auto rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
                  isDone("t6") ? "bg-grass text-white" : "bg-white text-peach"
                }`}
              >
                {isDone("t6") ? "✅ 已读" : "已读完"}
              </button>
            </div>
          </div>
          <div className="p-6">
            <div className="rounded-mega bg-cream p-5">
              <h3 className="font-bold text-peach-dark mb-2">📖 故事简介</h3>
              <p className="text-ink-soft leading-relaxed text-lg">
                {book.summary}
              </p>
            </div>
            <p className="mt-4 text-center text-sm text-ink-light">
              🌟 和爸爸妈妈一起读绘本，享受温馨的阅读时光吧！
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
