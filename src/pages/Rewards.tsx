import { useState } from "react";
import PageHeader from "@/components/PageHeader";
import { useStore, type TaskDef } from "@/store/useStore";
import { today } from "@/lib/utils";
import { burstStars } from "@/components/StarBurst";
import { useToast } from "@/components/Toast";

const moduleLabels: Record<TaskDef["module"], { label: string; color: string }> = {
  chinese: { label: "语文", color: "bg-peach" },
  math: { label: "数学", color: "bg-sky" },
  english: { label: "英语", color: "bg-grass" },
  exercise: { label: "运动", color: "bg-sun" },
  games: { label: "游戏", color: "bg-grape" },
};

const emojiOptions = ["📖", "✍️", "🔢", "🧩", "🌍", "⚽", "🎮", "🎨", "🎵", "📚", "🦷", "💤", "🍎", "🧸", "⭐"];

export default function Rewards() {
  const tasks = useStore((s) => s.tasks);
  const checkins = useStore((s) => s.checkins);
  const totalPoints = useStore((s) => s.totalPoints);
  const rewards = useStore((s) => s.rewards);
  const claimedRewards = useStore((s) => s.claimedRewards);
  const toggleCheckin = useStore((s) => s.toggleCheckin);
  const showToast = useToast((s) => s.show);
  const addTask = useStore((s) => s.addTask);
  const removeTask = useStore((s) => s.removeTask);
  const addReward = useStore((s) => s.addReward);
  const removeReward = useStore((s) => s.removeReward);
  const updateReward = useStore((s) => s.updateReward);
  const claimReward = useStore((s) => s.claimReward);

  const [showAddTask, setShowAddTask] = useState(false);
  const [newTaskName, setNewTaskName] = useState("");
  const [newTaskModule, setNewTaskModule] = useState<TaskDef["module"]>("chinese");
  const [newTaskEmoji, setNewTaskEmoji] = useState("📖");

  const [editingReward, setEditingReward] = useState<string | null>(null);
  const [showAddReward, setShowAddReward] = useState(false);
  const [rewardName, setRewardName] = useState("");
  const [rewardThreshold, setRewardThreshold] = useState(10);
  const [rewardIcon, setRewardIcon] = useState("🎁");

  const date = today();
  const dayCheckins = checkins[date] || {};

  const submitTask = () => {
    if (!newTaskName.trim()) return;
    addTask(newTaskName.trim(), newTaskModule, newTaskEmoji);
    setNewTaskName("");
    setShowAddTask(false);
  };

  const submitReward = () => {
    if (!rewardName.trim()) return;
    if (editingReward) {
      updateReward(editingReward, rewardName.trim(), rewardThreshold, rewardIcon);
      setEditingReward(null);
    } else {
      addReward(rewardName.trim(), rewardThreshold, rewardIcon);
    }
    setRewardName("");
    setRewardThreshold(10);
    setRewardIcon("🎁");
    setShowAddReward(false);
  };

  const startEditReward = (id: string, name: string, threshold: number, icon: string) => {
    setEditingReward(id);
    setRewardName(name);
    setRewardThreshold(threshold);
    setRewardIcon(icon);
    setShowAddReward(true);
  };

  const handleClaim = (ruleId: string, e: React.MouseEvent) => {
    burstStars(e.clientX, e.clientY, 12);
    claimReward(ruleId);
  };

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="🎁"
        title="打卡奖励"
        subtitle="完成任务攒魔法星，兑换好礼！"
        color="peach"
        right={
          <div className="rounded-mega bg-white/20 backdrop-blur-sm px-5 py-2.5 text-white">
            <span className="text-sm font-bold">魔法星：</span>
            <span className="font-cute text-2xl">⭐ {totalPoints}</span>
          </div>
        }
      />

      {/* 今日任务打卡 */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-cute text-xl text-ink">📋 今日任务清单</h2>
          <button
            onClick={() => setShowAddTask(!showAddTask)}
            className="rounded-mega bg-grass px-4 py-2 font-bold text-white shadow-pop-sm btn-3d"
          >
            {showAddTask ? "✕ 取消" : "➕ 新增任务"}
          </button>
        </div>

        {showAddTask && (
          <div className="mb-4 rounded-mega bg-cream p-4 space-y-3 animate-slide-up">
            <input
              type="text"
              value={newTaskName}
              onChange={(e) => setNewTaskName(e.target.value)}
              placeholder="任务名称"
              className="w-full rounded-mega border-2 border-sun/30 px-4 py-2 outline-none focus:border-sun"
            />
            <div className="flex items-center gap-3">
              <select
                value={newTaskModule}
                onChange={(e) => setNewTaskModule(e.target.value as TaskDef["module"])}
                className="rounded-mega border-2 border-sun/30 px-3 py-2 outline-none"
              >
                {Object.entries(moduleLabels).map(([k, v]) => (
                  <option key={k} value={k}>{v.label}</option>
                ))}
              </select>
              <div className="flex gap-1 flex-wrap">
                {emojiOptions.map((em) => (
                  <button
                    key={em}
                    onClick={() => setNewTaskEmoji(em)}
                    className={`text-xl p-1 rounded-lg ${newTaskEmoji === em ? "bg-sun/30 scale-125" : ""}`}
                  >
                    {em}
                  </button>
                ))}
              </div>
              <button
                onClick={submitTask}
                className="ml-auto rounded-mega bg-sun px-5 py-2 font-bold text-white shadow-pop-sm btn-3d"
              >
                添加
              </button>
            </div>
          </div>
        )}

        <div className="space-y-2">
          {tasks.map((t) => {
            const done = !!dayCheckins[t.id];
            const ml = moduleLabels[t.module];
            return (
              <div
                key={t.id}
                className={`flex items-center gap-3 rounded-mega p-3 transition-all ${
                  done ? "bg-grass/10" : "bg-cream"
                }`}
              >
                <button
                  onClick={(e) => {
                    if (!done) burstStars(e.clientX, e.clientY, 4);
                    toggleCheckin(t.id);
                    showToast(
                      done ? `已取消「${t.name}」` : `「${t.name}」打卡成功！`,
                      done ? "↩️" : "🎉",
                      done ? "info" : "success"
                    );
                  }}
                  className={`flex h-8 w-8 items-center justify-center rounded-full text-white font-bold transition-all btn-3d ${
                    done ? "bg-grass scale-110" : "bg-ink-light/30"
                  }`}
                >
                  {done ? "✓" : ""}
                </button>
                <span className="text-2xl">{t.emoji}</span>
                <span className={`flex-1 font-bold ${done ? "text-grass-dark line-through" : "text-ink"}`}>
                  {t.name}
                </span>
                <span className={`rounded-full ${ml.color} px-2 py-0.5 text-xs font-bold text-white`}>
                  {ml.label}
                </span>
                <button
                  onClick={() => removeTask(t.id)}
                  className="text-ink-light hover:text-peach transition-colors"
                  title="删除任务"
                >
                  🗑️
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* 积分商店 */}
      <div className="card p-6">
        <div className="flex items-center justify-between mb-4">
          <h2 className="font-cute text-xl text-ink">🏆 积分商店</h2>
          <button
            onClick={() => {
              if (editingReward) setEditingReward(null);
              setShowAddReward(!showAddReward);
              setRewardName("");
              setRewardThreshold(10);
              setRewardIcon("🎁");
            }}
            className="rounded-mega bg-peach px-4 py-2 font-bold text-white shadow-pop-sm btn-3d"
          >
            {showAddReward ? "✕ 取消" : "➕ 新增奖励"}
          </button>
        </div>

        {showAddReward && (
          <div className="mb-4 rounded-mega bg-cream p-4 space-y-3 animate-slide-up">
            <div className="flex gap-3">
              <input
                type="text"
                value={rewardName}
                onChange={(e) => setRewardName(e.target.value)}
                placeholder="奖励名称"
                className="flex-1 rounded-mega border-2 border-peach/30 px-4 py-2 outline-none focus:border-peach"
              />
              <input
                type="number"
                value={rewardThreshold}
                onChange={(e) => setRewardThreshold(parseInt(e.target.value) || 0)}
                placeholder="所需积分"
                className="w-32 rounded-mega border-2 border-peach/30 px-4 py-2 outline-none focus:border-peach"
              />
            </div>
            <div className="flex items-center gap-3">
              <div className="flex gap-1 flex-wrap">
                {["🎁", "🍬", "🧸", "🎠", "🍦", "🚲", "🎪", "🎯", "🪁", "🛍️"].map((em) => (
                  <button
                    key={em}
                    onClick={() => setRewardIcon(em)}
                    className={`text-2xl p-1 rounded-lg ${rewardIcon === em ? "bg-peach/30 scale-125" : ""}`}
                  >
                    {em}
                  </button>
                ))}
              </div>
              <button
                onClick={submitReward}
                className="ml-auto rounded-mega bg-peach px-5 py-2 font-bold text-white shadow-pop-sm btn-3d"
              >
                {editingReward ? "保存" : "添加"}
              </button>
            </div>
          </div>
        )}

        <div className="grid grid-cols-3 gap-4">
          {rewards.map((r) => {
            const canClaim = totalPoints >= r.threshold;
            return (
              <div
                key={r.id}
                className={`rounded-blob p-5 text-center transition-all ${
                  canClaim
                    ? "bg-gradient-to-br from-sun to-peach text-white shadow-pop"
                    : "bg-cream text-ink"
                }`}
              >
                <div className="text-5xl mb-2">{r.icon}</div>
                <div className="font-cute text-xl">{r.name}</div>
                <div className={`text-sm font-bold ${canClaim ? "text-white/90" : "text-ink-light"}`}>
                  ⭐ {r.threshold} 魔法星
                </div>
                <div className="mt-3 flex gap-2 justify-center">
                  {canClaim ? (
                    <button
                      onClick={(e) => handleClaim(r.id, e)}
                      className="rounded-mega bg-white px-4 py-1.5 font-bold text-peach shadow-pop-sm btn-3d"
                    >
                      🎉 兑换
                    </button>
                  ) : (
                    <span className="text-xs text-ink-light">
                      还差 {r.threshold - totalPoints} 星
                    </span>
                  )}
                  <button
                    onClick={() => startEditReward(r.id, r.name, r.threshold, r.icon)}
                    className="rounded-mega bg-white/50 px-3 py-1.5 text-sm btn-3d"
                  >
                    ✏️
                  </button>
                  <button
                    onClick={() => removeReward(r.id)}
                    className="rounded-mega bg-white/50 px-3 py-1.5 text-sm btn-3d"
                  >
                    🗑️
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* 兑换记录 */}
      {claimedRewards.length > 0 && (
        <div className="card p-6">
          <h2 className="font-cute text-xl text-ink mb-4">📖 兑换记录</h2>
          <div className="space-y-2">
            {claimedRewards.slice(0, 10).map((c) => (
              <div key={c.id} className="flex items-center gap-3 rounded-mega bg-cream p-3">
                <span className="text-2xl">🎁</span>
                <span className="flex-1 font-bold text-ink">{c.ruleName}</span>
                <span className="text-sm text-ink-light">{c.date}</span>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
