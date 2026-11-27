/**
 * AI Workflow Finder & Prompt Generator — Configuration
 * Edit this file to customize branding, links, workflows, and prompt templates.
 * Zero external dependencies. Works offline and on GitHub Pages.
 */
window.APP_CONFIG = {
  brand: {
    zh: {
      name: "AI探索者胡哥 · AI 工作流匹配器",
      subtitle: "零成本 AI 自媒体工作流匹配 & 提示词生成器",
      badge: "公众号「AI探索者胡哥」专属 · 纯配音图文/动画工具箱",
      footerNote: "公众号：AI探索者胡哥 · 100% 静态零外部 CDN · GitHub Pages 免费托管"
    },
    en: {
      name: "AI Explorer Huge · Workflow Finder",
      subtitle: "Zero-Cost AI Creator Workflow Matcher & Prompt Generator",
      badge: "By WeChat Official Account「AI探索者胡哥」· Faceless Creator Toolkit",
      footerNote: "WeChat: AI探索者胡哥 · 100% static, zero external CDN · Hosted on GitHub Pages"
    }
  },

  // Customize your creator links / lead magnets here
  ctaLinks: [
    {
      id: "github",
      label: { zh: "GitHub 开源主页", en: "GitHub Repo" },
      url: "https://github.com/lokih1028/ai-workflow-finder"
    },
    {
      id: "guide",
      label: { zh: "使用说明", en: "Docs & Setup" },
      url: "https://github.com/lokih1028/ai-workflow-finder#readme"
    }
  ],

  platforms: [
    { id: "wechat_oa", label: { zh: "微信公众号", en: "WeChat Official" }, ratio: "图文长文", aspect: "article" },
    { id: "wechat_channels", label: { zh: "微信视频号", en: "WeChat Channels" }, ratio: "9:16 竖屏", aspect: "9:16" },
    { id: "xiaohongshu", label: { zh: "小红书", en: "Xiaohongshu (RED)" }, ratio: "3:4 图文 / 9:16", aspect: "3:4" },
    { id: "douyin", label: { zh: "抖音", en: "Douyin / TikTok" }, ratio: "9:16 竖屏", aspect: "9:16" },
    { id: "youtube", label: { zh: "YouTube", en: "YouTube" }, ratio: "16:9 横屏 / Shorts", aspect: "16:9" },
    { id: "x", label: { zh: "X (Twitter)", en: "X (Twitter)" }, ratio: "Thread 推文串", aspect: "thread" }
  ],

  goals: [
    { id: "growth", label: { zh: "冷启动涨粉", en: "Audience Growth" } },
    { id: "authority", label: { zh: "干货建立信任", en: "Authority & Depth" } },
    { id: "viral", label: { zh: "热点快反爆款", en: "Viral Trend Riding" } },
    { id: "monetize", label: { zh: "工具引流变现", en: "Lead Gen & Monetization" } }
  ],

  formats: [
    { id: "voice_anim", label: { zh: "纯配音图文/动画", en: "Voiceover Motion Graphics" } },
    { id: "carousel", label: { zh: "高密度图文卡片", en: "Carousel Cards" } },
    { id: "longform", label: { zh: "深度长文 / Thread", en: "Long-form / Thread" } },
    { id: "repurpose", label: { zh: "一鱼六吃全平台", en: "1-to-6 Omnichannel" } }
  ],

  budgets: [
    { id: "zero", label: { zh: "绝对零成本 ($0)", en: "Strict $0 / Free" } },
    { id: "freemium", label: { zh: "免费为主 + 提效", en: "Freemium / Fast" } }
  ],

  workflows: [
    {
      id: "wf_omnichannel_zero",
      platforms: ["wechat_oa", "wechat_channels", "xiaohongshu", "douyin", "youtube", "x"],
      goals: ["growth", "authority", "monetize"],
      formats: ["repurpose", "voice_anim"],
      budget: "zero",
      timeEstimate: { zh: "60 分钟 / 全平台 6 份素材", en: "60 min / 6 platform assets" },
      difficulty: { zh: "入门友好", en: "Beginner Friendly" },
      cost: { zh: "$0 零成本", en: "$0 Free" },
      title: {
        zh: "一鱼六吃·纯配音自媒体零成本全链路",
        en: "1-to-6 Faceless Omnichannel Zero-Cost Pipeline"
      },
      summary: {
        zh: "用 1 份核心选题同时产出公众号长文、小红书图文、视频号/抖音竖屏动画、YouTube 横屏解说和 X Thread，无需出镜、无需付费剪辑软件。",
        en: "Turn one core topic into a WeChat article, RED carousel, 9:16 vertical motion video, 16:9 YouTube explainer, and X thread — no camera, no paid SaaS."
      },
      stack: [
        { role: { zh: "选题雷达", en: "Topic Radar" }, tool: "Python stdlib RSS/HN Radar (radar.py)" },
        { role: { zh: "脚本拆解", en: "Script & Repurpose" }, tool: "DeepSeek / ChatGPT Free + repurpose.py" },
        { role: { zh: "神经配音", en: "Neural Voiceover" }, tool: "Microsoft Edge-TTS (edge-tts)" },
        { role: { zh: "动画录制", en: "Motion Studio" }, tool: "HTML5 Canvas Animator (9:16 & 16:9)" }
      ],
      steps: {
        zh: [
          "抓取当日高热科技/AI 选题，筛选 1 个可讲透的痛点问题。",
          "先写 1 篇 1200 字结构化母稿（观点 + 案例 + 实操步骤），再拆成 6 平台格式。",
          "将口播稿喂给 Edge-TTS（推荐云希/晓晓音色）生成 MP3 与 SRT 字幕。",
          "把分镜 JSON 与配音导入浏览器动画录制台，分别录制 9:16 竖屏和 16:9 横屏纯净成片。"
        ],
        en: [
          "Collect trending AI/tech topics via RSS/API and pick one high-intent pain point.",
          "Draft one 1,200-word master brief (thesis + proof + steps), then adapt into 6 platform formats.",
          "Synthesize natural voiceover MP3 + SRT subtitles with Microsoft Edge-TTS.",
          "Load storyboard JSON + audio into the browser Canvas Animator to record clean 9:16 & 16:9 videos."
        ]
      },
      kpiTip: {
        zh: "关键杠杆：用同一套分镜 JSON 切换 9:16 与 16:9 录制，节省 70% 后期时间。",
        en: "Key lever: Reuse the exact same storyboard JSON across 9:16 and 16:9 exports to cut production time by 70%."
      },
      defaultPromptPreset: "storyboard_json"
    },
    {
      id: "wf_vertical_anim",
      platforms: ["douyin", "wechat_channels", "xiaohongshu"],
      goals: ["growth", "viral"],
      formats: ["voice_anim"],
      budget: "zero",
      timeEstimate: { zh: "25 分钟 / 条", en: "25 min / video" },
      difficulty: { zh: "极简上手", en: "Easy" },
      cost: { zh: "$0 零成本", en: "$0 Free" },
      title: {
        zh: "抖音 / 视频号 60 秒纯配音信息图动画流",
        en: "60s Vertical Faceless Motion-Graphics Flow"
      },
      summary: {
        zh: "主打高信息密度的动态大字、数据卡片、对比表格与节奏感配音，完播率高，极适合 AI 工具测评、认知干货、行业拆解赛道。",
        en: "High-retention kinetic typography, stat callouts, and before/after comparisons paired with crisp neural narration — ideal for AI tutorials & breakdowns."
      },
      stack: [
        { role: { zh: "黄金3秒脚本", en: "Hook & Script" }, tool: "DeepSeek / Kimi / Claude Free" },
        { role: { zh: "配音字幕", en: "Voice + SRT" }, tool: "Edge-TTS (zh-CN-YunxiNeural, +8% 语速)" },
        { role: { zh: "分镜动画", en: "Canvas Animation" }, tool: "Browser Storyboard Recorder (9:16)" }
      ],
      steps: {
        zh: [
          "用「反常识结论 / 痛点数据」写死前 3 秒钩子，全文控制在 220-280 字。",
          "每 5-8 秒切换一张信息卡片（标题卡 → 数据卡 → 对比卡 → 步骤卡 → CTA）。",
          "用 Edge-TTS 加速 +5% ~ +10% 导出配音，让节奏贴合短视频完播曲线。",
          "在浏览器录制台开启 9:16 模式一键导出纯净视频，发布时在评论区置顶工具链接。"
        ],
        en: [
          "Nail the first 3 seconds with a counter-intuitive stat or sharp pain point (160–200 words total).",
          "Switch visual cards every 5–8 seconds (Title -> Stat -> Compare -> Steps -> CTA).",
          "Render narration via Edge-TTS at +5% to +10% speed for tight short-form pacing.",
          "Record clean 9:16 WebM in the browser studio and pin your resource link in the comments."
        ]
      },
      kpiTip: {
        zh: "关键杠杆：前 3 秒画面必须出现大号视觉锚点（数字或对比词），提升 2 秒留存。",
        en: "Key lever: Show a bold visual anchor (big number or contrast word) within 1.5s to boost retention."
      },
      defaultPromptPreset: "short_video"
    },
    {
      id: "wf_xhs_cards",
      platforms: ["xiaohongshu"],
      goals: ["growth", "monetize", "authority"],
      formats: ["carousel"],
      budget: "zero",
      timeEstimate: { zh: "20 分钟 / 篇", en: "20 min / post" },
      difficulty: { zh: "零门槛", en: "Beginner" },
      cost: { zh: "$0 零成本", en: "$0 Free" },
      title: {
        zh: "小红书 8 图干货卡片 + 收藏引流工作流",
        en: "Xiaohongshu 8-Slide Educational Carousel Workflow"
      },
      summary: {
        zh: "通过强对比封面 + 6 张干货步骤卡 + 1 张清单总结卡，把复杂 AI 玩法做成「一眼就想收藏」的图文笔记。",
        en: "Turn complex AI workflows into save-worthy 8-slide carousels: bold hook cover + 6 actionable steps + 1 cheat-sheet summary."
      },
      stack: [
        { role: { zh: "爆款结构", en: "Outline & Copy" }, tool: "AI 提示词生成器 (小红书模板)" },
        { role: { zh: "卡片出图", en: "Card Rendering" }, tool: "本地 HTML 卡片模板 / Figma 免费版" },
        { role: { zh: "引流承接", en: "Lead Capture" }, tool: "GitHub Pages 免费工具页 (本页)" }
      ],
      steps: {
        zh: [
          "封面只放 1 句大字承诺（如：零成本！1 个人用 3 个免费工具日更 6 平台）+ 1 个视觉标签。",
          "第 2-7 页每页只讲 1 个动作，控制在 40-60 字，重点词高亮。",
          "第 8 页做成「一图保存清单」并提示评论区关键词领取工具链接。",
          "正文放精简版文字 + 6-8 个精准长尾标签，覆盖搜索流量。"
        ],
        en: [
          "Cover slide: one sharp promise headline + clean visual badge.",
          "Slides 2–7: one single step per card (40–60 words max) with highlighted key terms.",
          "Slide 8: saveable checklist + comment CTA pointing to your free GitHub Pages tool.",
          "Write a scannable caption with 6–8 long-tail search hashtags."
        ]
      },
      kpiTip: {
        zh: "关键杠杆：收藏率决定长尾搜索排名，把第 8 页做成「可直接照抄的参数表」。",
        en: "Key lever: Save rate drives search ranking — make slide 8 a copy-pasteable cheat sheet."
      },
      defaultPromptPreset: "xiaohongshu"
    },
    {
      id: "wf_wechat_deep",
      platforms: ["wechat_oa"],
      goals: ["authority", "monetize"],
      formats: ["longform"],
      budget: "zero",
      timeEstimate: { zh: "45 分钟 / 篇", en: "45 min / article" },
      difficulty: { zh: "进阶推荐", en: "Intermediate" },
      cost: { zh: "$0 零成本", en: "$0 Free" },
      title: {
        zh: "微信公众号深度图文 + 免费工具页沉淀流",
        en: "WeChat Official Deep-Dive + Free Tool Lead Magnet"
      },
      summary: {
        zh: "用「真实痛点 + 结构化拆解 + 可直接使用的在线工具」建立长期专业信任，文章结尾挂 GitHub Pages 免费小工具实现私域沉淀。",
        en: "Build lasting authority with structured deep-dives paired with a free interactive GitHub Pages utility at the end of every article."
      },
      stack: [
        { role: { zh: "素材调研", en: "Research" }, tool: "radar.py 每日选题雷达" },
        { role: { zh: "深度写作", en: "Drafting" }, tool: "Claude / DeepSeek + 风格校准提示词" },
        { role: { zh: "排版配图", en: "Formatting" }, tool: "Markdown 排版工具 + 动画录制台截图" }
      ],
      steps: {
        zh: [
          "采用 SCQA 开头（背景-冲突-问题-答案），前 300 字给出核心判断与收益。",
          "正文拆为 3-4 个小节，每节配 1 张信息图或代码/提示词框，降低阅读疲劳。",
          "文末附上可交互的免费工具页（如本工作流匹配器），把读者转化为长期回头客。",
          "将文章提炼成 1 分钟视频号口播，挂公众号文章链接实现双端互导。"
        ],
        en: [
          "Open with SCQA (Situation-Complication-Question-Answer) and deliver the thesis in 300 words.",
          "Structure into 3–4 scannable sections with visual diagrams or copy-ready prompt blocks.",
          "Embed a link to your free GitHub Pages interactive tool to convert readers into repeat visitors.",
          "Repurpose the core insight into a 60s Channels clip linked back to the article."
        ]
      },
      kpiTip: {
        zh: "关键杠杆：在文章中段与文末各给 1 个「可直接复制的提示词」，转发率提升显著。",
        en: "Key lever: Include a copy-ready prompt box mid-article and at the end to maximize shares."
      },
      defaultPromptPreset: "wechat_article"
    },
    {
      id: "wf_youtube_explainer",
      platforms: ["youtube"],
      goals: ["authority", "growth", "monetize"],
      formats: ["voice_anim", "longform"],
      budget: "zero",
      timeEstimate: { zh: "50 分钟 / 期", en: "50 min / video" },
      difficulty: { zh: "进阶推荐", en: "Intermediate" },
      cost: { zh: "$0 零成本", en: "$0 Free" },
      title: {
        zh: "YouTube 16:9 纯配音知识动画解说流",
        en: "YouTube 16:9 Faceless Visual Explainer Pipeline"
      },
      summary: {
        zh: "面向全球中文或英文观众，用 16:9 高清动态板书 + 清晰章节结构 + 微软神经配音打造长尾搜索型 YouTube 频道。",
        en: "Build an evergreen search-driven YouTube channel using 16:9 kinetic slides, clear chapter hooks, and natural Edge-TTS narration."
      },
      stack: [
        { role: { zh: "脚本与章节", en: "Script & Chapters" }, tool: "repurpose.py + YouTube 提示词模板" },
        { role: { zh: "双语配音", en: "EN/ZH Voice" }, tool: "Edge-TTS (en-US-AndrewNeural / zh-CN-YunjianNeural)" },
        { role: { zh: "16:9 录制", en: "16:9 Recording" }, tool: "Browser Animator (1920x1080 Clean Capture)" }
      ],
      steps: {
        zh: [
          "先定封面图与标题（点击率 CTR 优先），确保前 30 秒直接兑现标题承诺。",
          "脚本按「痛点引入 → 底层逻辑 → 3 步实操演示 → 避坑清单 → 下一步行动」分章节。",
          "用 Edge-TTS 逐段合成音频并导出 SRT 字幕，直接上传 YouTube CC 字幕提升海外推荐。",
          "使用 16:9 动画录制台录制全片，同时切出 2 条 45 秒 Shorts 导流主视频。"
        ],
        en: [
          "Lock Title + Thumbnail first for CTR, then fulfill the promise within the first 30 seconds.",
          "Structure chapters: Hook -> Core Framework -> 3-Step Demo -> Common Pitfalls -> Next Step.",
          "Generate MP3 + SRT with Edge-TTS and upload clean CC captions for global discovery.",
          "Record at 1920x1080 in the browser studio, and slice 2 vertical Shorts to feed the main video."
        ]
      },
      kpiTip: {
        zh: "关键杠杆：在简介区放带时间戳的 Chapters 与免费工具链接，大幅提升搜索权重。",
        en: "Key lever: Add keyword-rich timestamped Chapters and your free tool URL in the description."
      },
      defaultPromptPreset: "youtube_script"
    },
    {
      id: "wf_x_thread",
      platforms: ["x"],
      goals: ["viral", "growth", "monetize"],
      formats: ["longform", "repurpose"],
      budget: "zero",
      timeEstimate: { zh: "15 分钟 / 串", en: "15 min / thread" },
      difficulty: { zh: "极简上手", en: "Easy" },
      cost: { zh: "$0 零成本", en: "$0 Free" },
      title: {
        zh: "X (Twitter) 爆款 Thread + 开源工具增长飞轮",
        en: "X (Twitter) Viral Thread + Open Tool Growth Loop"
      },
      summary: {
        zh: "用 7-10 条高密度推文讲透一个 AI 工作流，配 15 秒录屏 GIF/短视频，末尾附免费在线工具页链接，高效获取海外与华人科技受众。",
        en: "Distill an AI workflow into a punchy 7–10 tweet thread paired with a 15s motion clip and a free GitHub Pages tool link at the end."
      },
      stack: [
        { role: { zh: "热点发现", en: "Trend Radar" }, tool: "radar.py (Hacker News / GitHub)" },
        { role: { zh: "推文润色", en: "Thread Writer" }, tool: "AI 提示词生成器 (X Thread 模板)" },
        { role: { zh: "动图演示", en: "Demo Clip" }, tool: "Browser Animator 15s Highlight Clip" }
      ],
      steps: {
        zh: [
          "第 1 条推文用「结果截图 / 15 秒动图 + 反直觉数据 + 🧵 预告」拉高展开率。",
          "第 2-8 条每条只讲 1 个步骤或工具，善用短句、换行与项目符号。",
          "第 9 条总结完整工具栈清单，引导书签收藏（Bookmark）。",
          "最后 1 条放 GitHub 仓库或免费工具页链接，避免首条带外链被限流。"
        ],
        en: [
          "Tweet 1: pair a 15s clean demo clip with a bold outcome headline and thread hook.",
          "Tweets 2–8: one tactical step per tweet with crisp spacing and scannable bullets.",
          "Tweet 9: recap the full zero-cost stack to drive high bookmark ratios.",
          "Final tweet: drop your GitHub / free tool link (keep external links out of Tweet 1)."
        ]
      },
      kpiTip: {
        zh: "关键杠杆：外链放最后一条或回复区，首条放 15 秒无水印动画录屏，曝光可提升 3 倍。",
        en: "Key lever: Keep external links in the final reply and attach a clean 15s video to Tweet 1."
      },
      defaultPromptPreset: "x_thread"
    }
  ],

  promptPresets: [
    {
      id: "storyboard_json",
      label: { zh: "动画分镜 JSON (直连录制台)", en: "Storyboard JSON (Animator Ready)" },
      platform: "wechat_channels",
      description: {
        zh: "直接生成可导入 ai-creator-os/animator/index.html 的标准分镜 JSON 与配音文案。",
        en: "Generates valid storyboard JSON ready to paste directly into ai-creator-os/animator/index.html."
      }
    },
    {
      id: "short_video",
      label: { zh: "抖音 / 视频号 60s 口播分镜", en: "60s Vertical Video Script" },
      platform: "douyin",
      description: {
        zh: "包含黄金 3 秒钩子、逐句画面提示、字幕高亮词与引导评论结尾。",
        en: "Includes a 3-second hook, scene-by-scene visual cues, highlighted captions, and comment CTA."
      }
    },
    {
      id: "xiaohongshu",
      label: { zh: "小红书 8 图干货卡片脚本", en: "Xiaohongshu 8-Slide Carousel" },
      platform: "xiaohongshu",
      description: {
        zh: "输出 5 个爆款封面标题、8 页图文卡片文案、正文与长尾搜索标签。",
        en: "Outputs 5 cover title hooks, 8 slide copy blocks, scannable caption, and search tags."
      }
    },
    {
      id: "wechat_article",
      label: { zh: "微信公众号深度图文大纲", en: "WeChat Official Long-Form" },
      platform: "wechat_oa",
      description: {
        zh: "输出 SCQA 开头、结构化小节、案例插槽、金句卡片与文末工具引流话术。",
        en: "Outputs SCQA intro, structured sections, proof slots, pull quotes, and lead-magnet CTA."
      }
    },
    {
      id: "youtube_script",
      label: { zh: "YouTube 16:9 解说脚本 + 章节", en: "YouTube 16:9 Script + Chapters" },
      platform: "youtube",
      description: {
        zh: "输出高点击率标题/封面构思、前 30 秒钩子、带时间戳章节脚本与简介模板。",
        en: "Outputs CTR titles/thumbnail concepts, 30s hook, timestamped chapters, and description."
      }
    },
    {
      id: "x_thread",
      label: { zh: "X (Twitter) 高转发 Thread", en: "X (Twitter) Viral Thread" },
      platform: "x",
      description: {
        zh: "输出 8-10 条强节奏推文串，含首条钩子、清单总结与末条外链引流。",
        en: "Outputs an 8–10 tweet thread with hook, tactical breakdown, checklist, and closing CTA."
      }
    }
  ]
};
