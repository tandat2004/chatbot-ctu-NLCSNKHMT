# BẢNG TỔNG HỢP THÔNG SỐ & DỮ LIỆU KỸ THUẬT DỰ ÁN (ĐỂ ĐIỀN MẪU NIÊN LUẬN)

> **Lưu ý:** Toàn bộ số liệu trong tài liệu này được trích xuất và kiểm chứng trực tiếp từ mã nguồn, tệp dữ liệu trên đĩa (`data_pipeline/data/`) và cơ sở dữ liệu (`rag_pipeline/db/chroma_db/chroma.sqlite3`) tính đến **05/12/2026**.  
> Tài liệu được cấu trúc khớp theo dàn ý mẫu **Niên luận cơ sở ngành Khoa học máy tính** để bạn tra cứu và điền vào từng chương.

---

## ⚠️ ĐỐI CHIẾU NHANH CÁC THÔNG SỐ HAY NHẦM (CODE THỰC TẾ VS BÁO CÁO CŨ)

Nếu tham khảo lại `README.md` hoặc báo cáo từng giai đoạn trước đây, cần dùng **cột bên phải (Giá trị thực tế hiện tại)** để đảm bảo đồng nhất 100% với mã nguồn khi bảo vệ:

| Hạng mục | Số liệu cũ trong báo cáo/README | **Số liệu ĐÚNG trong mã nguồn & dữ liệu hiện tại** | Vị trí kiểm chứng |
|:---|:---|:---|:---|
| Tổng số tệp trong `1_raw/` | 96 tệp (`README.md`) | **97 tệp** (`62 DOCX, 31 PDF, 2 XLSX, 1 PPTX, 1 TXT`, tổng **124,42 MB**) | `data_pipeline/data/1_raw/` |
| Số tài liệu đưa vào `documents.jsonl` | 88 tài liệu (`README.md`) | **89 tài liệu** (`61 DOCX, 28 PDF`, tổng **704.558 ký tự**) | `data_pipeline/data/2_processed/documents.jsonl` |
| Số lượng Chunks (`chunks.jsonl`) | 670 chunks (`README.md`) | **694 chunks** (TB **762,66 ký tự/chunk**) | `data_pipeline/data/2_processed/chunks.jsonl` |
| Tổng Vector trong ChromaDB | 1.113 vectors (`README.md`) | **1.168 vectors** (`694 doc` + `474 faq`) | `rag_pipeline/db/chroma_db/chroma.sqlite3` |
| Tỷ lệ chunk dài `300–1.000` ký tự | `> 85%` (`BAO_CAO_GIAI_DOAN_2.md`) | **68,59%** (`476/694`); nếu tính dải `200–1.000` là **76,22%** (`529/694`) | `chunks.jsonl` |
| Tham số `temperature` mặc định | `0.1` (`BAO_CAO_GIAI_DOAN_3.md`) | **`0.2`** | `rag_pipeline/api.py` (dòng 128), `generate.py` (dòng 231) |
| Endpoint API Chat | `POST /api/chat` (`BAO_CAO_GIAI_DOAN_3.md`) | **`POST /chat`** | `rag_pipeline/api.py` (dòng 168), `js/app.js` (dòng 141) |

---

## THÔNG TIN CHUNG ĐỀ TÀI (TRANG BÌA & PHẦN GIỚI THIỆU)

- **Tên đề tài:** Xây dựng trợ lý ảo hỗ trợ tân sinh viên Trường Đại học Cần Thơ (ứng dụng kiến trúc RAG — Retrieval-Augmented Generation)
- **Sinh viên thực hiện:** Hà Tấn Đạt — MSSV: `B2410712` — Khóa `50`
- **Ngành:** Khoa học máy tính — Khoa Công nghệ Thông tin & Truyền thông, Trường Đại học Cần Thơ
- **Đối tượng phục vụ:** Tân sinh viên Trường Đại học Cần Thơ (tập trung dữ liệu quy chế/học vụ áp dụng cho Khóa 52 và sinh viên đại học chính quy)
- **Phạm vi dữ liệu:** Văn bản quy chế, thông báo, lịch học, học phí, học bổng, ký túc xá, biểu mẫu hành chính và bộ hỏi–đáp thực tế của ĐH Cần Thơ.
- **Công nghệ cốt lõi:**
  - Tiền xử lý & bóc tách tài liệu: **IBM Docling `2.132.0`** + Heuristic Metadata & Regex.
  - Mô hình nhúng vector (Embedding): **`BAAI/bge-m3`** (1.024 chiều, chạy cục bộ qua `sentence-transformers 6.1.0`).
  - Cơ sở dữ liệu Vector: **ChromaDB `1.5.9`** (lưu trữ cục bộ Persistent).
  - Mô hình ngôn ngữ lớn (LLM): Hỗ trợ đa nhà cung cấp — mặc định **Groq (`openai/gpt-oss-20b`)**, dự phòng **OpenAI (`gpt-4o-mini`)** và **Google Gemini (`gemini-2.5-flash`)**.
  - Backend API: **FastAPI `0.142.2`** + **Uvicorn `0.53.0`** + **Pydantic `2.12.5`**.
  - Frontend Web: **HTML5 / CSS3 / Vanilla JavaScript (SPA 2 chế độ)** + **Marked.js** + **Web Storage (`localStorage`)**.

