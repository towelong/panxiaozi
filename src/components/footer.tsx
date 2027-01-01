import Link from "next/link";
import { Logo } from "./logo";

const siteName = process.env.SITE_NAME || "盘小子";

const exploreLinks = [
  { label: "首页", href: "/" },
  { label: "资源列表", href: "/resource" },
  { label: "搜索指南", href: "/#guide" },
  { label: "关于与收录说明", href: "/#about" },
];

const diskLinks = [
  { label: "夸克网盘", href: "https://pan.quark.cn" },
  { label: "百度网盘", href: "https://pan.baidu.com" },
  { label: "阿里云盘", href: "https://www.alipan.com" },
  { label: "迅雷网盘", href: "https://pan.xunlei.com" },
];

export function Footer() {
  return (
    <footer className="px-footer">
      <div className="px-wrap">
        <div className="px-footer-grid">
          <div className="px-footer-brand">
            <Link href="/" className="px-brand" aria-label="盘小子 首页">
              <Logo size={42} />
              <span className="px-brand-txt">
                <b>盘小子</b>
                <small>PAN XIAO ZI</small>
              </span>
            </Link>
            <div className="px-footer-tag">
              把散落的资源，
              <br />
              编成能翻的目录。
            </div>
            <p>
              第三方网盘公开分享信息的聚合检索。不存储、上传或分发任何文件，请在访问前核对来源、更新时间与链接域名。
            </p>
          </div>

          <div className="px-footer-col">
            <h4>探索</h4>
            {exploreLinks.map((item) => (
              <Link key={item.href} href={item.href} title={item.label}>
                {item.label}
              </Link>
            ))}
          </div>

          <div className="px-footer-col">
            <h4>收录网盘</h4>
            {diskLinks.map((item) => (
              <a
                key={item.href}
                href={item.href}
                title={item.label}
                target="_blank"
                rel="noopener noreferrer"
              >
                {item.label}
              </a>
            ))}
          </div>

          <div className="px-footer-col">
            <h4>联系</h4>
            <Link href="/contact" title="联系我们">
              联系我们
            </Link>
            <a href="mailto:i@xiaozi.cc?subject=%E5%8F%8D%E9%A6%88%E5%A4%B1%E6%95%88%E5%86%85%E5%AE%B9">
              反馈失效内容
            </a>
            <Link href="/contact#wechat">微信公众号</Link>
            <a href="mailto:i@xiaozi.cc">i@xiaozi.cc</a>
          </div>
        </div>

        <div className="px-footer-bottom">
          <span>
            © {new Date().getFullYear()} {siteName}
          </span>
          <span>仅索引第三方公开分享 · 不存储任何文件</span>
        </div>
      </div>
    </footer>
  );
}
