export type ResourceParams = Partial<
  Record<"q" | "category" | "page" | "sort", string | string[]>
>;

function first(value: string | string[] | undefined) {
  return (Array.isArray(value) ? value[0] : value) ?? "";
}

export function resourceFilters(params: ResourceParams) {
  const query = first(params.q).trim();
  const key = first(params.category);
  const category = key === "all" ? "" : key;
  const rawPage = first(params.page);
  const number = Number(rawPage);
  const page =
    /^[1-9]\d*$/.test(rawPage) &&
    Number.isSafeInteger(number) &&
    number <= 2147483647
      ? number
      : 1;
  const sort = first(params.sort);
  return {
    query,
    category,
    page,
    sort:
      sort === "date"
        ? "date"
        : sort === "hot" && !query && !category
          ? "hot"
          : "relevance",
  } as const;
}

export function resourceHref(
  filters: ReturnType<typeof resourceFilters>,
  page: number,
) {
  const params = new URLSearchParams();
  if (filters.query) params.set("q", filters.query);
  if (filters.category) params.set("category", filters.category);
  if (filters.sort !== "relevance") params.set("sort", filters.sort);
  if (page > 1) params.set("page", String(page));
  return params.size ? `/resource?${params}` : "/resource";
}
