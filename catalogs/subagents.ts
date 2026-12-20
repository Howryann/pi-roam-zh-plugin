// Simplified Chinese (zh-Hans) catalog for pi.subagents.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/subagents";

export const catalog = {
	namespace: "pi.subagents",
	locale: "zh-Hans",
	messages: {
		kindTitle: "子 Agent",
		hiddenLine: "已在此处禁用：此处及其下方的 Agent 不会启动子 Agent（已发送的消息仍会送达）。",
		tickRead: "查看已开启的开关",
		tickUse: "启动子 Agent 并向其发送消息",
		tickEdit: "开启或关闭开关",
		toolsNote: "Agent 可启动辅助 Agent 处理部分工作，向其发送消息并接收回报。",
		switchLabel: "子 Agent",
		listTitle: "子 Agent",
		runningCount: (count: number) => `${count} 个运行中`,
		failedCount: (count: number) => `${count} 个失败`,
		summaryLabel: (title: string, counts: string) => `${title}：${counts}`,
		closeList: "关闭子 Agent 列表",
		filter: "按名称筛选",
		groupFailed: "失败",
		groupRunning: "运行中",
		groupDone: "已完成",
		archiveDone: "全部归档",
		archived: "已归档",
		noArchived: "没有已归档的子 Agent",
		forked: "从主对话分叉",
		working: "工作中",
		elapsed: (seconds: number) =>
			seconds < 60
				? `${seconds}秒`
				: seconds < 3600
					? `${Math.floor(seconds / 60)}分${String(seconds % 60).padStart(2, "0")}秒`
					: `${Math.floor(seconds / 3600)}小时${String(Math.floor(seconds / 60) % 60).padStart(2, "0")}分`,
		archiveOne: (name: string) => `归档 ${name}`,
		tabTitle: "子 Agent",
		restoreOne: (name: string) => `恢复 ${name}`,
		unavailable: "不可用",
		openSubagent: "打开子 Agent…",
		spawned: "已启动子 Agent",
		spawning: "正在启动子 Agent",
		itemStarted: "已启动",
		calls: (count: number) => `${count} 次子 Agent 调用`,
		messaged: "已发送消息给",
		asked: "已询问",
		updated: "已更新",
		stoppedAgent: "已停止",
		archivedAgent: "已归档",
		called: "子 Agent 调用",
		listed: "已列出子 Agent",
		openAgent: (name: string) => `打开 ${name} 的对话记录`,
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
