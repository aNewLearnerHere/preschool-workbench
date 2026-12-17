// 成语故事：每日5个（未学会的下一批），上下箭头切换，学不会打标识，复习下拉
import { useMemo, useState } from "react";
import { idioms, type Idiom } from "@/data/chinese";
import { useStore } from "@/store/useStore";
import { useCheckin } from "@/hooks/useCheckin";
import { cheerScreen } from "@/components/FullScreenFeedback";

const PAGE_SIZE = 5;

export default function IdiomTab() {
  const progress = useStore((s) => s.idiomProgress);
  const setIdiomState = useStore((s) => s.setIdiomState);
  const { check, isDone } = useCheckin();

  const todaySet = useMemo(
    () => idioms.filter((p) => !progress[p.name]?.learned).slice(0, PAGE_SIZE),
    [progress],
  );
  const learnedList = useMemo(
    () => idioms.filter((p) => progress[p.name]?.learned),
    [progress],
  );

  const [idx, setIdx] = useState(0);
  const [reviewName, setReviewName] = useState<string | null>(null);
  const [showReview, setShowReview] = useState(false);

  const reviewing = reviewName !== null;
  const idiom: Idiom | undefined = reviewing
    ? learnedList.find((p) => p.name === reviewName)
    : todaySet[Math.min(idx, todaySet.length - 1)];

  const markLearned = (p: Idiom) => {
    setIdiomState(p.name, { learned: true, hard: false });
    cheerScreen();
    const rest = todaySet.filter((x) => x.name !== p.name && !progress[x.name]?.learned);
    if (rest.length === 0 && !isDone("t2")) check("t2", "学成语");
    setIdx((i) => Math.min(i, Math.max(todaySet.length - 2, 0)));
  };

  const markHard = (p: Idiom) => {
    setIdiomState(p.name, { hard: true });
    setIdx((i) => Math.min(i + 1, todaySet.length - 1));
  };

  const exitReview = () => {
    setReviewName(null);
    setShowReview(false);
  };

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-3">
          <h2 className="font-cute text-xl text-ink">
            {reviewing ? "📚 复习已学成语" : "今日成语"}
          </h2>
          <span className="rounded-mega bg-grass/20 px-3 py-1.5 text-sm font-bold text-grass-dark">
            已学会 {learnedList.length} / {idioms.length} 个
          </span>
          {isDone("t2") && (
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
            <div className="absolute right-0 top-full z-20 mt-2 max-h-64 w-56 overflow-y-auto rounded-mega bg-white p-2 shadow-pop">
              {learnedList.map((p) => (
                <button
                  key={p.name}
                  onClick={() => { setReviewName(p.name); setShowReview(false); }}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm font-bold text-ink hover:bg-cream"
                >
                  <span>{p.emoji} {p.name}</span>
                  {progress[p.name]?.hard && <span title="曾标记学不会">😣</span>}
                </button>
              ))}
            </div>
          )}
        </div>
      </div>

      {!idiom ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">🎓</div>
          <p className="font-cute text-2xl text-ink">全部成语都学会啦！</p>
          <p className="mt-2 text-ink-soft">点「复习已学过」温故知新吧</p>
        </div>
      ) : (
        <div className="flex gap-3">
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

          <div className="card flex-1 overflow-hidden">
            <div className="bg-gradient-to-r from-peach to-peach-dark p-5 text-white">
              <div className="flex items-center gap-4">
                <span className="text-5xl">{idiom.emoji}</span>
                <div>
                  <div className="flex items-center gap-2">
                    <h2 className="font-cute text-3xl drop-shadow">{idiom.name}</h2>
                    {progress[idiom.name]?.hard && (
                      <span className="rounded-full bg-white/90 px-2 py-0.5 text-xs font-bold text-peach-dark">
                        😣 学不会
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-white/85">出处：{idiom.source}</p>
                </div>
                {!reviewing && (
                  <div className="ml-auto flex gap-2">
                    <button
                      onClick={() => markHard(idiom)}
                      className="rounded-mega bg-white/20 px-4 py-2 font-bold text-white shadow-pop-sm btn-3d"
                    >
                      😣 学不会
                    </button>
                    <button
                      onClick={() => markLearned(idiom)}
                      className="rounded-mega bg-white px-4 py-2 font-bold text-peach-dark shadow-pop-sm btn-3d"
                    >
                      ✅ 学会了
                    </button>
                  </div>
                )}
              </div>
            </div>

            <div className="p-6 space-y-3">
              <div className="rounded-mega bg-cream p-5">
                <h3 className="font-bold text-peach-dark mb-2">📖 故事</h3>
                <p className="text-ink-soft leading-relaxed">{idiom.story}</p>
              </div>
              <div className="grid gap-3 md:grid-cols-2">
                <div className="rounded-mega bg-sun/10 p-5">
                  <h3 className="font-bold text-sun-dark mb-2">💡 寓意</h3>
                  <p className="text-ink-soft leading-relaxed">{idiom.meaning}</p>
                </div>
                <div className="rounded-mega bg-sky/10 p-5">
                  <h3 className="font-bold text-sky-dark mb-2">✏️ 例句</h3>
                  <p className="text-ink-soft leading-relaxed">{idiom.example}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {!reviewing && todaySet.length > 0 && (
        <div className="flex items-center justify-center gap-2">
          {todaySet.map((p, i) => (
            <button
              key={p.name}
              onClick={() => setIdx(i)}
              className={`flex h-8 w-8 items-center justify-center rounded-full text-xs font-bold transition-all ${
                i === idx
                  ? "bg-peach text-white scale-110"
                  : progress[p.name]?.hard
                    ? "bg-peach/20 text-peach-dark"
                    : "bg-white text-ink-light"
              }`}
              title={p.name}
            >
              {progress[p.name]?.hard ? "😣" : i + 1}
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
