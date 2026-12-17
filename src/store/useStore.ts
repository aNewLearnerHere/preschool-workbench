import { create } from "zustand";
import { persist } from "zustand/middleware";
import { today, uid } from "@/lib/utils";

export interface TaskDef {
  id: string;
  name: string;
  module: "chinese" | "math" | "english" | "exercise" | "games";
  emoji: string;
  active: boolean;
}

export interface RewardRule {
  id: string;
  name: string;
  threshold: number;
  icon: string;
  active: boolean;
}

export interface RewardClaim {
  id: string;
  ruleId: string;
  ruleName: string;
  date: string;
}

export interface MathError {
  id: string;
  question: string;
  answer: string;
  userAnswer: string;
  date: string;
  type: string;
}

/** 古诗/成语学习状态 */
export interface LearnState {
  learned: boolean; // 已学会
  hard: boolean; // 背不会/学不会 标识
  date: string; // 最近操作日期
}

interface AppState {
  tasks: TaskDef[];
  checkins: Record<string, Record<string, boolean>>;
  totalPoints: number;
  rewards: RewardRule[];
  claimedRewards: RewardClaim[];
  mathErrors: MathError[];
  poemProgress: Record<string, LearnState>;
  idiomProgress: Record<string, LearnState>;
  currentDay: string;

  // 任务管理
  addTask: (name: string, module: TaskDef["module"], emoji: string) => void;
  removeTask: (id: string) => void;
  toggleTask: (id: string) => void;

  // 打卡
  toggleCheckin: (taskId: string) => void;
  isDone: (taskId: string) => boolean;
  todayProgress: () => { done: number; total: number };
  isAllDone: () => boolean;

  // 积分
  awardPoint: () => void;

  // 奖励
  addReward: (name: string, threshold: number, icon: string) => void;
  removeReward: (id: string) => void;
  updateReward: (id: string, name: string, threshold: number, icon: string) => void;
  claimReward: (ruleId: string) => void;

  // 错题
  addMathError: (q: Omit<MathError, "id" | "date">) => void;
  clearMathError: (id: string) => void;

  // 古诗/成语学习进度
  setPoemState: (id: string, patch: Partial<Omit<LearnState, "date">>) => void;
  setIdiomState: (id: string, patch: Partial<Omit<LearnState, "date">>) => void;
}

const defaultTasks: TaskDef[] = [
  { id: "t1", name: "背古诗", module: "chinese", emoji: "📜", active: true },
  { id: "t2", name: "学成语", module: "chinese", emoji: "📖", active: true },
  { id: "t3", name: "认汉字", module: "chinese", emoji: "✍️", active: true },
  { id: "t4", name: "控笔训练", module: "chinese", emoji: "🖌️", active: true },
  { id: "t5", name: "拼音拼读", module: "chinese", emoji: "🔤", active: true },
  { id: "t6", name: "绘本阅读", module: "chinese", emoji: "📚", active: false },
  { id: "t7", name: "计算练习", module: "math", emoji: "🔢", active: true },
  { id: "t8", name: "数感星球", module: "math", emoji: "🪐", active: true },
  { id: "t9", name: "思维练习", module: "math", emoji: "🧩", active: true },
  { id: "t13", name: "写数字", module: "math", emoji: "✍️", active: true },
  { id: "t10", name: "每日英语", module: "english", emoji: "🌍", active: true },
  { id: "t11", name: "运动1小时", module: "exercise", emoji: "⚽", active: true },
  { id: "t12", name: "游戏闯关", module: "games", emoji: "🎮", active: true },
];

