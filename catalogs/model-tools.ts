// Simplified Chinese (zh-Hans) catalog for pi.model-tools.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/model-tools";

export const catalog = {
	namespace: "pi.model-tools",
	locale: "zh-Hans",
	messages: {
		kindTitle: "模型工具",
		hiddenLine: "已在此处禁用：此处及其下方的 Agent 将不会获得模型工具。",
		tickRead: "查看已启用的工具",
		tickUse: "使用已启用的工具",
		tickEdit: "开启或关闭工具",
		toolsNote: "Agent 可使用你的模型提供方提供的模型生成图片，以及对文本和图片进行分类。",
		toolClassifiers: "分类",
		toolClassifiersLine: "使用分类模型回答关于文本和图片的问题。",
		toolImages: "生成图片",
		toolImagesLine: "将图片模型生成的图片写入会话所在的机器。",
		cardClassifying: "正在分类",
		cardClassified: "已分类",
		cardGenerating: "正在生成图片",
		cardGenerated: "已生成图片",
		itemGenerated: "已生成",
		cardListing: "正在列出模型",
		cardListed: "已列出模型",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
