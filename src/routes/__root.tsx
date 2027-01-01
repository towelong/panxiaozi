import { TanStackDevtools } from "@tanstack/react-devtools";
import { createRootRoute, HeadContent, Scripts } from "@tanstack/react-router";
import { TanStackRouterDevtoolsPanel } from "@tanstack/react-router-devtools";
import { env } from "#/env";
import { Layout } from "#/px/components/layout";
import { NotFound } from "#/px/components/not-found";
import { StatusBarTheme } from "#/px/components/status-bar-theme";
import { ThemeProvider } from "#/px/shims/next-themes";
import pxCss from "../px/px.css?url";
import appCss from "../styles.css?url";

// 与 main 的 next-themes（attribute=class, storageKey=pxz-theme,
// defaultTheme=light, enableSystem=false）保持一致的初始化脚本。
const THEME_INIT_SCRIPT = `(function(){try{var t=localStorage.getItem('pxz-theme');if(t!=='light'&&t!=='dark')t='light';var r=document.documentElement;r.classList.remove('light','dark');r.classList.add(t);r.style.colorScheme=t;}catch(e){}})();`;
const DEFAULT_TITLE = "盘小子 - 网盘资源搜索与发现";
const DEFAULT_DESCRIPTION =
	"盘小子提供夸克网盘、百度网盘等公开分享资源的聚合检索，展示资源分类、更新时间和网盘来源，帮助用户更快核对并找到所需内容。";

export const Route = createRootRoute({
	head: () => ({
		meta: [
			{
				charSet: "utf-8",
			},
			{
				name: "viewport",
				content: "width=device-width, initial-scale=1",
			},
			{
				name: "description",
				content: DEFAULT_DESCRIPTION,
			},
			{ name: "author", content: "盘小子" },
			{ name: "theme-color", content: "#F3EDE0" },
			{ name: "format-detection", content: "telephone=no" },
			{ name: "referrer", content: "strict-origin-when-cross-origin" },
			{
				property: "og:title",
				content: DEFAULT_TITLE,
			},
			{
				property: "og:description",
				content: DEFAULT_DESCRIPTION,
			},
			{ property: "og:type", content: "website" },
			{ property: "og:locale", content: "zh_CN" },
			{ property: "og:site_name", content: "盘小子" },
			{ property: "og:url", content: "https://pan.xiaozi.cc" },
			{ property: "og:image", content: "https://pan.xiaozi.cc/og.png" },
			{ name: "twitter:card", content: "summary_large_image" },
			{ name: "twitter:site", content: "https://pan.xiaozi.cc" },
			{ name: "twitter:creator", content: "@towelong" },
			{
				name: "twitter:title",
				content: DEFAULT_TITLE,
			},
			{
				name: "twitter:description",
				content: DEFAULT_DESCRIPTION,
			},
			{ name: "twitter:image", content: "https://pan.xiaozi.cc/og.png" },
		],
		links: [
			{
				rel: "stylesheet",
				href: appCss,
			},
			{
				rel: "stylesheet",
				href: pxCss,
			},
			{ rel: "icon", href: "/favicon.ico" },
			{ rel: "apple-touch-icon", href: "/icons/icon-192x192.png" },
			{ rel: "manifest", href: "/manifest.json" },
			{
				rel: "alternate",
				type: "text/plain",
				href: "/llms.txt",
				title: "盘小子 LLM 站点说明",
			},
		],
		scripts: [
			{
				children: `(function(c,l,a,r,i,t,y){
        c[a]=c[a]||function(){(c[a].q=c[a].q||[]).push(arguments)};
        t=l.createElement(r);t.async=1;t.src="https://www.clarity.ms/tag/"+i;
        y=l.getElementsByTagName(r)[0];y.parentNode.insertBefore(t,y);
    })(window, document, "clarity", "script", "um9zi4nqme");`,
				type: "text/javascript",
			},
		],
	}),
	notFoundComponent: NotFound,
	shellComponent: RootDocument,
});

function RootDocument({ children }: { children: React.ReactNode }) {
	return (
		<html lang="zh" suppressHydrationWarning>
			<head>
				{/** biome-ignore lint/security/noDangerouslySetInnerHtml: We control this script */}
				<script dangerouslySetInnerHTML={{ __html: THEME_INIT_SCRIPT }} />
				{env.VITE_UMAMI_API && env.VITE_UMAMI_ID && (
					<script
						defer
						src={env.VITE_UMAMI_API}
						data-website-id={env.VITE_UMAMI_ID}
					/>
				)}
				<script
					defer
					src="https://vibeloft.ai/telemetry/v1.js"
					data-vl-product-id="8e4f9a88-4518-43ef-ad1f-0efc9f241e40"
					data-vl-auth-key="vl_web.U19OcpoyNdfIZK01M7-OAD59a7-xWWPluo96C1sdx0w"
				/>
				<HeadContent />
			</head>
			<body>
				<ThemeProvider>
					<StatusBarTheme />
					<Layout>{children}</Layout>
				</ThemeProvider>
				{import.meta.env.DEV ? (
					<TanStackDevtools
						config={{
							position: "bottom-right",
						}}
						plugins={[
							{
								name: "Tanstack Router",
								render: <TanStackRouterDevtoolsPanel />,
							},
						]}
					/>
				) : null}
				<Scripts />
			</body>
		</html>
	);
}
