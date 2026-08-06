import { NavLink, useLocation } from "react-router-dom";
import { useStore } from "@/store/useStore";
import { cn, today } from "@/lib/utils";

const navItems = [
  { to: "/", icon: "🏰", label: "魔法首页", color: "sun" },
  { to: "/chinese", icon: "📖", label: "语文乐园", color: "peach" },
  { to: "/math", icon: "🔢", label: "数学冒险", color: "sky" },
  { to: "/english", icon: "🌍", label: "每日英语", color: "grass" },
  { to: "/exercise", icon: "⚽", label: "运动时光", color: "sun" },
  { to: "/games", icon: "🎮", label: "游戏闯关", color: "grape" },
  { to: "/rewards", icon: "🎁", label: "打卡奖励", color: "peach" },
];

const colorMap: Record<string, { bg: string; border: string; text: string }> = {
  sun: { bg: "bg-sun", border: "border-sun-dark", text: "text-white" },
  peach: { bg: "bg-peach", border: "border-peach-dark", text: "text-white" },
  sky: { bg: "bg-sky", border: "border-sky-dark", text: "text-white" },
  grass: { bg: "bg-grass", border: "border-grass-dark", text: "text-white" },
  grape: { bg: "bg-grape", border: "border-grape-dark", text: "text-white" },
};

export default function Sidebar() {
  const totalPoints = useStore((s) => s.totalPoints);
  const tasks = useStore((s) => s.tasks);
  const checkins = useStore((s) => s.checkins);
  const location = useLocation();

  const date = today();
  const dayCheckins = checkins[date] || {};
  const activeTasks = tasks.filter((t) => t.active);
  const done = activeTasks.filter((t) => dayCheckins[t.id]).length;
  const total = activeTasks.length;

  return (
    <aside className="flex h-full w-60 flex-col bg-white/80 backdrop-blur-sm border-r-4 border-sun/30 shadow-soft">
      {/* Logo */}
      <div className="flex items-center gap-3 px-5 py-6">
        <div className="text-4xl animate-floaty">🏰</div>
        <div>
          <h1 className="font-cute text-xl text-sun-dark leading-tight">
            魔法学堂
          </h1>
          <p className="text-xs text-ink-light">幼小衔接工作台</p>
        </div>
      </div>

      {/* 积分卡 */}
      <div className="mx-4 mb-4 rounded-blob bg-gradient-to-br from-sun to-peach p-4 text-center shadow-pop-sm">
        <div className="text-xs text-white/90 font-bold">我的魔法星</div>
        <div className="font-cute text-3xl text-white drop-shadow">
          ⭐ {totalPoints}
        </div>
        <div className="mt-1 text-[10px] text-white/80">
          今日 {done}/{total} 完成
        </div>
      </div>

      {/* 导航 */}
      <nav className="flex-1 overflow-y-auto px-3 py-2 space-y-1">
        {navItems.map((item) => {
          const active =
            item.to === "/"
              ? location.pathname === "/"
              : location.pathname.startsWith(item.to);
          const c = colorMap[item.color];
          return (
            <NavLink
              key={item.to}
              to={item.to}
              className={cn(
                "flex items-center gap-3 rounded-mega px-4 py-3 font-bold transition-all duration-200",
                active
                  ? cn(c.bg, c.text, "shadow-pop-sm scale-105 border-2", c.border)
                  : "text-ink-soft hover:bg-cream hover:scale-102 hover:text-ink"
              )}
            >
              <span className={cn("text-2xl", active && "animate-wiggle")}>
                {item.icon}
              </span>
              <span className="text-sm">{item.label}</span>
            </NavLink>
          );
        })}
      </nav>

      {/* 底部 */}
      <div className="px-5 py-4 text-center">
        <div className="text-xs text-ink-light">
          每天进步一点点 🌈
        </div>
      </div>
    </aside>
  );
}
