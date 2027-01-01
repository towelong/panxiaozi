import Link from "next/link";
import { LOGO_SRC } from "@/components/logo";

export default function NotFound() {
  return (
    <div className="px-wrap">
      <div className="px-notfound">
        {/* biome-ignore lint/performance/noImgElement: 空态站标 */}
        <img src={LOGO_SRC} alt="" width={96} height={97} />
        <span className="px-nf-code">404 · NOT FOUND</span>
        <h1>这一页没有收录</h1>
        <p>抱歉，您访问的页面不存在，或者已经被移出了目录。</p>
        <Link href="/" className="px-btn px-btn-primary px-btn-lg">
          回到首页
        </Link>
      </div>
    </div>
  );
}
