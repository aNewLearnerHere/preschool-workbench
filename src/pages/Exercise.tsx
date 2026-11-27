import { useEffect, useRef, useState } from "react";
import PageHeader from "@/components/PageHeader";
import ProximityGrid from "@/components/ProximityGrid";
import { useCheckin } from "@/hooks/useCheckin";
import { exerciseTypes } from "@/data/math";

export default function Exercise() {
  const [seconds, setSeconds] = useState(3600); // 1小时
  const [running, setRunning] = useState(false);
  const [selected, setSelected] = useState<number[]>([]);
  const timerRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const { check, isDone } = useCheckin();
  const done = isDone("t11");

  useEffect(() => {
    if (running && seconds > 0) {
      timerRef.current = setInterval(() => {
        setSeconds((s) => {
          if (s <= 1) {
            setRunning(false);
            return 0;
          }
          return s - 1;
        });
      }, 1000);
    }
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, [running, seconds]);

  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  const progress = ((3600 - seconds) / 3600) * 100;

  const toggleExercise = (idx: number) => {
    setSelected((prev) =>
      prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]
    );
  };

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="⚽"
        title="运动时光"
        subtitle="每天锻炼1小时，身体棒棒！"
        color="sun"
        right={
          <button
            onClick={() => check("t11", "运动1小时")}
            className={`rounded-mega px-5 py-2.5 font-bold shadow-pop-sm btn-3d ${
              done ? "bg-white text-sun-dark" : "bg-white/90 text-sun-dark"
            }`}
          >
            {done ? "✅ 已完成" : "打卡完成"}
          </button>
        }
      />

      {/* 倒计时 */}
      <div className="card p-8 flex flex-col items-center">
        <div className="relative w-48 h-48">
          <svg className="w-full h-full -rotate-90">
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="#FFE8D0"
              strokeWidth="12"
            />
            <circle
              cx="96"
              cy="96"
              r="88"
              fill="none"
              stroke="#FFB84D"
              strokeWidth="12"
              strokeLinecap="round"
              strokeDasharray={2 * Math.PI * 88}
              strokeDashoffset={2 * Math.PI * 88 * (1 - progress / 100)}
              style={{ transition: "stroke-dashoffset 1s linear" }}
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className="font-cute text-4xl text-sun-dark">
              {String(mins).padStart(2, "0")}:{String(secs).padStart(2, "0")}
            </span>
            <span className="text-xs text-ink-light">
              {seconds === 0 ? "完成！" : "剩余时间"}
            </span>
          </div>
        </div>
        <div className="flex gap-3 mt-6">
          <button
            onClick={() => setRunning(!running)}
            disabled={seconds === 0}
            className={`rounded-mega px-8 py-3 font-bold text-white shadow-pop-sm btn-3d ${
              running ? "bg-peach" : "bg-grass"
            } disabled:opacity-40`}
          >
            {running ? "⏸ 暂停" : "▶ 开始"}
          </button>
          <button
            onClick={() => {
              setRunning(false);
              setSeconds(3600);
            }}
            className="rounded-mega bg-white px-6 py-3 font-bold text-ink-soft shadow-pop-sm btn-3d"
          >
            🔄 重置
          </button>
        </div>
      </div>

      {/* 运动项目 */}
      <div className="card p-6">
        <h2 className="font-cute text-xl text-ink mb-4">
          🏃 选择今天的运动项目
        </h2>
        <ProximityGrid className="grid grid-cols-5 gap-3">
          {exerciseTypes.map((ex, i) => (
            <button
              key={i}
              onClick={() => toggleExercise(i)}
              className={`rounded-blob p-4 text-center transition-colors btn-3d ${
                selected.includes(i)
                  ? "bg-gradient-to-br from-sun to-peach text-white shadow-pop-sm"
                  : "bg-cream text-ink-soft"
              }`}
            >
              <div className="text-4xl mb-1">{ex.emoji}</div>
              <div className="font-bold text-sm">{ex.name}</div>
              <div className="text-xs opacity-80">{ex.duration}分钟</div>
              <div className="text-[10px] opacity-70 mt-1">{ex.desc}</div>
            </button>
          ))}
        </ProximityGrid>
        {selected.length > 0 && (
          <p className="mt-3 text-center text-sm text-grass-dark font-bold">
            已选 {selected.length} 项运动，预计{" "}
            {selected.reduce((sum, i) => sum + exerciseTypes[i].duration, 0)}{" "}
            分钟
          </p>
        )}
      </div>
    </div>
  );
}
