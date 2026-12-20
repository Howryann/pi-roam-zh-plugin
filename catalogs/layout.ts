// Simplified Chinese (zh-Hans) catalog for pi.layout.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/web/layout";

export const catalog = {
	namespace: "pi.layout",
	locale: "zh-Hans",
	messages: {
		resize: "调整大小",
		close: (pane: string) => `关闭 ${pane}`,
		closeTab: "关闭",
		closeOthers: "关闭其他",
		closeRight: "关闭右侧标签页",
		closeAll: "全部关闭",
		openTabs: (count: number) => `标签页 · ${count}`,
		unseen: "新",
		tabs: "标签页",
		groupMenu: "标签页操作",
		focusLeft: "聚焦左侧面板",
		focusRight: "聚焦右侧面板",
		focusUp: "聚焦上方面板",
		focusDown: "聚焦下方面板",
		moveLeft: "向左移动面板",
		moveRight: "向右移动面板",
		moveUp: "向上移动面板",
		moveDown: "向下移动面板",
		splitRight: "向右拆分面板",
		splitDown: "向下拆分面板",
		closePane: "关闭面板",
		zoomPane: "最大化面板",
		previousTab: "上一个标签页",
		nextTab: "下一个标签页",
		goToTab: "切换到标签页…",
		selectAll: "全选",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
