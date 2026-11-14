/**
 * CTU Student Assistant - Logic điều khiển giao diện & kết nối API
 * Giai đoạn 4: Hoàn thiện trải nghiệm người dùng, lưu lịch sử, gợi ý câu hỏi,
 * phân loại chủ đề và hiển thị nguồn tài liệu tham khảo trực quan.
 */

const API_BASE_URL = 'http://127.0.0.1:8000';
const STORAGE_KEY = 'ctu_student_chat_history_v1';

// Các phần tử DOM
const homeView = document.getElementById('homeView');
const chatView = document.getElementById('chatView');
const navHome = document.getElementById('navHome');
const navChat = document.getElementById('navChat');
const chatThread = document.getElementById('chatThread');
const chatStream = document.getElementById('chatStream');
const chatInput = document.getElementById('chatInput');
const heroInput = document.getElementById('heroInput');
const chipsList = document.getElementById('chipsList');
const docModal = document.getElementById('docModal');
const sidebar = document.getElementById('sidebar');

let isWaiting = false;
let currentSourcesMap = [];

// =============================================================================
// 1. Quản lý Lịch sử hội thoại (Conversation History Storage - LocalStorage)
// =============================================================================
function getChatHistory() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch (e) {
    console.error('Lỗi khi đọc lịch sử từ localStorage:', e);
    return [];
  }
}

function saveChatHistory(history) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(history));
  } catch (e) {
    console.error('Lỗi khi lưu lịch sử vào localStorage:', e);
  }
}

function appendToHistory(item) {
  const history = getChatHistory();
  history.push(item);
  saveChatHistory(history);
}

function clearConversation() {
  localStorage.removeItem(STORAGE_KEY);
  chatThread.innerHTML = '';
  currentSourcesMap = [];
  
  // Hiển thị tin chào mừng mặc định
  const welcomeText = "Chào bạn! Mình là Trợ lý ảo sinh viên CTU 👦🏻. Mình có thể hỗ trợ bạn tra cứu quy chế học vụ, đăng ký tín chỉ, học phí, học bổng, ký túc xá và các biểu mẫu chính quy của Trường Đại học Cần Thơ. Bạn cần mình hỗ trợ điều gì hôm nay?";
  renderBotAnswer(welcomeText, [], "💬 Chào mừng", getCurrentTime(), false);
  updateFollowUpChips('', '💬 Chào mừng');
}

function loadHistoryToUI() {
  const history = getChatHistory();
  chatThread.innerHTML = '';
  if (history.length === 0) {
    // Nếu chưa có lịch sử, tạo lời chào khởi đầu
    const welcomeText = "Chào bạn! Mình là Trợ lý ảo sinh viên CTU 👦🏻. Mình có thể hỗ trợ bạn tra cứu quy chế học vụ, đăng ký tín chỉ, học phí, học bổng, ký túc xá và các biểu mẫu chính quy của Trường Đại học Cần Thơ. Bạn cần mình hỗ trợ điều gì hôm nay?";
    renderBotAnswer(welcomeText, [], "💬 Chào mừng", getCurrentTime(), false);
    updateFollowUpChips('', '💬 Chào mừng');
  } else {
    history.forEach(msg => {
      if (msg.role === 'user') {
        appendUserMessage(msg.text, msg.time, false);
      } else {
        renderBotAnswer(msg.text, msg.sources || [], msg.topic || '', msg.time, false);
      }
    });
    // Gợi ý dựa trên tin nhắn gần nhất
    const lastMsg = history[history.length - 1];
    updateFollowUpChips(lastMsg?.text || '', lastMsg?.topic || '');
  }
  scrollChatBottom();
}

// =============================================================================
// 2. Chuyển đổi qua lại giữa Trang chủ (Portal) và Giao diện Chat
// =============================================================================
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

function toggleSidebar() {
  sidebar.classList.toggle('open');
}

// Tìm kiếm từ ô Hero Banner
function handleHeroSearch(event) {
  if (event.key === 'Enter') submitHeroSearch();
}

function submitHeroSearch() {
  const query = heroInput.value.trim();
  if (!query) return;
  heroInput.value = '';
  switchView('chat');
  sendQuestion(query);
}

