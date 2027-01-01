import type { Category, Resource } from "@/lib/db/schema";
import { formatDateShort } from "@/utils";
import Link from "next/link";
import type React from "react";
import { LOGO_SRC } from "./logo";
import { ResourceCover, SourceStamp } from "./resource-cover";

interface SearchResultsProps {
  list: Resource[];
  offset?: number;
  categories: Category[];
  query?: string;
  categoryName?: string;
  suggestions?: string[];
}

/** 把命中关键词包进 <mark>，纯文本匹配，不解析正则元字符 */
function highlight(text: string, query: string): React.ReactNode {
  if (!query) return text;
  const lowerText = text.toLowerCase();
  const lowerQuery = query.toLowerCase();
  const nodes: React.ReactNode[] = [];
  let cursor = 0;
  let hit = lowerText.indexOf(lowerQuery, cursor);
  let key = 0;

  while (hit !== -1) {
    if (hit > cursor) nodes.push(text.slice(cursor, hit));
    nodes.push(
      <mark key={key++} className="px-mark">
        {text.slice(hit, hit + query.length)}
      </mark>,
    );
    cursor = hit + query.length;
    hit = lowerText.indexOf(lowerQuery, cursor);
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes.length > 0 ? nodes : text;
}

export default function SearchResults({
  list,
  categories,
  query = "",
  offset = 0,
  suggestions = [],
  categoryName,
}: SearchResultsProps) {
  const categoryMap = new Map(
    categories.map((category) => [category.key, category.name]),
  );

  if (list.length === 0) {
    return (
      <div className="px-empty">
        <img src={LOGO_SRC} alt="" width={92} height={93} />
        <h3>
          {query
            ? `没有找到与「${query}」相关的资源`
            : categoryName
              ? `「${categoryName}」这一栏还是空的`
              : "这一页是空的"}
        </h3>
        <p>试试更短的关键词，或者换一个门类翻翻。</p>
        {suggestions.length > 0 && (
          <div className="px-hot">
            <span className="px-hot-k">可以试试</span>
            {suggestions.map((item) => (
              <Link key={item} href={`/resource?q=${encodeURIComponent(item)}`}>
                {item}
              </Link>
            ))}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className="px-results">
      {list.map((result, index) => {
        const updatedAt = formatDateShort(result.updatedAt);
        return (
          <Link
            key={result.id}
            href={`/resource/${result.pinyin}`}
            title={result.title}
            className="px-result"
          >
            <span className="px-r-no">
              {String(offset + index + 1).padStart(2, "0")}
            </span>
            <ResourceCover
              title={result.title}
              toneKey={result.categoryKey}
              variant="sm"
            />
            <span className="px-r-body">
              <span className="px-r-title block">
                {highlight(result.title, query)}
              </span>
              {result.desc && (
                <span className="px-r-desc">
                  {highlight(result.desc, query)}
                </span>
              )}
              <span className="px-r-meta">
                <SourceStamp diskType={result.diskType} />
                <span>
                  {categoryMap.get(result.categoryKey) ?? result.categoryKey}
                </span>
                <span>{updatedAt ? `${updatedAt} 更新` : "更新时间未知"}</span>
              </span>
            </span>
            <span className="px-r-go">
              查看<i>→</i>
            </span>
          </Link>
        );
      })}
    </div>
  );
}
