// The built-in plugins' titles and descriptions in Simplified Chinese (zh-Hans), by plugin name.

import type { PluginTextsEntry } from "@earendil-works/p4/v1/web";

/** Every built-in plugin's Simplified Chinese title and description. */
export const pluginTexts: PluginTextsEntry = {
	locale: "zh-Hans",
	plugins: {
		"pi.auth": {
			title: "登录方式",
			description: "与外部服务的登录流程：登录尝试及其表单，以及由 Pi 自身回调接收的浏览器返回。",
		},
		"pi.backup": {
			title: "备份",
			description: "备份目标、上传与恢复，以及恢复时在已恢复的 Pi 之上保留的内容。",
		},
		"pi.canvas": {
			title: "画板",
			description: "人员与 Agent 实时共同绘制的共享画板，支持显示所有人的光标。",
		},
		"pi.chrome": {
			title: "页面框架",
			description: "页面整体框架：应用切换器与磁贴、插件页面、个人设置、外观和语言。",
		},
		"pi.coding": {
			title: "编程",
			description: "编程应用及其工作区类型：项目和会话。",
		},
		"pi.commands": {
			title: "命令与快捷键",
			description: "命令、命令面板和键盘快捷键，并附带个人快捷键编辑器。",
		},
		"pi.context": {
			title: "上下文工具",
			description: "供 Agent 操作自身上下文的工具：搜索和读取对话中的历史消息，以及交接到新的上下文。",
		},
		"pi.control": {
			title: "插件",
			description: "供所有者查看的插件视图：面向人员和 Agent 提供插件状态、应用和重启。",
		},
		"pi.debug": {
			title: "会话信息",
			description:
				"会话信息：用于调试会话的视图，包含会话的对话、解析后的提示词与工具、每次运行的追踪、Durable 任务与文档，以及存储位置。",
		},
		"pi.docs": {
			title: "文档",
			description: "向每个 Agent 介绍 Pi 和 Pi Roam，并允许其阅读 Pi Roam 及各个插件的文档。",
		},
		"pi.environments": {
			title: "机器",
			description: "机器接口、本机与机器规则、机器连接，以及从机器发出的 HTTP 请求。",
		},
		"pi.files": {
			title: "文件",
			description: "在会话中访问机器上的文件：浏览、预览、下载、上传，以及输入框附件。",
		},
		"pi.git": {
			title: "Git",
			description: "用于版本控制评审的 Git 仓库支持：分支自默认分支分叉以来的提交、未提交的变更及其差异。",
		},
		"pi.harness": {
			title: "Agent 运行框架",
			description: "会话 Worker 上的 Agent 运行时：各类型的工具与组件，以及 Agent 的对象操作工具。",
		},
		"pi.home": {
			title: "主页",
			description:
				"主页应用：Pi Roam 简介、新 Pi 的首次运行引导（在全局对象旁选择模型提供方），以及日常主页（应用、全局对象、模型）。",
		},
		"pi.host-bridge": {
			title: "桌面应用桥接",
			description: "页面侧与桌面应用及 Radius 外壳通信的通道。",
		},
		"pi.html-widgets": {
			title: "HTML 小组件",
			description: "由 Agent 编写的 HTML 小组件，保留每个版本，并各自展示在独立的沙箱框架中。",
		},
		"pi.layout": {
			title: "面板布局",
			description: "页面的面板网格：分屏、标签胶囊和面板移动。",
		},
		"pi.markdown-documents": {
			title: "Markdown 文档",
			description: "由 Agent 和人员共同编写的 Markdown 文档，保留每个版本，支持向会话的 Agent 发送评论。",
		},
		"pi.mcp": {
			title: "MCP 服务器",
			description: "Pi 连接的 Model Context Protocol 服务器、对应的登录与工具，以及 mcp.json 中定义的服务器。",
		},
		"pi.mentions": {
			title: "提及",
			description: "输入框中的提及功能：通过 @ 提及人员、Agent 及其他类型，并在发送时为 Agent 展开。",
		},
		"pi.model-tools": {
			title: "模型工具",
			description: "通过模型提供方提供的模型，为 Agent 提供图像生成与分类工具。",
		},
		"pi.onboarding": {
			title: "搭建你的 Pi",
			description:
				"面向所有者的真实 Pi 引导之旅：了解全局对象、会话及其 Agent、它生成的内容，以及在手机上使用 Pi。可从主页或编程的新建会话中点击“带我逛逛”打开。",
		},
		"pi.ports": {
			title: "端口转发",
			description: "端口转发：通过独立地址（私密或公开）访问机器指定端口上运行的程序。",
		},
		"pi.preferences": {
			title: "偏好设置",
			description: "带版本记录的个人偏好值、对应控件，以及各插件添加到个人设置中的分区。",
		},
		"pi.prompt": {
			title: "提示词",
			description: "进入 Agent 提示词的内容：指令、AGENTS.md 文件、技能和提示词模板。",
		},
		"pi.providers": {
			title: "模型提供方",
			description: "模型提供方接口及其类型，以及登录凭据的来源。",
		},
		"pi.public-address": {
			title: "公网地址",
			description: "此 Pi 除 localhost 外响应的主机名，例如反向代理或隧道转发过来的域名。",
		},
		"pi.radius": {
			title: "Radius",
			description: "Pi 与 Radius 的登录集成：使用其模型、MCP 服务器、机器以及通过 Radius 进行远程访问。",
		},
		"pi.runner": {
			title: "会话运行器",
			description: "将每个会话的 Worker 作为独立进程运行。",
		},
		"pi.search": {
			title: "会话搜索",
			description: "基于保存在 Pi 数据旁的索引，搜索各会话的对话记录。",
		},
		"pi.secrets": {
			title: "密钥",
			description: "加密值、恢复密钥，以及在文件、macOS Keychain 和插件密钥库之间迁移。",
		},
		"pi.sessions": {
			title: "会话",
			description: "会话工作区类型及其 Agent。",
		},
		"pi.shell-env": {
			title: "Shell 环境",
			description: "服务器所在机器上登录 Shell 的环境变量，随其启动文件变化而同步更新。",
		},
		"pi.sign-in": {
			title: "登录",
			description: "令牌登录、所有者登录链接以及邀请页面。",
		},
		"pi.ssh": {
			title: "SSH 主机",
			description: "将 SSH 主机作为机器使用：连接管理、密钥以及所有者的 SSH 别名。",
		},
		"pi.subagents": {
			title: "子 Agent",
			description: "会话中的 Agent 启动的子 Agent、它们在对话记录中的卡片，以及切换查看子 Agent。",
		},
		"pi.terminals": {
			title: "终端",
			description: "会话中的终端，由机器上的守护进程保持运行，并提供 Agent 的终端工具。",
		},
		"pi.things": {
			title: "工作区",
			description: "对象层相关页面：设置、共享，添加、邀请、管理与移动对话框，以及人员和分组。",
		},
		"pi.tools": {
			title: "编程工具",
			description: "编程工具 read、write、edit 和 bash，以及它们在对话记录中的卡片。",
		},
		"pi.transcript": {
			title: "对话记录",
			description: "对话记录与输入框，包括其中的按钮、自动补全和附件。",
		},
		"pi.translations-de": {
			title: "德语",
			description: "内置插件的德语翻译。",
		},
		"pi.vcs": {
			title: "版本控制",
			description:
				"以评审形式查看会话变更：从基准分支到工作副本的提交栈、差异对比，以及人员与 Agent 之间的评论。后端（Git）由其他插件提供。",
		},
	},
};
