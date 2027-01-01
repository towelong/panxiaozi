import type { Category } from "#/px/lib/schema";

// 预览专用：不连接数据库，返回与原型一致的 13 个门类。
const names = [
	"电视剧",
	"电影",
	"电子书",
	"动漫",
	"综艺",
	"短剧",
	"课程",
	"音乐",
	"漫画",
	"素材",
	"动画片",
	"软件",
	"其他",
];

export function getCategoryList(): Category[] {
	return names.map((name, id) => ({
		id,
		key: `cat${id}`,
		name,
	})) as Category[];
}
