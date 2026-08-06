import { useNavigate } from "react-router-dom";
import PageHeader from "@/components/PageHeader";
import { useCheckin } from "@/hooks/useCheckin";

const games = [
  {
    to: "/games/pinyin-match",
    icon: "🔤",
    title: "拼音对对碰",
    desc: "拼音和汉字配对闯关",
    color: "from-peach to-peach-dark",
    features: ["多关卡", "限时挑战", "积分奖励"],
  },
  {
    to: "/games/catch-goose",
    icon: "🦢",
    title: "抓大鹅学英语",
    desc: "英语单词与实物配对",
    color: "from-grass to-grass-dark",
    features: ["单词学习", "抓鹅玩法", "限时乐趣"],
  },
];

export default function Games() {
  const navigate = useNavigate();
  const { check, isDone } = useCheckin();
  const done = isDone("t12");

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="🎮"
        title="游戏闯关"
        subtitle="边玩边学，快乐成长！"
        color="grape"
        right={
          <button
            onClick={() => check("t12", "游戏闯关")}
            className={`rounded-mega px-5 py-2.5 font-bold shadow-pop-sm btn-3d ${
              done ? "bg-white text-grape" : "bg-white/90 text-grape-dark"
            }`}
          >
            {done ? "✅ 已闯关" : "打卡完成"}
          </button>
        }
      />

      <div className="grid grid-cols-2 gap-6">
        {games.map((g) => (
          <button
            key={g.to}
            onClick={() => navigate(g.to)}
            className={`group overflow-hidden rounded-blob bg-gradient-to-br ${g.color} p-8 text-left text-white shadow-pop transition-all hover:scale-105 hover:shadow-glow btn-3d`}
          >
            <div className="text-7xl mb-4 group-hover:animate-wiggle">{g.icon}</div>
            <h2 className="font-cute text-3xl drop-shadow-lg">{g.title}</h2>
            <p className="text-white/85 mt-1">{g.desc}</p>
            <div className="flex gap-2 mt-4">
              {g.features.map((f) => (
                <span
                  key={f}
                  className="rounded-full bg-white/20 px-3 py-1 text-xs font-bold backdrop-blur-sm"
                >
                  {f}
                </span>
              ))}
            </div>
            <div className="mt-4 inline-flex items-center gap-2 rounded-mega bg-white/20 px-4 py-2 font-bold backdrop-blur-sm">
              开始游戏 →
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