const defaultRewards: RewardRule[] = [
  { id: "r1", name: "小零食", threshold: 10, icon: "🍬", active: true },
  { id: "r2", name: "小玩具", threshold: 20, icon: "🧸", active: true },
  { id: "r3", name: "儿童乐园", threshold: 30, icon: "🎠", active: true },
];

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      tasks: defaultTasks,
      checkins: {},
      totalPoints: 0,
      rewards: defaultRewards,
      claimedRewards: [],
      mathErrors: [],
      poemProgress: {},
      idiomProgress: {},
      currentDay: today(),

      addTask: (name, module, emoji) =>
        set((s) => ({
          tasks: [
            ...s.tasks,
            { id: uid(), name, module, emoji, active: true },
          ],
        })),

      removeTask: (id) =>
        set((s) => ({ tasks: s.tasks.filter((t) => t.id !== id) })),

      toggleTask: (id) =>
        set((s) => ({
          tasks: s.tasks.map((t) =>
            t.id === id ? { ...t, active: !t.active } : t
          ),
        })),

      toggleCheckin: (taskId) => {
        const date = today();
        set((s) => {
          const dayCheckins = { ...(s.checkins[date] || {}) };
          dayCheckins[taskId] = !dayCheckins[taskId];
          return {
            checkins: { ...s.checkins, [date]: dayCheckins },
          };
        });
      },

      isDone: (taskId) => {
        const date = today();
        return !!get().checkins[date]?.[taskId];
      },

      todayProgress: () => {
        const activeTasks = get().tasks.filter((t) => t.active);
        const date = today();
        const dayCheckins = get().checkins[date] || {};
        const done = activeTasks.filter((t) => dayCheckins[t.id]).length;
        return { done, total: activeTasks.length };
      },

      isAllDone: () => {
        const { done, total } = get().todayProgress();
        return total > 0 && done === total;
      },

      awardPoint: () => {
        // 当天首次全部完成才加分
        const date = today();
        const awarded = get().checkins[date]?.["__awarded__"];
        if (get().isAllDone() && !awarded) {
          set((s) => {
            const dayCheckins = { ...(s.checkins[date] || {}) };
            dayCheckins["__awarded__"] = true;
            return {
              totalPoints: s.totalPoints + 1,
              checkins: { ...s.checkins, [date]: dayCheckins },
            };
          });
        }
      },

      addReward: (name, threshold, icon) =>
        set((s) => ({
          rewards: [
            ...s.rewards,
            { id: uid(), name, threshold, icon, active: true },
          ],
        })),

      removeReward: (id) =>
        set((s) => ({ rewards: s.rewards.filter((r) => r.id !== id) })),

      updateReward: (id, name, threshold, icon) =>
        set((s) => ({
          rewards: s.rewards.map((r) =>
            r.id === id ? { ...r, name, threshold, icon } : r
          ),
        })),

      claimReward: (ruleId) => {
        const rule = get().rewards.find((r) => r.id === ruleId);
        if (!rule) return;
        if (get().totalPoints < rule.threshold) return;
        set((s) => ({
          totalPoints: s.totalPoints - rule.threshold,
          claimedRewards: [
            {
              id: uid(),
              ruleId,
              ruleName: rule.name,
              date: today(),
            },
            ...s.claimedRewards,
          ],
        }));
      },

      addMathError: (q) =>
        set((s) => ({
          mathErrors: [
            { ...q, id: uid(), date: today() },
            ...s.mathErrors,
          ].slice(0, 100),
        })),

      clearMathError: (id) =>
        set((s) => ({ mathErrors: s.mathErrors.filter((e) => e.id !== id) })),

      setPoemState: (id, patch) =>
        set((s) => ({
          poemProgress: {
            ...s.poemProgress,
            [id]: {
              learned: false,
              hard: false,
              ...(s.poemProgress[id] || {}),
              ...patch,
              date: today(),
            },
          },
        })),

      setIdiomState: (id, patch) =>
        set((s) => ({
          idiomProgress: {
            ...s.idiomProgress,
            [id]: {
              learned: false,
              hard: false,
              ...(s.idiomProgress[id] || {}),
              ...patch,
              date: today(),
            },
          },
        })),
    }),
    {
      name: "magic-school-store",
    }
  )
);
