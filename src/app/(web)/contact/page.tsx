import { WechatQRModal } from "@/components/wechat-qr-modal";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: `联系我们 - ${process.env.SITE_NAME}`,
  description: `${process.env.SITE_NAME}致力于打造一站式网盘资源搜索平台。我们仅提供搜索服务，不存储、上传或分发任何网盘内容。`,
};

export default function ContactPage() {
  const siteName = process.env.SITE_NAME || "盘小子";

  return (
    <div className="px-wrap px-subpage">
      <div className="px-page-head">
        <h1 className="px-page-title">联系我们</h1>
        <span className="px-page-meta">反馈 · 纠错 · 侵权处理</span>
      </div>

      <div className="px-contact-grid">
        <div className="px-prose">
          <p>
            <strong>{siteName}</strong>
            致力于打造一站式网盘资源搜索平台。我们仅提供搜索服务，不存储、上传或分发任何网盘内容。
          </p>
          <p>所有资源均来自第三方网盘，请用户自行判断资源的真实性与安全性。</p>
          <p>本站秉承非营利原则运营，完全免费使用。</p>
          <p>
            如发现任何侵权内容，请发送邮件至{" "}
            <a href="mailto:i@xiaozi.cc">i@xiaozi.cc</a>，我们将及时处理。
          </p>
          <p>
            链接失效、内容不符或希望补充收录，也欢迎通过邮件或微信公众号留言，附上具体地址以便核查。
          </p>
        </div>

        <aside id="wechat" className="px-contact-card">
          <span className="px-cc-label">WECHAT · 公众号</span>
          <WechatQRModal
            src="/wechat.jpg"
            alt="小付说工具"
            className="h-auto w-full"
          />
          <p>
            微信扫码关注「小付同学的开发日常」，后台私信片名或书名，免费帮找资源。
          </p>
        </aside>
      </div>
    </div>
  );
}