---

## CHƯƠNG 1. MÔ TẢ BÀI TOÁN

### 1.1. Các chức năng chính đã xây dựng của hệ thống
1. **Hỏi đáp ngôn ngữ tự nhiên dựa trên tài liệu (RAG):** Tiếp nhận câu hỏi tiếng Việt tự do, truy xuất top-$k$ đoạn tri thức liên quan nhất trong ChromaDB và tổng hợp câu trả lời bám sát ngữ cảnh, có đánh số trích dẫn `[1]`, `[2]`, hạn chế ảo giác (hallucination).
2. **Phản hồi nhanh câu chào hỏi / cảm ơn (Fast Path):** Nhận diện các câu xã giao ngắn (`check_greeting` trong `api.py`) để trả lời tức thì không cần gọi Vector DB và LLM.
3. **Phân loại chủ đề câu hỏi tự động:** Gắn nhãn chủ đề lên từng phản hồi (`💰 Tài chính & Học bổng`, `🏠 Ký túc xá & Đời sống`, `👥 Đoàn - Hội & Phong trào`, `📋 Thủ tục & Dịch vụ`, `📚 Đào tạo & Học vụ`, `🔍 Thông tin chung`, `💬 Trò chuyện`).
4. **Hiển thị nguồn tài liệu tham khảo & Tải văn bản gốc:**
   - Gắn thẻ tài liệu theo định dạng (`PDF`, `DOCX`, `XLSX`) dưới mỗi câu trả lời.
   - Cho phép bấm trực tiếp vào số trích dẫn `[1]`, `[2]` hoặc thẻ nguồn để mở Modal xem nguyên văn đoạn trích (tối đa 500 ký tự).
   - Cho phép tải tệp văn bản gốc từ `data_pipeline/data/1_raw/` qua API `/download/{filename}`.
   - Cung cấp cửa sổ **Kho Tài liệu & Biểu mẫu** (`GET /api/documents`) cho phép tìm kiếm theo từ khóa và tải về toàn bộ tài liệu gốc.
5. **Giao diện Web 2 chế độ & Tiện ích hỗ trợ sinh viên:**
   - **Portal View (Trang chủ):** Thanh tìm kiếm Hero + 6 thẻ danh mục hỏi nhanh.
   - **Chat View:** Luồng hội thoại Markdown, nút quay về trang chủ, nút làm mới cuộc trò chuyện.
   - **Lưu lịch sử hội thoại:** Lưu tự động trên trình duyệt bằng `localStorage` (`ctu_student_chat_history_v1`), tự khôi phục khi tải lại trang.
   - **Gợi ý câu hỏi theo ngữ cảnh (Follow-up Chips):** Tự động đổi 4 câu hỏi gợi ý tiếp theo dựa trên chủ đề và nội dung câu hỏi gần nhất.
6. **Nạp dữ liệu tăng trưởng (Incremental Ingestion):** Công cụ dòng lệnh `ingest_file.py` cho phép bóc tách, cắt chunk và `upsert` một tài liệu PDF/DOCX mới vào ChromaDB mà không cần xây dựng lại toàn bộ cơ sở dữ liệu.

### 1.2. Thống kê tập dữ liệu đầu vào & đầu ra

#### A. Nguồn thu thập ban đầu (`data_pipeline/`)
- **Script thu thập FAQ (`crawl.py`):** Kết nối WebSocket tới chatbot tham chiếu K52 Buddy (`wss://aibot.vnpttiengiang.vn/ws/chat/ws_stream`), sử dụng bộ **443 câu hỏi** kịch bản chia thành **20 nhóm chủ đề**. Kết quả lưu tại `data_pipeline/data/3_faq/ctu_chatbot_qa.csv`.
- **Script tải tài liệu gốc (`download_source_files.py`):** Danh sách **137 `FILE_IDS`** từ API bot tham chiếu (`GET /api/files/download/{file_id}`). Kết hợp bổ sung tài liệu chính thức của CTU tạo thành kho `1_raw/`.

