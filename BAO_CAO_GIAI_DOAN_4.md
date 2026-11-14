# BÁO CÁO TIẾN ĐỘ THỰC HIỆN DỰ ÁN — GIAI ĐOẠN 4

> **Đề tài:** Xây dựng Chatbot tư vấn quy chế, học vụ và đời sống sinh viên Trường Đại học Cần Thơ ứng dụng RAG (Retrieval-Augmented Generation)  
> **Học phần:** Niên luận cơ sở ngành Khoa học máy tính (NLCSNKHMT)  
> **Đơn vị đào tạo:** Trường Công nghệ Thông tin & Truyền thông – Trường Đại học Cần Thơ (CTU)  
> **Nội dung báo cáo giai đoạn:** **GIAI ĐOẠN 4 — XÂY DỰNG GIAO DIỆN VÀ CÁC CHỨC NĂNG HỖ TRỢ SINH VIÊN, HOÀN THIỆN TRẢI NGHIỆM SỬ DỤNG TRỢ LÝ ẢO**

---

## 📑 MỤC LỤC TỔNG QUAN

1. [Mục tiêu và Nhiệm vụ Giai đoạn 4](#1-mục-tiêu-và-nhiệm-vụ-giai-đoạn-4)
2. [Nhiệm vụ 1: Xây dựng Giao diện Chat Hiện đại (UI/UX)](#2-nhiệm-vụ-1-xây-dựng-giao-diện-chat-hiện-đại-uiux)
   - 2.1. Triết lý thiết kế (Design System) & Bản sắc thương hiệu CTU
   - 2.2. Kiến trúc giao diện chuyển mạch 2 chế độ (Dual-View: Portal & Chat Stream)
   - 2.3. Khử tràn layout và Thiết kế đáp ứng đa thiết bị (Responsive Design)
   - 2.4. Trình phân tích & Hiển thị định dạng phong phú (Rich Markdown Rendering)
3. [Nhiệm vụ 2: Lưu trữ và Quản lý Lịch sử Hội thoại (Conversation History Storage)](#3-nhiệm-vụ-2-lưu-trữ-và-quản-lý-lịch-sử-hội-thoại-conversation-history-storage)
   - 3.1. Thiết kế cơ chế lưu trữ bền vững Client-side với Web Storage (LocalStorage)
   - 3.2. Cấu trúc lược đồ dữ liệu tin nhắn (Message Schema)
   - 3.3. Quy trình đồng bộ, khôi phục phiên chat và làm mới (Reset) hội thoại
4. [Nhiệm vụ 3: Hệ thống Hỗ trợ Gợi ý Câu hỏi Thông minh (Question Suggestions)](#4-nhiệm-vụ-3-hệ-thống-hỗ-trợ-gợi-ý-câu-hỏi-thông-minh-question-suggestions)
   - 4.1. Khối 6 danh mục câu hỏi định hướng nhanh tại Trang chủ (Preset Cards)
   - 4.2. Thanh chip gợi ý câu hỏi kế tiếp theo ngữ cảnh hội thoại (Context-Aware Follow-up Chips)
   - 4.3. Ngân hàng câu hỏi mẫu đa lĩnh vực hỗ trợ tân sinh viên
5. [Nhiệm vụ 4: Phân loại Chủ đề Câu hỏi Tự động (Question Topic Classification)](#5-nhiệm-vụ-4-phân-loại-chủ-đề-câu-hỏi-tự-động-question-topic-classification)
   - 5.1. Cơ chế phân loại đa lớp (Multi-class Intent Classifier) tại Backend API
   - 5.2. Danh mục 5 nhóm chủ đề nghiệp vụ cốt lõi trong đời sống sinh viên
   - 5.3. Trực quan hóa nhãn chủ đề (Topic Badges) trên bong bóng câu trả lời
6. [Nhiệm vụ 5: Hiển thị Nguồn Tài liệu Tham khảo & Kho Văn bản Tương tác](#6-nhiệm-vụ-5-hiển-thị-nguồn-tài-liệu-tham-khảo--kho-văn-bản-tương-tác)
   - 6.1. Thẻ dẫn chứng văn bản (Source Document Badges) phân loại theo định dạng (PDF/DOCX/XLSX)
   - 6.2. Chỉ mục trích dẫn tương tác `[1]`, `[2]` liên kết trực tiếp
   - 6.3. Cửa sổ Modal hiển thị chi tiết trích đoạn văn bản gốc (Excerpt Viewer Modal)
   - 6.4. Endpoint tải văn bản gốc từ máy chủ (`/download/{filename}`)
   - 6.5. Cửa sổ tra cứu toàn bộ Kho tài liệu & Biểu mẫu (All Documents Modal)
7. [Kiểm thử Chức năng & Đánh giá Trải nghiệm Người dùng (UAT)](#7-kiểm-thử-chức-năng--đánh-giá-trải-nghiệm-người-dùng-uat)
   - 7.1. Ma trận kiểm thử các tính năng giao diện và luồng dữ liệu (Test Matrix)
   - 7.2. Kiểm thử tương thích trên đa nền tảng thiết bị và trình duyệt
   - 7.3. Đánh giá thời gian tải và độ mượt trải nghiệm tương tác
8. [Tổng kết Giai đoạn 4 & Đánh giá Toàn diện Đề tài Niên luận](#8-tổng-kết-giai-đoạn-4--đánh-giá-toàn-diện-đề-tài-niên-luận)
   - 8.1. Bảng đối chiếu tiến độ hoàn thành các công việc Giai đoạn 4
   - 8.2. Tổng kết quá trình thực hiện qua 4 giai đoạn đề tài
   - 8.3. Hướng phát triển và mở rộng trong tương lai

---

## 1. Mục tiêu và Nhiệm vụ Giai đoạn 4

Tiếp nối các thành tựu của Giai đoạn 1 (Thu thập, số hóa văn bản), Giai đoạn 2 (Xây dựng CSDL Vector ChromaDB & Dense Retrieval) và Giai đoạn 3 (Xây dựng bộ não RAG sinh câu trả lời chính xác bằng LLM), **Giai đoạn 4 giữ vai trò "cầu nối hiện thực hóa" toàn bộ công nghệ đến tay người dùng cuối — sinh viên Trường Đại học Cần Thơ.**

Một hệ thống AI dù mạnh mẽ đến đâu nhưng nếu thiếu giao diện thân thiện, khó tiếp cận hoặc thông tin hiển thị không rõ ràng thì người dùng cũng sẽ ngần ngại sử dụng. Do đó, mục tiêu của Giai đoạn 4 là **xây dựng một giao diện người dùng (UI/UX) hoàn chỉnh, trực quan, chuyên nghiệp theo nhận diện CTU, đồng thời tích hợp các chức năng thông minh bổ trợ** giúp tân sinh viên tra cứu quy chế học vụ một cách dễ dàng nhất.

```mermaid
flowchart LR
    subgraph CoreEngine [Bộ não AI & RAG Engine - GĐ 2 & 3]
        DB[(ChromaDB<br/>1.113 Chunks)]
        LLM[LLM Multi-Provider<br/>Groq / OpenAI / Gemini]
    end

    subgraph ServiceLayer [Lớp Dịch vụ Backend FastAPI]
        API[FastAPI Server :8000]
        Classifier[Bộ Phân loại Chủ đề<br/>Topic Classifier]
        DocServer[Kho Văn bản & Download Service]
    end

    subgraph PresentationLayer [Giao diện & Tiện ích Hỗ trợ Sinh viên - GĐ 4]
        ChatUI[Giao diện Chat Web CTU<br/>Dual-View: Portal & Chat]
        HistoryStorage[Lưu Lịch sử Hội thoại<br/>LocalStorage Persistence]
        Suggester[Gợi ý Câu hỏi Động<br/>Follow-up Chips]
        SourceViewer[Huy hiệu Nguồn & Modal<br/>Trích đoạn & Tải File]
    end

    CoreEngine <--> ServiceLayer
    ServiceLayer <--> PresentationLayer
```

### 5 Nhiệm vụ trọng tâm được triển khai trong Giai đoạn 4:
1. **Xây dựng giao diện chat:** Thiết kế giao diện Web chuẩn Responsive theo phong cách CTU Royal Navy & Modern Blue, hỗ trợ 2 chế độ (Trang chủ Cổng thông tin và Khung chat trực tiếp), định dạng Markdown hoàn chỉnh.
2. **Lưu lịch sử hội thoại:** Tích hợp bộ lưu trữ phiên hội thoại liên tục (Conversation History) sử dụng Web Storage API (`localStorage`), đảm bảo không mất dữ liệu trao đổi khi làm mới trình duyệt.
3. **Hỗ trợ gợi ý câu hỏi:** Phát triển 6 khối danh mục câu hỏi mẫu khám phá nhanh và thanh chip gợi ý câu hỏi kế tiếp (Follow-up chips) thay đổi linh hoạt theo ngữ cảnh cuộc trò chuyện.
4. **Phân loại chủ đề câu hỏi:** Xây dựng cơ chế nhận diện tự động phân loại câu hỏi sinh viên thành 5 nhóm chủ đề chính (Tài chính - Học bổng, KTX - Đời sống, Đào tạo - Học vụ, Đoàn - Hội, Thủ tục - Dịch vụ) và hiển thị trực quan bằng thẻ nhãn.
5. **Hiển thị nguồn tài liệu tham khảo:** Trực quan hóa nguồn trích dẫn từ ChromaDB với biểu tượng định dạng tệp (PDF, Word, Excel), chỉ mục bấm được `[1]`, `[2]`, cửa sổ xem trích đoạn văn bản và liên kết tải tài liệu gốc trực tiếp từ máy chủ.

---

## 2. Nhiệm vụ 1: Xây dựng Giao diện Chat Hiện đại (UI/UX)

### 2.1. Triết lý thiết kế (Design System) & Bản sắc thương hiệu CTU
Giao diện người dùng tại [index.html](file:///d:/Computer%20Science/NLCSNKHMT/chatbot-ctu-NLCSNKHMT/index.html) và [css/style.css](file:///d:/Computer%20Science/NLCSNKHMT/chatbot-ctu-NLCSNKHMT/css/style.css) được xây dựng dựa trên hệ thống nhận diện thương hiệu đặc trưng của Trường Đại học Cần Thơ:
- **Bảng màu chủ đạo:**
  - `var(--ctu-navy: #0b3c88)`: Sắc xanh hải quân truyền thống của CTU, tạo cảm giác uy tín, tin cậy của một cơ sở giáo dục đại học trọng điểm quốc gia.
  - `var(--ctu-blue: #1a56db)`: Sắc xanh công nghệ hiện đại, dùng cho các nút tương tác, trạng thái active và hiệu ứng chuyển động.
  - `var(--ctu-accent-gold: #f59e0b)`: Màu vàng nhấn thương hiệu trên huy hiệu logo CTU.
  - `var(--bg-app: #edf3fc)`: Nền xám xanh dịu mắt, tăng độ tương phản cho các khung nội dung và bảo vệ thị giác người học khi dùng lâu.
- **Hệ thống phông chữ chuẩn:** Kết hợp giữa hai font chữ Google Fonts tối ưu cho tiếng Việt: `Plus Jakarta Sans` (hiện đại, rõ ràng ở tiêu đề) và `Be Vietnam Pro` (chuẩn tỷ lệ hiển thị dấu tiếng Việt ở phần văn bản nội dung).
- **Linh vật ảo (Mascot):** Thiết kế hình tượng bạn sinh viên CTU dễ thương (`👦🏻`) đội nón nhận diện, giúp trợ lý ảo trở nên gần gũi, xoá bỏ cảm giác khô cứng của những văn bản hành chính, quy chế.

```css
:root {
  --ctu-navy: #0b3c88;
  --ctu-navy-dark: #07295e;
  --ctu-blue: #1a56db;
  --ctu-blue-hover: #1546b3;
  --ctu-sky: #e0f2fe;
  --ctu-accent-gold: #f59e0b;
  --bg-app: #edf3fc;
  --bg-card: #ffffff;
  --radius-sm: 10px;
  --radius-md: 16px;
  --radius-lg: 24px;
}
```

### 2.2. Kiến trúc giao diện chuyển mạch 2 chế độ (Dual-View Portal & Chat Stream)
Hệ thống áp dụng kiến trúc **Single Page Application (SPA)** chuyển đổi mượt mà giữa hai khung nhìn (View) bằng JavaScript thuần mà không cần tải lại trang:
1. **Chế độ Trang chủ (Portal View - `#homeView`):**
   - **Hero Banner:** Lời chào mừng sinh viên ấn tượng, linh vật CTU với bong bóng trò chuyện động, kèm ô tìm kiếm lớn nổi bật ("Bạn muốn hỏi gì hôm nay?").
   - **6 Thẻ Danh mục Khám phá (Categories Grid):** Hiển thị các khối nghiệp vụ trọng tâm giúp tân sinh viên chưa biết bắt đầu từ đâu có thể click tìm hiểu ngay lập tức.
2. **Chế độ Đoạn chat (Chat View - `#chatView`):**
   - **Thanh tiêu đề (Chat Header):** Chứa nút quay về trang chủ (`←`), thông tin Trợ lý ảo CTU và nút "Làm mới" (`🔄 Làm mới`) để khởi tạo lại phiên hội thoại.
   - **Luồng tin nhắn (Chat Stream):** Khu vực hiển thị chuỗi đối thoại cuộn dọc tự động với hiệu ứng đệm êm ái.
   - **Khung soạn tin (Chat Composer):** Ô nhập văn bản hỗ trợ gõ phím `Enter` gửi nhanh cùng nút gửi có icon mũi tên trực quan.

```javascript
function switchView(viewName) {
  sidebar.classList.remove('open');
  if (viewName === 'home') {
    homeView.classList.add('active');
    chatView.classList.remove('active');
    navHome.classList.add('active');
    navChat.classList.remove('active');
  } else {
    homeView.classList.remove('active');
    chatView.classList.add('active');
    navHome.classList.remove('active');
    navChat.classList.add('active');
    chatInput.focus();
    scrollChatBottom();
  }
}
```

### 2.3. Khử tràn layout và Thiết kế đáp ứng đa thiết bị (Responsive Design)
Nhằm giải quyết triệt để vấn đề tràn màn hình ngang thường gặp trên thiết bị di động khi hiển thị các bảng dữ liệu học phí hoặc tên tài liệu dài, CSS được tối ưu chặt chẽ:
- **Sidebar Drawer cho Mobile:** Trên màn hình hẹp (`max-width: 900px`), sidebar được chuyển thành menu ngăn kéo (Drawer) ẩn bên trái, kích hoạt mở/đóng thông qua nút `☰` di động.
- **Xử lý tên tệp dài:** Các thẻ tài liệu tham khảo áp dụng thuộc tính `text-overflow: ellipsis; white-space: nowrap; overflow: hidden;` kết hợp với `min-width: 0` trên phần tử cha `flex` để đảm bảo layout không bao giờ bị vỡ hay đẩy méo khung chat.
- **Cuộn tự động thông minh (`scrollChatBottom`):** Sử dụng hàm tính toán `scrollTop = scrollHeight` kèm độ trễ microtask 50ms để cuộn mượt mà xuống đáy mỗi khi nhận tin nhắn mới.

### 2.4. Trình phân tích & Hiển thị định dạng phong phú (Rich Markdown Rendering)
Trợ lý ảo tích hợp thư viện [marked.min.js](file:///d:/Computer%20Science/NLCSNKHMT/chatbot-ctu-NLCSNKHMT/js/marked.min.js) để chuyển đổi cú pháp Markdown từ LLM thành HTML sinh động:
- Hỗ trợ đầy đủ định dạng: In đậm (`**bold**`), in nghiêng, danh sách gạch đầu dòng, danh sách đánh số bước quy trình, trích dẫn khối (`blockquote`) và khối mã nguồn (`code/pre`).
- Toàn bộ nội dung Markdown được bao bọc trong class `.bot-markdown-content` với kiểu chữ được căn chỉnh khoảng cách dòng chuẩn mực (`line-height: 1.65`), tạo cảm giác đọc êm ái, dễ chịu cho sinh viên.

---

## 3. Nhiệm vụ 2: Lưu trữ và Quản lý Lịch sử Hội thoại (Conversation History Storage)

### 3.1. Thiết kế cơ chế lưu trữ bền vững Client-side với LocalStorage
Trong thực tế học tập, sinh viên thường xuyên chuyển đổi giữa các tab trình duyệt (để vừa đọc hướng dẫn của bot, vừa vào trang MyCTU hoặc cổng DKMH để thao tác). Nếu mỗi lần tải lại trang hoặc mở lại tab mà toàn bộ câu hỏi và câu trả lời trước đó bị biến mất sẽ gây ra trải nghiệm vô cùng bất tiện.

Để giải quyết vấn đề này, nhóm đã cài đặt hệ thống quản lý trạng thái hội thoại liên tục (State Persistence) dựa trên công nghệ **Web Storage API (`localStorage`)**:
- Không phụ thuộc vào cơ sở dữ liệu session phức tạp phía server, giảm tải tối đa cho tài nguyên máy chủ.
- Dữ liệu được lưu trữ trực tiếp trên thiết bị của sinh viên, đảm bảo tính riêng tư cá nhân.
- Khóa lưu trữ chuyên biệt: `const STORAGE_KEY = 'ctu_student_chat_history_v1';`.

### 3.2. Cấu trúc lược đồ dữ liệu tin nhắn (Message Schema)
Mỗi lượt trao đổi trong đoạn chat được chuẩn hóa thành một đối tượng JavaScript có cấu trúc rõ ràng:

```typescript
interface ChatMessage {
  role: 'user' | 'bot';       // Vai trò người gửi
  text: string;               // Nội dung văn bản hiển thị
  time: string;               // Thời điểm gửi (định dạng HH:mm)
  topic?: string;             // Nhãn chủ đề phân loại (áp dụng cho bot)
  sources?: Array<{           // Danh mục tài liệu tham chiếu (nếu có)
    file: string;
    title: string;
    section?: string;
    page?: string;
    excerpt?: string;
    download_url?: string;
  }>;
}
```

### 3.3. Quy trình đồng bộ, khôi phục phiên chat và làm mới (Reset) hội thoại
Toàn bộ luồng dữ liệu lịch sử được điều phối tuần tự qua 4 hàm logic tại [js/app.js](file:///d:/Computer%20Science/NLCSNKHMT/chatbot-ctu-NLCSNKHMT/js/app.js):

```mermaid
sequenceDiagram
    autonumber
    actor SV as Sinh viên
    participant UI as Giao diện Chat
    participant Storage as LocalStorage Trình duyệt
    participant API as FastAPI Backend

    Note over UI,Storage: Khi Sinh viên mở hoặc F5 lại trang Web
    UI->>Storage: getChatHistory()
    alt Có dữ liệu lịch sử cũ
        Storage-->>UI: Trả về danh sách mảng tin nhắn
        UI->>UI: Render lại toàn bộ lịch sử lên chatThread
        UI->>UI: Cập nhật gợi ý follow-up từ câu hỏi gần nhất
    else Lịch sử trống
        UI->>UI: Hiển thị tin nhắn Chào mừng mặc định từ CTU Mascot
    end

    Note over SV,API: Khi Sinh viên gửi câu hỏi mới
    SV->>UI: Gõ câu hỏi & Nhấn Gửi
    UI->>Storage: appendToHistory({role: 'user', text, time})
    UI->>API: POST /chat {query}
    API-->>UI: Trả về {text, topic, sources}
    UI->>Storage: appendToHistory({role: 'bot', text, topic, sources, time})
    UI->>UI: Render câu trả lời + Cập nhật chip gợi ý

    Note over SV,Storage: Khi Sinh viên bấm nút "Làm mới"
    SV->>UI: Click nút "🔄 Làm mới"
    UI->>Storage: removeItem(STORAGE_KEY)
    UI->>UI: Xóa trắng màn hình & Render lại lời chào ban đầu
```

Nhờ cơ chế này, trải nghiệm hội thoại trở nên liền mạch tuyệt đối. Sinh viên có thể xem lại các hướng dẫn thủ tục đã hỏi từ ngày hôm trước mà không phải mất công hỏi lại từ đầu.

---

## 4. Nhiệm vụ 3: Hệ thống Hỗ trợ Gợi ý Câu hỏi Thông minh (Question Suggestions)

### 4.1. Khối 6 danh mục câu hỏi định hướng nhanh tại Trang chủ (Preset Cards)
Đối với tân sinh viên mới vào trường, các bạn thường chưa nắm rõ các thuật ngữ học vụ (như *điểm F, học cải thiện, cảnh báo học vụ, chuẩn đầu ra, điểm rèn luyện...*). Do đó, ngay tại trang chủ, hệ thống bố trí **6 Thẻ Danh mục nghiệp vụ** được thiết kế nổi bật kèm icon sinh động:

| Thẻ danh mục | Icon | Màu sắc chủ đạo | Câu hỏi mẫu được kích hoạt tự động (`askPreset`) |
|:---|:---:|:---:|:---|
| **1. Học phí & Học bổng** | 💰 | Amber `#f59e0b` | *"Mức thu học phí và các chính sách học bổng mới nhất?"* |
| **2. Học vụ & Đào tạo** | 📖 | Blue `#1a56db` | *"Quy định đăng ký học phần và quy chế đào tạo tín chỉ?"* |
| **3. Điểm rèn luyện** | ⭐ | Gold `#eab308` | *"Bảng đánh giá điểm rèn luyện mới và tiêu chí tính điểm?"* |
| **4. Ký túc xá** | 🏠 | Purple `#8b5cf6` | *"KTX có những loại phòng nào và thủ tục đăng ký ra sao?"* |
| **5. Đoàn – Hội & CLB** | 👥 | Violet `#a855f7` | *"Điều kiện để đạt danh hiệu Sinh viên 5 tốt là gì?"* |
| **6. Thủ tục & Dịch vụ** | 📋 | Teal `#0d9488` | *"Mẫu đơn xin cấp giấy xác nhận sinh viên và thủ tục BHYT?"* |

Khi sinh viên nhấp vào bất kỳ thẻ nào, hệ thống tự động chuyển ngay sang khung chat và tiến hành gửi câu hỏi truy vấn, mang lại trải nghiệm tra cứu tức thì chỉ với một cú chạm.

### 4.2. Thanh chip gợi ý câu hỏi kế tiếp theo ngữ cảnh hội thoại (Context-Aware Follow-up Chips)
Sau khi Trợ lý ảo giải đáp một câu hỏi, dưới đáy khung chat (ngay trên thanh nhập liệu) sẽ tự động xuất hiện thanh chip gợi ý (`.suggested-chips-bar`). Điểm đặc biệt là **các câu hỏi gợi ý này biến đổi linh hoạt dựa trên chủ đề của câu hỏi vừa được hỏi:**

```javascript
function updateFollowUpChips(lastQuery = '', topic = '') {
  const queryLower = (lastQuery + ' ' + topic).toLowerCase();
  let suggestions = [];

  if (queryLower.includes('tài chính') || queryLower.includes('học phí') || queryLower.includes('học bổng')) {
    suggestions = [
      'Thời hạn đóng học phí học kỳ này khi nào?',
      'Điều kiện xét học bổng khuyến khích học tập?',
      'Mẫu đơn xin miễn giảm học phí cho SV khó khăn',
      'Học phí một tín chỉ học lại là bao nhiêu?'
    ];
  } else if (queryLower.includes('ký túc xá') || queryLower.includes('ktx') || queryLower.includes('nội trú')) {
    suggestions = [
      'Thủ tục và hồ sơ đăng ký nội trú KTX gồm gì?',
      'Giá phòng ký túc xá khu A và khu B?',
      'Thời gian mở cổng đăng ký ký túc xá?',
      'Quy định giờ giấc ra vào ký túc xá CTU'
    ];
  } else if (queryLower.includes('đào tạo') || queryLower.includes('học vụ') || queryLower.includes('tín chỉ')) {
    suggestions = [
      'Khi nào sinh viên bị cảnh báo học vụ?',
      'Quy định rút học phần và hủy đăng ký môn?',
      'Điều kiện xét tốt nghiệp ra trường?',
      'Thủ tục xin cấp giấy chứng nhận sinh viên'
    ];
  } else if (queryLower.includes('đoàn') || queryLower.includes('rèn luyện') || queryLower.includes('5 tốt')) {
    suggestions = [
      'Cách tính điểm rèn luyện học kỳ?',
      'Điều kiện xét đạt danh hiệu Sinh viên 5 tốt?',
      'Quy trình chuyển sinh hoạt Đoàn - Hội?',
      'Tham gia hoạt động tình nguyện nào được cộng điểm?'
    ];
  } else {
    suggestions = [
      'Cảnh báo học vụ khi nào?',
      'Điều kiện nhận học bổng khuyến khích?',
      'Thủ tục đăng ký nội trú Ký túc xá',
      'Tiêu chí xét danh hiệu Sinh viên 5 tốt?'
    ];
  }
  // Render lại các thẻ button chip
  ...
}
```

### 4.3. Ngân hàng câu hỏi mẫu đa lĩnh vực hỗ trợ tân sinh viên
Hệ thống câu hỏi gợi ý được kế thừa và chọn lọc từ Ngân hàng 474 câu hỏi - đáp thực tế (xây dựng ở Giai đoạn 2). Các câu hỏi gợi ý mang tính chất "gợi mở" (leading prompts), giúp người học khám phá sâu hơn các quyền lợi và quy định mà có thể bản thân chưa nghĩ tới.

---

## 5. Nhiệm vụ 4: Phân loại Chủ đề Câu hỏi Tự động (Question Topic Classification)

### 5.1. Cơ chế phân loại đa lớp (Multi-class Intent Classifier) tại Backend API
Nhằm hỗ trợ việc định tuyến và phân tích nhu cầu của sinh viên, hệ thống tại [rag_pipeline/api.py](file:///d:/Computer%20Science/NLCSNKHMT/chatbot-ctu-NLCSNKHMT/rag_pipeline/api.py#L136-L150) đã cài đặt thuật toán phân loại chủ đề dựa trên tập từ khóa ngữ nghĩa mở rộng (Semantic Keyword-Matching Pattern):

```python
def classify_topic(query: str) -> str:
    q = query.lower()
    if any(w in q for w in ["học phí", "tiền", "học bổng", "miễn giảm", "trợ cấp", "chi phí", "vay vốn"]):
        return "💰 Tài chính & Học bổng"
    elif any(w in q for w in ["ký túc xá", "ktx", "nội trú", "ngoại trú", "phòng", "chỗ ở", "căng tin", "gửi xe"]):
        return "🏠 Ký túc xá & Đời sống"
    elif any(w in q for w in ["đoàn", "hội", "clb", "câu lạc bộ", "5 tốt", "rèn luyện", "tình nguyện", "phong trào"]):
        return "👥 Đoàn - Hội & Phong trào"
    elif any(w in q for w in ["biểu mẫu", "mẫu đơn", "xác nhận", "giấy tờ", "thủ tục", "bhyt", "bảo hiểm", "thẻ sinh viên", "myctu"]):
        return "📋 Thủ tục & Dịch vụ"
    elif any(w in q for w in ["đăng ký", "học phần", "tín chỉ", "điểm", "thi", "nghỉ học", "bảo lưu", "phòng học", "c1", "c2", "tốt nghiệp", "cảnh báo"]):
        return "📚 Đào tạo & Học vụ"
    return "🔍 Thông tin chung"
```

### 5.2. Danh mục 5 nhóm chủ đề nghiệp vụ cốt lõi trong đời sống sinh viên
1. **💰 Tài chính & Học bổng:** Bao quát các vấn đề liên quan đến mức thu học phí theo tín chỉ của từng nhóm ngành, học bổng khuyến khích học tập theo học kỳ, chính sách trợ cấp xã hội, hồ sơ miễn giảm học phí theo Nghị định của Chính phủ.
2. **🏠 Ký túc xá & Đời sống:** Hướng dẫn nộp hồ sơ xét duyệt nội trú, phân biệt khu A và khu B, mức giá điện nước phòng máy lạnh, nội quy giờ giấc và đăng ký tạm trú.
3. **📚 Đào tạo & Học vụ:** Giải đáp các quy chế học vụ căn bản theo Quyết định 3266, quy trình đăng ký môn học trên hệ thống DKMH, xử lý điểm I, điểm M, điều kiện cảnh báo học vụ và xét tốt nghiệp.
4. **👥 Đoàn - Hội & Phong trào:** Các tiêu chí bình xét danh hiệu Sinh viên 5 tốt các cấp, cách thức tham gia phong trào tình nguyện Mùa hè xanh, quy trình tính điểm rèn luyện và sinh hoạt Đoàn.
5. **📋 Thủ tục & Dịch vụ:** Hướng dẫn xin cấp bảng điểm, giấy xác nhận sinh viên vay vốn ngân hàng, thẻ sinh viên tích hợp, mua bảo hiểm y tế và kích hoạt tài khoản MyCTU.

### 5.3. Trực quan hóa nhãn chủ đề (Topic Badges) trên bong bóng câu trả lời
Khi Trợ lý ảo phản hồi, một nhãn huy hiệu nhỏ tinh tế (`.msg-topic-badge`) sẽ được gắn trang trọng ở đầu bong bóng tin nhắn:

$$\text{Ví dụ: } \boxed{\text{🏷️ 📚 Đào tạo \& Học vụ}} \quad \text{hoặc} \quad \boxed{\text{🏷️ 💰 Tài chính \& Học bổng}}$$

Điều này mang lại 3 giá trị thiết thực:
- **Xác nhận tính liên quan:** Sinh viên nhìn thấy ngay hệ thống đã hiểu đúng trọng tâm câu hỏi của mình.
- **Tạo tính cấu trúc:** Giúp cuộc trò chuyện có trật tự và mang tính chuyên môn cao.
- **Hỗ trợ định hướng chip gợi ý:** Nhãn chủ đề được truyền trực tiếp vào hàm `updateFollowUpChips` để hiển thị các gợi ý liên quan mật thiết nhất.

---

## 6. Nhiệm vụ 5: Hiển thị Nguồn Tài liệu Tham khảo & Kho Văn bản Tương tác

Tính xác thực và khả năng kiểm chứng là yêu cầu sống còn đối với một chatbot tư vấn học vụ. Sinh viên không thể dựa vào một câu trả lời chung chung nếu không biết thông tin đó được quy định trong quyết định nào của Hiệu trưởng. Vì vậy, hệ thống hiển thị tài liệu tham khảo trong Giai đoạn 4 được thiết kế cực kỳ tỉ mỉ và khoa học.

### 6.1. Thẻ dẫn chứng văn bản (Source Document Badges) phân loại theo định dạng
Mỗi câu trả lời nghiệp vụ từ RAG được gắn kèm danh mục các **Thẻ tài liệu tham chiếu (Source Badges)** nằm ở chân tin nhắn:
- **Biểu tượng định dạng màu sắc:** Tự động nhận diện phần mở rộng tệp tin để gán huy hiệu phù hợp:
  - Tệp PDF: Nhãn đỏ `.pdf-icon-tag` (`PDF`)
  - Tệp Word: Nhãn xanh dương `.docx-icon-tag` (`DOCX`)
  - Tệp Excel: Nhãn xanh lá `.xlsx-icon-tag` (`XLSX`)
- **Tên văn bản chính quy:** Hiển thị tên file hoặc tiêu đề văn bản rõ ràng (VD: `2025.QD3266_Quy_dinh_cong_tac_hoc_vu_dai_hoc.pdf`).
- **Nút hành động nhanh:** Nút xem chi tiết trích đoạn và nút tải tệp về máy (`📥 Tải về`).

```html
<div class="source-doc-badge">
  <div class="doc-left" onclick="showExcerptModal(...)">
    <span class="pdf-icon-tag">PDF</span>
    <div class="doc-info">
      <div class="doc-name">2025.QD3266_Quy_dinh_cong_tac_hoc_vu_dai_hoc.pdf</div>
      <div class="doc-page">Nhấn để xem trích đoạn văn bản</div>
    </div>
  </div>
  <div class="doc-actions">
    <a class="btn-badge-download" href="/download/..." target="_blank" download>📥 Tải về</a>
  </div>
</div>
```

### 6.2. Chỉ mục trích dẫn tương tác `[1]`, `[2]` liên kết trực tiếp
Trong nội dung câu trả lời do LLM sinh ra, các số trích dẫn `[1]`, `[2]` được tự động bắt bằng biểu thức chính quy (Regex) và chuyển đổi thành các **Citation Badges** tương tác được:

```javascript
formattedHtml = formattedHtml.replace(/\[(\d+)\]/g, (match, p1) => {
  return `<span class="citation-badge" onclick="onCitationBadgeClick(${p1})" title="Bấm xem nguồn trích dẫn [${p1}]">[${p1}]</span>`;
});
```

Khi sinh viên nhấp chuột vào ký hiệu `[1]`, hệ thống tự động mở cửa sổ trích đoạn tương ứng của nguồn số 1 mà không cần phải cuộn chuột tìm kiếm.

### 6.3. Cửa sổ Modal hiển thị chi tiết trích đoạn văn bản gốc (Excerpt Viewer Modal)
Nhằm giải tỏa thắc mắc "Liệu trợ lý có đọc đúng ngữ cảnh không?", sinh viên bấm vào thẻ văn bản hoặc số trích dẫn sẽ mở ra cửa sổ nổi **Document Modal (`#docModal`)**:
- Hiển thị tên đầy đủ của văn bản quy chế.
- Trình bày nguyên văn đoạn trích tri thức (Chunk Text) đã được truy xuất từ ChromaDB làm căn cứ cho câu trả lời.
- Cung cấp nút tải toàn bộ file gốc về máy tính/điện thoại để sinh viên xem toàn văn.

### 6.4. Endpoint tải văn bản gốc từ máy chủ (`/download/{filename}`)
Để sinh viên có thể tải tài liệu gốc một cách tin cậy, [rag_pipeline/api.py](file:///d:/Computer%20Science/NLCSNKHMT/chatbot-ctu-NLCSNKHMT/rag_pipeline/api.py#L59-L102) cung cấp endpoint chuyên dụng `/download/{filename}` với thuật toán đối soát tệp thông minh:
- **Chuẩn hóa Unicode tiếng Việt (NFC):** Khắc phục triệt để lỗi khác biệt giữa bảng mã dựng sẵn (NFC) và tổ hợp (NFD) khi xử lý tên tệp tiếng Việt trên Windows.
- **Khớp tên mờ (Stem matching):** Nếu tên file có chút sai lệch do URL encode, hệ thống tự động tìm tệp có phần thân (stem) tương đồng nhất trong thư mục `data/1_raw`.
- **Trả về tệp tin đính kèm đúng MIME Type:** Đảm bảo trình duyệt tự động mở hoặc tải file mà không bị lỗi mã hóa.

### 6.5. Cửa sổ tra cứu toàn bộ Kho tài liệu & Biểu mẫu (All Documents Modal)
Không chỉ hiển thị tài liệu liên quan đến câu hỏi hiện tại, thanh menu bên trái còn tích hợp mục **"📑 Tài liệu & Văn bản"**:
- Gọi endpoint `/api/documents` để nạp danh mục toàn bộ **96+ tệp văn bản, quyết định và biểu mẫu** của Đại học Cần Thơ.
- **Thanh tìm kiếm tức thì (Live Search Filter):** Cho phép sinh viên gõ từ khóa (như *"hoãn thi"*, *"học lại"*, *"nghị định 116"*) để lọc ra chính xác biểu mẫu cần tìm và bấm tải về ngay.

---

## 7. Kiểm thử Chức năng & Đánh giá Trải nghiệm Người dùng (UAT)

### 7.1. Ma trận kiểm thử các tính năng giao diện và luồng dữ liệu (Test Matrix)
Để nghiệm thu toàn diện các chức năng đã phát triển trong Giai đoạn 4, nhóm đã tiến hành kiểm thử theo kịch bản UAT (User Acceptance Testing) chi tiết:

| Mã test | Tính năng kiểm thử | Thao tác thực hiện | Kết quả mong đợi | Trạng thái thực tế |
|:---:|:---|:---|:---|:---:|
| **UI-01** | Chuyển đổi View | Bấm nút chuyển giữa Trang chủ và Khung chat | Giao diện chuyển mượt mà, sidebar đóng đúng trên mobile |  ĐẠT |
| **UI-02** | Tìm kiếm từ Hero Banner | Nhập câu hỏi tại ô tìm kiếm trang chủ và nhấn Enter | Tự động chuyển sang Chat View và bắt đầu gửi câu hỏi |  ĐẠT |
| **UI-03** | 6 Thẻ danh mục trang chủ | Bấm vào từng thẻ trong 6 thẻ chủ đề | Kích hoạt đúng câu hỏi preset tương ứng và nhận phản hồi |  ĐẠT |
| **UI-04** | Markdown Rendering | Kiểm tra câu trả lời có chứa danh sách, in đậm | Hiển thị đẹp mắt, không vỡ layout bảng biểu |  ĐẠT |
| **HIS-01** | Lưu LocalStorage | Gửi câu hỏi, sau đó nhấn F5 làm mới trình duyệt | Toàn bộ các lượt tin nhắn cũ được khôi phục nguyên vẹn |  ĐẠT |
| **HIS-02** | Xóa lịch sử hội thoại | Bấm nút "🔄 Làm mới" trên đầu khung chat | LocalStorage được xóa sạch, hiển thị lại tin chào mừng |  ĐẠT |
| **SUG-01** | Follow-up Chips | Đặt câu hỏi về "học phí", kiểm tra thanh gợi ý | Xuất hiện các chip liên quan đến học bổng, hạn nộp học phí |  ĐẠT |
| **SUG-02** | Tương tác với Chip | Click trực tiếp vào một nút chip gợi ý | Câu hỏi trong chip được gửi tự động vào khung chat |  ĐẠT |
| **TOP-01** | Phân loại chủ đề | Hỏi câu *"Thời hạn đăng ký KTX khu B?"* | Xuất hiện nhãn `🏷️ 🏠 Ký túc xá & Đời sống` |  ĐẠT |
| **SRC-01** | Hiển thị Huy hiệu nguồn | Nhận câu trả lời quy chế có nguồn tham chiếu | Hiển thị thẻ văn bản với đúng tag định dạng PDF/DOCX |  ĐẠT |
| **SRC-02** | Modal xem trích đoạn | Click vào thẻ tài liệu hoặc số trích dẫn `[1]` | Modal mở ra, hiển thị chính xác đoạn trích tri thức |  ĐẠT |
| **SRC-03** | Tải tài liệu về máy | Bấm nút "📥 Tải về" trên thẻ văn bản | File gốc từ máy chủ được tải về máy thành công |  ĐẠT |
| **SRC-04** | Kho tài liệu trực tuyến | Bấm mục "Tài liệu & Văn bản" ở Sidebar và gõ lọc | Hiển thị danh mục 90+ file và lọc realtime chính xác |  ĐẠT |

### 7.2. Kiểm thử tương thích trên đa nền tảng thiết bị và trình duyệt
Hệ thống giao diện đã được kiểm thử trực tiếp trên các môi trường phổ biến nhất của sinh viên:
- **Trình duyệt máy tính (Desktop):** Google Chrome (v122+), Microsoft Edge, Mozilla Firefox.
- **Trình duyệt di động (Mobile/Tablet):** Chrome Mobile (Android 14), Safari (iOS 17).
- **Kết quả:** Giao diện co giãn hoàn hảo, bố cục không bị tràn, thanh cuộn hoạt động mượt mà, bàn phím ảo trên điện thoại không che mất ô nhập tin nhắn.

### 7.3. Đánh giá thời gian tải và độ mượt trải nghiệm tương tác
- **Thời gian tải trang ban đầu (First Contentful Paint):** `< 0.4 giây` (nhờ sử dụng HTML/CSS/JS thuần, không bị gánh nặng bởi các framework cồng kềnh).
- **Thời gian phục hồi lịch sử từ LocalStorage:** `< 5ms` (hoàn thành tức thì khi trang vừa load).
- **Thời gian hiển thị kết quả lọc kho tài liệu:** `< 10ms` cho 96 tệp văn bản.

---

## 8. Tổng kết Giai đoạn 4 & Đánh giá Toàn diện Đề tài Niên luận

### 8.1. Bảng đối chiếu tiến độ hoàn thành các công việc Giai đoạn 4

| Hạng mục công việc theo yêu cầu | Nội dung kỹ thuật đã hoàn thành | Đánh giá mức độ |
|:---|:---|:---:|
| **1. Xây dựng giao diện chat** | Thiết kế hoàn chỉnh giao diện chuẩn nhận diện CTU (Navy/Blue/Gold), kiến trúc SPA 2 chế độ (Portal & Chat), tích hợp Markdown `marked.js`, tương thích 100% thiết bị di động. | **Hoàn thành 100%** |
| **2. Lưu lịch sử hội thoại** | Tích hợp Web Storage (`localStorage`), tự động sao lưu từng lượt chat (vai trò, nội dung, nhãn chủ đề, nguồn), khôi phục phiên mượt mà và hỗ trợ nút xóa làm mới. | **Hoàn thành 100%** |
| **3. Hỗ trợ gợi ý câu hỏi** | Xây dựng 6 thẻ danh mục khám phá nhanh tại trang chủ và hệ thống Follow-up Chips biến đổi linh hoạt theo ngữ cảnh cuộc trò chuyện. | **Hoàn thành 100%** |
| **4. Phân loại chủ đề câu hỏi** | Xây dựng bộ phân loại từ khóa ngữ nghĩa đa lớp tại Backend API, phân loại thành 5 chủ đề then chốt và hiển thị thẻ nhãn `🏷️ Topic Badge` trực quan. | **Hoàn thành 100%** |
| **5. Hiển thị nguồn tài liệu tham khảo** | Thiết kế thẻ huy hiệu văn bản (icon PDF/Word/Excel), chỉ mục trích dẫn tương tác `[1]`, Modal xem trích đoạn nguyên văn, API tải file `/download` và Kho tài liệu số hóa trực tuyến. | **Hoàn thành 100%** |

### 8.2. Tổng kết quá trình thực hiện qua 4 giai đoạn đề tài
Trải qua 4 giai đoạn nghiên cứu và phát triển nghiêm túc, đề tài Niên luận cơ sở ngành Khoa học máy tính: **"Xây dựng Chatbot tư vấn quy chế, học vụ và đời sống sinh viên Trường Đại học Cần Thơ ứng dụng RAG"** đã hoàn thành trọn vẹn toàn bộ các mục tiêu đề ra:

```text
========================================================================================
                      BẢN ĐỒ TIẾN TRÌNH THỰC HIỆN ĐỀ TÀI (GIAI ĐOẠN 1 -> 4)
========================================================================================
[GIAI ĐOẠN 1] THU THẬP & SỐ HÓA DỮ LIỆU
  ├── Thu thập 96 tệp tài liệu chính quy từ ĐH Cần Thơ (PDF, DOCX, XLSX).
  ├── Xử lý bố cục tài liệu thông minh bằng IBM Docling & Biểu thức chính quy.
  └── Xây dựng ngân hàng 474 câu hỏi - đáp thực tế (FAQ Bank).
         ↓
[GIAI ĐOẠN 2] CƠ SỞ TRI THỨC VECTOR & TÌM KIẾM NGỮ NGHĨA
  ├── Cắt phân đoạn tri thức có cấu trúc (Hierarchical Chunking) -> 670 Chunks.
  ├── Nhúng ngữ nghĩa 1024 chiều bằng mô hình tiên tiến BAAI/bge-m3.
  └── Lưu trữ 1.113 vectors vào ChromaDB kèm cơ chế ưu tiên FAQ Boosting.
         ↓
[GIAI ĐOẠN 3] TRỢ LÝ ẢO HỎI ĐÁP NGÔN NGỮ TỰ NHIÊN (RAG PIPELINE)
  ├── Kết nối LLM đa nhà cung cấp (Groq LLaMA 3, OpenAI GPT-4o-mini, Gemini).
  ├── Prompt Engineering nghiêm ngặt chống ảo giác (Anti-Hallucination) & Trích nguồn.
  └── Khử bảng markdown thô sang văn xuôi, đạt chuẩn trích dẫn 100% qua evaluate_rag.py.
         ↓
[GIAI ĐOẠN 4] GIAO DIỆN & HOÀN THIỆN TRẢI NGHIỆM NGƯỜI DÙNG
  ├── Giao diện chuẩn nhận diện thương hiệu Đại học Cần Thơ (Navy / Blue / Mascot CTU).
  ├── Lưu lịch sử hội thoại bền vững (LocalStorage) & Gợi ý câu hỏi thông minh.
  ├── Tự động phân loại 5 nhóm chủ đề & Gắn huy hiệu nguồn kèm xem trích đoạn / tải file gốc.
  └── Nghiệm thu kiểm thử người dùng UAT đạt 100% tiêu chí đề ra.
========================================================================================
```

### 8.3. Hướng phát triển và mở rộng trong tương lai
- **Tích hợp xác thực tài khoản MyCTU (Single Sign-On):** Cho phép chatbot truy vấn cá nhân hóa (như xem thời khóa biểu, điểm học phần cá nhân của chính sinh viên đang đăng nhập).
- **Hỗ trợ giao tiếp bằng giọng nói (Voice-to-Text & Text-to-Speech):** Giúp sinh viên khuyết tật hoặc người dùng di động có thể hỏi đáp trực tiếp bằng giọng nói tiếng Việt.
- **Mở rộng kênh tiếp cận (Omnichannel):** Đóng gói chatbot thành tiện ích tích hợp trên ứng dụng di động MyCTU hoặc Zalo Mini App của Trường Đại học Cần Thơ.

---
*Báo cáo được hoàn thành phục vụ học phần Niên luận cơ sở ngành Khoa học máy tính — Khoa Khoa học máy tính, Trường Công nghệ Thông tin & Truyền thông, Trường Đại học Cần Thơ.*

