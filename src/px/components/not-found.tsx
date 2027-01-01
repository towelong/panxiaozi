import { LOGO_SRC } from "#/px/components/logo";
import Link from "#/px/shims/next-link";

/** 与 main 的 app/not-found.tsx 保持一致的 404 版面，供 SSR 直接渲染 */
export function NotFound() {
	return (
		<div className="px-wrap">
			<div className="px-notfound">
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
