# 📖 AZ-Labs Suite — Hướng dẫn sử dụng toàn diện

> **Bộ công cụ sản xuất nội dung AI tự động từ A–Z.**
> Gom từ 3 ứng dụng: **ContentTool** • **Yosea Auto Content** • **V30 MasterPrompt**

---

## 🗂️ Tổng quan hệ sinh thái

| Ứng dụng | Vai trò chính | Nền tảng |
|---|---|---|
| **ContentTool** (AZ-Labs V3.7) | Trung tâm điều phối toàn bộ pipeline sản xuất content AI | PyQt6, Desktop |
| **Yosea Auto Content V6** | Video-to-Video transformation, Text-to-Video, Thư viện Style | PyQt6, Desktop |
| **V30 MasterPrompt** | SRT → Veo3 batch prompt generator (chuyên biệt) | CustomTkinter, Desktop |

### 🔗 Tính năng trùng lặp đã tích hợp

> [!NOTE]
> Các tính năng sau có mặt ở nhiều ứng dụng — chỉ mô tả **một lần**, ở phần chi tiết nhất.

| Tính năng | Yosea | V30 | ContentTool | Ghi chú |
|---|:---:|:---:|:---:|---|
| Tạo prompt Veo3 từ SRT | ✗ | ✅ | ✅ (tab Veo3) | ContentTool = phiên bản nâng cấp |
| Quản lý Style preset | ✅ | ✅ | ✅ (tab Veo3) | ContentTool hợp nhất |
| Viết kịch bản AI | ✅ (Text→Video) | ✗ | ✅ (tab Rewrite) | ContentTool = đa chế độ |
| Video-to-Video (Vision) | ✅ | ✗ | ✗ | Chỉ có ở Yosea |

---

## 📱 PHẦN 1: ContentTool (AZ-Labs V3.7)

> Trung tâm sản xuất nội dung AI — 9 tab chức năng.

### 1.1 📊 SEO Generator

**Mục đích**: Tạo tiêu đề, mô tả, hashtag tối ưu SEO cho video YouTube.

| Chức năng | Mô tả |
|---|---|
| Nhập script/content | Paste nội dung video gốc |
| Tạo Title công thức | AI sinh nhiều tiêu đề theo các công thức SEO (Hook, Power Words...) |
| Tạo Description | Mô tả YouTube chuẩn SEO với timestamps, CTA |
| Thumbnail ideas | Gợi ý text + concept cho thumbnail |
| Raw Output | Xem đầy đủ kết quả AI (debug) |

**Cách dùng**:
1. Paste kịch bản → bấm **Generate**
2. Xem kết quả ở 3 tab con: *Titles & Thumbnails*, *Full SEO Description*, *Raw Output*
3. Copy tiêu đề + mô tả yêu thích

---

### 1.2 🌪️ Script Mixer (Remix)

**Mục đích**: Trộn 2 kịch bản khác chủ đề thành 1 kịch bản mới, độc đáo.

| Chức năng | Mô tả |
|---|---|
| Add Files | Thêm file .txt kịch bản (kéo thả hoặc browse) |
| Batch Queue | Xếp nhiều job remix vào hàng đợi |
| AI Remix | AI phân tích 2 nguồn → tạo kịch bản hợp nhất |
| Source Map | Bản đồ nguồn gốc — xem đoạn nào lấy từ file nào |
| Transfer → Manual Cut | Gửi kết quả trực tiếp sang tab Video Cutter |

**Cách dùng**:
1. Thêm 2 file script → đặt vào 1 job
2. Cấu hình Batch (model, word count target) → bấm **START**
3. Xem kết quả remix + source map

---

### 1.3 ✍️ Rewrite Tool

**Mục đích**: Viết lại/cải thiện kịch bản bằng AI theo hệ thống 4D (Domain/Concept/Arc/Perspective).