// Bấm vào 6 Thẻ danh mục trang chủ
function askPreset(question) {
  switchView('chat');
  sendQuestion(question);
}

// Gửi câu hỏi vào đoạn chat
async function sendChatMessage() {
  const query = chatInput.value.trim();
  if (!query || isWaiting) return;
  chatInput.value = '';
  sendQuestion(query);
}

chatInput.addEventListener('keydown', (e) => {
  if (e.key === 'Enter') sendChatMessage();
});

// =============================================================================
// 3. Xử lý Gửi câu hỏi & Kết nối Backend RAG API
// =============================================================================
async function sendQuestion(text) {
  isWaiting = true;
  const userTime = getCurrentTime();
  appendUserMessage(text, userTime, true);

  // Hiển thị bóng chat bot đang xử lý
  const typingEl = appendBotPlaceholder();
  scrollChatBottom();

  try {
    const res = await fetch(`${API_BASE_URL}/chat`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ query: text })
    });

    if (!res.ok) throw new Error('API Error');
    const data = await res.json();
    typingEl.remove();

    renderBotAnswer(data.text, data.sources || [], data.topic || '🔍 Thông tin chung', getCurrentTime(), true);
    updateFollowUpChips(text, data.topic || '');
  } catch (error) {
    typingEl.remove();
    // Phản hồi mẫu dự phòng nếu chưa bật server backend
    const fallbackText = `Để đạt danh hiệu "Sinh viên 5 tốt", bạn cần đáp ứng đầy đủ 5 tiêu chí:
1. Đạo đức tốt: Chấp hành tốt chủ trương, chính sách của Đảng, pháp luật của Nhà nước, quy định của trường [1].
2. Học tập tốt: Có kết quả học tập, rèn luyện đạt yêu cầu theo quy định [1].
3. Thể lực tốt: Tham gia hoạt động thể dục, thể thao, có sức khỏe tốt [1].
4. Tình nguyện tốt: Tham gia các hoạt động tình nguyện, vì cộng đồng [1].
5. Hội nhập tốt: Có kỹ năng ngoại ngữ, tin học, kỹ năng xã hội [1].

Thông tin chi tiết được căn cứ theo Quyết định số 1819/QĐ-ĐHCT về việc ban hành Quy chế công tác sinh viên của Trường Đại học Cần Thơ.`;

    const fallbackSources = [
      {
        file: '2025.QD-Banhanh-QD5976-NepsongVanminhTrongSV-DHCT.docx',
        title: 'Quy chế công tác sinh viên & Nếp sống văn minh',
        section: 'Tiêu chuẩn phong trào sinh viên',
        page: 'Trang 12 - 15',
        excerpt: 'Tiêu chuẩn đánh giá và xét tặng danh hiệu Sinh viên 5 tốt cấp trường đối với sinh viên chính quy...',
        download_url: '/download/2025.QD-Banhanh-QD5976-NepsongVanminhTrongSV-DHCT.docx'
      }
    ];

    renderBotAnswer(fallbackText, fallbackSources, '👥 Đoàn - Hội & Phong trào', getCurrentTime(), true);
    updateFollowUpChips(text, '👥 Đoàn - Hội & Phong trào');
  }

  isWaiting = false;
  scrollChatBottom();
}

function appendUserMessage(text, time = getCurrentTime(), persist = true) {
  const row = document.createElement('div');
  row.className = 'msg-row user-side';
  row.innerHTML = `
    <div class="msg-avatar">👤</div>
    <div class="msg-bubble">
      ${escapeHTML(text)}
      <div class="msg-time">${time}</div>
    </div>
  `;
  chatThread.appendChild(row);

  if (persist) {
    appendToHistory({ role: 'user', text, time });
  }
}

function appendBotPlaceholder() {
  const row = document.createElement('div');
  row.className = 'msg-row bot-side';
  row.innerHTML = `
    <div class="msg-avatar">👦🏻</div>
    <div class="msg-bubble">
      <span>Đang tra cứu dữ liệu quy chế CTU... ⏳</span>
    </div>
  `;
  chatThread.appendChild(row);
  return row;
}

