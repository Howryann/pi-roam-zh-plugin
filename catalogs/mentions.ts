// Simplified Chinese (zh-Hans) catalog for pi.mentions.

import type { MessagesOf, Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/mentions";

export const catalog = {
	namespace: "pi.mentions",
	locale: "zh-Hans",
	messages: {
		peopleAndAgents: "人员与 Agent",
		thingsHere: "此处的对象",
		thingFrom: (kind: string, place: string) => `${kind} · 来自 ${place}`,
		partyPerson: "人员",
		partyAgent: "Agent",
		mentionedPerson: (name: string) => `${name} · 人员`,
		mentionedAgent: (name: string) => `${name} · Agent`,
		workspaces: "工作区",
		workspaceMention: "工作区",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
