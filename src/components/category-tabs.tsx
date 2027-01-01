import Link from "next/link";
import { ActiveNav } from "./active-nav";
import type { Category } from "@/lib/db/schema";

const order: string[] = [
  "电视剧",
  "电影",
  "电子书",
  "动漫",
  "综艺",
  "短剧",
  "课程",
  "音乐",
  "漫画",
  "素材",
  "动画片",
  "软件",
  "其他",
];
export function catalogOrder(categories: Category[]) {
  const rank = (name: string) =>
    order.includes(name) ? order.indexOf(name) : order.length;
  return categories
    .filter((c) => c.key !== "all")
    .sort((a, b) => rank(a.name) - rank(b.name));
}
interface CategoryTabsProps {
  sort?: string;
  categories: Category[];
  activeKey?: string;
  query?: string;
}

/** 搜索结果页的分类下划线页签：纯链接，保留当前关键词 */
export function CategoryTabs({
  categories,
  activeKey = "all",
  query = "",
  sort,
}: CategoryTabsProps) {
  const items = [{ key: "all", name: "全部" }, ...catalogOrder(categories)];

  return (
    <ActiveNav className="px-cat-tabs" label="资源分类" activeKey={activeKey}>
      {items.map((item) => {
        const params = new URLSearchParams();
        if (sort === "date") params.set("sort", sort);
        if (query) params.set("q", query);
        if (item.key !== "all") params.set("category", item.key);
        const queryString = params.toString();
        const href = queryString ? `/resource?${queryString}` : "/resource";
        const isActive = activeKey === item.key;

        return (
          <Link
            key={item.key}
            href={href}
            title={item.name}
            className={isActive ? "px-cat-tab px-active" : "px-cat-tab"}
            aria-current={isActive ? "page" : undefined}
          >
            {item.name}
          </Link>
        );
      })}
    </ActiveNav>
  );
}
