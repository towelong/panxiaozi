import Link from "next/link";
import SearchForm from "./search-form";
import { LOGO_SRC } from "./logo";
import { getCategoryList } from "@/lib/db/queries/category";
import { getHotResource, getResourceCount } from "@/lib/db/queries/resource";

export async function Hero() {
  const [hotResources, count, categories] = await Promise.all([
    getHotResource(),
    getResourceCount(),
    getCategoryList(),
  ]);

  const siteName = process.env.SITE_NAME || "盘小子";
  const visibleHot = hotResources.slice(0, 8);
  const categoryCount = categories.filter((item) => item.key !== "all").length;
  const formattedCount = Number(count).toLocaleString("en-US");

  return (
    <section className="px-hero">
      <div className="px-wrap">
        <div className="px-hero-grid">
          <div>
            <div className="px-kicker">
              网盘资源索引 · 已收录 {formattedCount} 条
            </div>
            <h1>
              搜一下，
              <br />
              翻到<em>那一页</em>。
            </h1>
            <p className="px-hero-sub">
              {siteName}
              把夸克、百度、阿里云盘和迅雷里公开分享的资源，编成一本随时能翻的目录。搜标题、看简介、核对来源，再决定打开哪一条。
            </p>

            <SearchForm path="/resource" />

            {visibleHot.length > 0 && (
              <div className="px-hot">
                <span className="px-hot-k">本周热搜</span>
                {visibleHot.map((item, index) => (
                  <Link
                    key={item}
                    href={`/resource?q=${encodeURIComponent(item)}`}
                    title={item}
                  >
                    <i>{String(index + 1).padStart(2, "0")}</i>
                    {item}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <aside className="px-hero-card" aria-label="盘小子 馆藏卡">
            <div className="px-hc-top">
              <span>馆藏卡 · No.0001</span>
              <span>INDEX</span>
            </div>
            <div className="px-hc-logo">
              {/* biome-ignore lint/performance/noImgElement: 馆藏卡中的透明底站标 */}
              <img
                src={LOGO_SRC}
                alt="盘小子 形象：蓝色卷发的卡通小男孩"
                width={176}
                height={178}
              />
            </div>
            <div className="px-hc-name">
              <b>盘小子</b>
              <span>目录管理员</span>
            </div>
            <div className="px-hc-stats">
              <div>
                <b>{formattedCount}</b>
                <span>条收录索引</span>
              </div>
              <div>
                <b>{categoryCount}</b>
                <span>个资源门类</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
