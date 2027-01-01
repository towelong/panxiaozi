import type { CSSProperties } from "react";

export type CoverVariant = "card" | "sm" | "detail";

/** 印刷专色：无封面资源按标题散列取色，保持手工书封的稳定观感 */
const COVER_TONES = [
  "#1F5B54",
  "#8E3B33",
  "#3B4658",
  "#9A3B2A",
  "#1F5F8B",
  "#2B3F76",
  "#2E5A47",
  "#4B3566",
  "#8F6418",
  "#1B4FB8",
  "#6E3A1F",
  "#B0761E",
  "#2C62D6",
  "#2E5637",
  "#5A3A6B",
  "#7A2E2E",
];

export interface DiskMeta {
  color: string;
  mono: string;
  full: string;
  domain: string;
}

export const DISK_SOURCES: Record<string, DiskMeta> = {
  夸克: {
    color: "#2B6BF3",
    mono: "夸",
    full: "夸克网盘",
    domain: "pan.quark.cn",
  },
  百度: {
    color: "#2A34D6",
    mono: "百",
    full: "百度网盘",
    domain: "pan.baidu.com",
  },
  阿里云盘: {
    color: "#E05A1E",
    mono: "阿",
    full: "阿里云盘",
    domain: "www.aliyundrive.com",
  },
  阿里: {
    color: "#E05A1E",
    mono: "阿",
    full: "阿里云盘",
    domain: "www.aliyundrive.com",
  },
  迅雷: {
    color: "#1E86E8",
    mono: "迅",
    full: "迅雷网盘",
    domain: "pan.xunlei.com",
  },
  UC: {
    color: "#F07C1F",
    mono: "U",
    full: "UC网盘",
    domain: "drive.uc.cn",
  },
};

export function getDiskMeta(diskType?: string | null): DiskMeta {
  if (!diskType) {
    return { color: "#4B4337", mono: "盘", full: "网盘资源", domain: "" };
  }
  const found = DISK_SOURCES[diskType];
  if (found) return found;
  return {
    color: "#4B4337",
    mono: [...diskType][0] ?? "盘",
    full: diskType.endsWith("网盘") ? diskType : `${diskType}网盘`,
    domain: "",
  };
}

function hashText(text: string) {
  let hash = 0;
  for (let i = 0; i < text.length; i += 1) {
    hash = (hash * 31 + text.charCodeAt(i)) >>> 0;
  }
  return hash;
}

export function coverTone(title: string, key?: string | null) {
  return COVER_TONES[hashText(`${key ?? ""}:${title}`) % COVER_TONES.length];
}

/** 去掉年份、季数等括号信息，得到适合排进书封的短标题 */
export function coverTitle(title: string, max = 12) {
  const cleaned = title
    .replace(/[（(【[][^）)】\]]*[）)】\]]/g, " ")
    .replace(/[《》]/g, "")
    .replace(
      /\s+(?:全\s*\d+\s*集|(?:4K|8K|1080P|720P)\b|电影\s+1080P|电子书\s+EPUB|豆瓣\s*\d).*$/i,
      "",
    )
    .replace(/\s+/g, " ")
    .trim();
  const chars = [...(cleaned || title)];
  if (chars.length <= max) return chars.join("");
  return `${chars.slice(0, max).join("")}…`;
}

interface ResourceCoverProps {
  title: string;

  /** 参与取色的分类键，保证同分类封面成组协调 */
  toneKey?: string | null;
  /** 书封底部小字，如「电视剧 · 夸克」 */
  meta?: string;
  /** 书封左上角编号，如 01 */
  no?: string;
  variant?: CoverVariant;
}

export function ResourceCover({
  title,
  toneKey,
  meta,
  no,
  variant = "card",
}: ResourceCoverProps) {
  const tone =
    variant === "card" && no
      ? ([
          "#1F5B54",
          "#8F6418",
          "#1B4FB8",
          "#6E3A1F",
          "#9A3B2A",
          "#39434E",
          "#2F5E7A",
          "#B0761E",
          "#2C62D6",
          "#2E5637",
        ][Number(no) - 1] ?? coverTone(title, toneKey))
      : coverTone(title, toneKey);
  const className =
    variant === "card" ? "px-cover" : `px-cover px-cover--${variant}`;

  return (
    <div className={className} style={{ "--c": tone } as CSSProperties}>
      <div className="px-cover-block">
        <span className="px-cover-no">{no || "—"}</span>
        <span className="px-cover-t">{coverTitle(title)}</span>
      </div>
      <div className="px-cover-foot">
        <span className="px-cf-top" />
        <span className="px-cover-meta">{meta || ""}</span>
      </div>
    </div>
  );
}

export function SourceStamp({
  diskType,
  showName = true,
}: {
  diskType?: string | null;
  showName?: boolean;
}) {
  const meta = getDiskMeta(diskType);
  return (
    <span className="px-src">
      <i style={{ "--sc": meta.color } as CSSProperties}>{meta.mono}</i>
      {showName ? meta.full : null}
    </span>
  );
}