#### B. Kho tài liệu thô (`data_pipeline/data/1_raw/`)
- **Tổng số tệp tin:** **97 tệp** — Tổng dung lượng: **124,42 MB**
- **Phân bố theo định dạng tệp:**
  - `.docx`: **62 tệp** (63,92%)
  - `.pdf`: **31 tệp** (31,96%)
  - `.xlsx`: **2 tệp** (`BM_36.Mẫu đơn đăng ký vay vốn theo lớp.xlsx`, `Thoi khoa Bieu K52_Daitra.xlsx`)
  - `.pptx`: **1 tệp** (`CTU PowerPoint Template.pptx`)
  - `.txt`: **1 tệp** (`Kiosk hỗ trợ cấp giấy tờ hành chính tự động cho tâm sinh viên.txt`)

#### C. Kết quả tiền xử lý & lọc dữ liệu (`data_pipeline/data/2_processed/report.csv` & `documents.jsonl`)
Trong **93 tệp** (`.docx`/`.pdf`) được đưa qua pipeline `process_docs_gpt.py`:
- **Thành công (`ok`):** **89 tài liệu** (`61 DOCX` + `28 PDF`), xuất ra 89 file văn bản sạch tại `2_processed/text/*.txt` và 89 bản ghi trong `documents.jsonl`.
- **Bỏ qua do trùng tên (`trung_ten`):** **2 tệp** (`2026-07-10-TB2217-DHCT_Thong-bao-xet-tuyen-CTCLC-va-CTTT_PT5_2026.signed.signed.signed.pdf` trùng với bản `.docx`; `30-7-2026_KH_SHNAM_26signedsignedsignedsigned.pdf` trùng với `30-7-2026 KH_SHNAM_26.signed.signed.signed.signed.pdf`).
- **Cảnh báo rỗng / lỗi bóc tách (`can_kiem_tra`, dưới 50 ký tự text):** **2 tệp** (`Cach xem thoi khoa bieu.docx`, `10-8-2026_thong_bao_trien_khai_hoc_bong_VietHope_2026signed.pdf`).
- **4 tệp ngoài định dạng `.docx/.pdf`** (`.xlsx`, `.pptx`, `.txt`) không đưa vào Docling chunking, vẫn được phục vụ tải về qua `/api/documents` và `/download/{filename}`.

**Thống kê chi tiết 89 tài liệu chuẩn hóa (`documents.jsonl`):**
- **Tổng số ký tự văn bản sạch:** **704.558 ký tự** (trung bình **7.916,38 ký tự/tài liệu**; nhỏ nhất **525**; lớn nhất **73.518**).
- **Tổng số trang ghi nhận (trên 28 file PDF có thuộc tính `pages`):** **166 trang**.
- **Phân loại theo loại văn bản (`doc_type`):**
  - `don` (Đơn từ): **40**
  - `khac` (Tài liệu hướng dẫn/cẩm nang/danh sách): **22**
  - `thong_bao` (Thông báo): **15**
  - `huong_dan` (Hướng dẫn): **4**
  - `phu_luc` (Phụ lục): **3**
  - `quyet_dinh` (Quyết định): **2**
  - `quy_trinh` (Quy trình): **1**
  - `quy_dinh` (Quy định): **1**
  - `ke_hoach` (Kế hoạch): **1**
- **Phân loại biểu mẫu (`is_form`):** `True` = **50 tài liệu**, `False` = **39 tài liệu**.
- **Phương pháp trích xuất metadata thực tế:** `heuristic` = **89/89** (phát hiện được `so_hieu`: 3 tài liệu, `ngay_ban_hanh`: 22 tài liệu, `nam`: 29 tài liệu).

#### D. Thống kê các đoạn tri thức (`data_pipeline/data/2_processed/chunks.jsonl`)
- **Tổng số chunks:** **694 chunks** (trung bình **7,80 chunks/tài liệu**; ít nhất **1**, nhiều nhất **60 chunks**).
- **Độ dài nội dung thuần (`n_chars`):**
  - Tổng số ký tự: **529.286 ký tự**
  - Trung bình: **762,66 ký tự/chunk**
  - Ngắn nhất: **41 ký tự** — Dài nhất: **3.827 ký tự** (các bảng biểu/phụ lục giữ nguyên khối)
