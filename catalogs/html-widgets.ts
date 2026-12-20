// Simplified Chinese (zh-Hans) catalog for pi.html-widgets.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/html-widgets";

export const catalog = {
	namespace: "pi.html-widgets",
	locale: "zh-Hans",
	messages: {
		kindTitle: "小组件",
		view: "小组件",
		tickRead: "阅读",
		tickWrite: "写入",
		tickSource: "查看源码",
		frameTitle: "小组件",
		version: (version: number) => `版本 ${version}`,
		newest: "最新",
		goToNewest: "前往最新版",
		errors: (count: number) => `${count} 个错误`,
		makeHtml: "HTML",
		makeMissing: "请粘贴小组件的 HTML。",
		noVersion: "找不到该版本的小组件。",
		noSignIn: "打开小组件需要先登录。",
		editNotFound: "小组件中未找到要替换的文本。",
		editNotUnique: "小组件中多次出现要替换的文本。",
		editEmpty: "这些更改会导致小组件内容为空。",
		tooLarge: "小组件大小将超过 2 MiB。",
		stateRefused: "小组件的状态变更无效。",
		stateTooLarge: "小组件状态大小将超过 1 MiB。",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
