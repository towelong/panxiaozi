import type { Resource } from "@/lib/db/schema";
import Link from "next/link";

import { ResourceCover, coverTitle } from "./resource-cover";

interface PosterCardProps {
  resource: Pick<
    Resource,
    "id" | "title" | "pinyin" | "categoryKey" | "diskType" | "updatedAt"
  >;
  categoryName?: string;
  no?: string;
}

export function PosterCard({ resource, categoryName, no }: PosterCardProps) {
  const year = resource.title.match(/(?:19|20)\d{2}/)?.[0];
  const genre =
    categoryName === "电视剧" ? "剧集" : (categoryName ?? resource.categoryKey);
  const meta = [year, genre].filter(Boolean).join(" · ");
  const rating = resource.title.match(/(?:豆瓣|评分)[:： ]*([0-9]\.\d)/)?.[1];
  const metaLine = [rating, meta].filter(Boolean).join(" · ");
  return (
    <Link
      href={`/resource/${resource.pinyin}`}
      title={resource.title}
      className="px-poster"
    >
      <ResourceCover
        title={resource.title}
        toneKey={resource.categoryKey}
        meta={meta}
        no={no}
      />
      <div className="px-meta-title">{coverTitle(resource.title, 32)}</div>
      <div className="px-meta-line">{metaLine}</div>
    </Link>
  );
}