- **Độ dài sau làm giàu ngữ cảnh (`text_with_context`):** Trung bình **836,29 ký tự/chunk**.
- **Phân bố độ dài `n_chars`:**
  - `< 200` ký tự: **21 chunks** (`3,03%`)
  - `200 – 1.000` ký tự: **529 chunks** (`76,22%`) — trong đó `300 – 1.000` ký tự là **476 chunks** (`68,59%`)
  - `> 1.000` ký tự: **144 chunks** (`20,75%`)
- **Độ phủ metadata cấu trúc:** **403/694 chunks** (`58,07%`) có `section` (`Chương > Điều`); **119/694 chunks** (`17,15%`) có `dieu`.

#### E. Thống kê ngân hàng Hỏi–Đáp (`data_pipeline/data/3_faq/ctu_chatbot_qa.csv`)
- **Tổng số cặp Hỏi–Đáp:** **474 cặp** (cột: `question`, `answer`, `source_files`).
- **Tỷ lệ có gán `source_files`:** **474/474** (`100%`).
- **Độ dài câu hỏi (`question`):** 21 – 99 ký tự (trung bình **51,25 ký tự**).
- **Độ dài câu trả lời (`answer`):** 286 – 4.962 ký tự (trung bình **1.904,31 ký tự**).
- **Tỷ lệ độ phủ `FAQ / Chunks`:** `474 / 694 = 0,683` (~**0,68** — đạt mức **TỐT** trong ngưỡng chuẩn `0,50 – 3,00` của `audit_data.py`).

---

## CHƯƠNG 2. THIẾT KẾ VÀ CÀI ĐẶT

### 2.1. Cấu trúc thư mục và phân tách mô-đun
```text
chatbot-ctu-NLCSNKHMT/
├── index.html                  # Giao diện chính SPA (313 dòng, 13.2 KB)
├── css/
│   └── style.css               # Design System CTU & Responsive CSS (1.185 dòng, 21.9 KB)
├── js/
│   ├── app.js                  # Logic điều khiển UI, LocalStorage, Follow-up, API (475 dòng, 18.3 KB)
│   └── marked.min.js           # Thư viện parse Markdown phía client (69 dòng, 39.0 KB)
├── ingest_file.py              # Script wrapper nạp nhanh 1 file ở thư mục gốc
├── data_pipeline/              # Giai đoạn 1 & 2: Thu thập, tiền xử lý, kiểm toán
│   ├── crawl.py                # Thu thập Q&A qua WebSocket (680 dòng)
│   ├── download_source_files.py# Tải tệp gốc từ danh sách 137 file IDs (259 dòng)
│   ├── list_source.py          # Lọc danh mục tên file nguồn duy nhất (65 dòng)
│   ├── process_docs_gpt.py     # Đọc Docling, làm sạch, metadata, chunking (648 dòng)
│   ├── generate_question_bank.py # Sinh câu hỏi kiểm thử theo 14 danh mục (231 dòng)
│   ├── audit_data.py           # Kiểm toán dữ liệu RAG (82 dòng)
│   └── data/                   # 1_raw/ (97 files), 2_processed/ (89 docs, 694 chunks), 3_faq/ (474 QA)
└── rag_pipeline/               # Giai đoạn 2, 3, 4: Vector DB, RAG Engine & API Server
    ├── build_vector_db.py      # Nhúng chunks + FAQ vào ChromaDB (219 dòng)
    ├── ingest_file.py          # Nạp gia tăng 1 file mới vào ChromaDB (181 dòng)
    ├── generate.py             # KnowledgeBase & Answerer RAG đa provider (320 dòng)
    ├── api.py                  # FastAPI server phục vụ Web UI & REST API (209 dòng)
    ├── evaluate_rag.py         # Kiểm thử tự động 7 test cases (53 dòng)
    └── db/chroma_db/           # ChromaDB cục bộ (29.69 MB, 1.168 vectors)
```

### 2.2. Thiết kế Cơ sở dữ liệu Vector (ChromaDB) & Lược đồ dữ liệu

#### A. Thông số ChromaDB (`rag_pipeline/db/chroma_db/chroma.sqlite3`)
- **Collection name:** `ctu_knowledge_base`
- **Embedding model:** `BAAI/bge-m3` (`SentenceTransformerEmbeddingFunction`)
- **Số chiều vector (Dimension):** **1.024**
- **Tổng số bản ghi vector:** **1.168 embeddings**
  - `chunk_type = "doc"`: **694** bản ghi
  - `chunk_type = "faq"`: **474** bản ghi
- **Dung lượng lưu trữ trên đĩa:** **29,69 MB**