| Chức năng | Mô tả |
|---|---|
| Hệ thống 4D | **Domain** (lĩnh vực), **Concept** (chủ đề), **Arc** (cấu trúc), **Perspective** (góc nhìn) |
| 2-Pass Rewrite | Pass 1: Phân tích cấu trúc → Pass 2: Viết tuần tự theo chunk |
| Batch Processing | Xử lý nhiều script cùng lúc |
| Google Docs Import | Nhập script trực tiếp từ Google Docs URL |
| Output → Tiếng Việt/Anh | Hỗ trợ đa ngôn ngữ |

**Cách dùng**:
1. Chọn **Domain** → **Concept** → **Arc** → **Perspective** (hoặc để mặc định)
2. Thêm file script hoặc paste Google Docs URL
3. Bấm **START** → AI phân tích rồi viết lại từng phần
4. Kết quả output theo format: Section → Word count → Nội dung

---

### 1.4 🎯 Script Matcher

**Mục đích**: AI phân tích một pool script → gợi ý cặp nào nên Remix, cái nào nên Rewrite.

| Chức năng | Mô tả |
|---|---|
| Script Pool | Thêm nhiều file .txt / Scan thư mục / Import Google Docs |
| AI Pairing | Phân tích nội dung → tìm cặp đôi tương thích (score %) |
| Remix vs Rewrite | Đề xuất: cặp tốt → Remix, script lẻ → Rewrite |
| 1-Click Transfer | Bấm **PROCESS** → tự động gửi pairs → Remix tab, singles → Rewrite tab |
| Session Recovery | Tự lưu pool, crash xong mở lại vẫn còn |

**Cách dùng**:
1. Bỏ ≥2 script vào pool (kéo thả, browse, scan folder, Google Docs)
2. Bấm **🤖 Analyze Pool** → AI ghép cặp
3. Review kết quả: ✅ tick cặp muốn remix, ✏️ tick script muốn rewrite
4. Bấm **▶ PROCESS** → chuyển sang tab tương ứng

---

### 1.5 ✂️ Video Cutter (Manual Cut)

**Mục đích**: Cắt ghép video theo Source Map — tạo raw footage từ nhiều nguồn.

| Chức năng | Mô tả |
|---|---|
| Multi-Source | Xử lý dự án có clip lấy từ nhiều video gốc khác nhau |
| Smart Paste | Paste Source Map (Name \| File \| Timecode) → tự tạo cut list |
| GPU Acceleration | Hỗ trợ NVENC (h264_nvenc) cho card NVIDIA — render nhanh hơn |
| CPU/GPU Toggle | Chuyển đổi giữa libx264 (CPU) và h264_nvenc (GPU) |
| Cross Fade | Transition mượt giữa các clip |

**Cách dùng**:
1. Paste Source Map từ Remix tab (hoặc nhập thủ công)
2. Chọn folder chứa video gốc
3. Chọn CPU/GPU → bấm **CUT** → render video cuối

---

### 1.6 🎬 Veo3 Prompt

**Mục đích**: Tạo prompt hàng loạt cho Veo3 từ file SRT (phụ đề), có style + timecode.

> [!IMPORTANT]
> Đây là phiên bản nâng cấp hợp nhất của **V30 MasterPrompt**. Mọi tính năng V30 đều có ở đây.

| Chức năng | Mô tả |
|---|---|
| Project Scanning | Quét thư mục → tự tìm file SRT |
| SRT → Prompt | Đọc SRT → gom theo 5s → AI viết prompt chi tiết cho mỗi segment |
| Style Preset | Quản lý thư viện style (thêm/sửa/xóa), xem preview prompt |
| AI Style Analyzer | 🔍 Upload ảnh tham chiếu → AI phân tích → tạo style tự động |
| Ref Image | Đính kèm ảnh tham chiếu để AI "nhìn" phong cách |
| Character/B-Roll Mode | 2 chế độ: nhân vật chính hoặc cảnh phụ |
| Batch Processing | Xử lý nhiều file SRT cùng lúc |
| Merge Output | Gộp nhiều SRT output thành 1 project hoàn chỉnh |
| Duration Control | Tùy chỉnh giây/prompt (mặc định 5s) |
| Per-file Style | Mỗi file SRT có thể chọn style riêng |

