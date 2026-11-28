# 👕 OverFIT Merch — Merchandise Cho Sinh Viên AI & IT

> **Website thương mại điện tử tĩnh (Static Site)** giới thiệu và bán các sản phẩm Merchandise phong cách meme dành cho sinh viên ngành Trí tuệ nhân tạo & Công nghệ thông tin.  
> Thực hiện bởi **Nhóm Medium Rare** (Lớp **26TNT1**) — **Đồ án 1** môn *Giới thiệu ngành Trí tuệ nhân tạo (CSC00009)*, Trường Đại học Khoa học Tự nhiên, ĐHQG-HCM (HCMUS).

---

## 🌟 Giới Thiệu Dự Án

**OverFIT Merch** ra đời từ những đêm chạy deadline và train model của sinh viên công nghệ — biến văn hóa AI/IT và meme học đường thành trang phục, phụ kiện mang đậm dấu ấn cá nhân để tự tin sử dụng từ giảng đường đến phòng lab.

### ✨ Tính năng & Điểm nổi bật
- 🛍️ **46 sản phẩm đa dạng:** Áo hoodie, áo thun, lót chuột, keycap, móc khóa, ốp lưng, sổ tay, sticker...
- 🔍 **Danh mục & Bộ lọc trực quan:** Phân loại sản phẩm rõ ràng trên trang `/products/` và trang chi tiết riêng biệt (`/products/<slug>/`).
- 🛒 **Giỏ hàng tiện lợi (Client-side):** Lưu trữ trạng thái giỏ hàng bằng `localStorage` (`assets/js/cart.js`), hỗ trợ thêm/xóa, điều chỉnh số lượng và đặt hàng nhanh.
- 🎠 **Carousel mượt mà:** Slider danh mục mượt mà bằng Vanilla JavaScript thuần, không phụ thuộc jQuery.
- 📱 **Responsive đa thiết bị:** Tương thích tốt trên Laptop/Desktop, Android và iOS (Safari/WebKit).
- ⚡ **Tối ưu tốc độ:** Xây dựng bằng **Hugo Extended**, thời gian biên dịch ~1 giây.

---

## 🗺️ Các Trang Chính Trên Giao Diện

| Đường dẫn | Mô tả |
| :--- | :--- |
| `/` | Trang chủ (Hero, Giới thiệu ngắn, Nhận xét, Dịch vụ, Sản phẩm nổi bật, Danh mục, Liên hệ) |
| `/about/` | Giới thiệu nhóm Medium Rare, thành viên, quy trình 4 bước và FAQ |
| `/products/` | Danh sách toàn bộ 46 sản phẩm & bộ lọc danh mục |
| `/products/<slug>/` | Trang chi tiết từng sản phẩm và nút thêm vào giỏ hàng |
| `/contacts/` | Thông tin liên hệ, bản đồ và biểu mẫu gửi lời nhắn |

---

## 📂 Cấu Trúc Thư Mục

```text
soft-serve-fe-2-main/
├── assets/
│   ├── js/cart.js           # Xử lý giỏ hàng (LocalStorage + Drawer UI)
│   └── scss/                # Stylesheet Sass/SCSS (bao gồm custom.scss)
├── content/en/
│   ├── about/_index.md      # Nội dung trang Giới thiệu
│   ├── contacts/_index.md   # Nội dung trang Liên hệ
│   └── projects/            # Dữ liệu 46 sản phẩm (.md) và _index.md
├── data/en/
│   ├── aboutpage.yml        # Dữ liệu thành viên, quy trình, FAQ trang Giới thiệu
│   ├── contactspage.yml     # Dữ liệu trang Liên hệ
│   └── homepage.yml         # Dữ liệu các section trên Trang chủ
├── layouts/                 # HTML templates & partials của Hugo
├── static/
│   ├── fav/                 # Bộ favicon & webmanifest
│   └── images/              # Hình ảnh sản phẩm, banner, thành viên, icon
├── config.toml              # Cấu hình Hugo (menu, liên hệ, permalinks, params)
├── netlify.toml             # Cấu hình build tự động khi deploy lên Netlify
└── LICENSE                  # Giấy phép mã nguồn mở MIT
```

---

## 🚀 Hướng Dẫn Cài Đặt & Chạy Dự Án

### Yêu cầu môi trường
- Cài đặt **[Hugo Extended](https://gohugo.io/installation/)** (khuyến nghị phiên bản `v0.140.0` trở lên; đã kiểm thử ổn định trên `v0.169.0+extended`).

### Các lệnh sử dụng
1. **Chạy máy chủ phát triển cục bộ (Live Reload):**
   ```bash
   hugo server
   ```
   Sau đó mở trình duyệt và truy cập: `http://localhost:1313/`

2. **Biên dịch bản sản xuất (Production Build):**
   ```bash
   hugo --cleanDestinationDir --environment production
   ```
   Toàn bộ website tĩnh hoàn chỉnh sẽ được xuất ra thư mục `public/`.

3. **Triển khai trực tuyến miễn phí (Netlify):**
   - Đẩy mã nguồn lên GitHub và kết nối với [Netlify](https://www.netlify.com/) (Netlify tự đọc cấu hình từ `netlify.toml`), hoặc kéo thả thư mục `public/` sau khi build lên [Netlify Drop](https://app.netlify.com/drop).

---

## 👥 Nhóm Thực Hiện — Medium Rare (Lớp 26TNT1)

| Thành viên | Vai trò |
| :--- | :--- |
| **Trần Thiên Phúc** | Nhóm trưởng — Lên ý tưởng, thiết kế sản phẩm, phát triển web chính |
| **Phan Hải Đăng** | Thành viên — Lên ý tưởng, thiết kế sản phẩm, hỗ trợ thiết kế web |
| **Nguyễn Đình Nam** | Thành viên — Lên ý tưởng, thiết kế sản phẩm, poster |
| **Huỳnh Ngọc Nhân** | Thành viên — Lên ý tưởng, thiết kế sản phẩm, hỗ trợ làm web |
| **Nguyễn Ngọc Quang Trường** | Thành viên — Lên ý tưởng, thiết kế sản phẩm, hỗ trợ thiết kế web |

---

## 📄 Bản Quyền & Ghi Nhận Nguồn Gốc

- Nội dung, thiết kế sản phẩm và tùy biến giao diện thuộc về **Nhóm Medium Rare (HCMUS)**.
- Giao diện nền tảng được phát triển và tùy biến dựa trên theme mã nguồn mở **Prizma** của tác giả *Anastasiia Berest* theo giấy phép [MIT License](LICENSE).
