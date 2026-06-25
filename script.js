// ===== script.js =====
// All JavaScript moved from <script> block in HTML

// ===== MASTER EVENTS (7 events) =====
const MASTER_EVENTS = [
  { id: 1, title: "🎵 Music Competition", start: "2026-06-25T10:00:00", location: "Main Auditorium", desc: "Solo/duet singing", fullDesc: "Showcase your vocal talent in solo or duet categories. From classical to contemporary, rock to rap — compete with the best singers from across the nation. Professional jury, live band accompaniment.", prize: "₹15,000 + Trophy", img: "https://images.unsplash.com/photo-1516450360452-9312f5e86fc7?w=700&auto=format" },
  { id: 2, title: "🏏 Sports Tournament", start: "2026-06-25T11:30:00", location: "Sports Ground", desc: "Cricket, Football", fullDesc: "Experience the thrill of competitive sports! Cricket (8 overs), Football (7-a-side), and high-energy relay races. Professional referees, medical team on standby.", prize: "₹10,000 + Medals", img: "https://images.unsplash.com/photo-1540747913346-19e32dc3e97e?w=700&auto=format" },
  { id: 3, title: "💻 Coding Challenge", start: "2026-06-26T10:00:00", location: "Lab 3", desc: "3-hour Hackathon", fullDesc: "Test your coding prowess! 3-hour hackathon featuring DSA problems, web development challenges, and surprise elements. Top performers get internship opportunities.", prize: "Internship + ₹12,000", img: "https://images.unsplash.com/photo-1587620962725-abab7fe55159?w=700&auto=format" },
  { id: 4, title: "🎭 Drama Competition", start: "2026-06-26T11:30:00", location: "Open Theater", desc: "Street play, monoacting", fullDesc: "Express emotions through powerful performances! Street plays (10-15 mins) on social themes, monoacting showcasing versatility. Professional theater artists as judges. Best script and best actor awards.", prize: "₹12,000 + Trophy", img: "https://images.unsplash.com/photo-1507924538820-ede94a04019d?w=700&auto=format" },
  { id: 5, title: "🧠 Quiz Contest", start: "2026-06-27T10:00:00", location: "Seminar Hall", desc: "General knowledge, tech quiz", fullDesc: "Battle of brains! Rounds covering current affairs, technology, pop culture, and India. Buzzer rounds, rapid-fire, and visual identification. Team event (2 members per team).", prize: "₹8,000 + Hampers", img: "https://images.unsplash.com/photo-1524178232363-1fb2b075b655?w=700&auto=format" },
  { id: 6, title: "🎨 Art & Photography", start: "2026-06-27T12:00:00", location: "Art Gallery", desc: "Live painting, digital art", fullDesc: "Unleash your creative side! Live painting on canvas, digital art competition, and photography contest. Theme: 'Vibrant India'. All art supplies provided.", prize: "₹8,000 + Art Kit", img: "https://images.unsplash.com/photo-1460661419201-fd4cecdf8a8b?w=700&auto=format" },
  { id: 7, title: "🤖 Robotics Workshop", start: "2026-06-28T09:30:00", location: "Innovation Hub", desc: "Arduino & AI basics", fullDesc: "Hands-on workshop on robotics and AI! Learn Arduino programming, sensor integration, and build your own mini-bot. Expert mentors from IIT. Certificate for all participants.", prize: "Certificate + Goodies", img: "https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=700&auto=format" }
];

// ===== PERSISTENT REGISTRATION STORAGE =====
let registrations = [];
let notifications = [];

function saveToLocalStorage() {
  localStorage.setItem('eventRegistrations', JSON.stringify(registrations));
}

function loadFromLocalStorage() {
  const stored = localStorage.getItem('eventRegistrations');
  if (stored) {
    registrations = JSON.parse(stored);
  } else {
    if (registrations.length === 0) {
      registrations.push({ name: "Riya Sharma", email: "riya@college.edu", rollNo: "2024CS101", phone: "9876543210", department: "CSE (Computer Science)", semester: "3rd Semester", event: "Coding Challenge" });
      registrations.push({ name: "Arjun Verma", email: "arjun@college.edu", rollNo: "2024MBA05", phone: "9876543211", department: "Business Administration (BBA/MBA)", semester: "Master's 1st Year", event: "Music Competition" });
      saveToLocalStorage();
    }
  }
}

