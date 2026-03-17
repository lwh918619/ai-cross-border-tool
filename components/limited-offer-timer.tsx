"use client";

import { useEffect, useState } from "react";

/**
 * 简易倒计时组件
 * - 用于季卡限时优惠提示
 */
export function LimitedOfferTimer() {
  const [secondsLeft, setSecondsLeft] = useState(6 * 60 * 60 + 30 * 60);

  useEffect(() => {
    const timer = setInterval(() => {
      setSecondsLeft((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => clearInterval(timer);
  }, []);

  const hours = Math.floor(secondsLeft / 3600);
  const minutes = Math.floor((secondsLeft % 3600) / 60);
  const seconds = secondsLeft % 60;

  return (
    <div className="rounded-full border border-[#ffd8c6] bg-[#fff4ee] px-3 py-1 text-xs text-[#d8674d]">
      季卡限时优惠还剩 {String(hours).padStart(2, "0")}:
      {String(minutes).padStart(2, "0")}:{String(seconds).padStart(2, "0")}
    </div>
  );
}
