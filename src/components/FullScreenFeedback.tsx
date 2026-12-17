import gsap from "gsap";
import { playPraiseVoice, playEncourageVoice } from "@/lib/feedbackVoice";

/** 满屏庆祝：鼓掌鲜花彩带雨 + 居中 🎉 弹出（答对题目时） */
export function cheerScreen() {
  playPraiseVoice();
  const overlay = document.createElement("div");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:9998;pointer-events:none;overflow:hidden";
  document.body.appendChild(overlay);

  // emoji 雨：鼓掌、鲜花、彩带
  const emojis = ["👏", "🌸", "🎉", "⭐", "🌺", "💐", "✨", "🎊"];
  const tweens: gsap.core.Tween[] = [];
  for (let i = 0; i < 36; i++) {
    const s = document.createElement("div");
    s.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    s.style.cssText = `position:absolute;top:-48px;left:${Math.random() * 100}%;font-size:${18 + Math.random() * 22}px`;
    overlay.appendChild(s);
    tweens.push(
      gsap.to(s, {
        y: window.innerHeight + 120,
        rotation: (Math.random() - 0.5) * 540,
        duration: 1.4 + Math.random(),
        ease: "power1.in",
        delay: Math.random() * 0.4,
      }),
    );
  }

  // 居中爆点：🎉👏 弹出 + 脉冲
  const center = document.createElement("div");
  center.textContent = "🎉";
  center.style.cssText =
    "position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);font-size:100px";
  overlay.appendChild(center);
  gsap.fromTo(
    center,
    { scale: 0, rotation: -25 },
    { scale: 1.25, rotation: 0, duration: 0.45, ease: "back.out(2.2)" },
  );
  gsap.to(center, {
    scale: 1,
    duration: 0.35,
    delay: 0.5,
    yoyo: true,
    repeat: 1,
    ease: "power1.inOut",
  });

  gsap.to(overlay, {
    opacity: 0,
    duration: 0.4,
    delay: 1.7,
    onComplete: () => {
      tweens.forEach((t) => t.kill());
      overlay.remove();
    },
  });
}

/** 全屏抖动 + 居中苦脸放大（答错题目时，温和版：不吓人，带鼓励） */
export function shakeScreen() {
  playEncourageVoice();
  // 页面整体快速抖动
  gsap.fromTo(
    "#root",
    { x: 0 },
    { x: 12, duration: 0.06, repeat: 7, yoyo: true, ease: "none", clearProps: "x" },
  );

  const overlay = document.createElement("div");
  overlay.style.cssText =
    "position:fixed;inset:0;z-index:9998;pointer-events:none;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px";
  const face = document.createElement("div");
  face.textContent = "😖";
  face.style.cssText = "font-size:110px;line-height:1";
  const tip = document.createElement("div");
  tip.textContent = "再试一次，你可以的！";
  tip.style.cssText =
    "font-size:20px;font-weight:700;color:#F76707;background:rgba(255,255,255,.9);padding:6px 18px;border-radius:999px";
  overlay.appendChild(face);
  overlay.appendChild(tip);
  document.body.appendChild(overlay);

  gsap.fromTo(
    face,
    { scale: 0.2, opacity: 0 },
    { scale: 1.4, opacity: 1, duration: 0.35, ease: "back.out(2.5)" },
  );
  gsap.fromTo(
    tip,
    { y: 20, opacity: 0 },
    { y: 0, opacity: 1, duration: 0.3, delay: 0.15 },
  );
  gsap.to(face, { scale: 1.1, duration: 0.3, delay: 0.45 });
  gsap.to(overlay, {
    opacity: 0,
    duration: 0.35,
    delay: 1,
    onComplete: () => overlay.remove(),
  });
}
