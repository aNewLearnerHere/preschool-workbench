import { useState } from "react";
import StrokeAnimator from "@/components/StrokeAnimator";
import WritingBoard from "@/components/WritingBoard";
import type { Character } from "@/data/chinese";

interface Props {
  charInfo: Character;
  onClose: () => void;
}

/** 汉字练习弹窗：笔画演示 + 书写练习 */
export default function CharPractice({ charInfo, onClose }: Props) {
  const [mode, setMode] = useState<"anim" | "write">("anim");

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-ink/40 p-4"
      onClick={onClose}
    >
      <div
        className="card w-full max-w-md max-h-[90vh] overflow-y-auto animate-slide-up"
        onClick={(e) => e.stopPropagation()}
      >
        {/* 头部 */}
        <div className="bg-gradient-to-r from-peach to-sun p-5 text-white">
          <div className="flex items-center justify-between">
            <div className="flex items-end gap-3">
              <span className="font-cute text-5xl drop-shadow">
                {charInfo.char}
              </span>
              <div>
                <p className="font-mono text-lg">{charInfo.pinyin}</p>
                <p className="text-sm text-white/85">
                  {charInfo.word} · {charInfo.sentence}
                </p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="rounded-full bg-white/20 px-3 py-1 text-lg font-bold hover:bg-white/30"
            >
              ✕
            </button>
          </div>
        </div>

        {/* 模式切换 */}
        <div className="flex gap-2 p-4 pb-0">
          <button
            onClick={() => setMode("anim")}
            className={`flex-1 rounded-mega px-4 py-2 font-bold btn-3d ${
              mode === "anim"
                ? "bg-peach text-white shadow-pop-sm"
                : "bg-cream text-ink-soft"
            }`}
          >
            👀 笔画演示
          </button>
          <button
            onClick={() => setMode("write")}
            className={`flex-1 rounded-mega px-4 py-2 font-bold btn-3d ${
              mode === "write"
                ? "bg-sky text-white shadow-pop-sm"
                : "bg-cream text-ink-soft"
            }`}
          >
            ✍️ 书写练习
          </button>
        </div>

        {/* 内容区：固定高度，切换模式时弹窗不跳动 */}
        <div className="p-4">
          <div className="flex h-[440px] flex-col items-center justify-center overflow-hidden">
            {mode === "anim" ? (
              <StrokeAnimator char={charInfo.char} />
            ) : (
              <WritingBoard char={charInfo.char} />
            )}
          </div>
          {mode === "anim" && (
            <p className="mt-2 text-center text-xs text-ink-light">
              💡 先看笔顺演示，再切换到"书写练习"自己动手写
            </p>
          )}
        </div>
      </div>
    </div>
  );
}