#### B. Lược đồ bản ghi lưu trong ChromaDB (`build_vector_db.py`)
| Trường | Kiểu | Định dạng / Giá trị |
|:---|:---|:---|
| `id` | `str` | `doc-{chunk_id}` (VD: `doc-e3924f7712_000`) hoặc `faq-{csv_stem}-{row_idx}` |
| `document` | `str` | Với `doc`: trường `text_with_context`; Với `faq`: `"Câu hỏi: {q}\nTrả lời: {a}"` (đã loại bỏ rác ảnh markdown `![...](...)`) |
| `metadata.chunk_type` | `str` | `"doc"` hoặc `"faq"` |
| `metadata.source_file` | `str` | Tên tệp gốc (hoặc chuỗi `source_files` trong FAQ, fallback `ctu_chatbot_qa.csv`) |
| `metadata.title` | `str` | Tiêu đề văn bản (đối với `doc`) hoặc 80 ký tự đầu của câu hỏi (`q[:80]`, đối với `faq`) |
| `metadata.section` | `str` | `"Chương ... > Điều ..."` (rỗng `""` với FAQ) |
| `metadata.page` | `str` | Số trang dạng chuỗi (hoặc `"None"` / `""`) |

#### C. Lược đồ lưu lịch sử hội thoại phía Client (`localStorage` trong `js/app.js`)
- **Key:** `ctu_student_chat_history_v1`
- **Cấu trúc mỗi phần tử trong mảng JSON:**
  - Tin nhắn người dùng: `{ "role": "user", "text": string, "time": "HH:mm" }`
  - Tin nhắn trợ lý: `{ "role": "bot", "text": string, "sources": SourceObject[], "topic": string, "time": "HH:mm" }`

### 2.3. Tham số thuật toán & cấu hình cài đặt chi tiết

| Thành phần / Tệp | Tham số / Hằng số | Giá trị cài đặt thực tế | Ghi chú chức năng |
|:---|:---|:---|:---|
| **Chunking** (`process_docs_gpt.py`) | `max_chars` | `1000` ký tự | Độ dài tối đa trước khi cắt đoạn |
| | `min_chars` | `200` ký tự | Độ dài tối thiểu trước khi cho phép flush chunk |
| | `overlap` | `120` ký tự | Độ gối đầu ngữ cảnh khi cắt đoạn dài (`carry=True`) |
| | `HARD` regex | `^(#+\|CHƯƠNG\|Chương\|ĐIỀU\|Điều)\s+[\dIVXLC]+` | Ranh giới ngắt cứng theo cấu trúc văn bản |
| | `SOFT` regex | `^(\*\|-\|[IVX]+[\.\)]\|\d+(\.\d+)*[\.\)])\s+\S` | Ranh giới ngắt mềm (`len < 150` và `st["new"] >= min_chars`) |
| | Context Header | `"{title} — {section}\n{text}"` | Làm giàu ngữ cảnh trước khi nhúng |
| **Build DB** (`build_vector_db.py`) | `EMBED_MODEL` | `"BAAI/bge-m3"` | Mô hình nhúng vector 1.024 chiều |
| | `batch_size` | `100` | Số mục nhúng mỗi lô khi build toàn bộ |
| **Ingest** (`ingest_file.py`) | `batch_size` | `20` | Số chunk `upsert` mỗi lô khi nạp 1 file mới |
| **Retrieval** (`generate.py`) | `DEFAULT_K` | `10` | Số đoạn ngữ cảnh đưa vào LLM (trong `evaluate_rag.py` dùng `k = 5`) |
| | Candidate pool | `max(k * 2, k)` (`20`) | Truy xuất gấp đôi số lượng `k` trước khi xếp hạng lại |
| | Similarity score | `score = 1 - dist` | Quy đổi từ khoảng cách vector của ChromaDB |
| | `FAQ_BOOST` | `1.0` | Hệ số nhân điểm đối với `chunk_type == "faq"` |
| **Generation** (`generate.py` & `api.py`) | `DEFAULT_PROVIDER` | `"groq"` (trong `api.py`) / `"openai"` (trong `generate.py`) | Đọc từ biến môi trường `LLM_PROVIDER` |
| | `DEFAULT_MODELS` | `groq`: `"openai/gpt-oss-20b"`<br>`openai`: `"gpt-4o-mini"`<br>`gemini`: `"gemini-2.5-flash"` | Ánh xạ provider sang model mặc định |
| | `temperature` | `0.2` | Giảm tính ngẫu nhiên, bám sát ngữ cảnh |
| | `max_retries` | `3` | Số lần thử lại khi gặp lỗi HTTP `429` / `rate_limit` |
| | Retry backoff | `sleep_s = 3 * (attempt + 1)` (3s, 6s) | Thời gian chờ giữa các lần thử lại |
| | Fallback provider | `"openai"` (`gpt-4o-mini`) | Tự động chuyển sang OpenAI nếu provider chính lỗi |
| **API & UI** (`api.py`, `app.js`, `style.css`) | Host / Port | `127.0.0.1:8000` | Server Uvicorn (`reload=True`) |
| | Excerpt max len | `500` ký tự (+ `"..."`) | Độ dài đoạn trích hiển thị trên Modal nguồn |
| | Topic classes | 5 nhóm nghiệp vụ + `Thông tin chung` + `Trò chuyện` | Phân loại bằng từ khóa (`classify_topic`) |
| | Responsive breakpoint | `@media (max-width: 900px)` | Chuyển từ grid `260px 1fr` sang sidebar drawer `270px` |

