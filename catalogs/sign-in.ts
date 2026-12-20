// Simplified Chinese (zh-Hans) catalog for pi.sign-in.

import { formatTime, type MessagesOf, type Translation } from "@earendil-works/p4/v1";
import type { messages } from "@earendil-works/p4/v1/sign-in";

/** When a device link stops working: its hour and minute. */
const UNTIL: Intl.DateTimeFormatOptions = { hour: "numeric", minute: "2-digit" };

export const catalog = {
	namespace: "pi.sign-in",
	locale: "zh-Hans",
	messages: {
		owner: "所有者链接",
		invite: "邀请链接",
		link: "登录链接",
		signingIn: "正在登录…",
		linkUsed: "此链接已使用或已过期。",
		stillSignedIn: (name: string) => `你已登录为 ${name}。`,
		nextTime: (address: string) => `下次请通过 ${address} 打开 Pi：此浏览器会保持登录状态。`,
		continueToPi: "继续前往 Pi",
		yourName: "你的名字",
		yourNameHint: "这里其他人看到的名称。",
		join: "加入",
		refusedInvalid: "此链接已使用或不是有效的邀请链接。",
		refusedExpired: "此链接已过期。请向发送者索取新的链接。",
		refusedGone: "此链接指向的位置已不存在。",
		refusedInviter: "创建此链接的人已无权邀请他人加入此处。请向那里的其他成员索取新的链接。",
		refusedGroupGone: "此链接对应的分组已不存在。请向发送者索取新的链接。",
		linkFailed: "出错了。请刷新页面重试。",
		ownerNotSignedOut: "不能在此处将所有者退出登录。",
		noAccess: (owner: string) => `你无权访问此 Pi。请让 ${owner} 与你共享。`,
		relayedSignInFailed: "无法登录到此 Pi。请刷新重试。",
		signInAnotherDevice: "在其他设备上登录",
		deviceLinkHint: "一次性链接可将另一个浏览器或设备登录为你的账号。在目标设备上打开该链接，或扫描二维码。",
		deviceLinkHere: "一次性链接仅能在本机上将另一个浏览器登录为你的账号：此 Pi 尚未配置其他设备可访问的主机名。",
		newDeviceLink: "生成新链接",
		deviceLinkOpen: (until: number) =>
			`请在 ${formatTime(until, UNTIL)} 前在另一台设备上打开此链接。链接仅可使用一次；生成新链接会使其失效。`,
		deviceLinkLabel: "登录链接",
		deviceLinkQr: "登录链接二维码",
		deviceLinkOpenHere: (until: number) =>
			`请在 ${formatTime(until, UNTIL)} 前在本机的另一个浏览器中打开此链接。链接仅可使用一次；生成新链接会使其失效。`,
		deviceLinkExpired: "链接已过期。请生成新链接。",
		copy: "复制",
		linkNoAddress:
			"登录链接需要此 Pi 自身的地址，而当前页面是通过中继访问的。请为此 Pi 配置公网地址，或在运行 Pi 的本机上生成链接。",
	} satisfies Partial<MessagesOf<typeof messages>>,
} satisfies Translation;
