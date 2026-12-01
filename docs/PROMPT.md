# Prompt dựng portfolio Lương Hà Thu

> Copy toàn bộ phần dưới đây và đưa cho AI (Claude Code, Cursor, v0, Lovable…). Thay các chỗ `[...]` bằng thông tin thật.

---

Bạn là một creative developer đẳng cấp Awwwards. Hãy xây dựng website portfolio cá nhân cho **Lương Hà Thu** — `[nghề nghiệp, ví dụ: UI/UX Designer]`. Mục đích: giới thiệu bản thân và **trọng tâm là showcase các project**. Website phải khiến người xem bị ấn tượng ngay từ giây đầu tiên.

## Phong cách
- **Storytelling**: người xem cuộn trang như đi theo một hành trình có các "chương".
- **Concept "Dòng sông mùa thu"**: tên Hà Thu = sông + mùa thu. Nhân vật dẫn chuyện là **một chiếc thuyền giấy** trôi theo dòng sông xuyên suốt trang; mỗi project là một "bến đỗ".
- Màu **sáng, pastel, hơi cute nhưng chuyên nghiệp, sang**: nền kem `#FFF8EE`, peach `#FFB59A`, vàng bơ `#FFD86B`, lilac `#C9B6FF`, mint `#A8E6CF`, chữ nâu đậm `#2B1E16`, chữ phụ `#6B5A4E`.
- Font chuyên nghiệp nhưng sáng tạo: tiêu đề và nội dung **Inter Tight** (tiêu đề đậm 600–800, tracking âm), chữ nhấn **Instrument Serif** *italic* cho vài từ trong mỗi tiêu đề. Hover từng chữ cái của tên thì chữ đổi sang Instrument Serif italic và nảy lên.
- **Toàn bộ nội dung website bằng tiếng Anh.** Tạm dùng lorem ipsum cho phần nội dung chưa có.
- Lớp grain nhẹ phủ trang như giấy cao cấp. Nhiều khoảng trắng, bố cục editorial, typography lớn.

## Công nghệ
Next.js (App Router) + TypeScript + GSAP (ScrollTrigger, Flip, MotionPathPlugin, Draggable, SplitText) + Lenis smooth scroll + WebGL (OGL hoặc Three.js) cho shader nền. Dữ liệu project để trong `data/projects.ts` để dễ thêm/sửa.

## Các phần (theo thứ tự)
1. **Loader "Gấp thuyền"**: tờ giấy vuông xoay và morph thành thuyền giấy, đếm 0→100, rồi màn loader trượt lên với mép dưới cong như sóng.
2. **Hero**: tên "Lương Hà Thu" hiện từng ký tự (stagger, từ dưới lên, xoay nhẹ); hover từng chữ thì chữ nảy và đổi sang serif italic. Thuyền giấy nhấp nhô trên sóng SVG. Lá thu rơi bằng canvas, bị chuột đẩy ra. Nền toàn trang là **WebGL shader màu nước** (fbm noise) pha các màu pastel, loang theo chuột và trôi theo scroll.
3. **About me**: ảnh chân dung trong khung **blob biến hình liên tục**; đoạn giới thiệu hiện từng chữ khi cuộn; **dòng sông SVG tự vẽ theo scroll** và thuyền chạy dọc path (MotionPath, autoRotate) qua các mốc thời gian `[mốc học tập / công việc / thành tựu]`.
4. **Kỹ năng "Hộp sticker"**: sticker tròn chứa tên kỹ năng/công cụ `[danh sách kỹ năng]` rơi xuống với **vật lý thật** (trọng lực, va chạm, nảy, lăn), người xem kéo/ném được.
5. **Projects (TRỌNG TÂM)**: desktop thì ghim section, cuộn dọc thành trượt ngang; card nghiêng 3D theo chuột, ảnh parallax nhiều lớp, thuyền nhỏ chạy theo tiến độ dưới track, con trỏ thành vòng "Xem". Mobile chuyển thành stack card dọc có reveal scale + xoay nhẹ.
   Project: `[tên — loại — năm — vai trò — công cụ — mô tả — ảnh — kết quả]` × N.
6. **Case study**: bấm card → **shared-element transition (GSAP Flip)**: ảnh bìa bay ra phình thành hero của trang chi tiết; nội dung (meta, Thử thách, Quá trình 3 bước, Kết quả có số đếm lên, gallery, nút "Project tiếp theo") stagger vào. Đóng thì ảnh bay ngược về card. Mỗi project có route riêng `/projects/[slug]`.
7. **Marquee**: dải chữ chạy ngang, tốc độ và độ nghiêng theo vận tốc cuộn.
8. **Contact "Cập bến"**: tiêu đề lớn gợn sóng, nút CTA từ tính; bấm thì nổ confetti hình lá và copy email `[email]`, kèm link `[mạng xã hội]`.

## Transition & chi tiết đặc biệt
- **Chuyển trang / bấm menu**: 3 lớp màu (peach → butter → lilac) **loang tròn từ điểm click** phủ màn hình, giữa hiện thuyền và tên chương, rồi rút đi. Mỗi chuyển cảnh đều phải có một chi tiết bất ngờ.
- **Con trỏ tùy biến** (chấm + vòng trễ, đổi nhãn theo ngữ cảnh); tắt trên thiết bị cảm ứng.
- Thanh tiến độ dọc bên phải có thuyền nhỏ trôi theo % cuộn.
- Mọi easing mềm (expo/power3), không có chuyển động giật cục.

## Yêu cầu chất lượng
- Mượt 60fps: chỉ animate transform/opacity/clip-path; shader render ½ độ phân giải, dừng khi tab ẩn; vòng lặp canvas/physics chỉ chạy khi trong viewport.
- **Responsive đầy đủ** (360px → 2560px). Mobile < 900px: bỏ cuộn ngang ghim, giảm hiệu ứng nặng, tắt con trỏ và tilt, vẫn giữ cảm giác storytelling.
- Tôn trọng `prefers-reduced-motion`.
- SEO + Open Graph, HTML semantic, focus state, alt ảnh, tương phản đạt WCAG AA.
- Lighthouse mobile Performance ≥ 85.
- Code sạch, chia component rõ ràng (Loader, Hero, About, Skills, Projects, CaseStudy, Marquee, Contact, Cursor, InkTransition, ShaderBackground).

Tham khảo bản design demo trong `design/index.html` và spec trong `docs/superpowers/specs/2026-12-01-portfolio-design.md`.
