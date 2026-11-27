import type { CSSProperties, ReactNode } from "react";
import { useTilt } from "@/hooks/useTilt";

interface Props {
  children: ReactNode;
  className?: string;
  style?: CSSProperties;
  onClick?: () => void;
}

/** 带鼠标磁吸 3D 倾斜效果的卡片容器 */
export default function TiltCard({ children, className = "", style, onClick }: Props) {
  const ref = useTilt<HTMLDivElement>(12);
  return (
    <div
      ref={ref}
      className={className}
      style={{ ...style, transformStyle: "preserve-3d" }}
      onClick={onClick}
    >
      {children}
    </div>
  );
}