### 2.4. Thiết kế các Endpoint REST API (`rag_pipeline/api.py`)

| Method | Đường dẫn | Đầu vào | Đầu ra (JSON / File) | Mô tả |
|:---:|:---|:---|:---|:---|
| `GET` | `/` | — | `index.html` (`FileResponse`) | Phục vụ trang web giao diện trực tiếp |
| `POST` | `/chat` | `{"query": "..."}` | `{"text": str, "topic": str, "sources": list}` | Bắt greeting nhanh hoặc chạy RAG + phân loại chủ đề + trích nguồn (`file`, `title`, `section`, `page`, `excerpt`, `download_url`) |
| `GET` | `/api/documents` | — | `{"total": int, "documents": list}` | Liệt kê toàn bộ tệp trong `1_raw` (`name`, `type`, `size_kb`, `download_url`) |
| `GET` | `/download/{filename}` | `filename` (path param) | `FileResponse` | Tải tệp gốc từ `1_raw` (hỗ trợ chuẩn hóa Unicode `NFC` và khớp `stem` có độ dài $\ge 4$) |

### 2.5. Thiết kế Giao diện người dùng (`index.html`, `css/style.css`, `js/app.js`)
- **Bảng màu Design System CTU:**
  - `--ctu-navy: #0b3c88`, `--ctu-navy-dark: #07295e` (Sidebar gradient)
  - `--ctu-blue: #1a56db`, `--ctu-blue-hover: #1546b3` (Nút bấm, trạng thái active)
  - `--ctu-accent-gold: #f59e0b` (Điểm nhấn huy hiệu)
  - `--bg-app: #edf3fc`, `--bg-card: #ffffff`
- **Kiểu chữ:** `Plus Jakarta Sans`, `Be Vietnam Pro`, `system-ui, sans-serif`.
- **6 thẻ danh mục Trang chủ (`#homeView`):**
  1. 💰 *Học phí & Học bổng*
  2. 📖 *Học vụ & Đào tạo*
  3. ⭐ *Điểm rèn luyện*
  4. 🏠 *Ký túc xá*
  5. 👥 *Đoàn – Hội & CLB*
  6. 📋 *Thủ tục & Dịch vụ khác*
- **5 nhóm gợi ý câu hỏi động (`updateFollowUpChips`):** Mỗi nhóm hiển thị **4 câu hỏi chip** tương ứng theo từ khóa ngữ cảnh (`tài chính/học phí/học bổng`, `ký túc xá/ktx/nội trú`, `đào tạo/học vụ/tín chỉ`, `đoàn/rèn luyện/5 tốt`, và nhóm mặc định).
- **Cơ chế Offline Fallback trên Frontend:** Nếu API backend chưa bật hoặc mất kết nối, `sendQuestion()` trong `js/app.js` hiển thị phản hồi mẫu về tiêu chí "Sinh viên 5 tốt" để giao diện vẫn trình diễn được luồng hiển thị.

---

## CHƯƠNG 3. KIỂM THỬ VÀ ĐÁNH GIÁ

### 3.1. Môi trường thực thi & Phiên bản thư viện kiểm chứng
- **Hệ điều hành:** Windows
- **Ngôn ngữ lập trình:** Python **`3.10.8`**
- **Các thư viện chính đã cài đặt và kiểm chứng:**
  - `chromadb==1.5.9`, `sentence-transformers==6.1.0`, `torch==2.14.0`
  - `docling==2.132.0`, `pymupdf==1.28.2`, `python-docx==1.2.0`
  - `fastapi==0.142.2`, `uvicorn==0.53.0`, `pydantic==2.12.5`
  - `openai==2.54.0`, `google-genai==2.28.0`, `pandas==2.3.3`, `python-dotenv==1.2.3`

