# 简体中文

为 [Pi Roam](https://github.com/earendil-works/pi) 的全部内置插件提供简体中文（`zh-Hans`）界面翻译。

Simplified Chinese (`zh-Hans`) UI translation plugin for Pi Roam (`@earendil-works/p4`).

## 包含内容

- **全量内置界面文案**（`Translations`，locale `zh-Hans`）：覆盖全部 40 个内置命名空间（3,292 条消息），不修改原英文目录。
- **内置插件名称与说明**（`PluginTexts`）：覆盖全部 43 个内置插件在 Plugins 页面中显示的中文标题与说明。
- **自动匹配浏览器语言**：内部使用 BCP 47 标准的 `zh-Hans` 标签，在语言选择器中显示为 **简体中文**，并自动匹配浏览器的 `zh-CN`、`zh-Hans`、`zh-SG`、`zh` 等简体中文设置。

## 安装

### 从 npm 安装

```sh
pi-roam plugin install npm:pi-roam-zh-plugin
```

### 从 GitHub 安装

```sh
pi-roam plugin install git:https://github.com/Howryann/pi-roam-zh-plugin.git
```

### 从本地目录安装

```sh
git clone https://github.com/Howryann/pi-roam-zh-plugin.git
pi-roam plugin install ./pi-roam-zh-plugin
```

也可以在 Pi Roam 的 **Plugins** 页面点击 **Add plugin**，填入 `npm:pi-roam-zh-plugin` 或仓库地址安装。

## 切换语言

安装完成后，前往 **Your settings** -> **Preferences** -> **Language and region** -> **Language**：
- 选择 **简体中文** 强制使用简体中文；
- 或保持 **Browser language（跟随浏览器语言）**，当浏览器语言为中文时自动生效。

## 说明与边界

- **仅翻译页面界面**：发送给 Agent 的系统提示词、工具描述、日志与错误码保持英文不变，不影响模型行为。
- **未登录页面保持英文**：由 Pi Roam base 层直接渲染。
- **内置默认对象名**：Pi Roam 初始化写入数据库的默认 seed 对象（如 `Backup`、`This device`、`Coding tools` 等）由 Pi Roam 直接展示数据库中保存的 `name`，翻译插件无法覆盖；可在设置页面手动重命名。
- **第三方插件**：第三方插件各自携带自己的翻译，不在此插件覆盖范围内。

## License

[MIT](LICENSE)
