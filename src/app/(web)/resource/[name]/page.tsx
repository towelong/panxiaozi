import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight, ChevronDown, Info, MessageSquare } from "lucide-react";
import {
  getRelatedResources,
  getResourceByPinyin,
} from "@/lib/db/queries/resource";
import { ClientLink } from "@/components/client-link";
import ClickboardButton from "@/components/clickboard-button";
import type { Metadata } from "next";
import { formatDateShort } from "@/utils";
import type { Resource } from "@/lib/db/schema";
import { getCategoryList } from "@/lib/db/queries/category";
import {
  coverTitle,
  getDiskMeta,
  ResourceCover,
  SourceStamp,
} from "@/components/resource-cover";
import { PosterCard } from "@/components/poster-card";

export async function generateMetadata({
  params,
}: {
  params: Promise<{ name: string }>;
}): Promise<Metadata> {
  const name = (await params).name;
  const resource = await getResourceByPinyin(name);
  return {
    title: `${resource?.title || ""}${
      resource?.diskType || ""
    }网盘资源下载 - ${process.env.SITE_NAME}`,
    description:
      resource?.desc ||
      `${process.env.SITE_NAME}是一个一站式网盘资源搜索引擎，支持夸克网盘、百度网盘、阿里云盘等多平台，快速精准搜索，一键直达`,
  };
}

export default async function ResourcePage({
  params,
}: {
  params: Promise<{ name: string }>;
}) {
  const name = (await params).name;
  const resource = await getResourceByPinyin(name);

  if (!resource) {
    notFound();
  }

  let relatedResources: Resource[] = [];
  if (resource.title) {
    relatedResources = await getRelatedResources(
      resource.title,
      resource.categoryKey,
      resource.id,
    );
  }

  const categories = await getCategoryList();
  const category = categories.find((item) => item.key === resource.categoryKey);
  const diskList = resource.diskList ?? [];
  const primaryDiskType = diskList[0]?.diskType || resource.diskType;
  const primaryFullName = getDiskMeta(primaryDiskType).full;

  const updatedText = resource.updatedAt
    ? formatDateShort(resource.updatedAt)
    : "未知";

  const mailHref = `mailto:i@xiaozi.cc?subject=${encodeURIComponent(
    `反馈失效资源：${resource.title}`,
  )}&body=${encodeURIComponent(
    `资源标题：${resource.title}\n资源地址：/resource/${resource.pinyin}\n问题说明：`,
  )}`;

  return (
    <div className="px-wrap px-detail">
      <div className="px-detail-wrap">
        <nav className="px-breadcrumb" aria-label="面包屑">
          <Link href="/">首页</Link>
          <span className="px-sep">/</span>
          <Link href="/resource">资源</Link>
          <span className="px-sep">/</span>
          <Link
            href={`/resource?category=${encodeURIComponent(resource.categoryKey)}`}
          >
            {category?.name ?? resource.categoryKey}
          </Link>
          <span className="px-sep">/</span>
          <span className="px-cur">{coverTitle(resource.title)}</span>
        </nav>

        <div className="px-detail-layout">
          <aside className="px-detail-cover-wrap">
            <ResourceCover
              title={resource.title}
              toneKey={resource.categoryKey}
              variant="detail"
              no="No.01"
              meta={`${category?.name ?? resource.categoryKey} · ${
                getDiskMeta(primaryDiskType).full
              }`}
            />
            <div className="px-cover-caption">
              <span>封面为排版示意</span>
              <span>2 : 3</span>
            </div>
          </aside>

          <div className="px-detail-content">
            <h1 className="px-detail-title">{resource.title}</h1>

            <div className="px-detail-meta">
              <SourceStamp diskType={primaryDiskType} />
              <span>分类 · {category?.name ?? resource.categoryKey}</span>
              <span>更新于 {updatedText}</span>
            </div>

            <div className="px-divider" />

            <div className="px-block-label">简介</div>
            <p className="px-detail-desc">{resource.desc}</p>

            <details className="px-safety">
              <summary>
                <Info
                  size={17}
                  strokeWidth={1.7}
                  className="shrink-0"
                  aria-hidden="true"
                />
                <span className="px-s-title">访问提示</span>
                <span className="px-s-brief">
                  资源来自第三方网盘，打开前请核对域名与标题
                </span>
                <ChevronDown
                  className="px-chev"
                  size={16}
                  strokeWidth={1.9}
                  aria-hidden="true"
                />
              </summary>
              <div className="px-safety-body">
                <span>
                  · 资源由第三方网盘提供，打开前请核对域名、标题与更新时间。
                </span>
                <span>
                  · 不要在陌生页面输入账号密码，也不要运行来源不明的程序。
                </span>
                <span>
                  ·
                  如果链接失效、内容不符或涉嫌侵权，请通过「联系我们」反馈具体地址。
                </span>
              </div>
            </details>

            <div className="px-actions">
              {diskList.map((item, index) => {
                const meta = getDiskMeta(item.diskType);
                return (
                  <ClientLink
                    key={item.id}
                    diskName={meta.full}
                    id={item.id}
                    title={resource.title}
                    categoryKey={resource.categoryKey}
                    url={item.url}
                    externalUrl={item.externalUrl}
                    className={
                      index === 0
                        ? "px-btn px-btn-primary px-btn-lg"
                        : "px-btn px-btn-secondary px-btn-lg"
                    }
                  >
                    <ArrowUpRight
                      size={18}
                      strokeWidth={1.9}
                      aria-hidden="true"
                    />
                    获取{meta.full}链接
                  </ClientLink>
                );
              })}

              {diskList.length === 0 && resource.url && (
                <ClientLink
                  id={resource.id}
                  title={resource.title}
                  categoryKey={resource.categoryKey}
                  url={resource.url}
                  externalUrl=""
                  diskName={primaryFullName}
                  className="px-btn-primary px-btn-lg"
                >
                  <ArrowUpRight size={18} />
                  获取{primaryFullName}链接
                </ClientLink>
              )}
              <ClickboardButton text={resource.title} />
              <Link
                href={mailHref}
                className="px-btn px-btn-ghost px-btn-lg"
                title="反馈失效"
              >
                <MessageSquare size={17} strokeWidth={1.7} aria-hidden="true" />
                反馈失效
              </Link>
            </div>

            <p className="px-action-hint">
              跳转前会再次确认目标域名，盘小子不存储任何文件。
            </p>
          </div>
        </div>

        {relatedResources.length > 0 && (
          <section className="px-related" aria-labelledby="relatedTitle">
            <div className="px-sec-head">
              <span className="px-sec-no">同</span>
              <h2 id="relatedTitle" style={{ fontSize: 22 }}>
                同类推荐
              </h2>
              <Link
                className="px-more"
                href={
                  category
                    ? `/resource?category=${encodeURIComponent(category.key)}`
                    : "/resource"
                }
              >
                更多<i>→</i>
              </Link>
            </div>
            <div className="px-poster-grid px-related-grid">
              {relatedResources.slice(0, 4).map((item, index) => (
                <PosterCard
                  key={item.id}
                  resource={item}
                  categoryName={
                    categories.find((c) => c.key === item.categoryKey)?.name
                  }
                  no={String(index + 1).padStart(2, "0")}
                />
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}
