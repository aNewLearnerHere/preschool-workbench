import {
  forwardRef,
  useEffect,
  useRef,
  type CSSProperties,
  type ReactNode,
} from "react";
import gsap from "gsap";

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  /** 影响半径（px），默认 160 */
  radius?: number;
  /** 最大放大倍数增量，默认 0.18（即最大 1.18 倍） */
  maxScale?: number;
}

/**
 * Proximity scale grid：网格子元素跟随鼠标距离弹性缩放
 * 越靠近鼠标的卡片越大，离开后弹性回落
 */
const ProximityGrid = forwardRef<HTMLDivElement, Props>(function ProximityGrid(
  { children, className = "", style, radius = 160, maxScale = 0.18 },
  outerRef,
) {
  const innerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!outerRef) return;
    if (typeof outerRef === "function") outerRef(innerRef.current);
    else outerRef.current = innerRef.current;
  }, [outerRef]);

  useEffect(() => {
    const el = innerRef.current;
    if (!el) return;
    if (window.matchMedia("(hover: none)").matches) return; // 触屏跳过

    // 注意：GSAP 3.13+ 会把 "scale" 映射为 CSS 独立属性（scale: none），
    // 与入场动画遗留的内联值冲突后无法补间，这里改用 scaleX/scaleY 走 transform 管线
    const quicks = new Map<HTMLElement, [(v: number) => void, (v: number) => void]>();
    const getQuick = (kid: HTMLElement) => {
      let q = quicks.get(kid);
      if (!q) {
        q = [
          gsap.quickTo(kid, "scaleX", { duration: 0.3, ease: "power2.out" }),
          gsap.quickTo(kid, "scaleY", { duration: 0.3, ease: "power2.out" }),
        ];
        quicks.set(kid, q);
      }
      return q;
    };

    const apply = (mx: number, my: number | null) => {
      Array.from(el.children).forEach((kid) => {
        const k = kid as HTMLElement;
        if (my === null) {
          const [qx, qy] = getQuick(k);
          qx(1);
          qy(1);
          return;
        }
        const r = k.getBoundingClientRect();
        const cx = r.left + r.width / 2;
        const cy = r.top + r.height / 2;
        const d = Math.hypot(mx - cx, my - cy);
        const s = d < radius ? 1 + (1 - d / radius) * maxScale : 1;
        const [qx, qy] = getQuick(k);
        qx(s);
        qy(s);
      });
    };

    const move = (e: PointerEvent) => apply(e.clientX, e.clientY);
    const leave = () => apply(0, null);

    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    return () => {
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
      quicks.forEach((_, k) => gsap.set(k, { scaleX: 1, scaleY: 1 }));
    };
  }, [radius, maxScale]);

  return (
    <div ref={innerRef} className={className} style={style} data-proximity>
      {children}
    </div>
  );
});

export default ProximityGrid;
