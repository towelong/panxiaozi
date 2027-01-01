import {
	createFileRoute,
	Outlet,
	useLocation,
	useRouterState,
} from "@tanstack/react-router";
import { CategoryTabs } from "#/px/components/category-tabs";
import Pagination from "#/px/components/pagination";
import SearchForm, { SortSelect } from "#/px/components/search-form";
import SearchResults from "#/px/components/search-results";
import { getCategoryList } from "#/px/data/category";
import { getHotResource, getResourcePageList } from "#/px/data/resource";
import { resourceFilters } from "#/px/lib/resource-filters";

export const Route = createFileRoute("/resource")({
	component: ResourceRoute,
});

// /resource/$rid 是本站的嵌套子路由：命中详情页时只渲染 Outlet，
// 其余情况渲染与 main 的 /resource 完全一致的搜索结果页。
function ResourceRoute() {
	const isDetail = useRouterState({
		select: (s) => s.matches.some((m) => m.routeId === "/resource/$rid"),
	});
	return isDetail ? <Outlet /> : <SearchPage />;
}

function SearchPage() {
	const { searchStr } = useLocation();
	const params = Object.fromEntries(new URLSearchParams(searchStr));
	const filters = resourceFilters(params);
	const { query, category, page, sort } = filters;
	const pageSize = 10;

	const categories = getCategoryList();
	const data = getResourcePageList(page, pageSize, query, category, sort);
	const hotResources = getHotResource();
	const totalPages = Math.ceil(data.total / pageSize);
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
