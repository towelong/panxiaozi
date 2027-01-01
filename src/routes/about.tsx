import { createFileRoute } from "@tanstack/react-router";
import { AboutSection } from "#/px/components/about-faq";

export const Route = createFileRoute("/about")({
	head: () => ({
		meta: [
			{ title: "关于盘小子 - 盘小子" },
			{
				name: "description",
				content:
					"一个只做索引的网盘搜索工具：只索引公开分享信息、来源公开、及时更新。",
			},
		],
	}),
	component: AboutPage,
});

function AboutPage() {
	return (
		<div className="px-wrap px-subpage">
			<div className="px-page-head">
				<h1 className="px-page-title">关于盘小子</h1>
				<span className="px-page-meta">一个只做索引的网盘搜索工具</span>
			</div>
			<AboutSection />
		</div>
	);
}