function updateStats() {
  document.getElementById('totalUsers').innerText = registrations.length;
  document.getElementById('totalRegs').innerText = registrations.length;
  document.getElementById('statParticipants').innerText = registrations.length;
}

function updateAdminTable() {
  const tbody = document.getElementById('adminTableBody');
  if (!tbody) return;
  if (registrations.length === 0) {
    tbody.innerHTML = '<tr><td colspan="8">✨ No registrations yet.</td></tr>';
    return;
  }
  tbody.innerHTML = registrations.map(r => {
    const regDate = r.registered_at ? new Date(r.registered_at).toLocaleString() : 'N/A';
    return `<tr>
      <td>${escapeHtml(r.name)}</td>
      <td>${escapeHtml(r.rollNo)}</td>
      <td>${escapeHtml(r.phone)}</td>
      <td>${escapeHtml(r.email)}</td>
      <td>${escapeHtml(r.department)}</td>
      <td>${escapeHtml(r.semester)}</td>
      <td>${escapeHtml(r.event)}</td>
      <td>${regDate}</td>
    </tr>`;
  }).join('');
}

// ===== FEEDBACK STORAGE =====
let feedbacks = [];

function saveFeedbackToLocalStorage() {
  localStorage.setItem('eventFeedbacks', JSON.stringify(feedbacks));
}

function loadFeedbacksFromLocalStorage() {
  const stored = localStorage.getItem('eventFeedbacks');
  if (stored) {
    feedbacks = JSON.parse(stored);
  } else {
    feedbacks = [
      { name: "Priya K.", email: "priya@example.com", rating: 5, message: "Amazing event! The coding challenge was super fun. Can't wait for next year!", date: new Date().toISOString() },
      { name: "Rahul M.", email: "rahul@example.com", rating: 4, message: "Drama competition was outstanding. Great organization!", date: new Date().toISOString() }
    ];
    saveFeedbackToLocalStorage();
  }
  renderFeedbackList();
}

function renderFeedbackList() {
  const container = document.getElementById('feedbackList');
  if (!container) return;
  if (feedbacks.length === 0) {
    container.innerHTML = '<div class="feedback-item">✨ No feedback yet. Be the first to share your experience!</div>';
    return;
  }
  container.innerHTML = feedbacks.slice().reverse().map(fb => {
    const stars = '★'.repeat(fb.rating) + '☆'.repeat(5 - fb.rating);
    const date = new Date(fb.date).toLocaleDateString();
    return `
      <div class="feedback-item">
        <div class="feedback-rating">${stars}</div>
        <div class="feedback-name">${escapeHtml(fb.name)}</div>
        <div class="feedback-date">${date}</div>
        <div class="feedback-message">${escapeHtml(fb.message)}</div>
      </div>
    `;
  }).join('');
}

// ===== COMMON FUNCTIONS =====
let calendar = null;
let selectedEventId = null;
let bgIndex = 0;
const slides = document.querySelectorAll('.bg-slide');

setInterval(() => {
  slides.forEach(s => s.classList.remove('active'));
  bgIndex = (bgIndex + 1) % slides.length;
  slides[bgIndex].classList.add('active');
}, 7000);

// Cookie functions
function setCookie(name, val, days) {
  let exp = "";
  if (days) {
    let d = new Date();
    d.setTime(d.getTime() + days * 86400000);
    exp = "; expires=" + d.toUTCString();
  }
  document.cookie = name + "=" + (val || "") + exp + "; path=/";
}

function getCookie(name) {
  let v = document.cookie.match('(^|;) ?' + name + '=([^;]*)(;|$)');
  return v ? v[2] : null;
}

function showCookieToast() {
  if (!getCookie('cookieConsent')) document.getElementById('cookieToast').classList.add('show');
}

