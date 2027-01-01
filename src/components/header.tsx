"use client";

import { ThemeToggle } from "@/components/theme-toggle";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  type MouseEvent,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { ActiveNav } from "./active-nav";
import { Logo } from "./logo";

const navItems = [
  { label: "首页", href: "/" },
  { label: "资源", href: "/resource" },
  { label: "搜索指南", href: "/#guide" },
  { label: "联系我们", href: "/contact" },
];

// 重复点击当前入口时也要定位，不能让旧的滚动位置看起来像另一个页面。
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
  const link = event.currentTarget;
  if (link.href !== window.location.href) return;
  event.preventDefault();
  if (link.hash === "#guide") {
    document.getElementById("guide")?.scrollIntoView({ block: "start" });
  } else {
    window.scrollTo({ top: 0 });
  }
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
  const isGuide = pathname === "/" && hash === "#guide";
  const [guideInView, setGuideInView] = useState(true);
  useEffect(() => {
    if (!isGuide) {
      setGuideInView(true);
      return;
    }
    // 首页异步渲染时，地址中的锚点可能早于问答区到达。
    const observer = new IntersectionObserver(
      ([entry]) => {
        setGuideInView(entry.isIntersecting);
      },
      { rootMargin: "-68px 0px -10% 0px" },
    );
    function observeGuide() {
      const guide = document.getElementById("guide");
      if (!guide) return false;
      if (
        guide.getBoundingClientRect().top >= window.innerHeight &&
        window.scrollY === 0
      ) {
        guide.scrollIntoView({ block: "start" });
      }
      observer.observe(guide);
      return true;
    }
    const pending = new MutationObserver(() => {
      if (observeGuide()) pending.disconnect();
    });
    if (!observeGuide())
      pending.observe(document.body, { childList: true, subtree: true });
    return () => {
      pending.disconnect();
      observer.disconnect();
    };
  }, [isGuide]);
  const activeHref =
    isGuide && guideInView
      ? "/#guide"
      : pathname.startsWith("/resource/")
        ? "/resource"
        : pathname;
  // 同页锚点由浏览器处理；Next 的 pushState 不会触发 hashchange。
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
              const NavLink =
                item.href === "/" ? Home : item.href.includes("#") ? "a" : Link;
              return (
                <NavLink
                  key={item.href}
                  href={item.href}
                  onClick={revisit}
                  title={item.label}
                  className={isActive ? "px-active" : undefined}
                  aria-current={
                    isActive
                      ? item.href.includes("#")
                        ? "location"
                        : "page"
                      : undefined
                  }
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
