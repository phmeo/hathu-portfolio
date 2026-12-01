# Portfolio Lương Hà Thu — Design Spec

Ngày: 2026-12-01 · Trạng thái: bản design v1 (demo tại `design/index.html`)

## 1. Mục tiêu

- Portfolio cá nhân cho **Lương Hà Thu**: giới thiệu bản thân (About me) và **trọng tâm là giới thiệu + showcase project**.
- Dạng **storytelling**: người xem cuộn như đi theo một hành trình, không phải cuộn một trang web tĩnh.
- Mức sáng tạo animation/graphic **cao nhất**, cực mượt (mục tiêu 60fps), trẻ trung, sáng, hơi cute nhưng vẫn **chuyên nghiệp, đẳng cấp**.
- Mọi transition đều có "điểm đặc biệt" riêng.
- Responsive đầy đủ: điện thoại, tablet, laptop, màn lớn.

**Tiêu chí thành công:** người xem dừng lại ở màn hình đầu ≥ 5 giây, mở ít nhất 1 case study, không có giật lag trên iPhone tầm trung, Lighthouse Performance ≥ 85 trên mobile.

## 2. Concept: "Dòng sông mùa thu"

Tên **Hà Thu** = *sông* + *mùa thu*. Một **chiếc thuyền giấy** là nhân vật dẫn chuyện, trôi theo dòng sông xuyên suốt trang. Mỗi phần là một "chương", mỗi project là một "bến đỗ".

### Màu sắc (design tokens)

| Token | Hex | Dùng cho |
|---|---|---|
| `--cream` | `#FFF8EE` | Nền chính |
| `--peach` | `#FFB59A` | Màu nhấn chính, thuyền, CTA |
| `--butter` | `#FFD86B` | Highlight, sticker |
| `--lilac` | `#C9B6FF` | Màu nhấn phụ, gradient |
| `--mint` | `#A8E6CF` | Màu nhấn phụ, trạng thái |
| `--ink` | `#2B1E16` | Chữ chính (tương phản cao → chuyên nghiệp) |
| `--ink-soft` | `#6B5A4E` | Chữ phụ |

### Typography

- Tiêu đề: **Inter Tight** (600–800, tracking âm) — sắc nét, chuyên nghiệp.
- Chữ nhấn: **Instrument Serif** *italic* cho một vài từ trong tiêu đề — tạo chất editorial, sáng tạo.
- Nội dung: **Inter Tight** 400–500.
- Hover từng chữ cái của tên: chữ **đổi từ sans sang Instrument Serif italic** và nảy lên.
- Tiêu đề hero dùng `clamp()` để co giãn theo màn hình.

## 3. Cấu trúc trang (các chương)

### 0. Loader — "Folding the boat"
Một tờ giấy vuông xoay và **morph thành thuyền giấy** (tween điểm polygon), bộ đếm 0→100. Sau đó màn loader trượt lên với **mép dưới cong như sóng**.

### 1. Hero — Mở màn
- Tên "Lương Hà Thu" hiện **từng ký tự** từ dưới lên, xoay nhẹ, stagger.
- Hover từng chữ: đổi sang Instrument Serif italic + màu peach, chữ nảy lên.
- Thuyền giấy nhấp nhô trên sóng SVG chuyển động.
- **Lá thu rơi** (canvas 2D) lắc lư, bị con trỏ chuột đẩy ra.
- Nền toàn trang: **WebGL shader màu nước** (fbm noise) pha 5 màu pastel, loang theo chuột và trôi theo vị trí cuộn.

### 2. About me — "Chapter 01 — About"
- Ảnh chân dung trong **khung blob biến hình liên tục** (SVG clipPath tạo động bằng catmull-rom).
- Đoạn giới thiệu hiện **từng chữ** khi cuộn tới.
- **Dòng sông SVG tự vẽ theo scroll** (scrub), thuyền giấy chạy dọc theo path (MotionPath, autoRotate). Các mốc đời (học tập, công việc, thành tựu) nổi lên như "bến đỗ".

