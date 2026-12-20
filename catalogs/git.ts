// Simplified Chinese (zh-Hans) catalog for pi.git.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/git";

export const catalog = {
	namespace: "pi.git",
	locale: "zh-Hans",
	messages: {
		failed: (words: string) => `Git 执行失败：${words}`,
		badRevision: "此范围已不再属于仓库的修订历史：请刷新。",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
