import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** 获取今日日期 YYYY-MM-DD */
export function today(): string {
  const d = new Date();
  return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(
    d.getDate()
  ).padStart(2, "0")}`;
}

/** 根据日期生成种子，用于每日内容轮换 */
export function dayIndex(dateStr?: string, poolSize: number = 1): number {
  const d = dateStr ? new Date(dateStr) : new Date();
  const epoch = new Date(2024, 0, 1).getTime();
  const diff = Math.floor((d.getTime() - epoch) / 86400000);
  return ((diff % poolSize) + poolSize) % poolSize;
}

/** 从池子里按日取出今日内容 */
export function pickByDay<T>(pool: T[], dateStr?: string): T {
  if (pool.length === 0) throw new Error("池子为空");
  return pool[dayIndex(dateStr, pool.length)];
}

/** 随机整数 [min, max] */
export function randInt(min: number, max: number): number {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}

/** 打乱数组 */
export function shuffle<T>(arr: T[]): T[] {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

/** 简单 id 生成 */
export function uid(): string {
  return Date.now().toString(36) + Math.random().toString(36).slice(2, 7);
}
