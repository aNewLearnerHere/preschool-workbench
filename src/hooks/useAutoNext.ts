// 答对后 3 秒倒计时自动进入下一题（可点击立即跳过，答错/手动切题/卸载时取消）
import { useCallback, useEffect, useRef, useState } from "react";

export function useAutoNext(onNext: () => void, seconds = 3) {
  const [countdown, setCountdown] = useState<number | null>(null);
  const timerRef = useRef<number | null>(null);
  const onNextRef = useRef(onNext);
  onNextRef.current = onNext;

  const clear = useCallback(() => {
    if (timerRef.current !== null) {
      clearInterval(timerRef.current);
      timerRef.current = null;
    }
    setCountdown(null);
  }, []);

  const start = useCallback(() => {
    if (timerRef.current !== null) clearInterval(timerRef.current);
    let c = seconds;
    setCountdown(c);
    timerRef.current = window.setInterval(() => {
      c -= 1;
      if (c <= 0) {
        if (timerRef.current !== null) {
          clearInterval(timerRef.current);
          timerRef.current = null;
        }
        setCountdown(null);
        onNextRef.current();
      } else {
        setCountdown(c);
      }
    }, 1000);
  }, [seconds]);

  // 组件卸载时清理
  useEffect(() => clear, [clear]);

  return { countdown, start, clear };
}
