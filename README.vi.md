![Giao diện desktop Karie OS](docs/screenshots/desktop.webp)

# Karie OS

[English](README.md) · **Tiếng Việt** · [简体中文](README.zh.md)

Portfolio cá nhân của Backend Developer thiết kế theo giao diện macOS & iOS.

Xây dựng bằng Next.js static export, gồm các cửa sổ macOS mô phỏng, thanh Dock phóng to theo con trỏ, Desktop Stacks, widget thời gian thực và trình phát playlist SoundCloud nhúng trực tiếp.

<details>
<summary><b>Mục lục</b></summary>

- [Đây là gì](#đây-là-gì)
- [Cài đặt nhanh](#cài-đặt-nhanh)
- [Bên trong có gì](#bên-trong-có-gì)
- [Kiến trúc](#kiến-trúc)
- [Lịch sử Star](#lịch-sử-star)

</details>

## Đây là gì

Karie OS là portfolio cá nhân của mình (Backend Developer) được khoác lên giao diện macOS &amp; iOS. Các cửa sổ giới thiệu portfolio và trình phát SoundCloud có thể tương tác trực tiếp, còn các cửa sổ công cụ lập trình (`VS Code`, `Zed`, `Orca ADE`, `Terminal`, `Docker`, `Claude`, `Fork`, `App Store`) là giao diện mô phỏng minh họa bộ công cụ mình sử dụng hằng ngày - không phải ứng dụng desktop chạy thật.

<p align="center"><b>15</b> cửa sổ macOS · <b>21</b> mục trên Dock · <b>14</b> icon desktop · <b>Static</b> export</p>

<table>
<tr>
<td width="33%" valign="top"><b>Portfolio cá nhân</b><br>Trình bày hồ sơ Backend Developer, thế mạnh kỹ thuật, quy trình làm việc 5 bước, bảng giá tham khảo và kênh liên hệ trong các cửa sổ kiểu macOS.</td>
<td width="33%" valign="top"><b>Giao diện macOS Desktop</b><br>Thanh Menu Bar với menu Apple và View, màn hình Sleep, menu chuột phải, icon kéo thả lưu vị trí vào <code>localStorage</code> và Desktop Stacks gom nhóm.</td>
<td width="33%" valign="top"><b>Giao diện iOS Mobile</b><br>Tự động chuyển sang giao diện màn hình chính iOS dưới <code>768px</code> với thanh trạng thái, lưới 4 cột, thanh dock dưới và bottom sheet vuốt để đóng.</td>
</tr>
<tr>
<td width="33%" valign="top"><b>Cửa sổ Dev mô phỏng</b><br>Cửa sổ mô phỏng VS Code, Zed, Orca ADE, Terminal, Docker, Claude, Fork và App Store - chỉ phục vụ minh họa UI, không chạy ứng dụng thật.</td>
<td width="33%" valign="top"><b>Chuyển động &amp; Xếp lớp</b><br>Dock phóng to bằng lò xo, cửa sổ kéo thả tự đổi thứ tự z-index khi focus, nền mờ backdrop và đóng cửa sổ bằng phím Escape với Framer Motion.</td>
<td width="33%" valign="top"><b>Static Export</b><br>Cấu hình Next.js <code>output: "export"</code> để lệnh <code>npm run build</code> xuất thẳng trang tĩnh vào <code>out/</code>, không cần backend server.</td>
</tr>
</table>

## Cài đặt nhanh

**Yêu cầu:** Node.js `20.9+` và npm `10+`.

1. Clone repository:

```bash
git clone https://github.com/karie-212/karie-os.git
cd karie-os
```

2. Cài đặt thư viện:

```bash
npm install
```

3. Chạy máy chủ phát triển cục bộ:

```bash
npm run dev
```

4. Mở [http://localhost:3000](http://localhost:3000) trên trình duyệt.

<details>
<summary><b>Build production, static export và deploy lên Vercel</b></summary>
<br>

Dự án cấu hình `output: "export"` và `images: { unoptimized: true }` trong [next.config.ts](next.config.ts).

```bash
npm run build
```

Lệnh `npm run build` sẽ kiểm tra TypeScript, biên dịch bằng Turbopack và xuất toàn bộ các trang tĩnh (`/`, `/privacy`, `/terms` và `404`) vào thư mục `out/`. Để xem trước bản build tĩnh ở máy local (vì `output: "export"` không dùng `next start`):

```bash
npx serve out
```

- **Vercel:** Kết nối repo `karie-212/karie-os` với preset mặc định của Next.js. Mỗi lần push lên `main` sẽ tự động deploy.
- **Static host bất kỳ:** Tải lên hoặc phục vụ trực tiếp thư mục `out/`.

</details>

## Bên trong có gì

<details>
<summary><b>Desktop Shell &amp; Widget</b> · Menu Bar, Icon Desktop, Stacks, Lịch, Đồng hồ kim, Dock</summary>
<br>

*Giao diện desktop macOS tương tác (`>= 768px`).*

- **Menu Bar** - Menu Apple (`About Karie`, `Contact Karie...`, `Privacy Policy`, `Terms of Service`, `Sleep`, `Restart...`), lối tắt nhanh (`Work`, `Process & Pricing`, `Contact`), menu `View` (`Use Stacks`, `Clean Up`, `Sort By Name`, `Default Order`), trạng thái nhận dự án và ngày/giờ trực tiếp.
- **Icon Desktop &amp; Stacks** - 14 icon kéo thả lưu vị trí vào `localStorage`, menu chuột phải, sắp xếp và gom nhóm Stacks (`Portfolio`, `Workspace`, `Misc`).
- **Widget trực tiếp** - Lịch tháng đánh dấu ngày hiện tại và đồng hồ kim SVG chạy theo thời gian thực.
- **Thanh Dock phóng to** - 21 mục với hiệu ứng phóng to theo khoảng cách chuột, chấm báo cửa sổ đang mở và tự co giãn theo kích thước màn hình.

</details>

<details>
<summary><b>Cửa sổ Portfolio</b> · About Me, Work, Process &amp; Pricing, Contact, Calendar, Photos</summary>
<br>

*Các màn hình portfolio có thể tương tác.*

- **About Me** - Thẻ hồ sơ gọn gồm ảnh đại diện, giới thiệu ngắn gọn, bảng thông tin cơ bản và liên kết pháp lý.
- **Work (Finder)** - Bộ lọc danh mục (`All projects`, `APIs & Services`, `Systems & Data`, `Developer Tools`), lối tắt mở các cửa sổ portfolio khác và liên kết GitHub.
- **Process &amp; Pricing** - Hai tab `Workflow` và `Pricing` với quy trình 5 bước tương tác (`Discovery` -> `Launch & Handover`), danh mục bàn giao và các mốc giá tham khảo.
- **Contact** - Thẻ liên hệ gọn theo phong cách macOS Contacts với nút gửi/sao chép Email nhanh, các kênh trực tiếp (Email, GitHub, TikTok, Instagram) và gợi ý brief dự án.
- **Calendar** - Ứng dụng lịch macOS tương tác với điều hướng theo tháng, lịch nhỏ ở thanh bên, bộ lọc danh mục và xem lịch trình từng ngày.
- **Photos** - Cửa sổ Photos chuẩn macOS gồm thanh bên Library/Favorites/Albums, đổi mật độ lưới, đánh dấu yêu thích và chế độ xem chi tiết ảnh.

</details>

<details>
<summary><b>Cửa sổ Developer</b> · App Store, VS Code, Zed, Orca ADE, Terminal, Docker, Claude, Fork</summary>
<br>

*Giao diện macOS mô phỏng - minh họa bộ công cụ làm việc hằng ngày, không phải phần mềm chạy thật.*

- **App Store** - Danh mục có bộ lọc (`Discover`, `Editors & AI`, `DevOps & Git`, `Installed`) để mở từng cửa sổ công cụ lập trình mô phỏng.
- **VS Code** - Giao diện trình soạn thảo mô phỏng với cây thư mục, tab và đoạn mã TypeScript từ chính repo này.
- **Zed** - Trình soạn thảo tối giản mô phỏng với thanh breadcrumb, cây dự án và nội dung TSX.
- **Orca ADE** - Mô phỏng giao diện quản lý git worktree song song và các AI coding agent.
- **Terminal (zsh)** - Cửa sổ shell mô phỏng hiển thị đường dẫn workspace, trạng thái git và con trỏ nhấp nháy.
- **Docker Desktop** - Danh sách container backend mô phỏng (`karie-api`, `karie-postgres`, `karie-redis`, `karie-worker`).
- **Claude** - Giao diện hội thoại mô phỏng trao đổi về composite index trong PostgreSQL.
- **Fork (Git Client)** - Thanh nhánh local và lịch sử commit mô phỏng.

</details>

<details>
<summary><b>Âm nhạc &amp; Mạng xã hội</b> · SoundCloud, GitHub, TikTok, Instagram, Telegram, Spotify</summary>
<br>

*Playlist nhúng trực tiếp và các lối tắt trên Dock.*

- **SoundCloud** - Cửa sổ macOS nền tối nhúng playlist SoundCloud cá nhân (`w.soundcloud.com/player`) kèm trạng thái skeleton khi tải và nút **Open** mở sang SoundCloud.
- **Liên kết bên ngoài** - Mở thẳng GitHub, TikTok và Instagram ngay từ thanh Dock.
- **Thông báo Toast vui** - Hiện thông báo toast khi bấm vào Telegram, Spotify, System Settings và Trash.

</details>

<details>
<summary><b>Giao diện iOS Mobile &amp; Trang tĩnh</b> · Màn hình chính, Bottom Sheet, /privacy, /terms</summary>
<br>

*Bố cục responsive cho di động (`< 768px`) và các trang tĩnh độc lập.*

- **Màn hình chính iOS** - Thanh trạng thái, nhãn trạng thái sẵn sàng, gợi ý xem trên desktop có thể tắt, lưới 4 cột cho cả 15 cửa sổ và thanh dock phía dưới.
- **Bottom Sheet vuốt đóng** - Mọi cửa sổ tự động chuyển thành bottom sheet lò xo hỗ trợ vuốt xuống để đóng.
- **Trang tĩnh độc lập** - Hai đường dẫn `/privacy` và `/terms` được liên kết xuyên suốt giữa desktop và mobile.

</details>

## Kiến trúc

### Cách các thành phần kết nối

```mermaid
flowchart LR
  page["app/page.tsx"]
  providers["Providers: WindowManager + Toast"]

  subgraph shell["Khung giao diện Responsive"]
    menubar["MenuBar"]
    desktop["DesktopHero + DesktopWidgets"]
    dock["Dock"]
    mobile["MobileHome + MobileDock"]
  end

  subgraph windows["Hệ thống cửa sổ"]
    layer["WindowsLayer"]
    frame["WindowFrame"]
    dwin["DesktopWindow"]
    msheet["MobileSheet"]
  end

  subgraph registry["Cấu hình tập trung"]
    apps["config/apps.ts (15 Cửa sổ)"]
    dockcfg["config/dock.ts (21 Mục Dock)"]
    iconcfg["config/desktop-icons.ts (14 Icon)"]
    content["config/content.ts (Nội dung & Liên kết)"]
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

### Cấu trúc thư mục

```text
karie-os/
├── app/
│   ├── privacy/            # Trang tĩnh /privacy
│   ├── terms/              # Trang tĩnh /terms
│   ├── globals.css         # Style Tailwind CSS v4 và biến theme
│   ├── layout.tsx          # Layout gốc, font Inter và metadata
│   ├── page.tsx            # Điểm vào chính của desktop và mobile
│   └── providers.tsx       # Wrapper các context provider gốc
├── components/
│   ├── apps/               # 15 cửa sổ (portfolio, lịch, ảnh, dev tool mô phỏng, SoundCloud)
│   ├── desktop/            # MenuBar, DesktopHero, DesktopWidgets, Dock, FolderIcon, Wallpaper
│   ├── icons/              # AppIcons, Avatar, IconImage, SystemIcon
│   ├── mobile/             # StatusBar, MobileHome, MobileDock, AppIcon, HomeIndicator
│   └── window/             # DesktopWindow, MobileSheet, WindowFrame, WindowsBackdrop, WindowsLayer
├── config/                 # Cấu hình tập trung: apps.ts, dock.ts, desktop-icons.ts, content.ts
├── docs/
│   └── screenshots/        # Ảnh xem trước desktop cho README (desktop.webp)
├── hooks/                  # use-clock, use-today, use-escape-key, use-icon-positions, use-media-query
├── lib/                    # Hàm tiện ích cn.ts và constants.ts (spring, lưới, khóa lưu trữ)
├── providers/              # window-manager.tsx và toast-provider.tsx
├── public/                 # Hình nền, avatar và bộ icon kiểu macOS
├── types/                  # Định nghĩa TypeScript: app.ts và content.ts
├── next.config.ts          # Cấu hình static export và hình ảnh
└── package.json            # Script và thư viện phụ thuộc
```

## Lịch sử Star

<p align="center">
  <a href="https://star-history.com/#karie-212/karie-os&amp;Date">
    <picture>
      <source media="(prefers-color-scheme: dark)" srcset="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date&amp;theme=dark">
      <source media="(prefers-color-scheme: light)" srcset="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date">
      <img alt="Biểu đồ lịch sử Star của karie-212/karie-os" src="https://api.star-history.com/svg?repos=karie-212/karie-os&amp;type=Date" width="100%">
    </picture>
  </a>
</p>
