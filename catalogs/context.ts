// Simplified Chinese (zh-Hans) catalog for pi.context.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/context";

export const catalog = {
	namespace: "pi.context",
	locale: "zh-Hans",
	messages: {
		kindTitle: "上下文工具",
		hiddenLine: "已在此处禁用：此处及其下方的 Agent 将不会获得上下文工具。",
		tickRead: "查看已启用的上下文工具",
		tickUse: "使用已启用的上下文工具",
		tickEdit: "开启或关闭上下文工具并修改其配置",
		toolsNote: "Agent 可以搜索和阅读其自身对话中更早的消息，即使在上下文压缩或交接之后也是如此。",
		toolSearch: "搜索更早的消息",
		toolRead: "阅读更早的消息",
		toolHandoff: "交接到新上下文",
		toolHandoffLine: "仅在用户主动要求时使用。",
		searchLimit: "默认搜索条数上限",
		searchLimitLine: "Agent 可在每次搜索时请求不同的条数上限。",
		hits: (count: number) => `${count} 条结果`,
		cardSearched: "已搜索对话历史",
		cardSearching: "正在搜索对话历史",
		cardRead: "已阅读对话历史",
		cardReading: "正在阅读对话历史",
		cardHandoff: "上下文交接",
		cardHandingOff: "正在交接上下文",
		cardHandoffTimes: (count: number) => (count === 1 ? "上下文交接" : `${count} 次上下文交接`),
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
