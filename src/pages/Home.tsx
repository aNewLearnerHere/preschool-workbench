import { useNavigate } from "react-router-dom";
import { useStore } from "@/store/useStore";
import { today } from "@/lib/utils";
import ProgressRing from "@/components/ProgressRing";
import { celebrate } from "@/components/StarBurst";
import { useEffect } from "react";

const modules = [
  { to: "/chinese", icon: "📖", label: "语文乐园", desc: "古诗·成语·识字", color: "from-peach to-peach-dark", taskIds: ["t1", "t2", "t3", "t4", "t5", "t6"] },
  { to: "/math", icon: "🔢", label: "数学冒险", desc: "计算·思维·数感", color: "from-sky to-sky-dark", taskIds: ["t7", "t8", "t9"] },
  { to: "/english", icon: "🌍", label: "每日英语", desc: "短句·单词", color: "from-grass to-grass-dark", taskIds: ["t10"] },
  { to: "/exercise", icon: "⚽", label: "运动时光", desc: "锻炼1小时", color: "from-sun to-sun-dark", taskIds: ["t11"] },
  { to: "/games", icon: "🎮", label: "游戏闯关", desc: "拼音·抓大鹅", color: "from-grape to-grape-dark", taskIds: ["t12"] },
  { to: "/rewards", icon: "🎁", label: "打卡奖励", desc: "积分·兑换", color: "from-peach to-sun-dark", taskIds: [] },
];

const encouragements = [
  "今天又是充满魔法的一天！✨",
  "每一步都在变得更厉害！💪",
  "小小魔法师，加油！🌟",
  "学一点，进步一点！🌈",
  "你是最棒的小勇士！🏆",
];

export default function Home() {
  const navigate = useNavigate();
  const tasks = useStore((s) => s.tasks);
  const checkins = useStore((s) => s.checkins);
  const totalPoints = useStore((s) => s.totalPoints);
  const rewards = useStore((s) => s.rewards);
  const awardPoint = useStore((s) => s.awardPoint);

  const date = today();
  const dayCheckins = checkins[date] || {};
  const activeTasks = tasks.filter((t) => t.active);
  const doneCount = activeTasks.filter((t) => dayCheckins[t.id]).length;
  const progress = activeTasks.length > 0 ? doneCount / activeTasks.length : 0;
  const isAllDone = activeTasks.length > 0 && doneCount === activeTasks.length;

  // 全部完成时庆祝 + 加分
  useEffect(() => {
    if (isAllDone) {
      celebrate();
      awardPoint();
    }
  }, [isAllDone, awardPoint]);

  const nextReward = [...rewards]
    .filter((r) => r.threshold > totalPoints)
    .sort((a, b) => a.threshold - b.threshold)[0];

  const encIdx = new Date().getDate() % encouragements.length;

  return (
    <div className="min-h-full p-6 space-y-6">
      {/* 顶部欢迎 */}
      <div className="flex items-center justify-between rounded-blob bg-gradient-to-r from-sun via-peach to-grape p-6 shadow-pop">
        <div className="flex items-center gap-4">
          <span className="text-6xl animate-bounce-slow">🧙</span>
          <div>
            <h1 className="font-cute text-4xl text-white drop-shadow-lg">
              欢迎来到魔法学堂！
            </h1>
            <p className="text-white/90 font-medium mt-1">
              {date} · {encouragements[encIdx]}
            </p>
          </div>
        </div>
        <div className="text-right">
          <div className="text-sm text-white/80 font-bold">我的魔法星</div>
          <div className="font-cute text-5xl text-white drop-shadow-lg animate-floaty">
            ⭐ {totalPoints}
          </div>
        </div>
      </div>

      <div className="grid grid-cols-3 gap-6">
        {/* 进度环 */}
        <div className="card col-span-1 flex flex-col items-center justify-center p-6">
          <h2 className="font-cute text-xl text-ink mb-4">今日打卡</h2>
          <ProgressRing progress={progress} size={180} color="#FFB84D">
            <span className="font-cute text-4xl text-sun-dark">{doneCount}</span>
            <span className="text-sm text-ink-light">/ {activeTasks.length}</span>
            <span className="text-xs text-ink-light mt-1">已完成</span>
          </ProgressRing>
          {isAllDone ? (
            <div className="mt-4 rounded-mega bg-grass px-6 py-2 text-white font-bold animate-pop">
              🎉 全部完成！获得1颗魔法星
            </div>
          ) : (
            <p className="mt-4 text-sm text-ink-light text-center">
              再完成 {activeTasks.length - doneCount} 项就能获得魔法星啦！
            </p>
          )}
        </div>

        {/* 模块卡片 */}
        <div className="col-span-2 grid grid-cols-2 gap-4">
          {modules.map((m) => {
            const done = m.taskIds.filter((id) => dayCheckins[id]).length;
            const total = m.taskIds.length;
            const allDone = total > 0 && done === total;
            return (
              <button
                key={m.to}
                onClick={() => navigate(m.to)}
                className={`group relative overflow-hidden rounded-blob bg-gradient-to-br ${m.color} p-5 text-left text-white shadow-pop-sm transition-all hover:scale-105 hover:shadow-pop btn-3d`}
              >
                {allDone && (
                  <span className="absolute right-3 top-3 text-2xl animate-sparkle">
                    ✅
                  </span>
                )}
                <div className="text-4xl mb-2 group-hover:animate-wiggle">
                  {m.icon}
                </div>
                <div className="font-cute text-xl drop-shadow">{m.label}</div>
                <div className="text-xs text-white/85">{m.desc}</div>
                {total > 0 && (
                  <div className="mt-2 text-xs text-white/80">
                    {done}/{total} 完成
                  </div>
                )}
              </button>
            );
          })}
        </div>
      </div>

      {/* 奖励进度 */}
      {nextReward && (
        <div className="card p-6">
          <div className="flex items-center justify-between mb-3">
            <h2 className="font-cute text-xl text-ink">
              🎯 距离「{nextReward.icon} {nextReward.name}」还差{" "}
              {nextReward.threshold - totalPoints} 颗魔法星
            </h2>
            <button
              onClick={() => navigate("/rewards")}
              className="rounded-mega bg-peach px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d"
            >
              去兑换 →
            </button>
          </div>
          <div className="h-6 rounded-full bg-cream overflow-hidden">
            <div
              className="h-full rounded-full bg-gradient-to-r from-sun to-peach transition-all duration-700 flex items-center justify-end pr-2"
              style={{
                width: `${Math.min(100, (totalPoints / nextReward.threshold) * 100)}%`,
              }}
            >
              <span className="text-xs font-bold text-white">
                {totalPoints}/{nextReward.threshold}
              </span>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
