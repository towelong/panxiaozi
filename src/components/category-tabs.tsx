import Link from "next/link";
import type { Category } from "@/lib/db/schema";

interface CategoryTabsProps {
  categories: Category[];
  activeKey?: string;
  query?: string;
}

/** 搜索结果页的分类下划线页签：纯链接，保留当前关键词 */
export function CategoryTabs({
  categories,
  activeKey = "all",
  query = "",
}: CategoryTabsProps) {
  const items = [
    { key: "all", name: "全部" },
    ...categories.filter((category) => category.key !== "all"),
  ];

  return (
    <nav className="px-cat-tabs" aria-label="资源分类">
      {items.map((item) => {
        const params = new URLSearchParams();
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
    </nav>
  );
}
