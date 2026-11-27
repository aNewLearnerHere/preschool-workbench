import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import HanziWriter from "hanzi-writer";
import { charDataLoader } from "@/data/hanzi";
import { celebrate } from "@/components/StarBurst";
import { cheerScreen } from "@/components/FullScreenFeedback";

interface Props {
  char: string;
  size?: number;
}

/** 书写练习：小朋友在田字格里按笔顺写字，自动校验笔顺与行笔方向 */
export default function WritingBoard({ char, size = 300 }: Props) {
  const boxRef = useRef<HTMLDivElement>(null);
  const writerRef = useRef<HanziWriter | null>(null);
  const [total, setTotal] = useState(0);
  const [done, setDone] = useState(0); // 写对的笔数
  const [mistakes, setMistakes] = useState(0);
  const [finished, setFinished] = useState(false);
  const [feedback, setFeedback] = useState("✏️ 从第一笔开始，在田字格里写一写吧！");

  // 写对一笔时，新点亮的进度圆点弹性跳动（即时正反馈）
  useEffect(() => {
    if (done > 0) {
      gsap.fromTo(
        `#wb-dot-${char}-${done - 1}`,
        { scale: 2.4 },
        { scale: 1.15, duration: 0.5, ease: "back.out(3)" },
      );
    }
  }, [done, char]);

  useEffect(() => {
    const el = boxRef.current;
    if (!el) return;
    el.innerHTML = "";
    const writer = HanziWriter.create(el, char, {
      width: size,
      height: size,
      padding: 10,
      showCharacter: false,
      showOutline: true,
      strokeColor: "#F76707",
      radicalColor: "#F76707",
      outlineColor: "#FFE8CC",
      highlightColor: "#74C0FC",
      drawingColor: "#4DABF7",
      drawingWidth: 10,
      charDataLoader,
    });
    writerRef.current = writer;
    writer.getCharacterData().then((c) => setTotal(c.strokes.length));
    setDone(0);
    setMistakes(0);
    setFinished(false);
    setFeedback("✏️ 从第一笔开始，在田字格里写一写吧！");

    writer.quiz({
      leniency: 1.5, // 对小朋友宽松一些
      showHintAfterMisses: 2, // 错 2 次后高亮提示正确笔画
      onMistake: () => {
        setMistakes((m) => m + 1);
        setFeedback("😅 这一笔不太对，再试一次！");
      },
      onCorrectStroke: (strokeData) => {
        setDone(strokeData.strokeNum + 1);
        setFeedback("👍 写得真棒！继续下一笔～");
      },
      onComplete: (summary) => {
        setFinished(true);
        setFeedback(
          summary.totalMistakes === 0
            ? "🏆 完美！一笔都没写错！"
            : `🎉 写完啦！共错了 ${summary.totalMistakes} 次，再练一遍会更好！`,
        );
        celebrate();
        cheerScreen();
      },
    });
  }, [char, size]);

  const restart = () => {
    const writer = writerRef.current;
    if (!writer) return;
    writer.cancelQuiz();
    writer.hideCharacter();
    setDone(0);
    setMistakes(0);
    setFinished(false);
    setFeedback("✏️ 从第一笔开始，在田字格里写一写吧！");
    writer.quiz({
      leniency: 1.5,
      showHintAfterMisses: 2,
      onMistake: () => {
        setMistakes((m) => m + 1);
        setFeedback("😅 这一笔不太对，再试一次！");
      },
      onCorrectStroke: (strokeData) => {
        setDone(strokeData.strokeNum + 1);
        setFeedback("👍 写得真棒！继续下一笔～");
      },
      onComplete: (summary) => {
        setFinished(true);
        setFeedback(
          summary.totalMistakes === 0
            ? "🏆 完美！一笔都没写错！"
            : `🎉 写完啦！共错了 ${summary.totalMistakes} 次，再练一遍会更好！`,
        );
        celebrate();
        cheerScreen();
      },
    });
  };

  const hint = () => {
    // 跳不过的笔画交给动画演示一遍
    writerRef.current?.skipQuizStroke();
  };

  return (
    <div className="flex flex-col items-center gap-3">
      <div className="relative rounded-blob overflow-hidden border-4 border-sky/20 bg-white">
        <svg
          className="absolute inset-0 pointer-events-none"
          width={size}
          height={size}
          viewBox={`0 0 ${size} ${size}`}
        >
          <line x1={size / 2} y1={0} x2={size / 2} y2={size} stroke="#A5D8FF" strokeWidth={1.5} strokeDasharray="6 6" />
          <line x1={0} y1={size / 2} x2={size} y2={size / 2} stroke="#A5D8FF" strokeWidth={1.5} strokeDasharray="6 6" />
          <line x1={0} y1={0} x2={size} y2={size} stroke="#A5D8FF" strokeWidth={1} strokeDasharray="4 6" />
          <line x1={size} y1={0} x2={0} y2={size} stroke="#A5D8FF" strokeWidth={1} strokeDasharray="4 6" />
        </svg>
        <div
          ref={boxRef}
          className="relative cursor-crosshair touch-none"
          style={{ width: size, height: size }}
        />
      </div>

      {/* 进度圆点 */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: total }).map((_, i) => (
          <span
            key={i}
            id={`wb-dot-${char}-${i}`}
            className={`h-3 w-3 rounded-full ${
              i < done ? "bg-grass scale-110" : "bg-ink/10"
            }`}
          />
        ))}
        <span className="ml-2 text-xs text-ink-soft font-bold">
          {done}/{total} 笔
        </span>
      </div>

      <p
        className={`text-sm font-bold text-center ${
          finished ? "text-grass" : "text-ink-soft"
        }`}
      >
        {feedback}
      </p>

      <div className="flex flex-wrap justify-center gap-2">
        <button
          onClick={restart}
          className="rounded-mega bg-peach px-4 py-2 text-sm font-bold text-white shadow-pop-sm btn-3d"
        >
          ✍️ 再写一次
        </button>
        <button
          onClick={hint}
          disabled={finished}
          className="rounded-mega bg-white px-4 py-2 text-sm font-bold text-ink-soft shadow-pop-sm btn-3d disabled:opacity-50"
        >
          💡 跳过这一笔
        </button>
      </div>
    </div>
  );
}