**Cách dùng**:
1. Cấu hình: Chọn **Style** (xem preview prompt bên dưới) + **Mode** + **Ref Image**
2. Bấm **Scan Folder** → chọn thư mục dự án
3. Tick file SRT cần xử lý → bấm **START**
4. Xem kết quả: mỗi segment = Timecode + Dialog + Veo3 Prompt

---

### 1.7 📺 YouTube Pro

**Mục đích**: Quét channel/playlist + tải video YouTube.

| Chức năng | Mô tả |
|---|---|
| Scanner | Quét playlist/channel → lấy URL, title, duration |
| Downloader | Tải video hàng đợi, retry tự động khi lỗi |
| yt-dlp Backend | Dùng yt-dlp wrapper mạnh mẽ |

**Cách dùng**:
1. Paste URL playlist/channel → bấm **Scan**
2. Chọn video muốn tải → bấm **Download**

---

### 1.8 🔗 Pipeline

**Mục đích**: Quy trình tự động 5 bước — từ URL video đến kịch bản hoàn chỉnh.

| Chức năng | Mô tả |
|---|---|
| Input URL Pairs | Nhập cặp (YouTube URL + Google Docs URL) |
| Hệ thống 4D | Cấu hình Domain/Concept/Arc/Perspective cho toàn bộ pipeline |
| 5-Step Auto | Tự động: Download → Phân tích → Rewrite → Format → Output |
| Bulk Import | Paste nhiều cặp URL cùng lúc, hoặc import CSV |
| Batch Queue | Xếp hàng xử lý nhiều cặp |

**Cách dùng**:
1. Chọn 4D preset (Domain → Concept → Arc → Perspective)
2. Thêm cặp YT+Doc URL (thủ công, paste bulk, hoặc CSV)
3. Bấm **START** → pipeline chạy tự động 5 bước
4. Xem kết quả và log

---

### 1.9 🤖 Director AI

**Mục đích**: AI phân tích nội dung kênh → đề xuất cấu hình 4D + Veo3 Style phù hợp.

| Chức năng | Mô tả |
|---|---|
| Input | Nhập cặp (YouTube URL + Google Docs URL) — AI đọc cả video lẫn script |
| 4D Analysis | AI đề xuất Domain, Concept, Perspective, Arc tối ưu |
| Veo3 Style Suggest | Đề xuất style phù hợp; nếu chưa có → tạo prompt mới |
| Cross-Check | Kiểm tra giá trị đề xuất có tồn tại trong catalog hay không |
| Results Dialog | Popup bảng chi tiết: xem reasoning, confidence %, status |
| 1-Click Apply | **Apply 4D → Pipeline**: set combo trên Pipeline tab |
| 1-Click Add | **Add Style → Veo3**: thêm style mới vào Veo3 tab |
| Tier Selection | Flash (nhanh/rẻ) hoặc Pro (chính xác hơn) |

**Cách dùng**:
1. Thêm cặp YT+Doc URL
2. Chọn Tier (Flash/Pro) → bấm **🤖 ANALYZE**
3. Xem dialog kết quả: click từng row để xem reasoning chi tiết
4. Tick ✔ items muốn apply → bấm **Apply 4D** hoặc **Add Style**

---

## 📱 PHẦN 2: Yosea Auto Content V6

> Chuyên biệt: Video-to-Video transformation + Text-to-Video.

### 2.1 📝 Text to Video

**Mục đích**: Viết kịch bản từ chủ đề → chuyển thành prompt AI để gen video.

> [!NOTE]
> Tính năng tương tự **Rewrite Tool** trong ContentTool nhưng đơn giản hơn, chỉ 3 bước.

