import Link from "next/link";
import type { Resource } from "@/lib/db/schema";
import { formatDateShort } from "@/utils";
import { ResourceCover } from "./resource-cover";

interface PosterCardProps {
  resource: Pick<
    Resource,
    "id" | "title" | "cover" | "pinyin" | "categoryKey" | "diskType" | "updatedAt"
  >;
  categoryName?: string;
  no?: string;
}

export function PosterCard({ resource, categoryName, no }: PosterCardProps) {
  const meta = [categoryName ?? resource.categoryKey, resource.diskType]
    .filter(Boolean)
    .join(" · ");
  const metaLine = [
    categoryName ?? resource.categoryKey,
    resource.diskType,
    formatDateShort(resource.updatedAt),
  ]
    .filter(Boolean)
    .join(" · ");

  return (
    <Link
      href={`/resource/${resource.pinyin}`}
      title={resource.title}
      className="px-poster"
    >
      <ResourceCover
        title={resource.title}
        cover={resource.cover}
        toneKey={resource.categoryKey}
        meta={meta}
        no={no}
      />
      <div className="px-meta-title">{resource.title}</div>
      <div className="px-meta-line">{metaLine}</div>
    </Link>
  );
}