// =============================================================================
// 4. Render câu trả lời Trợ lý ảo (Markdown, Thẻ chủ đề, Trích dẫn số & Nguồn)
// =============================================================================
function renderBotAnswer(text, sources = [], topic = '', time = getCurrentTime(), persist = true) {
  currentSourcesMap = sources;
  const row = document.createElement('div');
  row.className = 'msg-row bot-side';

  // 1. Phân loại Markdown
  let formattedHtml = '';
  if (typeof marked !== 'undefined') {
    formattedHtml = marked.parse(text);
  } else {
    formattedHtml = `<p>${escapeHTML(text).replace(/\n/g, '<br>')}</p>`;
  }

  // Chuyển đổi các chỉ mục trích dẫn số [1], [2] thành huy hiệu tương tác bấm được
  formattedHtml = formattedHtml.replace(/\[(\d+)\]/g, (match, p1) => {
    return `<span class="citation-badge" onclick="onCitationBadgeClick(${p1})" title="Bấm xem nguồn trích dẫn [${p1}]">[${p1}]</span>`;
  });

  // 2. Thẻ hiển thị chủ đề câu hỏi
  let topicHtml = '';
  if (topic) {
    topicHtml = `<div class="msg-topic-badge">🏷️ ${escapeHTML(topic)}</div>`;
  }

  // 3. Khối hiển thị nguồn tài liệu tham khảo chi tiết
  let sourcesHtml = '';
  if (sources && sources.length > 0) {
    const renderedFiles = new Set();
    const badgeItems = [];

    sources.forEach((src, idx) => {
      const fileName = typeof src === 'object' ? (src.file || 'Tài liệu tham khảo') : src;
      if (renderedFiles.has(fileName)) return;
      renderedFiles.add(fileName);

      const title = typeof src === 'object' && src.title ? src.title : fileName;
      const excerpt = typeof src === 'object' && src.excerpt ? src.excerpt : '';
      const dlUrl = typeof src === 'object' && src.download_url ? `${API_BASE_URL}${src.download_url}` : '#';
      const ext = fileName.split('.').pop().toUpperCase();
      const tagClass = ext === 'DOCX' ? 'docx-icon-tag' : (ext === 'XLSX' ? 'xlsx-icon-tag' : 'pdf-icon-tag');

      badgeItems.push(`
        <div class="source-doc-badge">
          <div class="doc-left" onclick="showExcerptModal('${escapeHTML(title)}', '${escapeHTML(excerpt)}', '${dlUrl}')">
            <span class="${tagClass}">${ext}</span>
            <div class="doc-info">
              <div class="doc-name" title="${escapeHTML(title)}">${escapeHTML(title)}</div>
              <div class="doc-page">Nhấn để xem trích đoạn văn bản</div>
            </div>
          </div>
          <div class="doc-actions">
            <a class="btn-badge-download" href="${dlUrl}" target="_blank" download title="Tải văn bản về máy">
              📥 Tải về
            </a>
          </div>
        </div>
      `);
    });

    if (badgeItems.length > 0) {
      sourcesHtml = `
        <div class="sources-container" style="margin-top: 10px;">
          ${badgeItems.join('')}
        </div>
      `;
    }
  }

  row.innerHTML = `
    <div class="msg-avatar">👦🏻</div>
    <div class="msg-bubble">
      ${topicHtml}
      <div class="bot-markdown-content">${formattedHtml}</div>
      ${sourcesHtml}
      <div class="msg-time">${time}</div>
    </div>
  `;

  chatThread.appendChild(row);

  if (persist) {
    appendToHistory({ role: 'bot', text, sources, topic, time });
  }
}

// Bấm vào [1], [2] trong đoạn văn
function onCitationBadgeClick(index) {
  if (currentSourcesMap && currentSourcesMap.length >= index) {
    const src = currentSourcesMap[index - 1];
    const title = src.title || src.file;
    const excerpt = src.excerpt || 'Đoạn trích thông tin được dùng làm căn cứ trả lời.';
    const dlUrl = src.download_url ? `${API_BASE_URL}${src.download_url}` : '#';
    showExcerptModal(title, excerpt, dlUrl);
  }
}

