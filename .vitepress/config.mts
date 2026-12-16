import { withMermaid } from "vitepress-plugin-mermaid";

function resolveBase() {
	const configuredBase = process.env.VITE_BASE;
	if (!configuredBase) return "/";

	const base = configuredBase.trim();
	if (!base || base === "/") return "/";

	return `/${base.replace(/^\/+|\/+$/g, "")}/`;
}

const base = resolveBase();

// https://vitepress.dev/reference/site-config
export default withMermaid({
	base,
	title: "Alfred's whk notes",
	description: "An retired OIer",
	lang: "zh-CN",
	head: [
		[
			"link",
			{ rel: "icon", href: `${base}favicon.ico`, sizes: "16x16 32x32 48x48" },
		],
		[
			"link",
			{ rel: "icon", type: "image/svg+xml", href: `${base}favicon.svg` },
		],
		[
			"link",
			{
				rel: "apple-touch-icon",
				sizes: "180x180",
				href: `${base}apple-touch-icon.png`,
			},
		],
	],
	themeConfig: {
		// https://vitepress.dev/reference/default-theme-config
		logo: { src: "/favicon.svg", alt: "文化课笔记" },
		nav: [
			{ text: "主页", link: "/" },
			{ text: "化学", link: "/chemistry" },
			{
				text: "生物",
				link: "/biology/必修一/第 1 章 走进生物学/第 2 节 实验探究是学习生物学的重要途径",
			},
		],

		outline: "deep",

		sidebar: {
			"/chemistry/": [chemistrySidebar()],
			"/biology/": [biologySidebar()],
		},

		search: {
			provider: "local",
			options: {
				translations: {
					button: {
						buttonText: "搜索笔记",
						buttonAriaLabel: "搜索笔记",
					},
					modal: {
						displayDetails: "显示详细列表",
						resetButtonTitle: "清除搜索",
						backButtonTitle: "关闭搜索",
						noResultsText: "未找到相关笔记",
						footer: {
							selectText: "选择",
							selectKeyAriaLabel: "回车键",
							navigateText: "切换",
							navigateUpKeyAriaLabel: "向上方向键",
							navigateDownKeyAriaLabel: "向下方向键",
							closeText: "关闭",
							closeKeyAriaLabel: "Esc 键",
						},
					},
				},
				miniSearch: {
					options: {
						// 此函数会序列化到浏览器，分词器需在函数内创建。
						tokenize(text: string) {
							return Array.from(
								new Intl.Segmenter("zh-CN", {
									granularity: "word",
								}).segment(text),
							)
								.filter(({ isWordLike }) => isWordLike)
								.map(({ segment }) => segment);
						},
					},
				},
			},
		},

		footer: {
			message: "Released under the CC-BY-NC-4.0 License.",
			copyright: "Copyright © 2026-present Alfred Bao",
		},

		socialLinks: [
			{ icon: "github", link: "https://github.com/a1fredbao/whk-notes" },
		],

		lastUpdated: {
			text: "上次更新于",
			formatOptions: {
				dateStyle: "full",
				timeStyle: "medium",
			},
		},

		editLink: {
			pattern: "https://github.com/a1fredbao/whk-notes/edit/main/:path",
			text: "在 Github 上编辑此页面",
		},

		externalLinkIcon: true,
	},
	markdown: {
		math: true,
	},
	sitemap: {
		hostname: "https://whk.alfredbao.cn",
	},
});

function chemistrySidebar() {
	return {
		text: "化学",
		link: "/chemistry/",
		items: [
			{
				text: "化学基本原理",
				link: "/chemistry/basic-principles/",
				items: [
					{
						text: "原子结构基础",
						link: "/chemistry/basic-principles/atom-structure",
					},
					{
						text: "核外电子排布与离子",
						link: "/chemistry/basic-principles/electron-configuration-and-ions",
					},
					{
						text: "化学键与晶体",
						link: "/chemistry/basic-principles/chemical-bonds-and-crystals",
					},
					{
						text: "电解质与分散系",
						link: "/chemistry/basic-principles/electrolytes-and-dispersion-systems",
					},
					{
						text: "化学计量",
						link: "/chemistry/basic-principles/stoichiometry",
					},
					{
						text: "离子反应与简单的平衡移动",
						link: "/chemistry/basic-principles/ionic-reactions-and-equilibrium-shifts",
					},
					{
						text: "氧化还原",
						link: "/chemistry/basic-principles/redox-reactions",
					},
				],
			},
			{
				text: "元素化学",
				link: "/chemistry/elemental/",
				items: [
					{
						text: "氯气与次氯酸",
						link: "/chemistry/elemental/1-Cl2-and-HClO",
					},
				],
			},
			{
				text: "结构化学",
				link: "/chemistry/structural/",
			},
		],
	};
}

function biologySidebar() {
	return {
		text: "生物",
		items: [
			{
				text: "必修一·分子与细胞",
				items: [
					{
						text: "第 1 章 走进生物学",
						items: [
							{
								text: "第 1 节 生物学是与人类生活密切相关的自然科学（存目）",
							},
							{
								text: "第 2 节 实验探究是学习生物学的重要途径",
								link: "/biology/必修一/第 1 章 走进生物学/第 2 节 实验探究是学习生物学的重要途径",
							},
							{
								text: "第 3 节 细胞是生物体结构的基本单位",
								link: "/biology/必修一/第 1 章 走进生物学/第 3 节 细胞是生物体结构的基本单位",
							},
						],
					},
					{
						text: "第 4 章 细胞的代谢",
						items: [
							{
								text: "第 4 节 叶绿体将光能转化并存储在糖分子中",
								link: "/biology/必修一/第 4 章 细胞的代谢/第 4 节 叶绿体将光能转化并存储在糖分子中",
							},
						],
					},
				],
			},
		],
	};
}
