// 古诗背诵：每日5首（未学会的下一批），上下箭头切换，背不会打标识，复习下拉
import { useMemo, useState } from "react";
import { schoolPoems, type SchoolPoem } from "@/data/school";
import { useStore } from "@/store/useStore";
import { useCheckin } from "@/hooks/useCheckin";
import { cheerScreen } from "@/components/FullScreenFeedback";

const PAGE_SIZE = 5;

export default function PoemTab() {
  const progress = useStore((s) => s.poemProgress);
  const setPoemState = useStore((s) => s.setPoemState);
  const { check, isDone } = useCheckin();

  // 今日任务 = 未学会队列中的前 5 首
  const todaySet = useMemo(
    () => schoolPoems.filter((p) => !progress[p.id]?.learned).slice(0, PAGE_SIZE),
    [progress],
  );
  const learnedList = useMemo(
    () => schoolPoems.filter((p) => progress[p.id]?.learned),
    [progress],
  );

  const [idx, setIdx] = useState(0);
  const [reviewId, setReviewId] = useState<string | null>(null); // 复习模式
  const [showReview, setShowReview] = useState(false);

  const reviewing = reviewId !== null;
  const poem: SchoolPoem | undefined = reviewing
    ? learnedList.find((p) => p.id === reviewId)
    : todaySet[Math.min(idx, todaySet.length - 1)];

  const learnedCount = schoolPoems.length -
    schoolPoems.filter((p) => !progress[p.id]?.learned).length;

  const markLearned = (p: SchoolPoem) => {
    setPoemState(p.id, { learned: true, hard: false });
    cheerScreen();
    // 今日 5 首全部背会 → 自动打卡
    const rest = todaySet.filter((x) => x.id !== p.id && !progress[x.id]?.learned);
    if (rest.length === 0 && !isDone("t1")) check("t1", "背古诗");
    setIdx((i) => Math.min(i, Math.max(todaySet.length - 2, 0)));
  };

  const markHard = (p: SchoolPoem) => {
    setPoemState(p.id, { hard: true });
    // 自动切到下一首（今日集合内）
    setIdx((i) => Math.min(i + 1, todaySet.length - 1));
  };

  const exitReview = () => {
    setReviewId(null);
    setShowReview(false);
  };

  return (
    <div className="space-y-4 animate-slide-up">
      {/* 顶部状态栏 */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <h2 className="font-cute text-xl text-ink">
            {reviewing ? "📚 复习已学过的诗" : "今日古诗"}
          </h2>
          <span className="rounded-mega bg-grass/20 px-3 py-1.5 text-sm font-bold text-grass-dark">
            已学会 {learnedCount} / {schoolPoems.length} 首
          </span>
          {isDone("t1") && (
            <span className="rounded-mega bg-grass px-3 py-1.5 text-sm font-bold text-white">
              ✅ 今日已打卡
            </span>
          )}
        </div>
        <div className="relative">
          {reviewing ? (
            <button
              onClick={exitReview}
              className="rounded-mega bg-peach px-4 py-2 font-bold text-white shadow-pop-sm btn-3d"
            >
              ← 返回今日学习
            </button>
          ) : (
            <button
              onClick={() => setShowReview(!showReview)}
              disabled={learnedList.length === 0}
              className="rounded-mega bg-sky px-4 py-2 font-bold text-white shadow-pop-sm btn-3d disabled:opacity-40"
            >
              📚 复习已学过（{learnedList.length}）
            </button>
          )}
          {showReview && !reviewing && (
            <div className="absolute right-0 top-full z-20 mt-2 max-h-64 w-64 overflow-y-auto rounded-mega bg-white p-2 shadow-pop">
              {learnedList.map((p) => (
                <button
                  key={p.id}
                  onClick={() => { setReviewId(p.id); setShowReview(false); }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-bold text-ink hover:bg-cream"
                >
                  <span>《{p.title}》{p.author}</span>
                  {progress[p.id]?.hard && <span title="曾标记背不会">😣</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {!poem ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">🎓</div>
          <p className="font-cute text-2xl text-ink">全部古诗都学会啦！</p>
          <p className="mt-2 text-ink-soft">点「复习已学过」温故知新吧</p>
        </div>
      ) : (
        <div className="flex gap-3">
          {/* 上下切换箭头 */}
          {!reviewing && todaySet.length > 1 && (
            <div className="flex flex-col justify-center gap-2">
              <button
                onClick={() => setIdx((i) => Math.max(i - 1, 0))}
                disabled={idx === 0}
                className="h-12 w-12 rounded-full bg-white text-xl font-bold text-sky-dark shadow-pop-sm btn-3d disabled:opacity-30"
              >
                ▲
              </button>
              <span className="text-center text-xs font-bold text-ink-light">
                {idx + 1}/{todaySet.length}
              </span>
              <button
                onClick={() => setIdx((i) => Math.min(i + 1, todaySet.length - 1))}
                disabled={idx >= todaySet.length - 1}
                className="h-12 w-12 rounded-full bg-white text-xl font-bold text-sky-dark shadow-pop-sm btn-3d disabled:opacity-30"
              >
                ▼
              </button>
            </div>
          )}

          {/* 诗卡片 */}
          <div className="card flex-1 overflow-hidden">
            <div className="bg-gradient-to-r from-peach to-sun p-5 text-white">
              <div className="flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-cute text-3xl drop-shadow">{poem.title}</h2>
                    {progress[poem.id]?.hard && (
                      <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold text-peach-dark">
                        😣 背不会
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/85">
                    【{poem.dynasty}】{poem.author} · {poem.grade}
                  </p>
                </div>
                {!reviewing && (
                  <div className="flex gap-2">
                    <button
                      onClick={() => markHard(poem)}
                      className="rounded-mega bg-white/20 px-4 py-2 font-bold text-white shadow-pop-sm btn-3d"
                    >
                      😣 背不会
                    </button>
                    <button
                      onClick={() => markLearned(poem)}
                      className="rounded-mega bg-white px-4 py-2 font-bold text-peach shadow-pop-sm btn-3d"
                    >
                      ✅ 背会了
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 space-y-4">
              {/* 诗句（hover 放大） */}
              <div className="space-y-3 py-2">
                {poem.lines.map((line, i) => (
                  <div key={i} className="text-center">
                    <p className="text-sm text-sky-dark tracking-wider font-mono">
                      {poem.pinyin[i]}
                    </p>
                    <p className="font-cute inline-block cursor-pointer select-none text-3xl text-ink mt-0.5 transition-all duration-300 hover:scale-125 hover:text-peach-dark active:scale-125 active:text-peach-dark">
                      {line}
                    </p>
                  </div>
                ))}
              </div>

              {/* 详细内容 */}
              <div className="grid gap-3 md:grid-cols-3">
                <div className="rounded-mega bg-cream p-4">
                  <h3 className="font-bold text-peach-dark mb-1">💡 白话释义</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{poem.meaning}</p>
                </div>
                <div className="rounded-mega bg-sky/10 p-4">
                  <h3 className="font-bold text-sky-dark mb-1">👤 诗人简介</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{poem.authorBio}</p>
                </div>
                <div className="rounded-mega bg-grape/10 p-4">
                  <h3 className="font-bold text-grape-dark mb-1">📜 创作背景</h3>
                  <p className="text-sm leading-relaxed text-ink-soft">{poem.background}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* 今日队列小圆点 */}
      {!reviewing && todaySet.length > 0 && (
        <div className="flex items-center justify-center gap-2">
          {todaySet.map((p, i) => (
            <button
              key={p.id}
              onClick={() => setIdx(i)}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                i === idx
                  ? "bg-peach text-white scale-110"
                  : progress[p.id]?.hard
                    ? "bg-peach/20 text-peach-dark"
                    : "bg-white text-ink-light"
              }`}
              title={p.title}
            >
              {progress[p.id]?.hard ? "😣" : i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