function acceptCookies() {
  setCookie('cookieConsent', 'accepted', 365);
  document.getElementById('cookieToast').classList.remove('show');
}

function rejectCookies() {
  setCookie('cookieConsent', 'rejected', 365);
  document.getElementById('cookieToast').classList.remove('show');
}

document.getElementById('acceptBtn')?.addEventListener('click', acceptCookies);
document.getElementById('rejectBtn')?.addEventListener('click', rejectCookies);
document.getElementById('customizeBtn')?.addEventListener('click', () => alert('Customize: Essential cookies only.'));

// Theme
function initTheme() {
  if (localStorage.getItem('theme') === 'light') {
    document.body.classList.add('light-mode');
    document.getElementById('themeToggle').innerHTML = '☀️';
  }
}

function toggleTheme() {
  document.body.classList.toggle('light-mode');
  let isLight = document.body.classList.contains('light-mode');
  localStorage.setItem('theme', isLight ? 'light' : 'dark');
  document.getElementById('themeToggle').innerHTML = isLight ? '☀️' : '🌙';
  if (calendar) {
    calendar.destroy();
    renderCalendar();
  }
}

document.getElementById('themeToggle').addEventListener('click', toggleTheme);

// Countdown
function updateCountdown() {
  let target = new Date(2026, 4, 26, 16, 0, 0).getTime();
  let d = target - Date.now();
  if (d > 0) {
    document.getElementById('days').innerText = Math.floor(d / 86400000).toString().padStart(2, '0');
    document.getElementById('hours').innerText = Math.floor((d % 86400000) / 3600000).toString().padStart(2, '0');
    document.getElementById('minutes').innerText = Math.floor((d % 3600000) / 60000).toString().padStart(2, '0');
    document.getElementById('seconds').innerText = Math.floor((d % 60000) / 1000).toString().padStart(2, '0');
  }
}
updateCountdown();
setInterval(updateCountdown, 1000);

// Build event cards
function buildEventCards() {
  let container = document.getElementById('eventInfoGrid');
  if (!container) return;
  container.innerHTML = '';
  MASTER_EVENTS.forEach(ev => {
    let card = document.createElement('div');
    card.className = 'info-card' + (selectedEventId === ev.id ? ' selected' : '');
    card.innerHTML = `
      <img src="${ev.img}" class="card-img" loading="lazy" onerror="this.src='https://images.unsplash.com/photo-1523050854058-8df90110c9f1?w=700'">
      <div class="card-content">
        <h3>${ev.title}</h3>
        <div><span class="badge-date">📅 ${moment(ev.start).format('MMM Do, h:mm A')}</span><span class="badge-loc">📍 ${ev.location}</span></div>
        <div class="event-full-desc">${ev.fullDesc.substring(0, 80)}...</div>
        <div class="prize">🏆 ${ev.prize}</div>
      </div>
    `;
    card.onclick = () => {
      document.querySelectorAll('.info-card').forEach(c => c.classList.remove('selected'));
      card.classList.add('selected');
      selectedEventId = ev.id;
      let eventSelect = document.getElementById('eventSelect');
      if (eventSelect) {
        for (let i = 0; i < eventSelect.options.length; i++) {
          if (ev.title.includes(eventSelect.options[i].text)) {
            eventSelect.selectedIndex = i;
            break;
          }
        }
      }
      show('register');
    };
    container.appendChild(card);
  });
}

function renderUpcoming() {
  let container = document.getElementById('upcomingEventsList');
  if (!container) return;
  let future = MASTER_EVENTS.filter(ev => new Date(ev.start) >= new Date());
  if (future.length === 0) { container.innerHTML = '<div class="upcoming-item">✨ All events for 2026 passed!</div>'; return; }
  container.innerHTML = future.map(ev => `
    <div class="upcoming-item">
      <div><h4>${ev.title}</h4><div>📅 ${moment(ev.start).format('MMM Do, h:mm A')} | 📍 ${ev.location}</div><div style="font-size:0.8rem;">${ev.desc}</div></div>
      <div><span style="background:rgba(0,0,0,0.3); padding:5px 12px; border-radius:40px;">${Math.ceil((new Date(ev.start) - Date.now()) / 86400000)}d left</span></div>
    </div>
  `).join('');
}

