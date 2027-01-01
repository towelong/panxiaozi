import { getCategoryList } from "@/lib/db/queries/category";
import {
  getHomeResource,
  getResourceCountByCategory,
} from "@/lib/db/queries/resource";
import Link from "next/link";
import { catalogOrder } from "./category-tabs";
import { PosterCard } from "./poster-card";

export async function ResourceList() {
  const [categories, homeResources, counts] = await Promise.all([
    getCategoryList(),
    getHomeResource(),
    getResourceCountByCategory(),
  ]);

  const visibleCategories = catalogOrder(categories);
  const indexRows = visibleCategories.map((category) => ({
    key: category.key,
    name: category.name,
    count: counts[category.key] ?? 0,
    href: `/resource?category=${encodeURIComponent(category.key)}`,
  }));
  return (
    <>
      <section className="px-section" aria-labelledby="hotTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">01</span>
          <h2 id="hotTitle">本周热门</h2>
          <p className="px-sec-desc">按口碑与更新热度排的十部，每周一换</p>
          <Link className="px-more" href="/resource?sort=hot">
            全部 {homeResources.length} 部<i>→</i>
          </Link>
        </div>
        <div className="px-poster-grid" id="posterGrid">
          {homeResources.slice(0, 10).map((item, i) => (
            <PosterCard
              key={item.id}
              resource={item}
              categoryName={
                categories.find((c) => c.key === item.categoryKey)?.name
              }
              no={String(i + 1).padStart(2, "0")}
            />
          ))}
        </div>
      </section>
      <section className="px-section" aria-labelledby="typeTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">02</span>
          <h2 id="typeTitle">按门类翻</h2>
          <p className="px-sec-desc">
            {indexRows.length === 13 ? "十三" : indexRows.length}
            个门类，点一行直接进列表
          </p>
        </div>
        <div className="px-index-list" id="catIndex">
          {indexRows.map((row, i) => (
            <Link key={row.key} className="px-cat-row" href={row.href}>
              <span className="px-cat-n">{String(i + 1).padStart(2, "0")}</span>
              <span className="px-cat-name">{row.name}</span>
              <span className="px-cat-dots" />
              <span className="px-cat-cnt">
                {row.count.toLocaleString("en-US")}
              </span>
              <span className="px-cat-go">→</span>
            </Link>
          ))}
        </div>
      </section>
    </>
  );
}
