import { useEffect, useState } from "react";
import PageHeader from "@/components/PageHeader";
import { useCheckin } from "@/hooks/useCheckin";
import { useStore } from "@/store/useStore";
import { genQuestions, thinkingQuestions, type MathQuestion } from "@/data/math";
import { cheerScreen, shakeScreen } from "@/components/FullScreenFeedback";
import { useAutoNext } from "@/hooks/useAutoNext";
import { useVoiceOn } from "@/lib/voiceState";
import { playVoiceFile, stopVoiceFile } from "@/lib/feedbackVoice";
import MathExplainer from "@/components/MathExplainer";
import CompareExplainer from "@/components/CompareExplainer";
import ThinkExplainer from "@/components/ThinkExplainer";
import NumberWriteTab from "@/components/NumberWriteTab";
import { shuffle, pickByDay, today, randInt } from "@/lib/utils";

const tabs = [
  { key: "calc", label: "计算练习", icon: "🔢" },
  { key: "sense", label: "数感星球", icon: "🪐" },
  { key: "think", label: "思维练习", icon: "🧩" },
  { key: "write", label: "写数字", icon: "✍️" },
  { key: "error", label: "错题本", icon: "📝" },
];

export default function MathPage() {
  const [tab, setTab] = useState("calc");
  const { check, isDone } = useCheckin();

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="🔢"
        title="数学冒险"
        subtitle="10~100以内可选·破十法·凑十法·思维训练"
        color="sky"
      />
      <div className="flex gap-2">
        {tabs.map((t) => (
          <button
            key={t.key}
            onClick={() => setTab(t.key)}
            className={`flex items-center gap-2 rounded-mega px-5 py-3 font-bold transition-all btn-3d ${
              tab === t.key
                ? "bg-sky text-white shadow-pop-sm scale-105"
                : "bg-white text-ink-soft hover:bg-cream"
            }`}
          >
            <span className="text-xl">{t.icon}</span>
            <span className="text-sm">{t.label}</span>
          </button>
        ))}
      </div>

      {tab === "calc" && <CalcTab onDone={() => check("t7", "计算练习")} done={isDone("t7")} />}
      {tab === "sense" && <SenseTab onDone={() => check("t8", "数感星球")} done={isDone("t8")} />}
      {tab === "think" && <ThinkTab onDone={() => check("t9", "思维练习")} done={isDone("t9")} />}
      {tab === "write" && <NumberWriteTab />}
      {tab === "error" && <ErrorTab />}
    </div>
  );
}

// ===== 计算练习 =====
const RANGES = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100];