function renderCalendar() {
  let el = document.getElementById('eventCalendar');
  if (!el) return;
  if (calendar) calendar.destroy();
  calendar = new FullCalendar.Calendar(el, {
    initialView: 'dayGridMonth',
    headerToolbar: { left: 'prev,next today', center: 'title', right: 'dayGridMonth' },
    events: MASTER_EVENTS.map(ev => ({ title: ev.title, start: ev.start, color: '#00cc66' })),
    eventClick: (info) => alert(`🎉 ${info.event.title}\n📅 ${moment(info.event.start).format('MMMM Do, h:mm A')}`)
  });
  calendar.render();
}

function addNotification(msg) {
  notifications.unshift({ msg, time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }) });
  if (notifications.length > 6) notifications.pop();
  let panel = document.getElementById('notificationList');
  if (panel) panel.innerHTML = notifications.slice(0, 6).map(n => `<div style="background:var(--notification-bg); padding:12px; margin:8px 0; border-left:5px solid #00ff99; border-radius:20px;">${n.msg}<small> ${n.time}</small></div>`).join('');
}

function escapeHtml(s) {
  return String(s).replace(/[&<>]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[m]);
}

// Registration form submission
document.getElementById('registerForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  let name = document.getElementById('name').value.trim();
  let email = document.getElementById('email').value.trim();
  let rollNo = document.getElementById('rollNo').value.trim();
  let phone = document.getElementById('phone').value.trim();
  let dept = document.getElementById('department').value;
  let sem = document.getElementById('semester').value;
  let ev = document.getElementById('eventSelect').value;

  if (!name || !email || !rollNo || !phone || !dept || !sem || !ev) { alert("Please fill all fields including Roll Number and Phone!"); return; }
  if (!/^\d{10}$/.test(phone)) { alert("Enter valid 10-digit phone number!"); return; }

  registrations.push({ name, email, rollNo, phone, department: dept, semester: sem, event: ev, registered_at: new Date().toISOString() });
  saveToLocalStorage();
  addNotification(`✅ ${name} (${rollNo}) registered for ${ev} (2026)!`);
  document.getElementById('successMsg').style.display = 'block';
  setTimeout(() => document.getElementById('successMsg').style.display = 'none', 2500);
  e.target.reset();
  updateStats();
  if (isAdminLoggedIn) updateAdminTable();
});

// Feedback form submission
document.getElementById('feedbackForm')?.addEventListener('submit', function(e) {
  e.preventDefault();
  let name = document.getElementById('fbName').value.trim();
  let email = document.getElementById('fbEmail').value.trim();
  let rating = parseInt(document.getElementById('fbRating').value);
  let message = document.getElementById('fbMessage').value.trim();
  if (!name || !message) { alert("Please enter your name and feedback message."); return; }
  feedbacks.push({
    name: name,
    email: email || "",
    rating: rating,
    message: message,
    date: new Date().toISOString()
  });
  saveFeedbackToLocalStorage();
  renderFeedbackList();
  document.getElementById('feedbackForm').reset();
  document.getElementById('fbRating').value = "5";
  document.querySelectorAll('.rating-star').forEach(star => star.classList.remove('selected'));
  document.querySelector('.rating-star[data-rating="5"]').classList.add('selected');
  addNotification(`💬 Thanks ${name} for your feedback!`);
});

// Rating star interaction
function initRatingStars() {
  const stars = document.querySelectorAll('.rating-star');
  const ratingInput = document.getElementById('fbRating');
  stars.forEach(star => {
    star.addEventListener('click', () => {
      const rating = parseInt(star.getAttribute('data-rating'));
      ratingInput.value = rating;
      stars.forEach(s => s.classList.remove('selected'));
      for (let i = 0; i < rating; i++) stars[i].classList.add('selected');
    });
  });
  document.querySelector('.rating-star[data-rating="5"]')?.classList.add('selected');
}

