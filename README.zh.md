![Karie OS 桌面界面预览](docs/screenshots/desktop.webp)

# Karie OS

[English](README.md) · [Tiếng Việt](README.vi.md) · **简体中文**

采用 macOS 与 iOS 桌面风格 UI 打造的后端开发者个人作品集。

基于 Next.js 静态导出构建，包含模拟 macOS 窗口、鼠标悬停放大 Dock、桌面堆叠 (Stacks)、实时小组件以及内嵌 SoundCloud 播放列表。

<details>
<summary><b>目录</b></summary>

- [项目简介](#项目简介)
- [快速开始](#快速开始)
- [内容一览](#内容一览)
- [项目架构](#项目架构)
- [Star 趋势](#star-趋势)

</details>

## 项目简介

Karie OS 是我的后端开发个人作品集，以 macOS 与 iOS 界面形式呈现。作品集内容页面和内嵌 SoundCloud 播放器均可直接交互，而其中的开发工具窗口 (`VS Code`、`Zed`、`Orca ADE`、`Terminal`、`Docker`、`Claude`、`Fork`、`App Store`) 均为展示日常技术栈的模拟 UI 界面 - 并非真正可运行的桌面应用程序。

<p align="center"><b>15</b> 个 macOS 窗口 · <b>21</b> 个 Dock 图标 · <b>14</b> 个桌面图标 · <b>纯静态</b>导出</p>

<table>
<tr>
<td width="33%" valign="top"><b>个人作品集</b><br>在 macOS 风格窗口中呈现我的后端开发简介、技术专长、5 步交付流程、参考报价以及联系方式。</td>
<td width="33%" valign="top"><b>macOS 桌面 UI</b><br>顶部菜单栏含 Apple 与 View 下拉菜单、休眠遮罩、右键菜单、拖拽位置自动保存至 <code>localStorage</code> 的图标以及可折叠桌面堆叠。</td>
<td width="33%" valign="top"><b>响应式 iOS UI</b><br>屏幕宽度低于 <code>768px</code> 时自动切换为 iOS 主屏布局，包含状态栏、4 列应用网格、底部 Dock 与下滑关闭抽屉面板。</td>
</tr>
<tr>
<td width="33%" valign="top"><b>模拟开发工具窗口</b><br>仿照 VS Code、Zed、Orca ADE、Terminal、Docker、Claude、Fork 与 App Store 制作的界面窗口 - 仅用于 UI 展示，并非真实桌面软件。</td>
<td width="33%" valign="top"><b>物理动效与层级</b><br>基于 Framer Motion 实现弹簧放大 Dock、可拖拽窗口动态 z-index 置顶、背景毛玻璃与按 Escape 逐层关闭。</td>
<td width="33%" valign="top"><b>纯静态导出</b><br>通过 Next.js <code>output: "export"</code> 配置，运行 <code>npm run build</code> 即可在 <code>out/</code> 生成纯静态站点，无需后端服务器。</td>
</tr>
</table>

## 快速开始

**环境要求:** Node.js `20.9+` 与 npm `10+`。

1. 克隆仓库:

```bash
git clone https://github.com/karie-212/karie-os.git
cd karie-os
```

2. 安装依赖:

```bash
npm install
```

3. 启动本地开发服务器:

```bash
npm run dev
```

4. 在浏览器中打开 [http://localhost:3000](http://localhost:3000)。

<details>
<summary><b>生产构建、静态导出与 Vercel 部署</b></summary>
<br>

项目在 [next.config.ts](next.config.ts) 中启用了 `output: "export"` 与 `images: { unoptimized: true }`。

```bash
npm run build
```

运行 `npm run build` 会执行 TypeScript 类型检查、通过 Turbopack 编译，并将所有静态页面 (`/`, `/privacy`, `/terms` 以及 `404`) 导出至 `out/` 目录。如需在本地预览导出的静态产物 (启用 `output: "export"` 后不使用 `next start`):

```bash
npx serve out
```

- **Vercel:** 关联 `karie-212/karie-os` 仓库并使用默认 Next.js 预设，每次推送至 `main` 分支都会自动触发部署。
- **任意静态托管服务:** 直接上传或托管生成的 `out/` 目录即可。

</details>

## 内容一览

<details>
<summary><b>桌面外壳与小组件</b> · Menu Bar、桌面图标、Stacks、日历、指针时钟、Dock</summary>
<br>

*可交互的 macOS 桌面外壳 (`>= 768px`)。*

- **Menu Bar** - Apple 菜单 (`About Karie`、`Contact Karie...`、`Privacy Policy`、`Terms of Service`、`Sleep`、`Restart...`)、快捷入口 (`Work`、`Process & Pricing`、`Contact`)、`View` 菜单 (`Use Stacks`、`Clean Up`、`Sort By Name`、`Default Order`)、接单状态指示与实时日期时间。
- **桌面图标与 Stacks** - 14 个可拖拽图标并持久化至 `localStorage`，支持右键菜单、排序以及折叠堆叠 (`Portfolio`、`Workspace`、`Misc`)。
- **实时小组件** - 高亮当日日期的月历组件与实时走动的 SVG 指针时钟。
- **悬停放大 Dock** - 21 个图标，支持随鼠标距离平滑放大、运行中窗口圆点指示以及跨桌面断点自适应尺寸。

</details>

<details>
<summary><b>作品集窗口</b> · About Me、Work、Process &amp; Pricing、Contact、Calendar、Photos</summary>
<br>

*可交互的个人作品集页面。*

- **About Me** - 简洁个人卡片，展示头像、精简后端简介、基础信息表以及隐私与条款链接。
- **Work (Finder)** - 分类筛选 (`All projects`、`APIs & Services`、`Systems & Data`、`Developer Tools`)、其余作品集窗口快捷入口与 GitHub 链接。
- **Process &amp; Pricing** - `Workflow` 与 `Pricing` 双标签页，内置可交互的 5 步交付流程 (`Discovery` -> `Launch & Handover`)、交付清单与参考起步价。
- **Contact** - 简洁的 macOS 通讯录风格卡片，提供快速发信与复制邮箱按钮、常用联系渠道 (Email、GitHub、TikTok、Instagram) 及项目需求填写建议。
- **Calendar** - 可交互的 macOS 风格月历窗口，支持月份切换、侧边迷你日历、分类筛选及每日日程预览。
- **Photos** - macOS 照片风格窗口，提供 Library/Favorites/Albums 侧边栏、缩略图密度切换、收藏标记与大图浏览视图。

</details>

<details>
<summary><b>开发工具窗口</b> · App Store、VS Code、Zed、Orca ADE、Terminal、Docker、Claude、Fork</summary>
<br>

*模拟 macOS UI 界面 - 仅用于展示日常开发工具栈，并非可实际运行的桌面软件。*

- **App Store** - 支持分类筛选 (`Discover`、`Editors & AI`、`DevOps & Git`、`Installed`) 的启动台，可一键打开各模拟开发窗口。
- **VS Code** - 模拟编辑器界面，展示文件树、标签栏以及本仓库的 TypeScript 代码片段。
- **Zed** - 轻量级编辑器模拟界面，包含面包屑导航、项目文件树与 TSX 缓冲区。
- **Orca ADE** - 模拟并行 git worktree 与 AI 编程助手工作区。
- **Terminal (zsh)** - 模拟终端会话界面，显示工作目录、git 状态与闪烁光标。
- **Docker Desktop** - 模拟本地后端容器列表 (`karie-api`、`karie-postgres`、`karie-redis`、`karie-worker`)。
- **Claude** - 模拟对话界面，演示 PostgreSQL 复合索引方案评审。
- **Fork (Git Client)** - 模拟本地分支侧边栏与提交历史记录。

</details>

<details>
<summary><b>音乐与社交</b> · SoundCloud、GitHub、TikTok、Instagram、Telegram、Spotify</summary>
<br>

*内嵌歌单播放器与 Dock 外部快捷方式。*

- **SoundCloud** - 深色 macOS 窗口，内嵌个人 SoundCloud 播放列表 (`w.soundcloud.com/player`)，配备加载骨架屏与外部 **Open** 按钮。
- **外部链接** - 从 Dock 直接跳转至 GitHub、TikTok 与 Instagram。
- **趣味 Toast 提示** - 点击 Telegram、Spotify、System Settings 与 Trash 时弹出交互提示。

</details>

<details>
<summary><b>iOS 移动端与静态路由</b> · 主屏、底部抽屉、/privacy、/terms</summary>
<br>

*移动端响应式界面 (`< 768px`) 与独立静态页面。*

- **iOS 主屏幕** - 状态栏、可用状态胶囊、可关闭的桌面端体验提示、容纳全部 15 个窗口的 4 列图标网格以及底部 Dock。
- **可下滑关闭抽屉** - 所有窗口在移动端自动切换为弹簧底部抽屉，支持向下拖拽关闭。
- **独立静态页面** - 桌面端与移动端均可访问的 `/privacy` 与 `/terms` 页面。

</details>

## 项目架构

### 模块关系

```mermaid
flowchart LR
  page["app/page.tsx"]
  providers["Providers: WindowManager + Toast"]

  subgraph shell["响应式外壳"]
    menubar["MenuBar"]
    desktop["DesktopHero + DesktopWidgets"]
    dock["Dock"]
    mobile["MobileHome + MobileDock"]
  end

  subgraph windows["窗口系统"]
    layer["WindowsLayer"]
    frame["WindowFrame"]
    dwin["DesktopWindow"]
    msheet["MobileSheet"]
  end

  subgraph registry["统一配置注册表"]
    apps["config/apps.ts (15 个窗口)"]
    dockcfg["config/dock.ts (21 个 Dock 项)"]
    iconcfg["config/desktop-icons.ts (14 个图标)"]
    content["config/content.ts (文案与链接)"]
  end

  page --> providers
  providers --> menubar
  providers --> desktop
  providers --> dock
  providers --> mobile
  providers --> layer

  layer --> frame
  frame --> dwin
  frame --> msheet

  apps --> menubar
  apps --> mobile
  apps --> layer
  dockcfg --> dock
  dockcfg --> mobile
  iconcfg --> desktop
  content --> apps
  content --> dockcfg
```

### 目录结构

```text
karie-os/
├── app/
│   ├── privacy/            # /privacy 静态路由
│   ├── terms/              # /terms 静态路由
│   ├── globals.css         # Tailwind CSS v4 样式与主题变量
│   ├── layout.tsx          # 根布局、Inter 字体与页面元数据
│   ├── page.tsx            # 桌面端与移动端主入口
│   └── providers.tsx       # 根级 Context Provider 包装组件
├── components/
│   ├── apps/               # 15 个窗口组件 (作品集、日历、照片、模拟开发工具、SoundCloud)
│   ├── desktop/            # MenuBar, DesktopHero, DesktopWidgets, Dock, FolderIcon, Wallpaper
│   ├── icons/              # AppIcons, Avatar, IconImage, SystemIcon
│   ├── mobile/             # StatusBar, MobileHome, MobileDock, AppIcon, HomeIndicator
│   └── window/             # DesktopWindow, MobileSheet, WindowFrame, WindowsBackdrop, WindowsLayer
├── config/                 # 统一注册表: apps.ts, dock.ts, desktop-icons.ts, content.ts
├── docs/
│   └── screenshots/        # README 桌面预览图 (desktop.webp)
├── hooks/                  # use-clock, use-today, use-escape-key, use-icon-positions, use-media-query
├── lib/                    # cn.ts 工具函数与 constants.ts (动画、网格、存储键)
├── providers/              # window-manager.tsx 与 toast-provider.tsx
├── public/                 # 壁纸、头像与 macOS 风格图标资源
├── types/                  # TypeScript 类型定义: app.ts 与 content.ts
├── next.config.ts          # 静态导出与图片配置
└── package.json            # 脚本命令与依赖配置
```

## Star 趋势

<p align="center">
  <a href="https://star-history.com/#karie-212/karie-os&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date&amp;theme=dark">
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date">
      <img alt="karie-212/karie-os Star 历史趋势图" src="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date" width="100%">
    </picture>
  </a>
</p>
