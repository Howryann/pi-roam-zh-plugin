// Simplified Chinese (zh-Hans) catalog for pi.public-address.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/public-address";

export const catalog = {
	namespace: "pi.public-address",
	locale: "zh-Hans",
	messages: {
		kindTitle: "公网地址",
		tickRead: "查看",
		tickEdit: "编辑",
		help: "此 Pi 除 localhost 之外响应的主机名：即由反向代理或隧道转发到此处的主机名。",
		hosts: "主机名",
		none: "暂无。",
		add: "添加",
		current: "当前页面",
		change: (host: string) => `更改 ${host}`,
		remove: (host: string) => `移除 ${host}`,
		removeTitle: (host: string) => `移除 ${host}？`,
		removeText: "此后发往该主机名的请求将被拒绝。",
		removeHere:
			"当前页面正在使用该主机名：一旦移除，页面将立即停止工作。请通过 localhost 或其他主机名打开 Pi 以继续使用。",
		removeAct: "移除",
		editTitle: "更改主机名",
		editText: "此后发往旧主机名的请求将被拒绝。",
		editHere: "当前页面正在使用该主机名：更改后页面将立即停止工作。请使用新主机名打开 Pi 以继续使用。",
		hostName: "主机名",
		save: "保存",
		others: (hosts: string) => `其他插件允许：${hosts}。`,
		onlyLocal: "发往其他主机名的请求将被拒绝；localhost 始终可用。",
		notHost: "不是有效的主机名：仅支持字母、数字、点号和连字符，可在冒号后附带端口（如 example.com:8443）。",
		already: "已在列表中。",
		tooMany: "最多支持 32 个主机名。",
		signInElsewhere: "从其他设备登录",
		offerHost: "在此添加反向代理或隧道转发到该 Pi 的主机名后，其他设备即可通过该主机名访问此 Pi。",
		offerOpen: "添加主机名",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
