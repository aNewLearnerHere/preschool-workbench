import { useState } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import { pinyinMatchPairs } from "@/data/chinese";
import { shuffle } from "@/lib/utils";
import { cheerScreen, shakeScreen } from "@/components/FullScreenFeedback";
import { useAutoNext } from "@/hooks/useAutoNext";
import ProximityGrid from "@/components/ProximityGrid";

const TOTAL_LEVELS = 5;
const PAIRS_PER_LEVEL = 4;

export default function PinyinMatch() {
  const navigate = useNavigate();
  const [level, setLevel] = useState(1);
  const [pairs, setPairs] = useState(() =>
    shuffle(pinyinMatchPairs).slice(0, PAIRS_PER_LEVEL)
  );
  const [selectedPinyin, setSelectedPinyin] = useState<string | null>(null);
  const [matched, setMatched] = useState<Set<string>>(new Set());
  const [wrong, setWrong] = useState<string | null>(null);
  const [score, setScore] = useState(0);

  const pinyinList = shuffle(pairs.map((p) => p.pinyin));
  const charList = shuffle(pairs.map((p) => p.char));

  const onPinyinClick = (py: string) => {
    if (matched.has(py)) return;
    setSelectedPinyin(py);
  };

  const onCharClick = (ch: string) => {
    if (!selectedPinyin || matched.has(selectedPinyin)) return;
    const pair = pairs.find((p) => p.char === ch);
    if (pair && pair.pinyin === selectedPinyin) {
      const newMatched = new Set(matched);
      newMatched.add(selectedPinyin);
      newMatched.add(ch);
      setMatched(newMatched);
      setScore(score + 10);
      cheerScreen();
      setSelectedPinyin(null);
      if (newMatched.size === pairs.length * 2) {
        autoNext.start(); // 全部配对成功：3 秒倒计时后进入下一关
      }
    } else {
      setWrong(ch);
      shakeScreen();
      setTimeout(() => setWrong(null), 600);
      setSelectedPinyin(null);
    }
  };

  const nextLevel = () => {
    autoNext.clear();
    if (level < TOTAL_LEVELS) {
      setLevel(level + 1);
      setPairs(shuffle(pinyinMatchPairs).slice(0, PAIRS_PER_LEVEL));
      setMatched(new Set());
      setSelectedPinyin(null);
    } else {
      setLevel(TOTAL_LEVELS + 1); // 通关
    }
  };

  const autoNext = useAutoNext(nextLevel);

  const restart = () => {
    setLevel(1);
    setPairs(shuffle(pinyinMatchPairs).slice(0, PAIRS_PER_LEVEL));
    setMatched(new Set());
    setSelectedPinyin(null);
    setScore(0);
  };

  const finished = level > TOTAL_LEVELS;

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="🔤"
        title="拼音对对碰"
        subtitle="把拼音和汉字配对起来，闯关赢星！"
        color="peach"
        right={
          <button
            onClick={() => navigate("/games")}
            className="rounded-mega bg-white/90 px-4 py-2 text-sm font-bold text-peach-dark shadow-pop-sm btn-3d"
          >
            ← 返回
          </button>
        }
      />

      {finished ? (
        <div className="card p-12 text-center animate-pop">
          <div className="text-8xl mb-4">🏆</div>
          <h2 className="font-cute text-4xl text-peach-dark">全部通关！</h2>
          <p className="text-ink-soft mt-2">最终得分：{score} 分</p>
          <button
            onClick={restart}
            className="mt-6 rounded-mega bg-peach px-8 py-3 font-bold text-white shadow-pop-sm btn-3d"
          >
            🔄 再玩一次
          </button>
        </div>
      ) : (
        <>
          {/* 状态栏 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              {Array.from({ length: TOTAL_LEVELS }).map((_, i) => (
                <div
                  key={i}
                  className={`h-3 rounded-full transition-all ${
                    i < level
                      ? "w-8 bg-grass"
                      : i === level - 1
                      ? "w-12 bg-peach animate-pulse"
                      : "w-8 bg-cream"
                  }`}
                />
              ))}
            </div>
            <div className="flex items-center gap-3">
              <span className="rounded-mega bg-grass/20 px-4 py-2 font-bold text-grass-dark">
                ⭐ {score}
              </span>
              <span className="rounded-mega bg-peach/20 px-4 py-2 font-bold text-peach-dark">
                第 {level} 关
              </span>
            </div>
          </div>

          {/* 拼音区 */}
          <div className="card p-6">
            <h3 className="font-cute text-lg text-ink-soft mb-3">① 选拼音</h3>
            <ProximityGrid className="grid grid-cols-4 gap-3">
              {pinyinList.map((py) => (
                <button
                  key={py}
                  onClick={() => onPinyinClick(py)}
                  disabled={matched.has(py)}
                  className={`rounded-blob py-5 font-mono text-2xl font-bold transition-colors btn-3d ${
                    matched.has(py)
                      ? "bg-grass/30 text-grass-dark opacity-50"
                      : selectedPinyin === py
                      ? "bg-peach text-white shadow-pop ring-4 ring-peach/40"
                      : "bg-cream text-peach-dark"
                  }`}
                >
                  {py}
                </button>
              ))}
            </ProximityGrid>
          </div>

          {/* 汉字区 */}
          <div className="card p-6">
            <h3 className="font-cute text-lg text-ink-soft mb-3">② 选汉字</h3>
            <ProximityGrid className="grid grid-cols-4 gap-3">
              {charList.map((ch) => (
                <button
                  key={ch}
                  onClick={() => onCharClick(ch)}
                  disabled={matched.has(ch)}
                  className={`rounded-blob py-5 font-cute text-4xl transition-colors btn-3d ${
                    matched.has(ch)
                      ? "bg-grass text-white"
                      : wrong === ch
                      ? "bg-peach text-white animate-wiggle"
                      : "bg-sky/10 text-sky-dark"
                  }`}
                >
                  {ch}
                </button>
              ))}
            </ProximityGrid>
          </div>

          {autoNext.countdown !== null ? (
            <div className="text-center animate-pop">
              <p className="font-cute text-xl text-grass-dark">
                🎉 全部配对成功！{autoNext.countdown} 秒后进入下一关…
              </p>
              <button
                onClick={nextLevel}
                className="mt-2 rounded-mega bg-grass px-6 py-2 font-bold text-white shadow-pop-sm btn-3d"
              >
                立即进入 ({autoNext.countdown}) →
              </button>
            </div>
          ) : (
            <p className="text-center text-sm text-ink-light">
              {selectedPinyin
                ? `已选拼音「${selectedPinyin}」，请点击对应的汉字`
                : "👆 先点击一个拼音，再点击对应的汉字"}
            </p>
          )}
        </>
      )}
    </div>
  );
}
