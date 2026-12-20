// Simplified Chinese (zh-Hans) catalog for pi.docs.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/docs";

export const catalog = {
	namespace: "pi.docs",
	locale: "zh-Hans",
	messages: {
		kindTitle: "文档",
		toolsNote: "Agent 可阅读 Pi Roam 及各插件的文档，以了解 Pi Roam 的工作原理及如何构建插件。",
		toolsHidden: "已在此处禁用：此处及其下方的 Agent 将不会获得文档工具。",
		toolList: "列出文档",
		toolRead: "阅读文档",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
