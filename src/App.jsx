import React, { useState } from 'react';
import './App.css';

const COURSES = [
  {
    id: 1,
    category: 'AI & Data',
    badge: 'ENG OMMABOP',
    title: 'Generative AI & LLM Engineering',
    duration: '8 oy',
    format: 'Offline / Hybrid',
    salary: '$1,200+ boshlang‘ich',
    stack: ['Python', 'PyTorch', 'OpenAI API', 'LangChain', 'RAG'],
    desc: 'Neyron tarmoqlar, shaxsiy AI agentlar va korporativ sun’iy intellekt tizimlarini noldan yaratish.'
  },
  {
    id: 2,
    category: 'Web & App',
    badge: 'FULLSTACK',
    title: 'Modern Fullstack Architecture',
    duration: '9 oy',
    format: 'Offline / Bootcamp',
    salary: '$1,000+ boshlang‘ich',
    stack: ['React 19', 'Next.js', 'TypeScript', 'Node.js', 'PostgreSQL'],
    desc: 'Yuqori yuklamali veb-platformalar, SaaS tizimlar va zamonaviy mikroservis arxitekturasi.'
  },
  {
    id: 3,
    category: 'Dizayn',
    badge: 'CREATIVE',
    title: 'Product UI/UX & 3D Motion Design',
    duration: '6 oy',
    format: 'Offline',
    salary: '$900+ boshlang‘ich',
    stack: ['Figma', 'Spline 3D', 'Framer', 'Design Systems', 'After Effects'],
    desc: 'Foydalanuvchi tajribasiga asoslangan interaktiv interfeyslar va 3D veb-animatsiyalar.'
  },
  {
    id: 4,
    category: 'CyberSec',
    badge: 'PRO LEVEL',
    title: 'Offensive Cyber Security & DevSecOps',
    duration: '8 oy',
    format: 'Offline Lab',
    salary: '$1,300+ boshlang‘ich',
    stack: ['Kali Linux', 'Pentesting', 'Docker', 'Kubernetes', 'AWS'],
    desc: 'Bulutli infratuzilmani himoyalash, zaifliklarni aniqlash va xavfsizlik auditi.'
  },
  {
    id: 5,
    category: 'Web & App',
    badge: 'MOBILE',
    title: 'Cross-Platform Mobile (iOS & Android)',
    duration: '7 oy',
    format: 'Offline / Hybrid',
    salary: '$950+ boshlang‘ich',
    stack: ['React Native', 'Expo', 'SwiftUI', 'Firebase', 'GraphQL'],
    desc: 'App Store va Google Play uchun tezkor va silliq ishlovchi mobil ilovalar ishlab chiqish.'
  },
  {
    id: 6,
    category: 'AI & Data',
    badge: 'ANALYTICS',
    title: 'Big Data & FinTech Analytics',
    duration: '6 oy',
    format: 'Offline',
    salary: '$1,100+ boshlang‘ich',
    stack: ['SQL', 'Python', 'Apache Spark', 'Power BI', 'Machine Learning'],
    desc: 'Katta hajmdagi moliyaviy ma’lumotlarni tahlil qilish va bashoratli modellar qurish.'
  }
];

const MENTORS = [
  {
    id: 1,
    name: 'Amirbek Sultonov',
    role: 'Principal AI Architect',
    company: 'Ex-Yandex / EPAM',
    exp: '8 yil tajriba',
    initials: 'AS',
    accent: '#00f5d4',
    skills: ['LLM', 'Deep Learning', 'Python', 'MLOps'],
    quote: 'Biz shunchaki kod yozishni emas, balki muammolarga muhandislik nuqtai nazaridan yechim topishni o‘rgatamiz.'
  },
  {
    id: 2,
    name: 'Nilufar Xodjayeva',
    role: 'Head of Product Design',
    company: 'TBC Digital / Artel',
    exp: '6 yil tajriba',
    initials: 'NX',
    accent: '#8b5cf6',
    skills: ['UI/UX', 'Design Systems', '3D Web', 'Framer'],
    quote: 'Yaxshi dizayn ko‘rinmaydi — u foydalanuvchini maqsadiga eng qisqa yo‘l bilan olib boradi.'
  },
  {
    id: 3,
    name: 'Timur Kadirov',
    role: 'Staff Fullstack Engineer',
    company: 'Uzum Tech Lead',
    exp: '7 yil tajriba',
    initials: 'TK',
    accent: '#3b82f6',
    skills: ['React', 'Next.js', 'Go', 'System Design'],
    quote: 'Har bir bitiruvchi kurs yakunida kamida 3 ta real tijoriy loyiha bilan chiqadi.'
  },
  {
    id: 4,
    name: 'Rustam Mirzayev',
    role: 'Lead Security Researcher',
    company: 'CyberLab Global',
    exp: '9 yil tajriba',
    initials: 'RM',
    accent: '#f43f5e',
    skills: ['AppSec', 'Cloud Security', 'Linux', 'Zero-Trust'],
    quote: 'Xavfsizlik — bu qo‘shimcha funksiya emas, balki har qanday zamonaviy tizimning poydevori.'
  }
];