### 3. Kỹ năng — "The sticker box"
- Các sticker tròn (kỹ năng/công cụ) **rơi xuống với vật lý thật**: trọng lực, va chạm nhau, nảy, lăn.
- Người xem **kéo, ném** được sticker. Chỉ chạy vòng lặp vật lý khi phần này nằm trong màn hình.

### 4. Projects — "The harbours" (TRỌNG TÂM)
- Desktop: section **ghim lại, cuộn dọc → trượt ngang**. Mỗi card là một bến đỗ.
- Card **nghiêng 3D theo chuột**, ảnh bên trong **parallax theo nhiều lớp**.
- Dưới track có dòng sông nhỏ, thuyền chạy theo tiến độ cuộn ngang.
- Con trỏ đổi thành vòng tròn chữ "Xem" khi trỏ vào card.
- Mobile: chuyển thành **stack card dọc**, mỗi card scale + xoay nhẹ khi vào khung hình.

### 5. Case study — mở project
- **Shared-element transition (FLIP):** ảnh bìa card **bay ra và phình thành ảnh hero** của trang case study, các nội dung khác stagger vào.
- Nội dung: tiêu đề, meta (vai trò · năm · công cụ), Thử thách, Quá trình (3 bước), Kết quả (số liệu đếm lên), gallery, nút "Project tiếp theo".
- Đóng: ảnh bay ngược về đúng vị trí card.

### 6. Marquee
Dải chữ chạy ngang, **tốc độ và độ nghiêng phụ thuộc vận tốc cuộn**.

### 7. Contact — "Docking"
- Tiêu đề lớn, chữ gợn sóng.
- Nút CTA **từ tính** (hút theo chuột). Bấm vào: **nổ confetti hình lá** + copy email.

### Chi tiết xuyên suốt
- **Transition mực loang:** bấm menu → 3 lớp màu (peach → butter → lilac) loang tròn từ điểm click phủ màn hình, giữa hiện thuyền + tên chương, cuộn tới đích, rồi rút về.
- **Con trỏ tùy biến:** chấm + vòng trễ, đổi hình/nhãn theo ngữ cảnh ("Xem", "Kéo"). Tắt trên thiết bị cảm ứng.
- **Thanh tiến độ** dọc bên phải có thuyền nhỏ trôi theo % cuộn.
- **Smooth scroll** (Lenis) đồng bộ với GSAP ticker.
- Lớp **grain** rất nhẹ phủ trang để tạo cảm giác giấy cao cấp.

## 4. Kỹ thuật

- **Production:** Next.js (App Router) + TypeScript + GSAP (ScrollTrigger, Flip, MotionPath, Draggable, SplitText) + Lenis + WebGL (OGL hoặc Three.js cho shader nền). Dữ liệu project trong một file `projects.ts` (hoặc MDX) để dễ thêm project.
- **Bản design demo:** một file `design/index.html` dùng GSAP 3.12.5 + Lenis 1.1.13 qua CDN, dữ liệu project mẫu.

### Hiệu năng & khả năng truy cập
- Chỉ animate `transform` / `opacity` / `clip-path`; shader render ở **½ độ phân giải** và dừng khi tab ẩn.
- Canvas/vòng lặp vật lý chỉ chạy khi trong viewport (IntersectionObserver).
- `prefers-reduced-motion`: tắt smooth scroll, shader đứng yên, reveal hiện ngay, bỏ physics.
- Mobile (< 900px): bỏ cuộn ngang ghim, giảm số lá rơi, tắt con trỏ tùy biến, tắt tilt.
- Nút/link đủ tương phản và có focus state; ảnh có `alt`; HTML semantic.

## 5. Ngôn ngữ & nội dung

Toàn bộ chữ trên website bằng **tiếng Anh**. Nội dung hiện là **lorem ipsum**, sẽ thay bằng nội dung thật sau:

- Nghề nghiệp/chuyên môn chính xác của Hà Thu và câu giới thiệu.
- Ảnh chân dung.
- Danh sách project thật (tên, loại, năm, vai trò, công cụ, mô tả, ảnh, kết quả).
- Mốc thời gian, kỹ năng, email/mạng xã hội.

Bốn project mẫu trong demo (Project 01–04) là **placeholder**.
