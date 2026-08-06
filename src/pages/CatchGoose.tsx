import { useEffect, useState, useRef, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import { gooseWords, type EnglishWord } from "@/data/english";
import { shuffle, randInt } from "@/lib/utils";
import { burstStars } from "@/components/StarBurst";

interface Goose {
  id: number;
  word: EnglishWord;
  x: number;
  y: number;
  vx: number;
  vy: number;
}

const FIELD_W = 900;
const FIELD_H = 480;
const GOOSE_COUNT = 4;
const GAME_TIME = 60;

export default function CatchGoose() {
  const navigate = useNavigate();
  const [playing, setPlaying] = useState(false);
  const [geese, setGeese] = useState<Goose[]>([]);
  const [target, setTarget] = useState<EnglishWord | null>(null);
  const [score, setScore] = useState(0);
  const [time, setTime] = useState(GAME_TIME);
  const [ended, setEnded] = useState(false);
  const animRef = useRef<number>(0);
  const timeRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const spawnGeese = useCallback(() => {
    const picked = shuffle(gooseWords).slice(0, GOOSE_COUNT);
    const newGeese: Goose[] = picked.map((w, i) => ({
      id: i,
      word: w,
      x: randInt(50, FIELD_W - 120),
      y: randInt(50, FIELD_H - 120),
      vx: randInt(-2, 2) || 1,
      vy: randInt(-2, 2) || 1,
    }));
    setGeese(newGeese);
    setTarget(picked[randInt(0, GOOSE_COUNT - 1)]);
  }, []);

  const start = () => {
    setPlaying(true);
    setEnded(false);
    setScore(0);
    setTime(GAME_TIME);
    spawnGeese();
    timeRef.current = setInterval(() => {
      setTime((t) => {
        if (t <= 1) {
          setPlaying(false);
          setEnded(true);
          return 0;
        }
        return t - 1;
      });
    }, 1000);
  };

  useEffect(() => {
    if (!playing) return;
    const tick = () => {
      setGeese((prev) =>
        prev.map((g) => {
          let nx = g.x + g.vx;
          let ny = g.y + g.vy;
          let vx = g.vx;
          let vy = g.vy;
          if (nx <= 0 || nx >= FIELD_W - 100) vx = -vx;
          if (ny <= 0 || ny >= FIELD_H - 100) vy = -vy;
          nx = Math.max(0, Math.min(FIELD_W - 100, nx));
          ny = Math.max(0, Math.min(FIELD_H - 100, ny));
          return { ...g, x: nx, y: ny, vx, vy };
        })
      );
      animRef.current = requestAnimationFrame(tick);
    };
    animRef.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(animRef.current);
  }, [playing]);

  useEffect(() => {
    return () => {
      if (timeRef.current) clearInterval(timeRef.current);
    };
  }, []);

  const catchGoose = (g: Goose) => {
    if (!target) return;
    if (g.word.word === target.word) {
      setScore(score + 10);
      burstStars(g.x + 50, g.y + 50, 8);
      // 重新生成
      spawnGeese();
    } else {
      setScore(Math.max(0, score - 5));
    }
  };

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="🦢"
        title="抓大鹅学英语"
        subtitle="看单词，抓对应的大鹅！"
        color="grass"
        right={
          <button
            onClick={() => navigate("/games")}
            className="rounded-mega bg-white/90 px-4 py-2 text-sm font-bold text-grass-dark shadow-pop-sm btn-3d"
          >
            ← 返回
          </button>
        }
      />

      {ended ? (
        <div className="card p-12 text-center animate-pop">
          <div className="text-8xl mb-4">🎉</div>
          <h2 className="font-cute text-4xl text-grass-dark">游戏结束！</h2>
          <p className="text-ink-soft mt-2">
            最终得分：<span className="font-cute text-2xl text-sun-dark">{score}</span> 分
          </p>
          <button
            onClick={start}
            className="mt-6 rounded-mega bg-grass px-8 py-3 font-bold text-white shadow-pop-sm btn-3d"
          >
            🔄 再玩一次
          </button>
        </div>
      ) : !playing ? (
        <div className="card p-12 text-center">
          <div className="text-8xl mb-4 animate-floaty">🦢</div>
          <h2 className="font-cute text-3xl text-ink">准备好抓大鹅了吗？</h2>
          <p className="text-ink-soft mt-2 max-w-md mx-auto">
            屏幕上会出现游动的大鹅，每只身上有一个图片。
            看顶部的英语单词，点击对应图片的大鹅就抓住啦！
            <br />
            ⏱ 限时 {GAME_TIME} 秒，抓对 +10 分，抓错 -5 分
          </p>
          <button
            onClick={start}
            className="mt-6 rounded-mega bg-grass px-10 py-4 font-cute text-xl text-white shadow-pop btn-3d"
          >
            ▶ 开始游戏
          </button>
        </div>
      ) : (
        <>
          {/* 状态栏 */}
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="rounded-mega bg-grass/20 px-5 py-2.5 font-bold text-grass-dark">
                ⭐ {score} 分
              </div>
              <div
                className={`rounded-mega px-5 py-2.5 font-bold ${
                  time <= 10
                    ? "bg-peach/20 text-peach-dark animate-pulse"
                    : "bg-sky/20 text-sky-dark"
                }`}
              >
                ⏱ {time} 秒
              </div>
            </div>
          </div>

          {/* 目标单词 */}
          {target && (
            <div className="card p-5 text-center">
              <p className="text-sm text-ink-light mb-1">找到这只大鹅 👇</p>
              <div className="font-fred text-4xl font-bold text-grass-dark">
                {target.word}
              </div>
              <div className="text-sm text-ink-soft">{target.zh}</div>
            </div>
          )}

          {/* 游戏场地 */}
          <div
            className="relative overflow-hidden rounded-blob border-4 border-grass/30 shadow-soft"
            style={{
              width: FIELD_W,
              height: FIELD_H,
              background:
                "linear-gradient(180deg, #A0D0FF 0%, #7EE9C8 60%, #1DD1A1 100%)",
            }}
          >
            {/* 草地装饰 */}
            <div className="absolute bottom-0 left-0 right-0 h-12 bg-grass-dark/30" />
            {geese.map((g) => (
              <button
                key={g.id}
                onClick={() => catchGoose(g)}
                className="absolute flex flex-col items-center transition-transform hover:scale-110"
                style={{ left: g.x, top: g.y }}
              >
                <span className="text-5xl drop-shadow-lg">🦢</span>
                <span className="text-3xl -mt-2 drop-shadow-lg">{g.word.emoji}</span>
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