const GRADUATES = [
  { name: 'Diyorbek M.', role: 'Frontend Developer', company: 'Uzum Tech', salary: '$1,400', project: 'E-commerce Checkout Engine' },
  { name: 'Sabina R.', role: 'Product Designer', company: 'Payme', salary: '$1,150', project: 'Fintech SuperApp Redesign' },
  { name: 'Jahongir O.', role: 'AI Engineer', company: 'EPAM Systems', salary: '$1,800', project: 'Voice AI Customer Assistant' },
  { name: 'Kamola T.', role: 'Data Analyst', company: 'TBC Bank', salary: '$1,250', project: 'Credit Scoring ML Model' }
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [filter, setFilter] = useState('Barchasi');
  const [modalTitle, setModalTitle] = useState(null);
  const [formData, setFormData] = useState({ name: '', phone: '', track: 'Generative AI & LLM Engineering', format: 'Offline (Toshkent)' });
  const [isSent, setIsSent] = useState(false);

  const categories = ['Barchasi', 'AI & Data', 'Web & App', 'Dizayn', 'CyberSec'];
  const visibleCourses = filter === 'Barchasi' ? COURSES : COURSES.filter(c => c.category === filter);

  const openApplyModal = (courseName = 'Bepul Texnik Konsultatsiya') => {
    setModalTitle(courseName);
    setIsSent(false);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!formData.name.trim() || !formData.phone.trim()) return;
    setIsSent(true);
  };

  return (
    <div className="aetheria-root">
      {/* AMBIENT BACKGROUND EFFECTS */}
      <div className="bg-grid-overlay"></div>
      <div className="aurora-blob blob-1"></div>
      <div className="aurora-blob blob-2"></div>

      {/* GLASS NAVBAR */}
      <header className="glass-header">
        <div className="container nav-wrapper">
          <div className="brand" onClick={() => setActivePage('home')}>
            <div className="brand-orb"></div>
            <span className="brand-name">AETHERIA</span>
            <span className="brand-tag">ACADEMY</span>
          </div>

          <nav className="nav-menu">
            {[
              { id: 'home', label: 'Asosiy' },
              { id: 'courses', label: 'Yo‘nalishlar' },
              { id: 'mentors', label: 'Mentorlar' },
              { id: 'career', label: 'Karyera & Natijalar' },
              { id: 'contact', label: 'Aloqa & Grant' }
            ].map(item => (
              <button
                key={item.id}
                className={`nav-pill ${activePage === item.id ? 'active' : ''}`}
                onClick={() => setActivePage(item.id)}
              >
                {item.label}
              </button>
            ))}
          </nav>

          <button className="btn-glow" onClick={() => openApplyModal('Grant va Sinov Darsi')}>
            <span>Qabul 2026</span>
            <span className="arrow">↗</span>
          </button>
        </div>
      </header>

      {/* MAIN VIEWPORT (5 SAHIFA) */}
      <main className="viewport">
        {/* ================= 1. BOSH SAHIFA ================= */}
        {activePage === 'home' && (
          <div className="view-enter">
            <section className="hero-section">
              <div className="container hero-layout">
                <div className="hero-left">
                  <div className="status-chip">
                    <span className="pulse-dot"></span>
                    <span>2026 Qishki-Bahorgi Qabul Ochiq • 30% Grant Dasturi</span>
                  </div>
                  <h1 className="hero-heading">
                    Kod yozishdan <span className="gradient-text">texnologik yetakchilik</span> sari.
                  </h1>
                  <p className="hero-sub">
                    Aetheria IT Academy — sun’iy intellekt, yuqori yuklamali veb-tizimlar va produkt dizayn bo‘yicha 
                    real IT kompaniya muhitiga asoslangan intensiv akademiya.
                  </p>
                  <div className="hero-cta-group">
                    <button className="btn-glow lg" onClick={() => openApplyModal('Bepul Birinchi Dars')}>
                      Bepul sinov darsiga yozilish ↗
                    </button>
                    <button className="btn-glass lg" onClick={() => setActivePage('courses')}>
                      Yo‘nalishlarni o‘rganish
                    </button>
                  </div>

                  <div className="trust-strip">
                    <span>Hamkor IT kompaniyalar:</span>
                    <div className="partners-row">
                      <strong>UZUM TECH</strong>
                      <strong>EPAM</strong>
                      <strong>TBC DIGITAL</strong>
                      <strong>PAYME</strong>
                    </div>
                  </div>
                </div>

                {/* BENTO HERO VISUAL */}
                <div className="hero-bento">
                  <div className="bento-card main-terminal">
                    <div className="terminal-top">
                      <div className="dots"><i></i><i></i><i></i></div>
                      <span>aetheria-ai-lab.tsx</span>
                    </div>
                    <pre className="code-snippet">
{`const student = await Aetheria.enroll({
  track: "AI & Fullstack",
  mentorship: "1-on-1 Senior",
  realProjects: 4,
  careerSupport: true
});

// Natija: 6 oyda Junior+ daraja 🚀`}
                    </pre>
                  </div>

                  <div className="bento-row">
                    <div className="bento-card stat-glass">
                      <span className="stat-num gradient-text">94.8%</span>
                      <p>Bitiruvchilar 3 oy ichida ishga joylashadi</p>
                    </div>
                    <div className="bento-card stat-glass">
                      <span className="stat-num">$1,250</span>
                      <p>Bitiruvchilarning o‘rtacha boshlang‘ich maoshi</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            {/* BENTO ECOSYSTEM */}
            <section className="section-block">
              <div className="container">
                <div className="section-header-center">
                  <span className="eyebrow">EKOTIZIM</span>
                  <h2>Nega kuchli dasturchilar Aetheria’ni tanlaydi?</h2>
                </div>

                <div className="bento-features">
                  <div className="glass-panel span-2">
                    <div className="panel-icon">⚡</div>
                    <h3>Startup Studio Muhiti</h3>
                    <p>
                      Oddiy ma’ruzalar o‘rniga o‘quvchilar dasturchi, dizayner va loyiha menejeridan iborat jamoalarga bo‘linib, 
                      haqiqiy mijozlar uchun tijoriy mahsulotlar yaratishadi.
                    </p>
                  </div>
                  <div className="glass-panel">
                    <div className="panel-icon">🧠</div>
                    <h3>AI-Powered O‘qitish</h3>
                    <p>Har bir o‘quvchiga kodni tekshiruvchi shaxsiy AI-assistent va 24/7 yopiq laboratoriyalar ochiq.</p>
                  </div>
                  <div className="glass-panel">
                    <div className="panel-icon">🛡️</div>
                    <h3>Kafolatlangan Stajirovka</h3>
                    <p>Eng yaxshi 20% bitiruvchilar to‘g‘ridan-to‘g‘ri hamkor IT kompaniyalarda haq to‘lanadigan amaliyot o‘taydi.</p>
                  </div>
                  <div className="glass-panel span-2">
                    <div className="panel-icon">🎯</div>
                    <h3>Faqat Senior Amaliyotchi Mentorlar</h3>
                    <p>
                      Darslarni nazariyotchilar emas, balki Uzum, EPAM va xalqaro startaplarda har kuni murakkab 
                      arxitektura quradigan yetakchi muhandislar olib boradi.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= 2. YO'NALISHLAR SAHIFASI ================= */}
        {activePage === 'courses' && (
          <div className="view-enter section-block">
            <div className="container">
              <div className="section-header-center">
                <span className="eyebrow">O‘QUV DASTURLARI 2026</span>
                <h1>Zamonaviy IT Yo‘nalishlar</h1>
                <p className="muted-p">Bozorda eng yuqori talabga ega kasblarni chuqurlashtirilgan dastur asosida o‘rganing</p>
              </div>

              <div className="filter-pills">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={`pill-tab ${filter === cat ? 'active' : ''}`}
                    onClick={() => setFilter(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="courses-grid-modern">
                {visibleCourses.map(course => (
                  <div className="course-glass-card" key={course.id}>
                    <div>
                      <div className="card-top-row">
                        <span className="cat-label">{course.category}</span>
                        <span className="glow-badge">{course.badge}</span>
                      </div>
                      <h3>{course.title}</h3>
                      <p className="course-summary">{course.desc}</p>

                      <div className="stack-tags">
                        {course.stack.map((tech, i) => (
                          <span key={i}>{tech}</span>
                        ))}
                      </div>
                    </div>

                    <div className="card-bottom-area">
                      <div className="specs-row">
                        <div>
                          <small>Davomiyligi</small>
                          <strong>{course.duration}</strong>
                        </div>
                        <div>
                          <small>Kutilayotgan maosh</small>
                          <strong className="salary-txt">{course.salary}</strong>
                        </div>
                      </div>
                      <button className="btn-glow full-w" onClick={() => openApplyModal(course.title)}>
                        Dasturga yozilish ↗
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 3. MENTORLAR SAHIFASI ================= */}
        {activePage === 'mentors' && (
          <div className="view-enter section-block">
            <div className="container">
              <div className="section-header-center">
                <span className="eyebrow">EXPERT BOARD</span>
                <h1>Sizga kimlar ustozlik qiladi?</h1>
                <p className="muted-p">Xalqaro va mahalliy texnologik gigantlarda tajriba to‘plagan amaliyotchi jamoa</p>
              </div>

              <div className="mentors-grid-modern">
                {MENTORS.map(m => (
                  <div className="mentor-glass-card" key={m.id}>
                    <div className="mentor-head">
                      <div
                        className="avatar-ring"
                        style={{ borderColor: m.accent, boxShadow: `0 0 24px ${m.accent}33` }}
                      >
                        {m.initials}
                      </div>
                      <div>
                        <span className="company-chip">{m.company}</span>
                        <h3>{m.name}</h3>
                        <p className="role-txt">{m.role} • {m.exp}</p>
                      </div>
                    </div>

                    <blockquote className="mentor-quote">“{m.quote}”</blockquote>

                    <div className="stack-tags">
                      {m.skills.map((s, idx) => <span key={idx}>{s}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 4. KARYERA & NATIJALAR SAHIFASI ================= */}
        {activePage === 'career' && (
          <div className="view-enter section-block">
            <div className="container">
              <div className="section-header-center">
                <span className="eyebrow">CAREER CENTER</span>
                <h1>Natijalar raqamlarda va hikoyalarda</h1>
                <p className="muted-p">Bizning HR va Karyera markazimiz rezyume tayyorlashdan to texnik suhbatgacha yordam beradi</p>
              </div>

              <div className="metrics-strip">
                <div className="glass-panel metric-box">
                  <h2 className="gradient-text">1,850+</h2>
                  <p>Muvaffaqiyatli bitiruvchilar</p>
                </div>
                <div className="glass-panel metric-box">
                  <h2>42+</h2>
                  <p>Hamkor IT kompaniyalar</p>
                </div>
                <div className="glass-panel metric-box">
                  <h2 className="gradient-text">94.8%</h2>
                  <p>Ishga joylashish ko‘rsatkichi</p>
                </div>
                <div className="glass-panel metric-box">
                  <h2>4.9/5</h2>
                  <p>O‘quvchilar mamnunlik indeksi</p>
                </div>
              </div>

              <h3 className="sub-heading">So‘nggi bitiruvchilarimizning ishga joylashish natijalari</h3>
              <div className="graduates-grid">
                {GRADUATES.map((g, i) => (
                  <div className="grad-card" key={i}>
                    <div className="grad-top">
                      <strong>{g.name}</strong>
                      <span className="salary-pill">{g.salary} / oy</span>
                    </div>
                    <p className="grad-role">{g.role} @ <span>{g.company}</span></p>
                    <div className="grad-project">
                      <small>Bitiruv loyihasi:</small>
                      <p>{g.project}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 5. ALOQA & GRANT SAHIFASI ================= */}
        {activePage === 'contact' && (
          <div className="view-enter section-block">
            <div className="container contact-split">
              <div className="contact-info-side">
                <span className="eyebrow">CAMPUS & GRANT</span>
                <h1>Kelajagingizni bugundan boshlang</h1>
                <p className="muted-p">
                  Toshkent markazidagi 24/7 ishlaydigan zamonaviy kampusimizga tashrif buyuring yoki 
                  30% gacha o‘quv granti uchun suhbatga yoziling.
                </p>

                <div className="campus-cards">
                  <div className="glass-panel campus-item">
                    <h4>🌌 Main Campus (Toshkent City)</h4>
                    <p>Islom Karimov ko‘chasi, 45-uy, Innovatsiyalar Markazi, 4-qavat</p>
                    <span>Ish vaqti: 09:00 – 22:00 (Har kuni)</span>
                  </div>
                  <div className="glass-panel campus-item">
                    <h4>📞 Qabul komissiyasi</h4>
                    <p>+998 (71) 200-88-99 • @aetheria_support</p>
                    <span>Bepul maslahat va darajani aniqlash testi</span>
                  </div>
                </div>
              </div>

              <div className="glass-panel form-container">
                <h3>Grant va Sinov darsiga ariza</h3>
                <p className="form-sub">Ma’lumotlaringizni qoldiring — mutaxassisimiz 10 daqiqada bog‘lanadi.</p>

                {isSent ? (
                  <div className="sent-alert">
                    <div className="check-circle">✓</div>
                    <h4>Arizangiz muvaffaqiyatli qabul qilindi!</h4>
                    <p>Tez orada Aetheria koordinatori siz bilan bog‘lanib, kampusga taklifnoma yuboradi.</p>
                    <button className="btn-glass" onClick={() => setIsSent(false)}>Yangi ariza yuborish</button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="cyber-form">
                    <div className="input-group">
                      <label>Ism va familiyangiz</label>
                      <input
                        type="text"
                        placeholder="Masalan: Sardor Valiyev"
                        required
                        value={formData.name}
                        onChange={e => setFormData({ ...formData, name: e.target.value })}
                      />
                    </div>
                    <div className="input-group">
                      <label>Telefon raqamingiz</label>
                      <input
                        type="tel"
                        placeholder="+998 90 123 45 67"
                        required
                        value={formData.phone}
                        onChange={e => setFormData({ ...formData, phone: e.target.value })}
                      />
                    </div>
                    <div className="input-group">
                      <label>Qiziqtirgan yo‘nalish</label>
                      <select
                        value={formData.track}
                        onChange={e => setFormData({ ...formData, track: e.target.value })}
                      >
                        {COURSES.map(c => (
                          <option key={c.id} value={c.title}>{c.title}</option>
                        ))}
                      </select>
                    </div>
                    <button type="submit" className="btn-glow full-w lg">
                      Arizani tasdiqlash ↗
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="glass-footer">
        <div className="container footer-row">
          <div className="brand">
            <div className="brand-orb"></div>
            <span className="brand-name">AETHERIA</span>
            <span className="brand-tag">ACADEMY</span>
          </div>
          <p className="copyright">© 2026 Aetheria IT Academy. Barcha huquqlar himoyalangan.</p>
          <div className="footer-nav">
            <button onClick={() => setActivePage('home')}>Asosiy</button>
            <button onClick={() => setActivePage('courses')}>Yo‘nalishlar</button>
            <button onClick={() => setActivePage('mentors')}>Mentorlar</button>
            <button onClick={() => setActivePage('career')}>Natijalar</button>
            <button onClick={() => setActivePage('contact')}>Aloqa</button>
          </div>
        </div>
      </footer>

      {/* MODAL WINDOW */}
      {modalTitle && (
        <div className="modal-overlay" onClick={() => setModalTitle(null)}>
          <div className="modal-glass" onClick={e => e.stopPropagation()}>
            <button className="close-x" onClick={() => setModalTitle(null)}>✕</button>
            <span className="eyebrow">AETHERIA ADMISSIONS</span>
            <h3>{modalTitle}</h3>
            <p className="form-sub">Bepul sinov darsi va shaxsiy yo‘l xaritasi tuzish uchun ro‘yxatdan o‘ting.</p>

            {isSent ? (
              <div className="sent-alert">
                <div className="check-circle">✓</div>
                <h4>Ro‘yxatdan o‘tdingiz!</h4>
                <p>Koordinatorlarimiz siz bilan tez orada bog‘lanishadi.</p>
                <button className="btn-glass" onClick={() => setModalTitle(null)}>Yopish</button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="cyber-form">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  required
                  value={formData.name}
                  onChange={e => setFormData({ ...formData, name: e.target.value })}
                />
                <input
                  type="tel"
                  placeholder="+998 (__) ___-__-__"
                  required
                  value={formData.phone}
                  onChange={e => setFormData({ ...formData, phone: e.target.value })}
                />
                <button type="submit" className="btn-glow full-w">
                  Joy band qilish ↗
                </button>
              </form>
            )}
          </div>
        </div>
      )}
    </div>
  );
}