import gsap from "gsap";

/** 撒星星动画：GSAP 抛物线爆发（比纯 CSS 更有物理感） */
export function burstStars(x: number, y: number, count = 8) {
  const stars = ["⭐", "✨", "🌟", "💫"];
  for (let i = 0; i < count; i++) {
    const star = document.createElement("div");
    star.className = "star-fall";
    star.textContent = stars[Math.floor(Math.random() * stars.length)];
    star.style.left = `${x}px`;
    star.style.top = `${y}px`;
    document.body.appendChild(star);

    // 先向上喷射，再带重力下落 + 旋转消散
    gsap
      .timeline({ onComplete: () => star.remove() })
      .fromTo(
        star,
        { scale: 0.4, opacity: 1 },
        {
          x: (Math.random() - 0.5) * 200,
          y: -80 - Math.random() * 120,
          scale: 1.2,
          rotation: (Math.random() - 0.5) * 180,
          duration: 0.45,
          ease: "power2.out",
        },
      )
      .to(star, {
        y: 220 + Math.random() * 120,
        rotation: (Math.random() - 0.5) * 720,
        scale: 0.8,
        opacity: 0,
        duration: 1,
        ease: "power1.in",
      });
  }
}

/** 全屏撒星庆祝：多波次连续喷射 */
export function celebrate() {
  const w = window.innerWidth;
  for (let i = 0; i < 30; i++) {
    setTimeout(() => {
      burstStars(Math.random() * w, window.innerHeight * 0.25, 1);
    }, i * 70);
  }
}
