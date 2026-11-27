import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * 鼠标磁吸倾斜效果：卡片跟随指针轻微 3D 翻转（果冻感）
 * 仅对支持指针悬停的设备生效，触屏不受影响
 */
export function useTilt<T extends HTMLElement>(strength = 10) {
  const ref = useRef<T>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return; // 触屏设备跳过

    gsap.set(el, { transformPerspective: 600 });
    const rx = gsap.quickTo(el, "rotationX", {
      duration: 0.4,
      ease: "power2.out",
    });
    const ry = gsap.quickTo(el, "rotationY", {
      duration: 0.4,
      ease: "power2.out",
    });

    const move = (e: PointerEvent) => {
      const r = el.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5;
      const py = (e.clientY - r.top) / r.height - 0.5;
      ry(px * strength);
      rx(-py * strength);
    };
    const leave = () => {
      rx(0);
      ry(0);
    };

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      gsap.set(el, { rotationX: 0, rotationY: 0 });
    };
  }, [strength]);

  return ref;
}
