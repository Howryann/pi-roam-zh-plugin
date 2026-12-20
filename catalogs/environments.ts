// Simplified Chinese (zh-Hans) catalog for pi.environments.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/environments";

export const catalog = {
	namespace: "pi.environments",
	locale: "zh-Hans",
	messages: {
		tickRead: "查看",
		tickUse: "使用",
		tickWork: "在此工作",
		machines: "机器",
		thisDevice: "本机",
		notHere: "此机器在此处不可用。",
		noUse: "你无权在此处使用此机器。",
		noWork: "Agent 不可在此处使用此机器工作。",
		machinesLine: "此处的会话可以使用的机器。",
		folderUnreachable: "当前无法连接该机器，因此无法检查文件夹。",
		folderMissing: (path: string) => `此机器上不存在文件夹 ${path}。`,
		notAFolder: (path: string) => `${path} 是文件，不是文件夹。`,
		folderUnreadable: (path: string, why: string) => `无法读取文件夹 ${path}：${why}`,
		scratchUnmade: (path: string, why: string) => `无法创建临时文件夹 ${path}：${why}`,
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
