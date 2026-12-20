# 简体中文

为 [Pi Roam](https://github.com/earendil-works/pi) 的全部内置插件提供简体中文（`zh-Hans`）界面翻译。Simplified Chinese (`zh-Hans`) UI translation plugin for Pi Roam (`@earendil-works/p4`) — 40 built-in namespaces (3,292 keys) + 43 plugin manifests, 100% coverage.

[![npm version](https://img.shields.io/npm/v/pi-roam-zh-plugin)](https://www.npmjs.com/package/pi-roam-zh-plugin)
[![npm downloads](https://img.shields.io/npm/dm/pi-roam-zh-plugin)](https://www.npmjs.com/package/pi-roam-zh-plugin)
[![license](https://img.shields.io/github/license/Howryann/pi-roam-zh-plugin)](https://github.com/Howryann/pi-roam-zh-plugin/blob/main/LICENSE)

## 快速安装

```sh
pi-roam plugin install npm:pi-roam-zh-plugin
```

或从 GitHub 安装：

```sh
pi-roam plugin install git:https://github.com/Howryann/pi-roam-zh-plugin.git
```

也可以在 Pi Roam 的 **Plugins** 页面点击 **Add plugin**，填入 `npm:pi-roam-zh-plugin` 或本仓库地址。

## 效果预览

| 主界面 | 偏好设置与语言选择 |
| :---: | :---: |
| <img src="https://raw.githubusercontent.com/Howryann/pi-roam-zh-plugin/main/docs/screenshots/start-screen.jpg" alt="Pi Roam 简体中文主界面" width="320" /> | <img src="https://raw.githubusercontent.com/Howryann/pi-roam-zh-plugin/main/docs/screenshots/language-settings.jpg" alt="Pi Roam 简体中文语言设置" width="320" /> |

## 切换语言

安装完成后，前往 **Your settings** -> **Preferences** -> **Language and region** -> **Language**：
- 选择 **简体中文** 强制使用简体中文；
- 或保持 **Browser language（浏览器语言）**，当浏览器语言为 `zh-CN` / `zh-Hans` / `zh-SG` / `zh` 时会自动匹配并实时生效。

## 包含内容

- **全量内置界面文案**（`Translations`，locale `zh-Hans`）：覆盖全部 40 个内置命名空间（3,292 条消息），不修改任何原英文目录。
- **内置插件名称与说明**（`PluginTexts`）：覆盖全部 43 个内置插件在 Plugins 页面中的中文标题与说明。
- **零侵入热加载**：基于 Pi Roam 官方翻译插件机制实现，不修改 Pi 源码，升级 Pi 后继续生效。

## 说明与边界

- **仅翻译页面界面**：发送给 Agent 的系统提示词、工具描述、日志与错误码保持英文不变，不影响模型效果与 Token 消耗。
- **未登录页面保持英文**：由 Pi Roam base 层直接渲染。
- **内置默认对象名**：Pi Roam 初始化写入数据库的默认 seed 对象（如 `Backup`、`This device`、`Coding tools` 等）由 Pi Roam 直接展示数据库保存的 `name`，翻译插件无法覆盖；可在设置页面手动重命名。
- **第三方插件**：第三方插件各自携带自己的翻译，不在此插件覆盖范围内。

## 本地开发与校验

```sh
git clone https://github.com/Howryann/pi-roam-zh-plugin.git
pi-roam plugin install ./pi-roam-zh-plugin
```

## License

[MIT](LICENSE)
