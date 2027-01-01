import { redirect } from "next/navigation";
import {
  resourceFilters,
  resourceHref,
  type ResourceParams,
} from "@/lib/resource-filters";
import { SortSelect } from "@/components/search-form";
import SearchResults from "@/components/search-results";
import Pagination from "@/components/pagination";
import SearchForm from "@/components/search-form";
import { CategoryTabs } from "@/components/category-tabs";
import { getHotResource, getResourcePageList } from "@/lib/db/queries/resource";
import type { Metadata } from "next";
import { getCategoryList } from "@/lib/db/queries/category";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<ResourceParams>;
}): Promise<Metadata> {
  const { query, category } = resourceFilters(await searchParams);

  if (query) {
    return {
      title: `${query}在线网盘资源搜索下载 - ${process.env.SITE_NAME}`,
      description: `${process.env.SITE_NAME}是一个一站式网盘资源搜索引擎，支持夸克网盘、百度网盘、阿里云盘等多平台，快速精准搜索，一键直达`,
    };
  }

  if (category) {
    const categories = await getCategoryList();
    const categoryInfo = categories.find((item) => item.key === category);
    if (categoryInfo) {
      return {
        title: `${categoryInfo.name}在线网盘资源搜索下载 - ${process.env.SITE_NAME}`,
        description: `${process.env.SITE_NAME}是一个一站式网盘资源搜索引擎，支持夸克网盘、百度网盘、阿里云盘等多平台，快速精准搜索，一键直达`,
      };
    }
  }

  return {
    title: `在线网盘资源搜索下载 - ${process.env.SITE_NAME}`,
    description: `${process.env.SITE_NAME}是一个一站式网盘资源搜索引擎，支持夸克网盘、百度网盘、阿里云盘等多平台，快速精准搜索，一键直达`,
  };
}

export default async function SearchPage({
  searchParams,
}: {
  searchParams: Promise<ResourceParams>;
}) {
  const params = await searchParams;
  const filters = resourceFilters(params);
  const { query, category, page, sort } = filters;
  const pageSize = 10;
  if (
    [params.q, params.category, params.page, params.sort].some(Array.isArray) ||
    (params.page !== undefined && params.page !== String(page)) ||
    params.category === "all"
  ) {
    redirect(resourceHref(filters, page));
  }
  const categoriesPromise = getCategoryList();
  if (
    category &&
    !(await categoriesPromise).some((item) => item.key === category)
  ) {
    redirect(resourceHref({ ...filters, category: "" }, 1));
  }
  const [data, categories, hotResources] = await Promise.all([
    getResourcePageList(page, pageSize, query, category, sort),
    categoriesPromise,
    getHotResource(),
  ]);
  const totalPages = Math.ceil(data.total / pageSize);
  if (page > Math.max(1, totalPages))
    redirect(resourceHref(filters, totalPages));
  const activeCategory = categories.find((item) => item.key === category);
  const totalText = Number(data.total).toLocaleString("en-US");
  const isFiltered = Boolean(query || activeCategory);

  return (
    <div className="px-wrap px-subpage">
      <div className="px-page-head">
        <h1 className="px-page-title">
          {query ? (
            <>
              “<em>{query}</em>” 的搜索结果
            </>
          ) : activeCategory ? (
            <>
              {activeCategory.name} <small>· 分类目录</small>
            </>
          ) : sort === "hot" ? (
            "本周热门"
          ) : (
            "全部资源"
          )}
        </h1>
        <span className="px-page-meta">
          {isFiltered
            ? activeCategory
              ? `分类 · ${activeCategory.name}`
              : "全部门类"
            : "聚合 4 家网盘 · 每日更新"}
        </span>
      </div>

      <SearchForm initialQuery={query} variant="compact" />

      <CategoryTabs
        categories={categories}
        sort={sort}
        activeKey={activeCategory?.key ?? "all"}
        query={query}
      />

      <div className="px-toolbar">
        <span>
          <strong>共 {totalText} 条结果</strong>
        </span>
        {sort !== "hot" && <SortSelect value={sort} />}
      </div>

      <SearchResults
        categoryName={activeCategory?.name}
        list={data.list}
        offset={(page - 1) * pageSize}
        categories={categories}
        query={query}
        suggestions={hotResources.slice(0, 4)}
      />

      {totalPages > 1 && (
        <Pagination
          filters={filters}
          currentPage={page}
          totalPages={totalPages}
        />
      )}
    </div>
  );
}