### 3.2. Kết quả kiểm toán dữ liệu (`data_pipeline/audit_data.py`)
Các chỉ số đo thực tế trên kho dữ liệu hiện tại:
- **Tổng số tệp thô thu thập (`1_raw`):** `97` tệp (`124,42 MB`).
- **Tổng số văn bản chuẩn hóa (`documents.jsonl`):** `89` tệp (`61 DOCX`, `28 PDF`), tổng `704.558` ký tự.
- **Tổng số chunks (`chunks.jsonl`):** `694` chunks; độ dài trung bình `762,66` ký tự (nằm trong ngưỡng khuyến nghị `200 – 1.000` ký tự của `audit_data.py`).
- **Tổng số FAQ (`ctu_chatbot_qa.csv`):** `474` cặp Hỏi–Đáp (100% có `source_files`).
- **Tỷ lệ Độ phủ (`FAQ / Chunks`):** `474 / 694 = 0,683` $\rightarrow$ **Đạt chuẩn TỐT** (nằm trong khoảng `[0,50 ; 3,00]`).
- **Tổng số vector trong ChromaDB (`ctu_knowledge_base`):** `1.168` vectors (`694` doc + `474` faq), `1.024` chiều, dung lượng `29,69 MB`.

### 3.3. Kết quả kiểm thử chất lượng sinh câu trả lời RAG (`rag_pipeline/evaluate_rag.py`)
Bộ script `evaluate_rag.py` gồm **7 test cases** đại diện 7 nhóm nghiệp vụ, chạy với cấu hình `provider = 'groq'`, `model = 'openai/gpt-oss-20b'`, `k = 5`. Kết quả được ghi nhận trong lần chạy nghiệm thu Giai đoạn 3 (`BAO_CAO_GIAI_DOAN_3.md`):

| STT | Chủ đề (`category`) | Câu hỏi kiểm thử | Thời gian (ms) | Trích dẫn `[1]/[2]/[3]` | Nguồn Top-1 truy xuất |
|:---:|:---|:---|:---:|:---:|:---|
| **1** | Quy chế học vụ | *"Sinh viên bị cảnh báo học vụ khi nào?"* | `3.839` | ✅ Đạt | `2025.QD3266_Quy_dinh_cong_tac_hoc_vu_dan...` |
| **2** | Học phí | *"Học phí học lại một tín chỉ là bao nhiêu?"* | `8.381` | ✅ Đạt | `2025.QD3266_Quy_dinh_cong_tac_hoc_vu_dan...` |
| **3** | Biểu mẫu thi | *"Đơn xin hoãn thi kết thúc học phần dùng mẫu nào?"* | `21.455` | ✅ Đạt | `BM_27.Đơn xin học lại mẫu 1a (áp dụng ch...` |
| **4** | Ký túc xá | *"Thủ tục đăng ký nội trú ký túc xá gồm những bước nào?"* | `31.628` | ✅ Đạt | `Đăng nhập hệ thống tích hợp.docx` |
| **5** | Học bổng | *"Điều kiện để được xét học bổng khuyến khích học tập?"* | `35.468` | ✅ Đạt | `10-8-2026_thong_bao_trien_khai_hoc_bong_...` |
| **6** | Điểm rèn luyện | *"Cách tính điểm rèn luyện học kỳ như thế nào?"* | `39.349` | ✅ Đạt | `28-8-2026_Quyet_dinh_ban_hanh_quy_che_da...` |
| **7** | Đoàn - Hội | *"5 tiêu chí xét đạt danh hiệu Sinh viên 5 tốt?"* | `35.995` | ✅ Đạt | `28-8-2026_Quyet_dinh_ban_hanh_quy_che_da...` |

**Tổng hợp kết quả `evaluate_rag.py` (lần chạy đã ghi nhận):**
- **Tỷ lệ câu trả lời có trích dẫn nguồn `[1]`, `[2]`, `[3]`:** **7/7 (100%)**.
- **Độ trễ quan sát được:** Từ **3.839 ms** (TC1) đến **39.349 ms** (TC6), trung bình **~25.159 ms/câu** trong lần chạy liên tiếp 7 câu (do cơ chế `Retry Backoff` 3s/6s khi API Groq miễn phí chạm giới hạn Rate Limit TPM/RPM lúc gửi tuần tự).