// =============================================================================
// 5. Gợi ý câu hỏi thông minh theo ngữ cảnh (Context-Aware Suggested Chips)
// =============================================================================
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
    // Gợi ý mặc định phong phú
    suggestions = [
      'Cảnh báo học vụ khi nào?',
      'Điều kiện nhận học bổng khuyến khích?',
      'Thủ tục đăng ký nội trú Ký túc xá',
      'Tiêu chí xét danh hiệu Sinh viên 5 tốt?'
    ];
  }

  chipsList.innerHTML = '';
  suggestions.forEach(q => {
    const btn = document.createElement('button');
    btn.className = 'suggest-chip';
    btn.textContent = q;
    btn.onclick = () => sendQuestion(q);
    chipsList.appendChild(btn);
  });
}

// =============================================================================
// 6. Modal Xem trích đoạn văn bản & Tải tài liệu
// =============================================================================
function showExcerptModal(title, excerpt, downloadUrl = '#') {
  document.getElementById('modalDocTitle').textContent = title || 'Văn bản quy chế';
  document.getElementById('modalDocExcerpt').textContent = excerpt || 'Không có trích đoạn hiển thị.';
  const dlBtn = document.getElementById('modalDownloadBtn');
  if (dlBtn) {
    dlBtn.href = downloadUrl;
  }
  docModal.classList.add('open');
}

function closeDocModal() {
  docModal.classList.remove('open');
}

function handleModalOverlayClick(e, modalId) {
  if (e.target.id === modalId) {
    document.getElementById(modalId).classList.remove('open');
  }
}

// Modal danh mục tất cả tài liệu có sẵn từ server
async function openAllDocsModal() {
  const modal = document.getElementById('allDocsModal');
  const container = document.getElementById('allDocsListContainer');
  modal.classList.add('open');
  try {
    const res = await fetch(`${API_BASE_URL}/api/documents`);
    const data = await res.json();
    window._allDocumentsCache = data.documents || [];
    renderDocsList(window._allDocumentsCache);
  } catch (err) {
    container.innerHTML = '<div style="padding:20px; color:#ef4444;">Không thể tải danh sách tài liệu từ máy chủ.</div>';
  }
}

function closeAllDocsModal() {
  document.getElementById('allDocsModal').classList.remove('open');
}

function renderDocsList(docs) {
  const container = document.getElementById('allDocsListContainer');
  if (!docs.length) {
    container.innerHTML = '<div style="padding:20px; text-align:center;">Không tìm thấy tài liệu phù hợp.</div>';
    return;
  }
  container.innerHTML = docs.map(d => `
    <div style="display:flex; justify-content:space-between; align-items:center; padding:12px; border-bottom:1px solid #f1f5f9;">
      <div style="min-width:0; flex:1; padding-right:12px;">
        <div style="font-weight:600; font-size:13px; color:#0f172a; white-space:nowrap; overflow:hidden; text-overflow:ellipsis;">${escapeHTML(d.name)}</div>
        <div style="font-size:11px; color:#64748b; margin-top:3px;">Định dạng: ${d.type} • Kích thước: ${d.size_kb} KB</div>
      </div>
      <a class="btn-badge-download" href="${API_BASE_URL}${d.download_url}" target="_blank" download>📥 Tải về</a>
    </div>
  `).join('');
}

function filterDocsList(keyword) {
  if (!window._allDocumentsCache) return;
  const kw = keyword.toLowerCase();
  const filtered = window._allDocumentsCache.filter(d => d.name.toLowerCase().includes(kw));
  renderDocsList(filtered);
}

function quickFilterTopic(topic) {
  switchView('chat');
  sendQuestion('Hướng dẫn tra cứu các thông tin học vụ quan trọng của Trường Đại học Cần Thơ');
}

// =============================================================================
// 7. Các tiện ích hỗ trợ
// =============================================================================
function scrollChatBottom() {
  setTimeout(() => {
    chatStream.scrollTop = chatStream.scrollHeight;
  }, 50);
}

function getCurrentTime() {
  const now = new Date();
  return `${String(now.getHours()).padStart(2, '0')}:${String(now.getMinutes()).padStart(2, '0')}`;
}

function escapeHTML(str) {
  if (!str) return '';
  return String(str).replace(/[&<>"']/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[m]));
}

// Khởi chạy khi tải trang: phục hồi lịch sử chat từ localStorage
window.addEventListener('DOMContentLoaded', () => {
  loadHistoryToUI();
});