function CalcTab({ onDone, done }: { onDone: () => void; done: boolean }) {
  const [range, setRange] = useState(40);
  const [questions, setQuestions] = useState<MathQuestion[]>(() => genQuestions(10, undefined, 40));
  const [idx, setIdx] = useState(0);
  const [input, setInput] = useState("");
  const [result, setResult] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [showSteps, setShowSteps] = useState(false);
  const [showAnim, setShowAnim] = useState(false);
  const addMathError = useStore((s) => s.addMathError);

  const q = questions[idx];

  const submit = () => {
    if (input === "") return;
    if (parseInt(input) === q.answer) {
      setResult("correct");
      setScore(score + 1);
      cheerScreen();
      autoNext.start(); // 答对：3 秒倒计时后自动下一题
    } else {
      setResult("wrong");
      shakeScreen();
      addMathError({
        question: q.text,
        answer: String(q.answer),
        userAnswer: input,
        type: q.typeLabel,
      });
      // 答错：停在原题，不启动倒计时
    }
  };

  const next = () => {
    autoNext.clear();
    if (idx < questions.length - 1) {
      setIdx(idx + 1);
      setInput("");
      setResult(null);
      setShowSteps(false);
      setShowAnim(false);
    } else {
      onDone();
    }
  };

  const autoNext = useAutoNext(next);

  const restart = () => {
    autoNext.clear();
    setQuestions(genQuestions(10, undefined, range));
    setIdx(0);
    setInput("");
    setResult(null);
    setScore(0);
    setShowSteps(false);
    setShowAnim(false);
  };

  const changeRange = (r: number) => {
    autoNext.clear();
    setRange(r);
    setQuestions(genQuestions(10, undefined, r));
    setIdx(0);
    setInput("");
    setResult(null);
    setScore(0);
    setShowSteps(false);
    setShowAnim(false);
  };

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <span className="rounded-mega bg-sky/20 px-4 py-2 text-sm font-bold text-sky-dark">
            第 {idx + 1} / {questions.length} 题
          </span>
          <span className="rounded-mega bg-grass/20 px-4 py-2 text-sm font-bold text-grass-dark">
            ⭐ {score} 分
          </span>
          <span className="rounded-mega bg-peach/20 px-4 py-2 text-sm font-bold text-peach-dark">
            {q.typeLabel}
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={next}
            className="rounded-mega bg-cream px-4 py-2 font-bold text-ink-soft shadow-pop-sm btn-3d hover:bg-sky/10"
          >
            下一题 →
          </button>
          <button
            onClick={onDone}
            className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
              done ? "bg-grass text-white" : "bg-sky text-white"
            }`}
          >
            {done ? "✅ 已完成" : "标记完成"}
          </button>
        </div>
      </div>

      {/* 范围选择 */}
      <div className="card flex flex-wrap items-center gap-2 p-3">
        <span className="text-sm font-bold text-ink-soft">🎯 出题范围：</span>
        {RANGES.map((r) => (
          <button
            key={r}
            onClick={() => changeRange(r)}
            className={`rounded-full px-3 py-1.5 text-xs font-bold transition-all btn-3d ${
              range === r
                ? "bg-sky text-white shadow-pop-sm"
                : "bg-cream text-ink-light hover:bg-sky/10"
            }`}
          >
            {r} 以内
          </button>
        ))}
      </div>

      <div className="card p-8 flex flex-col items-center">
        <div className="font-cute text-6xl text-ink mb-6">{q.text}</div>

        <div className="mb-4 flex gap-2">
          <button
            onClick={() => setShowAnim(!showAnim)}
            className="rounded-mega bg-sky/20 px-4 py-2 text-sm font-bold text-sky-dark"
          >
            {showAnim ? "🙈 收起解析" : "🎬 动画解析"}
          </button>
          {(q.type === "break10" || q.type === "make10") && (
            <button
              onClick={() => setShowSteps(!showSteps)}
              className="rounded-mega bg-grape/20 px-4 py-2 text-sm font-bold text-grape-dark"
            >
              {showSteps ? "🙈 隐藏拆解" : "💡 查看" + q.typeLabel + "拆解"}
            </button>
          )}
        </div>
        {showAnim && (
          <div className="mb-4 w-full max-w-md">
            <MathExplainer q={q} />
          </div>
        )}
        {showSteps && q.steps && (
          <div className="mb-4 rounded-mega bg-grape/10 p-4 space-y-1">
            {q.steps.map((s, i) => (
              <p key={i} className="font-mono text-lg text-grape-dark">{s}</p>
            ))}
          </div>
        )}

        {result === null ? (
          <div className="flex items-center gap-3">
            <input
              type="number"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && submit()}
              className="w-32 rounded-mega border-4 border-sky/30 px-4 py-3 text-center font-cute text-3xl text-ink focus:border-sky outline-none"
              placeholder="?"
              autoFocus
            />
            <button
              onClick={submit}
              className="rounded-mega bg-sky px-6 py-3 font-bold text-white shadow-pop-sm btn-3d"
            >
              确定
            </button>
          </div>
        ) : (
          <div className="text-center animate-pop">
            <div className="text-6xl mb-2">
              {result === "correct" ? "🎉" : "💪"}
            </div>
            <p className={`font-cute text-2xl ${result === "correct" ? "text-grass-dark" : "text-peach-dark"}`}>
              {result === "correct" ? "答对啦！" : `答案是 ${q.answer}`}
            </p>
            {result === "correct" && autoNext.countdown !== null && (
              <p className="mt-2 text-sm font-bold text-ink-light">
                ⏳ {autoNext.countdown} 秒后自动进入下一题…
              </p>
            )}
            <button
              onClick={next}
              className="mt-4 rounded-mega bg-sun px-8 py-3 font-bold text-white shadow-pop-sm btn-3d"
            >
              {idx < questions.length - 1
                ? autoNext.countdown !== null
                  ? `下一题 (${autoNext.countdown}) →`
                  : "下一题 →"
                : "🎉 完成！"}
            </button>
          </div>
        )}
      </div>

      {idx === questions.length - 1 && result && (
        <div className="card p-4 text-center">
          <p className="text-ink-soft">
            本次得分：<span className="font-cute text-2xl text-sun-dark">{score}</span> / {questions.length}
          </p>
          <button
            onClick={restart}
            className="mt-2 rounded-mega bg-sky px-6 py-2 font-bold text-white shadow-pop-sm btn-3d"
          >
            🔄 再来一组
          </button>
        </div>
      )}
    </div>
  );
}

// ===== 数感星球 =====
function SenseTab({ onDone, done }: { onDone: () => void; done: boolean }) {
  const [a, setA] = useState(randInt(1, 20));
  const [b, setB] = useState(randInt(1, 20));
  const [feedback, setFeedback] = useState<"correct" | "wrong" | null>(null);
  const [score, setScore] = useState(0);
  const [showAnim, setShowAnim] = useState(false);

  const newRound = () => {
    autoNext.clear();
    setA(randInt(1, 20));
    setB(randInt(1, 20));
    setFeedback(null);
    setShowAnim(false);
  };

  const autoNext = useAutoNext(newRound);

  const answer = (op: ">" | "<" | "=") => {
    if (feedback) return; // 已作答，留在原题
    const correct =
      (op === ">" && a > b) || (op === "<" && a < b) || (op === "=" && a === b);
    setFeedback(correct ? "correct" : "wrong");
    if (correct) {
      setScore(score + 1);
      cheerScreen();
      autoNext.start(); // 答对：3 秒倒计时后自动下一题
    } else {
      shakeScreen(); // 答错：停在原题
    }
  };

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <h2 className="font-cute text-xl text-ink">🪐 数感星球 · 比大小</h2>
        <div className="flex items-center gap-3">
          <span className="rounded-mega bg-grass/20 px-4 py-2 text-sm font-bold text-grass-dark">
            ⭐ {score} 分
          </span>
          <button
            onClick={newRound}
            className="rounded-mega bg-cream px-4 py-2 font-bold text-ink-soft shadow-pop-sm btn-3d hover:bg-sky/10"
          >
            下一题 →
          </button>
          <button
            onClick={onDone}
            className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
              done ? "bg-grass text-white" : "bg-sky text-white"
            }`}
          >
            {done ? "✅ 已完成" : "标记完成"}
          </button>
        </div>
      </div>

      <div className="card p-8 flex flex-col items-center">
        <p className="text-ink-soft mb-6">哪个数字更大？</p>
        <div className="flex items-center gap-8">
          <div className="rounded-blob bg-gradient-to-br from-sky to-sky-dark w-32 h-32 flex items-center justify-center font-cute text-5xl text-white shadow-pop">
            {a}
          </div>
          <div className="flex flex-col gap-2">
            {["<", ">", "="].map((op) => (
              <button
                key={op}
                onClick={() => answer(op as ">" | "<" | "=")}
                disabled={feedback !== null}
                className={`w-16 h-16 rounded-mega font-cute text-3xl shadow-pop-sm btn-3d transition-all ${
                  feedback !== null
                    ? "bg-sun/40 text-white/70"
                    : "bg-sun text-white"
                }`}
              >
                {op}
              </button>
            ))}
          </div>
          <div className="rounded-blob bg-gradient-to-br from-peach to-peach-dark w-32 h-32 flex items-center justify-center font-cute text-5xl text-white shadow-pop">
            {b}
          </div>
        </div>

        <button
          onClick={() => setShowAnim(!showAnim)}
          className="mt-5 rounded-mega bg-grape/20 px-4 py-2 text-sm font-bold text-grape-dark"
        >
          {showAnim ? "🙈 收起解析" : "⚖️ 天平解析"}
        </button>
        {showAnim && (
          <div className="mt-3 w-full max-w-md">
            <CompareExplainer a={a} b={b} />
          </div>
        )}

        {feedback && (
          <div className="mt-6 text-center animate-pop">
            <div className="text-3xl">
              {feedback === "correct" ? "✅ 对啦！" : "❌ 再想想"}
            </div>
            {feedback === "correct" && autoNext.countdown !== null && (
              <p className="mt-2 text-sm font-bold text-ink-light">
                ⏳ {autoNext.countdown} 秒后自动进入下一题…
              </p>
            )}
            <button
              onClick={newRound}
              className="mt-3 rounded-mega bg-sky px-8 py-3 font-bold text-white shadow-pop-sm btn-3d"
            >
              {autoNext.countdown !== null
                ? `下一题 (${autoNext.countdown}) →`
                : "下一题 →"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ===== 思维练习 =====
function ThinkTab({ onDone, done }: { onDone: () => void; done: boolean }) {
  const date = today();
  const baseIdx = pickByDay(thinkingQuestions.map((_, i) => i), date);
  const daily = [
    thinkingQuestions[baseIdx],
    ...shuffle(thinkingQuestions.filter((_, i) => i !== baseIdx)).slice(0, 4),
  ];
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [showAnim, setShowAnim] = useState(false);

  const q = daily[idx];
  const answered = selected !== null;

  // 语音开启时：自动朗读题干（真人预录）
  const voiceOn = useVoiceOn();
  useEffect(() => {
    if (!voiceOn) return;
    const qi = thinkingQuestions.indexOf(q);
    if (qi < 0) return;
    playVoiceFile(`${import.meta.env.BASE_URL}audio/think/q${qi}.mp3`);
    return () => stopVoiceFile();
  }, [idx, voiceOn]);

  const choose = (i: number) => {
    if (answered) return;
    setSelected(i);
    if (i === q.answer) {
      setScore(score + 1);
      cheerScreen();
      autoNext.start(); // 答对：3 秒倒计时后自动下一题
    } else {
      shakeScreen(); // 答错：停在原题
    }
  };

  const next = () => {
    autoNext.clear();
    if (idx < daily.length - 1) {
      setIdx(idx + 1);
      setSelected(null);
      setShowAnim(false);
    } else {
      onDone();
    }
  };

  const autoNext = useAutoNext(next);

  return (
    <div className="space-y-4 animate-slide-up">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <span className="rounded-mega bg-sky/20 px-4 py-2 text-sm font-bold text-sky-dark">
            第 {idx + 1} / {daily.length} 题
          </span>
          <span className="rounded-mega bg-grass/20 px-4 py-2 text-sm font-bold text-grass-dark">
            ⭐ {score} 分
          </span>
        </div>
        <div className="flex items-center gap-2">
          <button
            onClick={next}
            className="rounded-mega bg-cream px-4 py-2 font-bold text-ink-soft shadow-pop-sm btn-3d hover:bg-sky/10"
          >
            下一题 →
          </button>
          <button
            onClick={onDone}
            className={`rounded-mega px-4 py-2 font-bold shadow-pop-sm btn-3d ${
              done ? "bg-grass text-white" : "bg-sky text-white"
            }`}
          >
            {done ? "✅ 已完成" : "标记完成"}
          </button>
        </div>
      </div>

      <div className="card p-8">
        <div className="text-center mb-6">
          <span className="text-5xl">{q.emoji}</span>
          <h2 className="font-cute text-2xl text-ink mt-2">{q.question}</h2>
          <button
            onClick={() => setShowAnim(!showAnim)}
            className="mt-3 rounded-mega bg-grape/20 px-4 py-2 text-sm font-bold text-grape-dark"
          >
            {showAnim ? "🙈 收起讲解" : "🎬 动画讲解"}
          </button>
        </div>
        {showAnim && (
          <div className="mb-6">
            <ThinkExplainer q={q} />
          </div>
        )}
        <div className="grid grid-cols-2 gap-4">
          {q.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => choose(i)}
              disabled={answered}
              className={`rounded-blob p-6 text-center font-cute text-3xl transition-all btn-3d ${
                !answered
                  ? "bg-cream hover:scale-105 hover:bg-sky/10"
                  : i === q.answer
                  ? "bg-grass text-white scale-105"
                  : i === selected
                  ? "bg-peach text-white"
                  : "bg-cream opacity-50"
              }`}
            >
              {opt}
            </button>
          ))}
        </div>
        {answered && (
          <div className="mt-4 text-center animate-slide-up">
            <p className={`font-bold ${selected === q.answer ? "text-grass-dark" : "text-peach-dark"}`}>
              {selected === q.answer ? "🎉 答对啦！" : `💡 答案是 ${q.options[q.answer]}`}
            </p>
            <p className="text-sm text-ink-light mt-1">提示：{q.hint}</p>
            {selected === q.answer && autoNext.countdown !== null && (
              <p className="mt-2 text-sm font-bold text-ink-light">
                ⏳ {autoNext.countdown} 秒后自动进入下一题…
              </p>
            )}
            <button
              onClick={next}
              className="mt-3 rounded-mega bg-sun px-6 py-2 font-bold text-white shadow-pop-sm btn-3d"
            >
              {idx < daily.length - 1
                ? autoNext.countdown !== null
                  ? `下一题 (${autoNext.countdown}) →`
                  : "下一题 →"
                : "🎉 完成！"}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

// ===== 错题本 =====
function ErrorTab() {
  const mathErrors = useStore((s) => s.mathErrors);
  const clearMathError = useStore((s) => s.clearMathError);

  return (
    <div className="space-y-4 animate-slide-up">
      <h2 className="font-cute text-xl text-ink">📝 错题复习本</h2>
      {mathErrors.length === 0 ? (
        <div className="card p-12 text-center">
          <div className="text-6xl mb-4">🌟</div>
          <p className="font-cute text-xl text-ink-soft">
            还没有错题哦，继续保持！
          </p>
        </div>
      ) : (
        <div className="space-y-3">
          {mathErrors.map((e) => (
            <div key={e.id} className="card p-4 flex items-center gap-4">
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-cute text-2xl text-ink">{e.question}</span>
                  <span className="rounded-full bg-peach/20 px-2 py-0.5 text-xs font-bold text-peach-dark">
                    {e.type}
                  </span>
                </div>
                <div className="text-sm mt-1">
                  <span className="text-peach-dark">你的答案：{e.userAnswer}</span>
                  <span className="mx-2 text-ink-light">|</span>
                  <span className="text-grass-dark">正确答案：{e.answer}</span>
                </div>
                <div className="text-xs text-ink-light mt-1">{e.date}</div>
              </div>
              <button
                onClick={() => clearMathError(e.id)}
                className="rounded-mega bg-cream px-3 py-2 text-sm text-ink-light hover:bg-peach/20 btn-3d"
              >
                🗑️ 删除
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
