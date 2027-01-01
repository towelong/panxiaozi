"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { type MouseEvent, useSyncExternalStore } from "react";
import { ActiveNav } from "./active-nav";
import { Logo } from "./logo";

const navItems = [
  { label: "首页", href: "/" },
  { label: "资源", href: "/resource" },
  { label: "搜索指南", href: "/guide" },
  { label: "联系我们", href: "/contact" },
];

// 重复点击当前入口时回到页首，避免停留在旧的滚动位置。
function revisit(event: MouseEvent<HTMLAnchorElement>) {
  if (
    event.defaultPrevented ||
    event.button !== 0 ||
    event.metaKey ||
    event.ctrlKey ||
    event.shiftKey ||
    event.altKey
  )
    return;
  if (event.currentTarget.href !== window.location.href) return;
  event.preventDefault();
  window.scrollTo({ top: 0 });
}

function subscribe(notify: () => void) {
  window.addEventListener("hashchange", notify);
  window.addEventListener("popstate", notify);
  window.addEventListener("pageshow", notify);
  return () => {
    window.removeEventListener("hashchange", notify);
    window.removeEventListener("popstate", notify);
    window.removeEventListener("pageshow", notify);
  };
}

export function Header() {
  const pathname = usePathname();
  const hash = useSyncExternalStore(
    subscribe,
    () => window.location.hash,
    () => "",
  );
  const activeHref = pathname.startsWith("/resource/") ? "/resource" : pathname;
  // 带锚点时由浏览器原生处理同页跳转；Next 的 pushState 不会触发 hashchange。
  const Home = pathname === "/" && hash ? "a" : Link;

  return (
    <header className="px-header">
      <div className="px-wrap px-header-inner">
        <div className="px-header-left">
          <Home
            href="/"
            onClick={revisit}
            title="盘小子"
            className="px-brand"
            aria-label="盘小子 首页"
          >
            <Logo size={38} />
            <span className="px-brand-txt">
              <b>盘小子</b>
              <small>PAN XIAO ZI</small>
            </span>
          </Home>
          <ActiveNav className="px-nav" label="主导航" activeKey={activeHref}>
            {navItems.map((item) => {
              const isActive = item.href === activeHref;
              const NavLink = item.href === "/" ? Home : Link;
              return (
                <NavLink
                  key={item.href}
                  href={item.href}
                  onClick={revisit}
                  title={item.label}
                  className={isActive ? "px-active" : undefined}
                  aria-current={isActive ? "page" : undefined}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </ActiveNav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