| Bước | Mô tả |
|---|---|
| 1. Viết Kịch Bản | Nhập chủ đề → AI viết kịch bản 5 cảnh |
| 2. Tạo Prompt | Chọn Style → AI chuyển kịch bản thành Image/Video Prompt (JSON) |
| 3. Xuất File | Lưu prompt ra file .txt |

---

### 2.2 🎬 Video to Video

**Mục đích**: "Phẫu thuật thẩm mỹ" video — giữ chuyển động (Motion), thay đổi hoàn toàn giao diện.

> [!IMPORTANT]
> Tính năng **ĐỘC QUYỀN** của Yosea — không có trong ContentTool hay V30.

**Quy trình 4 bước**:

| Bước | Tên | Chi tiết |
|---|---|---|
| 1 | **Quản lý Input** | Import video, đặt Version, Xóa Data Cũ (clear cache) |
| 2 | **Định hướng (Topic)** | Tiêu đề GỐC (input) + Tiêu đề MỚI (output) cho AI transform |
| 3 | **Chọn Gia Vị** | Cuts (5s/ảnh), Mode (Auto/Mix/Random), Style + Bối cảnh + Góc quay |
| 4 | **Test & Chạy** | Chuột phải → Test Cắt / Test Vision / Test Prompt → Chạy toàn bộ |

**Tính năng nâng cao**:
- **Vision AI**: AI "nhìn" từng keyframe, hiểu hành động
- **Swap & Replace**: Giữ motion, thay subject theo topic mới
- **Upscale/Rescale**: Điều chỉnh tỷ lệ tự động theo topic
- **B-Roll Insertion**: Tự chèn cảnh phụ giữa các main shot

---

### 2.3 🎨 Thư viện Style

**Mục đích**: Quản lý "Tam Giác Vàng" — Style + Bối cảnh + Góc quay + B-Roll.

> [!NOTE]
> ContentTool (tab Veo3) cũng quản lý style, nhưng Yosea có hệ thống chi tiết hơn với 4 danh mục riêng.

| Danh mục | Mô tả | Ví dụ |
|---|---|---|
| **Style** | Phong cách hình ảnh | Anime, Cinematic, 3D Disney |
| **Bối cảnh (Context)** | Địa điểm/không gian | Trong nhà, Ngoài trời, Rừng rậm |
| **Góc quay (Camera)** | Cách đặt máy quay | Close-up, Drone shot, POV |
| **B-Roll** | Cảnh chèn phụ trợ | Sparks, Rain drops, Cityscape |

**Quy tắc quan trọng**: Góc quay + B-Roll phải phù hợp với Bối cảnh (VD: không dùng Drone Shot trong phòng hẹp).

**Thao tác**:
- **Thêm/Sửa/Xóa thủ công**: Nhập Key + Prompt → Lưu
- **Dịch thuật 🇻🇳**: Dịch mô tả style sang Tiếng Việt
- **AI tạo mới 🚀**: Chọn bối cảnh + số lượng → AI sinh góc quay/B-Roll phù hợp

---

### 2.4 ⚙️ Cấu hình API

| Mục | Mô tả |
|---|---|
| API Key | Nhập key Gemini/OpenRouter |
| Base URL | URL endpoint API |
| Model | Chọn model AI sử dụng |
| System Prompt | Tùy chỉnh luật (JSON format, negative prompt...) |

---

### 2.5 📜 Nhật ký (Log)

Log chi tiết toàn bộ hoạt động, lỗi, kết quả API.

---

## 📱 PHẦN 3: V30 MasterPrompt (Style Master + Duration)

> Tool đơn giản, chuyên xử lý SRT → Veo3 Prompt theo lô.

> [!NOTE]
> Toàn bộ tính năng V30 đã được tích hợp và nâng cấp trong **ContentTool tab Veo3 Prompt**. V30 vẫn hoạt động độc lập cho workflow đơn giản.