### 3.4. Bảng tổng hợp kiểm thử chức năng & API (Đã rà soát mã nguồn)
- **Kiểm tra cú pháp Backend (`rag_pipeline/api.py`):** Đã biên dịch kiểm tra (`python -m py_compile rag_pipeline/api.py`) — không có lỗi cú pháp.
- **Kiểm tra bộ phân loại chủ đề (`classify_topic`):** Đã chạy thử 6 câu truy vấn đại diện cho 5 nhóm chủ đề + nhóm chung $\rightarrow$ phân loại đúng **6/6** nhóm nhãn tương ứng.
- **Kiểm thử giao diện & luồng tính năng (theo kịch bản Giai đoạn 4):** Bao gồm 13 ca kiểm thử (`UI-01..04`, `HIS-01..02`, `SUG-01..02`, `TOP-01`, `SRC-01..04`) cho chuyển view, Hero search, 6 thẻ preset, Markdown rendering, lưu/xóa `localStorage`, chip gợi ý động, nhãn chủ đề, badge nguồn PDF/DOCX, modal trích đoạn, tải file `/download/{filename}` và lọc tìm trong Modal Kho tài liệu.

---

## PHẦN KẾT LUẬN — HẠN CHẾ & HƯỚNG PHÁT TRIỂN (DỮ KIỆN THỰC TẾ)

### 1. Kết quả đạt được (Số liệu chốt)
- Xây dựng hoàn chỉnh hệ thống Trợ lý ảo tư vấn tân sinh viên CTU theo kiến trúc **RAG End-to-End** gồm 4 giai đoạn: Thu thập & tiền xử lý dữ liệu $\rightarrow$ Kho vector ChromaDB $\rightarrow$ Bộ sinh câu trả lời đa LLM $\rightarrow$ Giao diện Web SPA & API FastAPI.
- Dữ liệu thực tế: **97 tệp gốc** (`124,42 MB`), **89 văn bản chuẩn hóa** (`704.558` ký tự), **694 chunks** (`762,66` ký tự TB), **474 cặp FAQ** (độ phủ **0,683**), tổng **1.168 vectors** (1.024 chiều) lưu trong ChromaDB (`29,69 MB`).
- Đảm bảo tính minh bạch & chống ảo giác: đạt **100% (7/7)** trích dẫn nguồn trong kiểm thử `evaluate_rag.py`, kèm tính năng xem nguyên văn trích đoạn và tải tệp gốc trực tiếp.

### 2. Một số hạn chế kỹ thuật hiện tại (từ mã nguồn thực tế — dùng để viết mục Hạn chế / Hướng phát triển)
1. **Chưa có bộ nhớ hội thoại đa lượt gửi lên LLM (Stateless API):** `localStorage` hiện lưu lịch sử để hiển thị trên giao diện người dùng, nhưng `POST /chat` chỉ gửi `{"query": text}` (1 câu hỏi đơn lẻ), chưa truyền lịch sử các lượt trước vào `Answerer.answer()` để trả lời các câu hỏi nối tiếp thiếu chủ ngữ (ví dụ: *"Nộp ở đâu?"*).
2. **Phân loại chủ đề (`classify_topic`) dùng luật từ khóa:** Hoạt động nhanh và ổn định nhưng chưa xử lý tốt các câu hỏi đồng nghĩa hoặc câu hỏi liên nhiều chủ đề cùng lúc.
3. **Một số tệp scan/ảnh chưa OCR được hoặc chưa bóc tách hết:** Còn **2 tệp** (`Cach xem thoi khoa bieu.docx` chứa ảnh và `10-8-2026_thong_bao_trien_khai_hoc_bong_VietHope_2026signed.pdf`) bị đánh dấu `can_kiem_tra` vì dưới 50 ký tự; và **144 chunks** dài `> 1.000` ký tự (tối đa `3.827` ký tự) do bảo toàn nguyên vẹn bảng biểu.
4. **Độ trễ khi chạm Rate Limit API miễn phí:** Khi gửi nhiều truy vấn liên tiếp qua Groq tier miễn phí, cơ chế retry backoff làm tăng thời gian phản hồi lên 20–39 giây.

### 3. Hướng phát triển
- Bổ sung **Multi-turn Conversational Memory** (truyền lịch sử hội thoại + viết lại câu hỏi theo ngữ cảnh — Query Rewriting) vào API `/chat`.
- Áp dụng **Hybrid Search** (kết hợp Dense Vector `BAAI/bge-m3` với BM25/Keyword Search) và Reranker để tăng độ chính xác cho các mã biểu mẫu (`BM_08`, `QĐ 3266`) và xử lý các file scan bằng OCR chuyên sâu.
- Bổ sung bộ đánh giá tự động toàn diện (RAGAS: Faithfulness, Context Recall, Answer Relevance) trên tập câu hỏi mở rộng và tích hợp đăng nhập MyCTU (SSO) để cá nhân hóa thông tin sinh viên.
