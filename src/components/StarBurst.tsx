import { useEffect, useState } from "react";

/** 撒星星动画：在指定位置弹出星星 */
export function burstStars(x: number, y: number, count = 8) {
  const stars = ["⭐", "✨", "🌟", "💫"];
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = "star-fall";
    star.textContent = stars[Math.floor(Math.random() * stars.length)];
    star.style.left = `${x + (Math.random() - 0.5) * 60}px`;
    star.style.top = `${y + (Math.random() - 0.5) * 20}px`;
    star.style.animationDelay = `${i * 0.05}s`;
    document.body.appendChild(star);
    setTimeout(() => star.remove(), 1500);
  }
}

/** 全屏撒星庆祝 */
export function celebrate() {
  const w = window.innerWidth;
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      burstStars(Math.random() * w, -20, 1);
    }, i * 80);
  }
}

/** 一次性触发撒星并返回可见状态 */
export function useStarBurst() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    if (active) {
      const t = setTimeout(() => setActive(false), 1500);
      return () => clearTimeout(t);
    }
  }, [active]);
  return { active, fire: () => setActive(true) };
}
