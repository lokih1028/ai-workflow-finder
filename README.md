# AI Workflow Finder & Prompt Generator (`ai-workflow-finder`)

> 中英双语、零外部 CDN、开箱即用的交互式《AI 工作流匹配器 & 提示词生成器》。  
> Bilingual, zero-CDN, GitHub Pages ready interactive AI workflow matcher and prompt generator for faceless voiceover & motion-graphics creators.

## Features / 核心特性

- **Zero External CDN / 零外部依赖**：纯原生 HTML + CSS + JavaScript，不依赖任何第三方 CDN 或框架，国内外均可毫秒级秒开，离线双击 `index.html` 即可运行。
- **Bilingual Switch / 中英双语切换**：一键切换中文 / English，自动记住用户语言与主题偏好。
- **Smart Workflow Matcher / 智能工作流匹配器**：覆盖 **微信公众号 / 微信视频号 / 小红书 / 抖音 / YouTube / X** 六大平台，按内容目标、制作形式、预算自动计算匹配度，输出零成本工具栈与执行步骤。
- **Structured Prompt Generator / 结构化提示词生成器**：内置 6 大平台提示词模板（含可直接导入浏览器动画录制台的 `Storyboard JSON` 模板），支持实时预览、一键复制、导出 `.md`、本地收藏夹管理。
- **Config-Driven / 高度可配置**：所有品牌名、引流链接、工作流卡片均集中在 [`config.js`](./config.js)，修改一个文件即可变成你自己的引流工具页。

## Quick Start / 本地运行

无需安装任何依赖，直接用浏览器打开 `index.html`，或运行本地静态服务器：

```bash
python3 -m http.server 8000
# 访问 http://localhost:8000
```

## Deploy to GitHub Pages / 开启 GitHub Pages 免费托管

1. 打开本仓库的 **Settings** → 左侧栏 **Pages**。
2. 在 **Build and deployment** → **Source** 选择 **Deploy from a branch**。
3. **Branch** 选择 `main`，目录选择 `/ (root)`，点击 **Save**。
4. 等待约 1 分钟，刷新页面即可看到公开访问地址：`https://<你的用户名>.github.io/ai-workflow-finder/`。

> 仓库已包含 `.nojekyll` 文件，确保静态资源原样发布，不会触发 Jekyll 编译干扰。

## Customization / 自定义配置

编辑 [`config.js`](./config.js)：
- `brand`：修改中英文标题、副标题与页脚说明。
- `ctaLinks`：替换为你自己的公众号引导页、小红书主页、YouTube 频道或免费资料链接。
- `workflows`：增删或调整各平台的工具链与执行步骤。

## License

MIT
