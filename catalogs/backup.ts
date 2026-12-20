// Simplified Chinese (zh-Hans) catalog for pi.backup.

import { formatTime, type MessagesOf, type Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/backup";

/** How a time shows (a state's start, a backup's last one): one options object, so one formatter per language. */
const WHEN: Intl.DateTimeFormatOptions = { dateStyle: "medium", timeStyle: "short" };

/** How the time of day shows, today and yesterday. */
const CLOCK: Intl.DateTimeFormatOptions = { timeStyle: "short" };

export const catalog = {
	namespace: "pi.backup",
	locale: "zh-Hans",
	messages: {
		kindTitle: "备份",
		tickManage: "管理",
		enabled: "备份此 Pi",
		enabledSoon: "即将推出：暂无法开启备份。",
		where: "备份位置",
		saveRecoveryKey: "请妥善保存恢复密钥，恢复登录状态时需要用到它。",
		newPlace: "更换文件夹或机器会创建新的备份：所有会话都会完整上传至新位置。",
		chooseTarget: "选择",
		otherTarget: (type: string) => `类型为 ${type} 的目标`,
		clear: "清除",
		serverStore: "此 Pi 自身的数据",
		notYet: "尚未备份",
		sessions: "会话",
		synced: "已备份",
		retrying: "正在重试",
		paused: "已暂停",
		stopped: "已停止",
		uploading: "正在上传",
		retryingWhy: (error: string) => `正在重试：${error}`,
		pausedOff: "已暂停：备份已关闭",
		pausedNoTarget: "已暂停：未选择位置",
		stoppedWhy: (error: string) => `已停止：${error}`,
		since: (at: number) => `自 ${formatTime(at, WHEN)} 起`,
		more: "更多会话",
		aSession: "一个会话",
		noSession: "此会话已不存在。",
		targetSuperseded: "已保存更新的备份位置选择。",
		policyWaitsForTarget: "等待有效的备份目标。",
		policyNameOrganization: "请指定组织：配置文件中的 Radius 目标必须指明所属账户。",
		policyMachineByKey: '请通过键名指定文件夹所在的机器：{ "thing": "<kind>:<key>" }。',
		policyTargetFailed: "无法打开该目标。",
		folder: "文件夹",
		radius: "你的 Radius 账户",
		useRadius: "备份到你的 Radius 账户",
		restoreWhy: "从备份恢复 Pi",
		restoreFolder: "文件夹",
		restoreOnMachine: "备份文件夹位于此 Pi 的某台机器上。如果它位于你之前跳过的机器上，请先添加该机器。",
		restoreOnlyThisDevice: "当前仅连接了本机。如果备份位于另一台电脑上，请先通过“添加机器”将其添加。",
		restoreMachineReady: "就绪",
		restoreMachineUnavailable: "不可用",
		restoreAddMachine: "添加机器",
		restoreWhose: "恢复哪个备份？",
		restoreNone: "该位置没有 Pi 备份。",
		restoreDetails: (at: number | null, days: number, sessions: number) =>
			`${
				at === null
					? "上次备份时间未知"
					: days <= 0
						? `上次备份：今天 ${formatTime(at, CLOCK)}`
						: days === 1
							? `上次备份：昨天 ${formatTime(at, CLOCK)}`
							: `上次备份：${formatTime(at, WHEN)}`
			} · ${sessions} 个会话`,
		restoreUnnamed: "一个 Pi",
		restoreKey: "恢复密钥",
		restoreKeyNote: "可选：输入旧 Pi 的恢复密钥可保留原有登录状态；不填则需逐一重新登录。",
		restoreKeyShow: "显示",
		restoreKeyHide: "隐藏",
		restoreKeyWrong: "该密钥无法解锁此备份的登录信息。未做任何更改：此 Pi 仍为全新状态。",
		restoreBack: "返回",
		restoreDone: "正在恢复你的 Pi… 准备就绪后页面将自动重新加载。",
		radiusSignedOut: "此 Pi 当前未登录 Radius。",
		radiusOtherOrganization: "此 Pi 当前登录的 Radius 组织与备份所在的组织不同。",
		noTargetType: (type: string) => `此处没有类型为 ${type} 的备份目标。`,
		badTargetSettings: (reason: string) => `这些设置不适用于该备份目标：${reason}`,
		machineUnavailable: "此文件夹所在的机器当前无法连接。",
		folderMissing: (path: string) => `文件夹 ${path} 当前不存在（磁盘或网络共享未连接？）。`,
		notAFolder: (path: string) => `${path} 不是文件夹。`,
		noAccess: (path: string) => `Pi 无权写入 ${path}。`,
		notAbsolute: (path: string) => `${path} 不是完整路径：请从机器文件系统的根目录开始填写。`,
		insidePiData: "备份不能存放在 Pi 自身的数据文件夹内。",
		noTarget: "请先选择备份位置。",
		notNewPi: "此 Pi 不是全新状态：恢复操作会覆盖其中的现有数据。",
		noBackupThere: (device: string) => `此处没有 ${device} 的备份。`,
		restoring: "已有恢复操作正在进行中。",
		uploadFailed: "上传失败。",
		stoppedDiverged: "另一个 Pi 先行继续了此会话：备份中的历史记录与当前会话不一致。",
		stoppedBehind: "此会话丢失了备份中已保存的更改。",
		stoppedRefused: "备份目标拒绝了上传。",
		invalidTarget: "在更改备份目标之前，当前目标无法使用。",
		catchUpFailed: "此会话已连续 7 天未能备份。打开该会话可重新尝试。",
		restoreCancelled: "恢复已取消。未做任何更改：此 Pi 仍为全新状态。",
		restoreFailed: "恢复失败。未做任何更改：此 Pi 仍为全新状态。",
		restoreStaged: "恢复已完成：Pi 即将重启并载入恢复的数据。",
		restoreReloaded: "恢复已停止：备份插件被重新加载。未做任何更改：此 Pi 仍为全新状态。",
		restoreStuck:
			"恢复在标记已恢复的 Pi 之后失败，且无法移除该标记。Pi 当前不接受任何更改，下次启动时可能会进入已恢复的 Pi 状态。",
		restorePulling: (done: number, total: number) =>
			total === 0 ? "正在恢复你的 Pi…" : `正在恢复你的 Pi… 已恢复 ${done} / ${total} 个会话`,
		restoreElsewhere: "恢复期间在其他地方所做的更改不会被保留。",
		restoreCancel: "取消",
		notSupervised:
			"恢复完成后无法自动重启此 Pi：它当前在前台运行（pi-roam server）。请先使用 pi-roam start 启动，然后再执行恢复。",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
