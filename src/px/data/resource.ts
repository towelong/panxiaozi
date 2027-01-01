const items = [
	{
		pinyin: "smqg",
		title: "生命奇观2（2026）4K 纪录片【更03集】",
		categoryKey: "cat12",
		diskType: "夸克",
		date: "2026-12-26",
		desc: "跟随镜头深入中国最后的荒野，记录雪豹、藏羚与高原植被在四季更替中的生存图景。全片以四季为轴，呈现高原生命在极端环境中的韧性与联结。",
	},
	{
		pinyin: "nvren",
		title: "《女人的资本全集》改变女人一生命运的十二大资本",
		categoryKey: "cat12",
		diskType: "夸克",
		date: "2026-12-25",
		desc: "女人的底气，从来不只靠外表。《女人的资本全集》讲改变女人一生命运的十二大资本，从形象、智慧到财富和人脉都有解读，适合想提升自己、活得更底气的女性慢慢读。",
	},
	{
		pinyin: "jide",
		title: "请记得我 生命共创影集（2026）【4K.HDR.60fps】【更06集】",
		categoryKey: "cat4",
		diskType: "夸克",
		date: "2026-12-25",
		desc: "该作品以当事人真实心愿为载体，记录吴克群走进 6 位重疾患者的家庭，并搭建一个表达爱与消解遗憾的时空结界。",
	},
	{
		pinyin: "tree",
		title: "生命树 全40集（2026）",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-24",
		desc: "以三江源生态保护为背景的现实题材剧集，讲述两代护林人守护高原「生命树」的故事，取景海拔 4000 米以上。",
	},
	{
		pinyin: "island",
		title: "生命中的岛屿（2025）电影 1080P",
		categoryKey: "cat1",
		diskType: "百度",
		date: "2026-12-20",
		desc: "一座即将整体迁徙的海岛，三代人的告别与重逢。影片以克制的镜头语言记录渔村最后一个春天。",
	},
	{
		pinyin: "origin",
		title: "生命的起源：给孩子的自然课（全12讲）",
		categoryKey: "cat6",
		diskType: "阿里云盘",
		date: "2026-12-18",
		desc: "面向 8–14 岁孩子的通识课程，从细胞到生态系统，建立对生命科学的完整认知，含 12 讲视频与配套学习手册。",
	},
	{
		pinyin: "rebuild",
		title: "生命的重建（修订版）电子书 EPUB+PDF",
		categoryKey: "cat2",
		diskType: "夸克",
		date: "2026-12-12",
		desc: "心理疗愈经典，帮助读者识别限制性信念，重建内在秩序与自我价值。",
	},
	{
		pinyin: "lifeline",
		title: "生命线（2026）悬疑短剧 全24集",
		categoryKey: "cat5",
		diskType: "夸克",
		date: "2026-12-10",
		desc: "一通来自十年后的电话，让刑警林夏重新调查一桩已经结案的失踪案。每集 12 分钟，共 24 集。",
	},
	{
		pinyin: "heyi",
		title: "何以中国",
		categoryKey: "cat12",
		diskType: "夸克",
		date: "2026-12-22",
		desc: "以考古遗址与文物为线索，讲述「中国」何以形成。八集纪录片跨越数千年，从良渚、二里头到殷墟与三星堆。",
	},
	{
		pinyin: "jiuhu",
		title: "中国救护",
		categoryKey: "cat12",
		diskType: "夸克",
		date: "2026-12-21",
		desc: "跟拍 120 急救中心的一年，记录急救医生、调度员与患者家庭在生死时速中的真实瞬间。",
	},
	{
		pinyin: "tangchao",
		title: "唐朝诡事录之西行",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-19",
		desc: "大唐景云年间，苏无名与卢凌风一路西行，接连破解长安至西域沿途发生的诡案。",
	},
	{
		pinyin: "zhanhuo",
		title: "战火熔炉",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-16",
		desc: "抗美援朝题材剧集，讲述一群年轻坦克兵在战火中成长的故事。",
	},
	{
		pinyin: "guxiang",
		title: "故乡，别来无恙",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-15",
		desc: "四个在北上广打拼的女孩先后回到成都，重新面对事业、亲情与友情的现实议题。",
	},
	{
		pinyin: "rizhi",
		title: "日光之城",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-14",
		desc: "拉萨八廓街的日常群像，讲述藏族青年在传统与现代之间寻找生活方向的故事。",
	},
	{
		pinyin: "mixiaoquan",
		title: "米小圈上学记",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-12",
		desc: "改编自同名儿童文学，围绕小学生米小圈的校园与家庭日常展开。",
	},
	{
		pinyin: "fengqi",
		title: "风起陇西",
		categoryKey: "cat0",
		diskType: "夸克",
		date: "2026-12-11",
		desc: "三国谍战剧，讲述蜀汉与曹魏之间情报暗线的博弈。",
	},
].map((r, i) => ({
	...r,
	id: i + 1,
	updatedAt: new Date(`${r.date}T12:00:00`),
	url: "https://pan.quark.cn/",
	diskList: [] as {
		id: number;
		diskType: string;
		url: string;
		externalUrl: string;
	}[],
	cover: "",
	hotNum: 0,
	isShowHome: 1,
}));
const order = [
	"smqg",
	"heyi",
	"jiuhu",
	"tangchao",
	"tree",
	"zhanhuo",
	"guxiang",
	"rizhi",
	"mixiaoquan",
	"fengqi",
];
export function getHomeResource() {
	return [...items].sort(
		(a, b) =>
			(order.includes(a.pinyin) ? order.indexOf(a.pinyin) : 99) -
			(order.includes(b.pinyin) ? order.indexOf(b.pinyin) : 99),
	);
}
export function getResourceCountByCategory(): Record<string, number> {
	return {
		cat0: 38420,
		cat1: 31760,
		cat2: 19884,
		cat3: 11360,
		cat4: 8950,
		cat5: 8220,
		cat6: 6540,
		cat7: 4870,
		cat8: 4120,
		cat9: 3760,
		cat10: 2480,
		cat11: 1926,
		cat12: 5870,
	};
}
export function getResourceCount() {
	return 148160;
}
export function getHotResource() {
	return [
		"美顺与长生",
		"明日乐园",
		"心诉",
		"隐瞒之事",
		"家在澳门",
		"广州风云",
		"新聊斋",
		"此刻的生活",
		"何以中国",
		"唐朝诡事录",
	];
}
export function getResourcePageList(
	page = 1,
	size = 10,
	q = "",
	category = "",
	sort = "",
) {
	const a = (sort === "hot" ? getHomeResource() : items).filter(
		(r) =>
			(!category || r.categoryKey === category) &&
			(!q || (r.title + r.desc).includes(q)),
	);
	if (sort === "date") a.sort((a, b) => b.date.localeCompare(a.date));
	return { list: a.slice((page - 1) * size, page * size), total: a.length };
}
export function getResourceByPinyin(s: string) {
	return items.find((x) => x.pinyin === s);
}
/** sitemap 分页取资源，接口与 v2 的数据库查询层保持一致 */
export function getResourceRange(start: number, end: number) {
	return items.slice(start, end);
}
/** 按磁盘记录 id 查已缓存的链接，供 /api/resource-disk/update 使用 */
export function getResourceDiskUrl(id: number) {
	for (const r of items) {
		const disk = r.diskList.find((d) => d.id === id);
		if (disk?.url) return disk.url;
		if (r.id === id && r.url) return r.url;
	}
	return "";
}
export function getRelatedResources(_t: string, _c: string, id: number) {
	return getHomeResource().filter(
		(x) =>
			x.id !== id && ["heyi", "jiuhu", "tangchao", "rizhi"].includes(x.pinyin),
	);
}
