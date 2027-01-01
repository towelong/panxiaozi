"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Logo } from "./logo";
import { ThemeToggle } from "@/components/theme-toggle";

const navItems = [
  { label: "首页", href: "/" },
  { label: "资源", href: "/resource" },
  { label: "搜索指南", href: "/#guide" },
  { label: "联系我们", href: "/contact" },
];

export function Header() {
  const pathname = usePathname();

  return (
    <header className="px-header">
      <div className="px-wrap px-header-inner">
        <div className="px-header-left">
          <Link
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
          </Link>
          <nav className="px-nav" aria-label="主导航">
            {navItems.map((item) => {
              const isActive =
                item.href === "/" ? pathname === "/" : pathname === item.href;

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  title={item.label}
                  className={isActive ? "px-active" : undefined}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
        <ThemeToggle />
      </div>
    </header>
  );
}
