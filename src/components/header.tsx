"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useSyncExternalStore } from "react";
import { Logo } from "./logo";
import { ThemeToggle } from "@/components/theme-toggle";
import { ActiveNav } from "./active-nav";

const navItems = [
  { label: "首页", href: "/" },
  { label: "资源", href: "/resource" },
  { label: "搜索指南", href: "/#guide" },
  { label: "联系我们", href: "/contact" },
];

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
  const activeHref =
    pathname === "/" && hash === "#guide"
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