// ========== ADMIN PANEL LOGIC ==========
let isAdminLoggedIn = false;

function adminLogin() {
  const password = document.getElementById('adminPassword').value;
  if (password === 'admin123') {
    isAdminLoggedIn = true;
    document.getElementById('adminLoginCard').style.display = 'none';
    document.getElementById('adminDataCard').style.display = 'block';
    updateAdminTable();
    addNotification("🔓 Admin logged in. All registration data visible.");
  } else {
    alert("Wrong password! Access denied.");
  }
}

function adminLogout() {
  isAdminLoggedIn = false;
  document.getElementById('adminLoginCard').style.display = 'block';
  document.getElementById('adminDataCard').style.display = 'none';
  document.getElementById('adminPassword').value = '';
  addNotification("🔒 Admin logged out.");
}

document.getElementById('adminLoginBtn')?.addEventListener('click', adminLogin);
document.getElementById('adminLogoutBtn')?.addEventListener('click', adminLogout);

// ===== NAVIGATION =====
function toggleMenu() {
  document.getElementById('sidebar').classList.toggle('active');
}

function show(id) {
  document.querySelectorAll('section').forEach(s => s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if (id === 'home') buildEventCards();
  if (id === 'dashboard') { renderUpcoming(); renderCalendar(); updateStats(); }
  if (id === 'feedback') { renderFeedbackList(); }
  if (id === 'admin') {
    if (!isAdminLoggedIn) {
      document.getElementById('adminLoginCard').style.display = 'block';
      document.getElementById('adminDataCard').style.display = 'none';
    } else {
      document.getElementById('adminLoginCard').style.display = 'none';
      document.getElementById('adminDataCard').style.display = 'block';
      updateAdminTable();
    }
  }
  if (window.innerWidth <= 768) document.getElementById('sidebar').classList.remove('active');
}

// Chatbot
function sendChat() {
  let input = document.getElementById('chatInput'),
    box = document.getElementById('chatMessages'),
    txt = input.value.trim();
  if (!txt) return;
  box.innerHTML += `<div class="message user"><div class="message-bubble">${escapeHtml(txt)}</div></div>`;
  input.value = '';
  let reply = "💡 Admin panel is available for authorized personnel. Student data is hidden from public dashboard.";
  let low = txt.toLowerCase();
  if (low.includes('event') || low.includes('upcoming')) reply = MASTER_EVENTS.map(e => `• ${e.title}: ${moment(e.start).format("MMM Do")} at ${e.location} (${e.prize})`).join("\n");
  else if (low.includes('register')) reply = "📝 Go to Register page. Registration data is stored in your browser.";
  else if (low.includes('prize')) reply = "🏆 Total prize pool ₹2 Lakhs! Top event ₹15,000 + Trophy.";
  else if (low.includes('admin')) reply = "🔒 Admin panel: Click 'Admin Panel' in sidebar and enter valid credentials.";
  setTimeout(() => { box.innerHTML += `<div class="message bot"><div class="message-bubble">${reply}</div></div>`; box.scrollTop = box.scrollHeight; }, 100);
  box.scrollTop = box.scrollHeight;
}

document.getElementById('sendChat')?.addEventListener('click', sendChat);
document.getElementById('chatInput')?.addEventListener('keypress', e => { if (e.key === 'Enter') sendChat(); });
document.querySelectorAll('.quick-btn').forEach(btn => {
  btn.addEventListener('click', () => {
    document.getElementById('chatInput').value = btn.getAttribute('data-msg');
    sendChat();
  });
});
document.getElementById('chatBtn').onclick = () => document.getElementById('chatBox').style.display = 'block';
document.getElementById('closeChat').onclick = () => document.getElementById('chatBox').style.display = 'none';

// Initialisation
window.addEventListener('DOMContentLoaded', () => {
  initTheme();
  loadFromLocalStorage();
  loadFeedbacksFromLocalStorage();
  updateStats();
  buildEventCards();
  renderUpcoming();
  renderCalendar();
  showCookieToast();
  initRatingStars();
  addNotification("🔒 Admin panel added. Student data is hidden from public dashboard.");
});