import { useStore } from "@/store/useStore";
import { useToast } from "@/components/Toast";
import { today } from "@/lib/utils";

/** 打卡 + 提示复用 hook（响应式：订阅 checkins 数据） */
export function useCheckin() {
  const toggleCheckin = useStore((s) => s.toggleCheckin);
  const checkins = useStore((s) => s.checkins);
  const show = useToast((s) => s.show);

  const date = today();
  const dayCheckins = checkins[date] || {};

  const isDone = (taskId: string) => !!dayCheckins[taskId];

  const check = (taskId: string, label?: string) => {
    const wasDone = !!dayCheckins[taskId];
    toggleCheckin(taskId);
    if (wasDone) {
      show(`已取消「${label || "任务"}」打卡`, "↩️", "info");
    } else {
      show(`「${label || "任务"}」打卡成功！`, "🎉");
    }
  };

  return { check, isDone };
}
