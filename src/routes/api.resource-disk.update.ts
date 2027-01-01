import { createFileRoute } from "@tanstack/react-router";
import { env } from "#/env";
import { getCategoryList } from "#/px/data/category";
import { getResourceDiskUrl } from "#/px/data/resource";

const json = (data: unknown, status = 200) =>
	new Response(JSON.stringify(data), {
		status,
		headers: { "Content-Type": "application/json; charset=utf-8" },
	});

interface UpdatePayload {
	id?: number;
	title?: string;
	categoryKey?: string;
	externalUrl?: string;
}

/** 对齐 main 的 Hono /api/resource-disk/update：先取缓存链接，再按需转存 */
export const Route = createFileRoute("/api/resource-disk/update")({
	server: {
		handlers: {
			GET: async () => json({ message: "仅支持 POST" }, 405),
			POST: async ({ request }) => {
				let payload: UpdatePayload;
				try {
					payload = await request.json();
				} catch {
					return json({ message: "请求体不是合法 JSON" }, 400);
				}
				const { id, title, categoryKey = "", externalUrl = "" } = payload;
				if (typeof id !== "number" || !title) {
					return json({ message: "参数错误" }, 400);
				}

				const cached = getResourceDiskUrl(id);
				if (cached) return json({ message: "获取成功", url: cached });

				const category = getCategoryList().find((c) => c.key === categoryKey);
				try {
					const response = await fetch(`${env.QUARK_API}/transfer`, {
						method: "POST",
						headers: { "Content-Type": "application/json" },
						body: JSON.stringify({
							share_url: externalUrl,
							save_path: `/${category?.name ?? "未分类"}`,
							gen_passcode: false,
							expire_days: 1,
						}),
					});
					if (!response.ok) return json({ message: "转存失败" }, 502);
					const data = (await response.json()) as { share_url?: string };
					if (!data.share_url) return json({ message: "转存失败" }, 502);
					return json({ message: "获取成功", url: data.share_url });
				} catch {
					return json({ message: "转存失败" }, 502);
				}
			},
		},
	},
});
