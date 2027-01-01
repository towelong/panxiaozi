import Link from "next/link";
import { getCategoryList } from "@/lib/db/queries/category";
import {
  getHomeResource,
  getResourceCountByCategory,
} from "@/lib/db/queries/resource";
import type { Category, Resource } from "@/lib/db/schema";
import { PosterCard } from "./poster-card";

type ResourcesMap = {
  [categoryId: string]: Resource[];
};

// 按分类归组首页精选资源
function groupResources(
  resources: Resource[],
): ResourcesMap {
  const grouped: ResourcesMap = {};
  for (const item of resources) {
    const existing = grouped[item.categoryKey] || [];
    grouped[item.categoryKey] = [...existing, item];
  }
  return grouped;
}

export async function ResourceList() {
  const [categories, homeResources, counts] = await Promise.all([
    getCategoryList(),
    getHomeResource(),
    getResourceCountByCategory(),
  ]);

  const visibleCategories: Category[] = categories.filter(
    (category) => category.key !== "all",
  );
  const resources = groupResources(homeResources);
  const totalCount = Object.entries(counts)
    .filter(([key]) => key !== "all")
    .reduce((sum, [, value]) => sum + value, 0);

  const indexRows = [
    { key: "all", name: "全部资源", count: totalCount, href: "/resource" },
    ...visibleCategories.map((category) => ({
      key: category.key,
      name: category.name,
      count: counts[category.key] ?? 0,
      href: `/resource?category=${encodeURIComponent(category.key)}`,
    })),
  ];

  const sections = visibleCategories.filter(
    (category) => (resources[category.key]?.length ?? 0) > 0,
  );

  return (
    <>
      {/* 01 按门类翻 */}
      <section className="px-section" aria-labelledby="catTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">01</span>
          <h2 id="catTitle">按门类翻</h2>
          <p className="px-sec-desc">
            {visibleCategories.length} 个门类，点一行直接进列表
          </p>
        </div>
        {indexRows.length > 0 ? (
          <div className="px-index-list">
            {indexRows.map((row, index) => (
              <Link key={row.key} href={row.href} className="px-cat-row">
                <span className="px-cat-n">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span className="px-cat-name">{row.name}</span>
                <span className="px-cat-dots" />
                <span className="px-cat-cnt">
                  {row.count.toLocaleString("en-US")}
                </span>
                <span className="px-cat-go">→</span>
              </Link>
            ))}
          </div>
        ) : (
          <p className="text-sm text-muted-foreground">分类目录整理中。</p>
        )}
      </section>

      {/* 02 精选收录 */}
      <section className="px-section" aria-labelledby="featuredTitle">
        <div className="px-sec-head">
          <span className="px-sec-no">02</span>
          <h2 id="featuredTitle">精选收录</h2>
          <p className="px-sec-desc">按门类整理的精选条目，最近更新优先</p>
          <Link className="px-more" href="/resource">
            全部资源<i>→</i>
          </Link>
        </div>

        {sections.length === 0 ? (
          <p className="text-sm text-muted-foreground">
            首页精选正在整理，先到资源列表按门类翻看。
          </p>
        ) : (
          sections.map((category, sectionIndex) => {
            const list = resources[category.key] ?? [];
            return (
              <div
                key={category.id}
                className={sectionIndex === 0 ? undefined : "mt-10"}
              >
                <div className="px-subhead">
                  <h3>{category.name}</h3>
                  <span className="px-subhead-meta">
                    本页 {Math.min(list.length, 10)} 条
                  </span>
                  <Link
                    className="px-more"
                    href={`/resource?category=${encodeURIComponent(category.key)}`}
                    title={category.name}
                  >
                    全部 {(counts[category.key] ?? 0).toLocaleString("en-US")}{" "}
                    条<i>→</i>
                  </Link>
                </div>
                <div className="px-poster-grid">
                  {list.slice(0, 10).map((resource, index) => (
                    <PosterCard
                      key={resource.id}
                      resource={resource}
                      categoryName={category.name}
                      no={String(index + 1).padStart(2, "0")}
                    />
                  ))}
                </div>
              </div>
            );
          })
        )}
      </section>
    </>
  );
}
