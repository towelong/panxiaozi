"use client";

import { useEffect, useRef, type ReactNode } from "react";

// 只滚动导航条自身，不能让当前页签把整页从锚点或历史位置拉走。
export function ActiveNav({
  className,
  label,
  activeKey,
  children,
}: {
  className: string;
  label: string;
  activeKey: string;
  children: ReactNode;
}) {
  const ref = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = ref.current;
    if (!nav || !activeKey) return;
    const reveal = () => {
      const active = nav.querySelector("[aria-current]");
      if (!active || nav.scrollWidth <= nav.clientWidth) return;
      const box = nav.getBoundingClientRect();
      const tab = active.getBoundingClientRect();
      if (tab.left < box.left) nav.scrollLeft += tab.left - box.left;
      else if (tab.right > box.right) nav.scrollLeft += tab.right - box.right;
    };
    reveal();
    window.addEventListener("resize", reveal);
    return () => window.removeEventListener("resize", reveal);
  }, [activeKey]);
  return (
    <nav ref={ref} className={className} aria-label={label}>
      {children}
    </nav>
  );
}
