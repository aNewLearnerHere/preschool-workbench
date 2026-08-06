import PageHeader from "@/components/PageHeader";
import { useCheckin } from "@/hooks/useCheckin";
import { pickByDay, today } from "@/lib/utils";
import { dailyPhrases, dailyWords } from "@/data/english";

export default function English() {
  const date = today();
  const phrases = dailyPhrases(date);
  const words = dailyWords(date);
  const { check, isDone } = useCheckin();
  const done = isDone("t10");

  // 选最优英文嗓音：优先高质自然人声，避免机械音
  const pickVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    // 优先级：Google 英式女声 > Google 美式 > Samantha > 任意 en-US/en-GB
    const preferred = [
      "Google UK English Female",
      "Google US English",
      "Samantha",        // macOS 高质量自然人声
      "Karen",            // macOS 澳式女声
      "Microsoft Aria Online (Natural) - English (United States)",
      "Microsoft Zira - English (United States)",
    ];
    for (const name of preferred) {
      const v = voices.find((v) => v.name === name);
      if (v) return v;
    }
    // 兜底：找第一个 en 系嗓音，优先 female
    const enFemale = voices.find((v) => v.lang.startsWith("en") && /female|woman|aria|zira|samantha/i.test(v.name));
    if (enFemale) return enFemale;
    return voices.find((v) => v.lang.startsWith("en")) || null;
  };

  // 选最优中文嗓音
  const pickZhVoice = () => {
    const voices = window.speechSynthesis.getVoices();
    if (!voices.length) return null;
    const preferred = [
      "Ting-Ting",      // macOS 台湾女声（最自然）
      "Sin-ji",         // macOS 香港粤语（备用）
      "Google 普通话（中国大陆）",
      "Google Mandarin Chinese",
      "Microsoft Yaoyao - Chinese (Simplified, PRC)",
      "Microsoft Huihui - Chinese (Simplified, PRC)",
    ];
    for (const name of preferred) {
      const v = voices.find((v) => v.name === name);
      if (v) return v;
    }
    return voices.find((v) => v.lang.startsWith("zh")) || null;
  };

  const speak = (text: string, zhText?: string) => {
    if (!("speechSynthesis" in window)) return;
    window.speechSynthesis.cancel(); // 避免叠加播放

    // 英文朗读
    const u = new SpeechSynthesisUtterance(text);
    const voice = pickVoice();
    if (voice) {
      u.voice = voice;
      u.lang = voice.lang;
    } else {
      u.lang = "en-US";
    }
    u.rate = 0.85;   // 稍慢，适合孩子跟读
    u.pitch = 1.1;   // 略高音调，更亲切
    u.volume = 1;
    speechSynthesis.speak(u);

    // 中文翻译朗读（英文读完后再读）
    if (zhText) {
      const z = new SpeechSynthesisUtterance(zhText);
      const zhVoice = pickZhVoice();
      if (zhVoice) {
        z.voice = zhVoice;
        z.lang = zhVoice.lang;
      } else {
        z.lang = "zh-CN";
      }
      z.rate = 0.9;
      z.pitch = 1.1;
      z.volume = 1;
      speechSynthesis.speak(z);
    }
  };

  // 嗓音列表是异步加载的，提前触发一次
  if ("speechSynthesis" in window) {
    window.speechSynthesis.getVoices();
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  return (
    <div className="min-h-full p-6 space-y-5">
      <PageHeader
        icon="🌍"
        title="每日英语"
        subtitle="5句亲子英语 + 5个新单词，每天更新"
        color="grass"
        right={
          <button
            onClick={() => check("t10", "每日英语")}
            className={`rounded-mega px-5 py-2.5 font-bold shadow-pop-sm btn-3d ${
              done ? "bg-white text-grass" : "bg-white/90 text-grass-dark"
            }`}
          >
            {done ? "✅ 今日已完成" : "打卡完成"}
          </button>
        }
      />

      {/* 亲子短句 */}
      <div className="card p-6">
        <h2 className="font-cute text-xl text-ink mb-4">
          🗣️ 亲子英语短句
        </h2>
        <div className="space-y-3">
          {phrases.map((p, i) => (
            <div
              key={i}
              className="flex items-center gap-4 rounded-mega bg-cream p-4 hover:bg-grass/10 transition-colors"
            >
              <span className="text-3xl">{p.emoji}</span>
              <div className="flex-1">
                <div className="flex items-center gap-2">
                  <span className="font-fred text-xl font-bold text-grass-dark">
                    {p.en}
                  </span>
                  <button
                    onClick={() => speak(p.en, p.zh)}
                    className="text-grass hover:scale-125 transition-transform"
                    title="朗读英文+中文"
                  >
                    🔊
                  </button>
                </div>
                <p className="text-sm text-ink-soft">{p.zh}</p>
              </div>
              <span className="rounded-full bg-grass/20 px-3 py-1 text-xs font-bold text-grass-dark">
                {p.scene}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* 单词卡 */}
      <div className="card p-6">
        <h2 className="font-cute text-xl text-ink mb-4">📚 每日单词</h2>
        <div className="grid grid-cols-5 gap-3">
          {words.map((w, i) => (
            <div
              key={i}
              className="rounded-blob bg-gradient-to-br from-grass/10 to-sky/10 p-4 text-center hover:scale-105 transition-transform cursor-pointer"
              onClick={() => speak(w.word, w.zh)}
            >
              <div className="text-4xl mb-1">{w.emoji}</div>
              <div className="font-fred text-lg font-bold text-grass-dark">
                {w.word}
              </div>
              <div className="text-xs text-sky-dark font-mono">/{w.phonetic}/</div>
              <div className="text-sm text-ink-soft mt-1">{w.zh}</div>
              <div className="text-[10px] text-ink-light mt-1">
                {w.sentence}
              </div>
            </div>
          ))}
        </div>
        <p className="mt-3 text-center text-xs text-ink-light">
          👆 点击单词卡可以听发音哦！
        </p>
      </div>
    </div>
  );
}
