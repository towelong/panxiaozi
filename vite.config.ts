import { existsSync, mkdirSync, readdirSync, statSync } from "node:fs";
import { join, resolve } from "node:path";
import tailwindcss from "@tailwindcss/vite";
import { devtools } from "@tanstack/devtools-vite";
import { tanstackStart } from "@tanstack/react-start/plugin/vite";
import viteReact from "@vitejs/plugin-react";
import { nitro } from "nitro/vite";
import { defineConfig, type Plugin, type ResolvedConfig } from "vite";
import { VitePWA } from "vite-plugin-pwa";
import tsconfigPaths from "vite-tsconfig-paths";

/**
 * Nitro 的 copyPublicAssets 对 public 下每个 glob 项直接调用 fs.promises.cp，
 * 不创建目标父目录且并行执行；嵌套目录（icons/、branding/、logos/）会触发 ENOENT。
 * 在 nitro:prepare 清空并重建 .output/public 之后预建同名目录：
 * 目录项会被 existsSync(dst) 跳过，文件项则有就绪的父目录。
 */
function precreatePublicDirs(): Plugin {
	let root = process.cwd();
	let publicDir = "";
	return {
		name: "pxz:precreate-public-dirs",
		apply: "build",
		configResolved(config: ResolvedConfig) {
			root = config.root;
			publicDir = config.publicDir || resolve(root, "public");
		},
		buildApp: {
			order: "pre",
			async handler() {
				const outPublic = resolve(root, ".output/public");
				const walk = (dir: string, rel = "") => {
					mkdirSync(join(outPublic, rel), { recursive: true });
					for (const entry of readdirSync(dir)) {
						const full = join(dir, entry);
						if (statSync(full).isDirectory()) walk(full, join(rel, entry));
					}
				};
				if (existsSync(publicDir)) walk(publicDir);
			},
		},
	};
}

const config = defineConfig({
	plugins: [
		devtools(),
		nitro({
			preset: "node-server",
			rollupConfig: { external: [/^@sentry\//] },
		}),
		tsconfigPaths({ projects: ["./tsconfig.json"] }),
		tailwindcss(),
		tanstackStart(),
		viteReact(),
		precreatePublicDirs(),
		VitePWA({
			outDir: ".output/public",
			registerType: "autoUpdate",
			includeAssets: ["favicon.ico", "robots.txt"],
			manifest: {
				name: "盘小子 - 网盘资源搜索与发现",
				short_name: "盘小子",
				description:
					"聚合检索第三方网盘公开分享信息，查看资源分类、更新时间和网盘来源。",
				start_url: "/",
				display: "standalone",
				background_color: "#ffffff",
				theme_color: "#ffffff",
				icons: [
					{
						src: "/favicon.ico",
						sizes: "64x64 32x32 24x24 16x16",
						type: "image/x-icon",
					},
				],
				lang: "zh-CN",
				dir: "ltr",
				categories: ["productivity", "utilities", "search"],
			},
		}),
	],
	build: {
		rollupOptions: {
			external: ["VitePWA"],
		},
	},
});

export default config;
