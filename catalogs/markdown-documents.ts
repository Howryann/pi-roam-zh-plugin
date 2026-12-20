// Simplified Chinese (zh-Hans) catalog for pi.markdown-documents.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/markdown-documents";

export const catalog = {
	namespace: "pi.markdown-documents",
	locale: "zh-Hans",
	messages: {
		kindTitle: "文档",
		tickRead: "阅读",
		tickWrite: "写入",
		view: "文档",
		edit: "编辑",
		done: "完成",
		source: "Markdown",
		empty: "此文档为空。",
		unsaved: "这些评论无法保存在本机上。",
		comment: "评论",
		commentLabel: "你的评论",
		add: "添加",
		cancel: "取消",
		comments: (count: number) => `${count} 条待发送的评论`,
		deleted: "对应文本已被删除。",
		send: "发送",
		clear: "清空全部",
		remove: "移除",
		tooLarge: "文档大小将超过 2 MiB。",
		noSession: "评论会发送给文档所属会话的 Agent：此文档不属于任何会话。",
		mayNotSend: "你无权向此会话的 Agent 发送消息。",
		tooLong: "这些评论合并后过长，无法一次发送：请少选几条。",
		cannotAdd: "目前无法添加此评论：待发送的评论已发生变化。请先发送或清空。",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