| Chức năng | Mô tả |
|---|---|
| Import SRT | Thêm file .srt phụ đề |
| Style Management | Thêm/Sửa/Xóa style presets |
| Duration Control | Slider chỉnh giây/prompt (mặc định 5s) |
| Ref Image | Ảnh tham chiếu cho AI "nhìn" phong cách |
| Batch Processing | Xử lý nhiều file SRT, mỗi file có style riêng |
| Output SRT | Xuất file SRT mới: Timecode + Dialog + Veo3 Prompt |
| Per-file Style | Mỗi file SRT chọn style riêng từ dropdown |
| Sequential Context | AI giữ context liên tục giữa các batch (15 prompt/lô) |

**Cách dùng**:
1. Thêm file SRT → chọn style cho từng file
2. Chỉnh Duration (5s mặc định)
3. (Tùy chọn) Thêm ảnh tham chiếu
4. Bấm **▶ Run All** hoặc **Run** cho từng file
5. Kết quả: file Output trong cùng thư mục

---

## 🔧 PHẦN 4: Cấu hình chung

### API & Model

Cả 3 ứng dụng đều sử dụng Google Gemini API (hoặc OpenRouter):

| Cài đặt | Mô tả |
|---|---|
| API Key | Nhập ở tab Settings/Cấu hình |
| Model | `gemini-2.0-flash` (nhanh), `gemini-2.0-pro` (chính xác) |
| Base URL | Mặc định: `https://generativelanguage.googleapis.com/v1beta` |

### License

- **Hardware ID (HWID)**: Mỗi máy có mã cứng riêng
- **License Key**: Nhập key để kích hoạt (có thời hạn)
- **Free Credits**: Yosea cung cấp lượt chạy miễn phí hàng ngày (reset 24h)

### Theme

ContentTool hỗ trợ Auto/Dark/Light theme (qdarktheme).

---

## 📋 PHẦN 5: Tóm tắt so sánh

| Tính năng | ContentTool | Yosea V6 | V30 |
|---|:---:|:---:|:---:|
| SEO YouTube | ✅ | ✗ | ✗ |
| Script Mixer/Remix | ✅ | ✗ | ✗ |
| Script Rewrite (4D) | ✅ | ✅ (đơn giản) | ✗ |
| Script Matcher (AI pair) | ✅ | ✗ | ✗ |
| Video Cutter | ✅ | ✗ | ✗ |
| Veo3 Prompt (SRT) | ✅ | ✗ | ✅ |
| YouTube Scanner/Download | ✅ | ✗ | ✗ |
| Pipeline (5-step auto) | ✅ | ✗ | ✗ |
| Director AI (4D suggest) | ✅ | ✗ | ✗ |
| Video-to-Video (Vision) | ✗ | ✅ | ✗ |
| Thư viện Style + B-Roll | ✅ (cơ bản) | ✅ (nâng cao) | ✅ (cơ bản) |
| GPU Acceleration | ✅ (NVENC) | ✗ | ✗ |
| Session Recovery | ✅ | ✗ | ✗ |

---

## 🚀 Workflow gợi ý

### Workflow 1: Remake Video (End-to-End)
```
YouTube Pro (tải video)
    → Script Mixer (trộn 2 script)
    → Video Cutter (cắt footage)
    → Veo3 Prompt (tạo prompt AI cho video mới)
```

### Workflow 2: Pipeline tự động
```
Director AI (phân tích kênh → đề xuất 4D + style)
    → Pipeline (auto 5-step: download → analyze → rewrite → format → output)
    → Veo3 Prompt (gen video prompts)
```

### Workflow 3: Video-to-Video (Yosea)
```
Import video gốc
    → Đặt topic mới (VD: Cyberpunk Robot)
    → Chọn style + bối cảnh + góc quay
    → Test Vision + Test Prompt
    → Run → Video mới hoàn toàn
```

---

*Tài liệu này được tạo tự động bởi AZ-Labs Assistant • Cập nhật: 2026-02-12*
