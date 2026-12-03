import React, { useState, useEffect } from 'react';
import './App.css';

const COURSES = [
  {
    id: 1,
    category: 'AI & Neural',
    tag: 'TOP TANLOV 2026',
    title: 'AI Engineering & Autonomous Agents',
    duration: '8 oy',
    schedule: 'Haftada 3 kun • 2.5 soat',
    salary: '$1,400 – $2,800',
    grant: '30% gacha grant',
    stack: ['Python', 'PyTorch', 'LangGraph', 'OpenAI / Gemini API', 'Vector DB'],
    modules: ['Neyron tarmoqlar arxitekturasi', 'RAG va shaxsiy LLM tizimlar', 'AI Agentlar avtomatizatsiyasi', 'Production Deployment'],
    desc: 'Zamonaviy sun’iy intellekt modellari, avtonom AI-agentlar va korporativ intellektual tizimlarni noldan qurish.'
  },
  {
    id: 2,
    category: 'Fullstack',
    tag: 'ENG YUQORI TALAB',
    title: 'Senior-Track Fullstack & Cloud',
    duration: '9 oy',
    schedule: 'Haftada 3 kun • 2.5 soat',
    salary: '$1,100 – $2,400',
    grant: '25% gacha grant',
    stack: ['React 19', 'Next.js', 'TypeScript', 'Node.js / Go', 'PostgreSQL', 'Docker'],
    modules: ['Frontend arxitektura va State', 'Yuqori yuklamali Backend API', 'Ma’lumotlar bazasi optimizatsiyasi', 'CI/CD va Cloud Serverlar'],
    desc: 'Millionlab foydalanuvchilarga mo‘ljallangan tezkor veb-platformalar va SaaS startaplarni yaratish.'
  },
  {
    id: 3,
    category: 'Design & 3D',
    tag: 'CREATIVE LAB',
    title: 'Product UI/UX & Interactive 3D Web',
    duration: '6 oy',
    schedule: 'Haftada 3 kun • 2 soat',
    salary: '$950 – $2,000',
    grant: '20% gacha grant',
    stack: ['Figma Pro', 'Spline 3D', 'Framer', 'Design Systems', 'Rive Motion'],
    modules: ['UX Tadqiqot va Prototiplash', 'Murakkab Design System qurish', '3D Web va mikro-animatsiyalar', 'Real Fintech SuperApp keysi'],
    desc: 'Foydalanuvchilarni hayratda qoldiradigan zamonaviy interfeyslar va 3D veb-tajribalar dizayni.'
  },
  {
    id: 4,
    category: 'CyberSec',
    tag: 'ELITE SECURITY',
    title: 'Ethical Hacking & Cloud DevSecOps',
    duration: '8 oy',
    schedule: 'Haftada 3 kun • 2.5 soat',
    salary: '$1,500 – $3,000',
    grant: '30% gacha grant',
    stack: ['Kali Linux', 'Penetration Testing', 'Kubernetes', 'AWS Security', 'Zero-Trust'],
    modules: ['Tarmoq va Veb zaifliklar auditi', 'Kiberhujumlardan himoya', 'Kubernetes va konteyner xavfsizligi', 'Red Team / Blue Team amaliyoti'],
    desc: 'Banklar va yirik texnologik kompaniyalar tizimlarini kiberhujumlardan himoya qilish san’ati.'
  },
  {
    id: 5,
    category: 'Fullstack',
    tag: 'MOBILE PRO',
    title: 'Mobile SuperApp Engineering',
    duration: '7 oy',
    schedule: 'Haftada 3 kun • 2 soat',
    salary: '$1,050 – $2,200',
    grant: '20% gacha grant',
    stack: ['React Native', 'Expo', 'TypeScript', 'Swift / Kotlin', 'GraphQL'],
    modules: ['Native UI va 60fps animatsiya', 'Offline-first arxitektura', 'To‘lov tizimlari integratsiyasi', 'App Store & Google Play reliz'],
    desc: 'iOS va Android platformalari uchun bir vaqtda ishlovchi mukammal mobil ilovalar ishlab chiqish.'
  },
  {
    id: 6,
    category: 'AI & Neural',
    tag: 'FINTECH DATA',
    title: 'Data Science & Predictive Analytics',
    duration: '6 oy',
    schedule: 'Haftada 3 kun • 2 soat',
    salary: '$1,200 – $2,500',
    grant: '25% gacha grant',
    stack: ['Python', 'SQL', 'Pandas', 'Scikit-Learn', 'Apache Spark', 'Tableau'],
    modules: ['Katta ma’lumotlar (Big Data) tahlili', 'Skoring va bashorat modellari', 'A/B testlash va biznes metrikalar', 'Avtomatlashtirilgan BI dashboardlar'],
    desc: 'Katta hajmdagi ma’lumotlar asosida biznes qarorlarini qabul qiluvchi algoritmlar yaratish.'
  }
];

const MENTORS = [
  {
    id: 1,
    name: 'Shoxrux Olimov',
    role: 'Principal AI & ML Architect',
    company: 'Ex-Yandex / Senior AI Lead',
    exp: '9 yillik tajriba',
    projects: '18+ xalqaro AI tizim',
    initials: 'SO',
    color: '#00f5d4',
    skills: ['LLM', 'PyTorch', 'Distributed AI', 'Python'],
    bio: 'Yirik fintech va e-commerce kompaniyalar uchun tavsiya tizimlari va ovozli AI-assistentlar arxitektori.'
  },
  {
    id: 2,
    name: 'Zarina Abdullayeva',
    role: 'Design Director & 3D Artist',
    company: 'TBC Digital / Awwwards Jury',
    exp: '7 yillik tajriba',
    projects: '30+ SuperApp dizayni',
    initials: 'ZA',
    color: '#a855f7',
    skills: ['Product Design', 'Spline 3D', 'Design Ops', 'Framer'],
    bio: 'Millionlab foydalanuvchilarga ega bank ilovalari va xalqaro startaplar dizayn tizimi muallifi.'
  },
  {
    id: 3,
    name: 'Javohir Karimov',
    role: 'Staff Fullstack & Cloud Engineer',
    company: 'Uzum Tech Lead',
    exp: '8 yillik tajriba',
    projects: 'High-Load Architecture',
    initials: 'JK',
    color: '#38bdf8',
    skills: ['React', 'Next.js', 'Go', 'Kubernetes'],
    bio: 'Soniya ichida minglab so‘rovlarni qayta ishlovchi mikroservislar va zamonaviy frontend tizimlar ustasi.'
  },
  {
    id: 4,
    name: 'Temurbek Xasanov',
    role: 'Head of Offensive Security',
    company: 'CyberShield Global',
    exp: '10 yillik tajriba',
    projects: 'OSCP / CISSP Sertifikat',
    initials: 'TX',
    color: '#fb7185',
    skills: ['Pentest', 'AppSec', 'Cloud Defense', 'Linux'],
    bio: 'Xalqaro bank tizimlari xavfsizlik auditi mutaxassisi va Bug Bounty musobaqalari g‘olibi.'
  }
];

const GRADUATES = [
  { name: 'Azizbek N.', role: 'AI Engineer', company: 'EPAM Systems', salary: '$1,900', time: '7 oyda', project: 'Ko‘p tilli yuridik AI-maslahatchi' },
  { name: 'Madinabonu S.', role: 'Product Designer', company: 'Uzum Bank', salary: '$1,350', time: '6 oyda', project: '3D interaktiv kripto-hamyon interfeysi' },
  { name: 'Oybek R.', role: 'Fullstack Developer', company: 'Payme', salary: '$1,600', time: '8 oyda', project: 'Real-time to‘lovlar monitoring tizimi' },
  { name: 'Lola K.', role: 'Security Analyst', company: 'TBC Bank', salary: '$1,500', time: '8 oyda', project: 'Avtomatlashtirilgan zaiflik skaneri' }
];

const TECH_MARQUEE = [
  'REACT 19', 'PYTHON & PYTORCH', 'NEXT.JS', 'GENERATIVE AI', 'TYPESCRIPT',
  'SPLINE 3D', 'KUBERNETES', 'CYBER SECURITY', 'FIGMA PRO', 'GO LANG', 'OPENAI & GEMINI'
];

export default function App() {
  const [activePage, setActivePage] = useState('home');
  const [selectedCat, setSelectedCat] = useState('Barchasi');
  const [expandedCourse, setExpandedCourse] = useState(null);
  const [simTrack, setSimTrack] = useState(0);
  const [modalCourse, setModalCourse] = useState(null);
  const [mobileMenu, setMobileMenu] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });

  const [form, setForm] = useState({
    name: '',
    phone: '',
    course: 'AI Engineering & Autonomous Agents',
    level: 'Noldan boshlayman'
  });
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setMousePos({ x: e.clientX, y: e.clientY });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const categories = ['Barchasi', 'AI & Neural', 'Fullstack', 'Design & 3D', 'CyberSec'];
  const filteredCourses = selectedCat === 'Barchasi'
    ? COURSES
    : COURSES.filter(c => c.category === selectedCat);

  const navigate = (page) => {
    setActivePage(page);
    setMobileMenu(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openModal = (title = 'Bepul Sinov Darsi & Grant') => {
    setModalCourse(title);
    setSubmitted(false);
  };

  const handleLeadSubmit = (e) => {
    e.preventDefault();
    if (!form.name.trim() || !form.phone.trim()) return;
    setSubmitted(true);
  };

  const simOptions = [
    { label: 'AI Engineer', months: '8 oy', salary: '$1,800', projects: '4 ta AI Agent', role: 'Junior+ AI Developer' },
    { label: 'Fullstack Dev', months: '9 oy', salary: '$1,450', projects: '5 ta Web App', role: 'Middle-Ready Fullstack' },
    { label: '3D UI/UX Designer', months: '6 oy', salary: '$1,250', projects: '6 ta Case Study', role: 'Product Designer' }
  ];

  return (
    <div className="vortex-app">
      {/* INTERACTIVE CURSOR SPOTLIGHT */}
      <div
        className="cursor-spotlight"
        style={{
          background: `radial-gradient(650px circle at ${mousePos.x}px ${mousePos.y}px, rgba(0, 245, 212, 0.08), transparent 45%)`
        }}
      />
      <div className="cyber-grid" />
      <div className="glow-orb orb-top-left" />
      <div className="glow-orb orb-bottom-right" />

      {/* FLOATING GLASS NAVBAR */}
      <header className="top-nav">
        <div className="container nav-container">
          <div className="logo-group" onClick={() => navigate('home')}>
            <div className="logo-prism">
              <span />
            </div>
            <div className="logo-words">
              <strong>VORTEX</strong>
              <small>NEXUS ACADEMY</small>
            </div>
          </div>

          <nav className="desktop-nav">
            {[
              { id: 'home', label: 'Asosiy' },
              { id: 'courses', label: 'Yo‘nalishlar' },
              { id: 'mentors', label: 'Mentorlar' },
              { id: 'results', label: 'Natijalar' },
              { id: 'contact', label: 'Aloqa & Grant' }
            ].map(tab => (
              <button
                key={tab.id}
                className={`nav-link ${activePage === tab.id ? 'active' : ''}`}
                onClick={() => navigate(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </nav>

          <div className="nav-actions">
            <button className="btn-neon" onClick={() => openModal('30% Grant & Sinov Darsi')}>
              <span>Bepul dars</span>
              <span className="btn-icon">↗</span>
            </button>
            <button className="burger-btn" onClick={() => setMobileMenu(!mobileMenu)}>
              {mobileMenu ? '✕' : '☰'}
            </button>
          </div>
        </div>

        {mobileMenu && (
          <div className="mobile-drawer">
            {[
              { id: 'home', label: 'Asosiy sahifa' },
              { id: 'courses', label: 'Yo‘nalishlar (6)' },
              { id: 'mentors', label: 'Mentorlar jamoasi' },
              { id: 'results', label: 'Bitiruvchilar natijasi' },
              { id: 'contact', label: 'Aloqa va Grant' }
            ].map(tab => (
              <button
                key={tab.id}
                className={activePage === tab.id ? 'active' : ''}
                onClick={() => navigate(tab.id)}
              >
                {tab.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* MAIN CONTENT (5 SAHIFA) */}
      <main className="page-wrapper">
        {/* ================= 1. BOSH SAHIFA ================= */}
        {activePage === 'home' && (
          <div className="fade-stage">
            <section className="hero">
              <div className="container hero-grid">
                <div className="hero-content">
                  <div className="hero-badge">
                    <span className="live-dot" />
                    <span>2026 QABUL OCHIQ • SUN’IY INTELLEKT VA DASTURLASH</span>
                  </div>
                  <h1 className="hero-title">
                    Oddiy o‘quvchi emas, <span className="text-aurora">texnologik yaratuvchi</span> bo‘ling.
                  </h1>
                  <p className="hero-desc">
                    Vortex Nexus Academy — real IT kompaniya muhiti, shaxsiy AI-mentorlar va 100% amaliy 
                    bootcamp tizimi. 6–9 oy ichida noldan xalqaro darajadagi muhandisga aylaning.
                  </p>

                  <div className="hero-btns">
                    <button className="btn-neon xl" onClick={() => openModal('Birinchi Bepul Darsga Yozilish')}>
                      Birinchi darsga bepul yozilish ↗
                    </button>
                    <button className="btn-outline-glass xl" onClick={() => navigate('courses')}>
                      Dasturlarni ko‘rish
                    </button>
                  </div>

                  <div className="hero-kpis">
                    <div className="kpi-item">
                      <strong>96.2%</strong>
                      <span>Ishga joylashish</span>
                    </div>
                    <div className="kpi-divider" />
                    <div className="kpi-item">
                      <strong>$1,420</strong>
                      <span>O‘rtacha boshlang‘ich maosh</span>
                    </div>
                    <div className="kpi-divider" />
                    <div className="kpi-item">
                      <strong>24/7</strong>
                      <span>Open-Space Lab</span>
                    </div>
                  </div>
                </div>

                {/* INTERACTIVE CAREER SIMULATOR CARD */}
                <div className="simulator-card">
                  <div className="sim-header">
                    <div className="window-dots"><i /><i /><i /></div>
                    <span className="sim-title">⚡ KARYERA SIMULYATORI 2026</span>
                  </div>

                  <p className="sim-prompt">Yo‘nalishni tanlang va natijangizni ko‘ring:</p>
                  <div className="sim-tabs">
                    {simOptions.map((opt, idx) => (
                      <button
                        key={idx}
                        className={simTrack === idx ? 'sim-tab active' : 'sim-tab'}
                        onClick={() => setSimTrack(idx)}
                      >
                        {opt.label}
                      </button>
                    ))}
                  </div>

                  <div className="sim-output">
                    <div className="sim-row">
                      <span>O‘qish muddati:</span>
                      <strong>{simOptions[simTrack].months}</strong>
                    </div>
                    <div className="sim-row">
                      <span>Bitiruv darajasi:</span>
                      <strong className="cyan">{simOptions[simTrack].role}</strong>
                    </div>
                    <div className="sim-row">
                      <span>Portfolio loyihalar:</span>
                      <strong>{simOptions[simTrack].projects}</strong>
                    </div>
                    <div className="sim-salary-box">
                      <small>Kutilayotgan boshlang‘ich maosh</small>
                      <div className="salary-big text-aurora">{simOptions[simTrack].salary} / oy</div>
                    </div>
                  </div>

                  <button
                    className="btn-neon full"
                    onClick={() => openModal(`${simOptions[simTrack].label} — Bepul Konsultatsiya`)}
                  >
                    Ushbu yo‘nalishni boshlash ↗
                  </button>
                </div>
              </div>
            </section>

            {/* INFINITE TECH MARQUEE */}
            <div className="marquee-strip">
              <div className="marquee-track">
                {[...TECH_MARQUEE, ...TECH_MARQUEE].map((item, i) => (
                  <span key={i} className="marquee-item">
                    <i className="star">✦</i> {item}
                  </span>
                ))}
              </div>
            </div>

            {/* BENTO GRID ADVANTAGES */}
            <section className="section">
              <div className="container">
                <div className="sec-head">
                  <span className="sec-tag">VORTEX EKOTIZIMI</span>
                  <h2>Nega aynan Vortex Nexus Academy?</h2>
                  <p>Biz zerikarli ma’ruzalardan voz kechib, to‘liq amaliy Startup-Studio tizimini yaratdik</p>
                </div>

                <div className="bento-grid">
                  <div className="bento-box wide">
                    <div className="bento-icon">🚀</div>
                    <h3>Real Startup & Product Lab</h3>
                    <p>
                      O‘quvchilar 3-oydanoq dasturchi, dizayner va PMlardan iborat jamoalarga birlashib, 
                      haqiqiy buyurtmachilar uchun tijoriy loyihalarni noldan ishga tushirishadi.
                    </p>
                  </div>
                  <div className="bento-box">
                    <div className="bento-icon">🤖</div>
                    <h3>Shaxsiy AI-Assistent</h3>
                    <p>Har bir o‘quvchi uchun 24/7 kodni tahlil qiluvchi va xatolarni tushuntiruvchi yopiq AI platforma.</p>
                  </div>
                  <div className="bento-box">
                    <div className="bento-icon">💎</div>
                    <h3>30% gacha Grant Dasturi</h3>
                    <p>Kirish testidan muvaffaqiyatli o‘tgan iqtidorli yoshlar uchun o‘qish to‘loviga maxsus grantlar.</p>
                  </div>
                  <div className="bento-box wide">
                    <div className="bento-icon">🏢</div>
                    <h3>Kafolatlangan Texnik Suhbat va Stajirovka</h3>
                    <p>
                      Kurs yakunida HR-mutaxassislar rezyume, LinkedIn va GitHub profilingizni tayyorlab, 
                      40 dan ortiq hamkor IT kompaniyalarga to‘g‘ridan-to‘g‘ri yo‘naltirishadi.
                    </p>
                  </div>
                </div>
              </div>
            </section>
          </div>
        )}

        {/* ================= 2. YO'NALISHLAR SAHIFASI ================= */}
        {activePage === 'courses' && (
          <div className="fade-stage section">
            <div className="container">
              <div className="sec-head">
                <span className="sec-tag">O‘QUV DASTURLARI 2026</span>
                <h1>Kelajak Kasblari Katalogi</h1>
                <p>O‘zingizga mos yo‘nalishni tanlang va o‘quv dasturi (Syllabus) bilan tanishing</p>
              </div>

              <div className="cat-bar">
                {categories.map(cat => (
                  <button
                    key={cat}
                    className={selectedCat === cat ? 'cat-btn active' : 'cat-btn'}
                    onClick={() => setSelectedCat(cat)}
                  >
                    {cat}
                  </button>
                ))}
              </div>

              <div className="courses-grid">
                {filteredCourses.map(c => (
                  <div className="course-card-pro" key={c.id}>
                    <div>
                      <div className="c-top">
                        <span className="c-cat">{c.category}</span>
                        <span className="c-badge">{c.tag}</span>
                      </div>
                      <h3>{c.title}</h3>
                      <p className="c-desc">{c.desc}</p>

                      <div className="c-stack">
                        {c.stack.map((tech, idx) => <span key={idx}>{tech}</span>)}
                      </div>

                      {/* SYLLABUS TOGGLE */}
                      <button
                        className="syllabus-toggle"
                        onClick={() => setExpandedCourse(expandedCourse === c.id ? null : c.id)}
                      >
                        <span>{expandedCourse === c.id ? '▼ O‘quv modullarini yopish' : '▶ O‘quv dasturi (4 modul)'}</span>
                        <span className="grant-mini">{c.grant}</span>
                      </button>

                      {expandedCourse === c.id && (
                        <ul className="syllabus-list">
                          {c.modules.map((m, i) => (
                            <li key={i}><span>0{i + 1}.</span> {m}</li>
                          ))}
                        </ul>
                      )}
                    </div>

                    <div className="c-bottom">
                      <div className="c-meta">
                        <div>
                          <small>Davomiyligi</small>
                          <strong>{c.duration}</strong>
                        </div>
                        <div>
                          <small>O‘rtacha maosh</small>
                          <strong className="cyan">{c.salary}</strong>
                        </div>
                      </div>
                      <button className="btn-neon full" onClick={() => openModal(c.title)}>
                        Bepul darsga yozilish ↗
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
          <div className="fade-stage section">
            <div className="container">
              <div className="sec-head">
                <span className="sec-tag">SENIOR MENTORS BOARD</span>
                <h1>Sizga Kimlar Ustozlik Qiladi?</h1>
                <p>Nazariyotchilar emas, balki har kuni yirik texnologik tizimlar yaratuvchi amaliyotchi muhandislar</p>
              </div>

              <div className="mentors-grid">
                {MENTORS.map(m => (
                  <div className="mentor-card-pro" key={m.id}>
                    <div className="m-header">
                      <div
                        className="m-avatar"
                        style={{
                          borderColor: m.color,
                          boxShadow: `0 0 28px ${m.color}40`,
                          color: m.color
                        }}
                      >
                        {m.initials}
                      </div>
                      <div>
                        <span className="m-comp">{m.company}</span>
                        <h3>{m.name}</h3>
                        <p className="m-role">{m.role}</p>
                      </div>
                    </div>

                    <p className="m-bio">{m.bio}</p>

                    <div className="m-badges">
                      <span>💼 {m.exp}</span>
                      <span>🏆 {m.projects}</span>
                    </div>

                    <div className="c-stack">
                      {m.skills.map((s, idx) => <span key={idx}>{s}</span>)}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* ================= 4. NATIJALAR SAHIFASI ================= */}
        {activePage === 'results' && (
          <div className="fade-stage section">
            <div className="container">
              <div className="sec-head">
                <span className="sec-tag">IMPACT & CAREERS</span>
                <h1>Bitiruvchilarimiz Natijalari</h1>
                <p>Raqamlar va real ishga joylashish ko‘rsatkichlari</p>
              </div>

              <div className="stats-showcase">
                <div className="stat-card-glow">
                  <h2 className="text-aurora">2,400+</h2>
                  <p>Muvaffaqiyatli bitiruvchilar</p>
                </div>
                <div className="stat-card-glow">
                  <h2>96.2%</h2>
                  <p>3 oy ichida ishga joylashish</p>
                </div>
                <div className="stat-card-glow">
                  <h2 className="text-aurora">$1,420</h2>
                  <p>O‘rtacha boshlang‘ich maosh</p>
                </div>
                <div className="stat-card-glow">
                  <h2>45+</h2>
                  <p>Hamkor IT kompaniyalar</p>
                </div>
              </div>

              <h3 className="sub-sec-title">So‘nggi bitiruvchilarimizning muvaffaqiyat tarixi</h3>
              <div className="grads-grid">
                {GRADUATES.map((g, i) => (
                  <div className="grad-card-pro" key={i}>
                    <div className="g-top">
                      <div>
                        <h4>{g.name}</h4>
                        <span className="g-comp">{g.role} • <strong>{g.company}</strong></span>
                      </div>
                      <span className="g-salary">{g.salary}</span>
                    </div>
                    <div className="g-project">
                      <small>Bitiruv loyihasi ({g.time} ichida):</small>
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
          <div className="fade-stage section">
            <div className="container contact-layout">
              <div>
                <span className="sec-tag">ADMISSIONS & CAMPUS</span>
                <h1>Kelajagingizni Bugun Boshlang</h1>
                <p className="c-lead">
                  Toshkent markazidagi 24/7 ishlaydigan innovatsion kampusimizga tashrif buyuring, 
                  bepul sinov darsida qatnashing va 30% gacha grant yutib oling.
                </p>

                <div className="campus-list">
                  <div className="campus-card">
                    <h4>🌌 Vortex Central Campus</h4>
                    <p>Toshkent sh., Amir Temur shoh ko‘chasi, 107B (Bodomzor metrosi yonida)</p>
                    <span>Ish vaqti: 09:00 – 22:00 (Dam olish kunlarisiz)</span>
                  </div>
                  <div className="campus-card">
                    <h4>⚡ Aloqa Markazi & Telegram</h4>
                    <p>+998 (71) 205-99-00 • @vortex_admissions</p>
                    <span>Operatorlar 5 daqiqa ichida javob berishadi</span>
                  </div>
                </div>
              </div>

              <div className="form-box-pro">
                <h3>Bepul Sinov Darsi & Grantga Ariza</h3>
                <p>Ma’lumotlaringizni qoldiring — sizga mos o‘quv rejasini tuzib beramiz.</p>

                {submitted ? (
                  <div className="success-panel">
                    <div className="ok-ring">✓</div>
                    <h4>Arizangiz qabul qilindi!</h4>
                    <p>Koordinatorimiz tez orada siz bilan bog‘lanib, birinchi bepul dars vaqtini belgilaydi.</p>
                    <button className="btn-outline-glass" onClick={() => setSubmitted(false)}>
                      Yana ariza yuborish
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleLeadSubmit} className="pro-form">
                    <div className="field">
                      <label>Ism va familiyangiz</label>
                      <input
                        type="text"
                        placeholder="Masalan: Azizbek Karimov"
                        required
                        value={form.name}
                        onChange={e => setForm({ ...form, name: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label>Telefon raqamingiz</label>
                      <input
                        type="tel"
                        placeholder="+998 90 123 45 67"
                        required
                        value={form.phone}
                        onChange={e => setForm({ ...form, phone: e.target.value })}
                      />
                    </div>
                    <div className="field">
                      <label>Qiziqtirgan yo‘nalish</label>
                      <select
                        value={form.course}
                        onChange={e => setForm({ ...form, course: e.target.value })}
                      >
                        {COURSES.map(c => (
                          <option key={c.id} value={c.title}>{c.title}</option>
                        ))}
                      </select>
                    </div>
                    <div className="field">
                      <label>Hozirgi darajangiz</label>
                      <select
                        value={form.level}
                        onChange={e => setForm({ ...form, level: e.target.value })}
                      >
                        <option>Noldan boshlayman</option>
                        <option>Boshlang‘ich bilimim bor</option>
                        <option>Boshqa sohadan IT ga o‘tmoqchiman</option>
                      </select>
                    </div>
                    <button type="submit" className="btn-neon full xl">
                      Arizani yuborish 🚀
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* FOOTER */}
      <footer className="pro-footer">
        <div className="container footer-inner">
          <div className="logo-group" onClick={() => navigate('home')}>
            <div className="logo-prism"><span /></div>
            <div className="logo-words">
              <strong>VORTEX</strong>
              <small>NEXUS ACADEMY</small>
            </div>
          </div>
          <p className="copy-txt">© 2026 Vortex Nexus Academy. Kelajak muhandislari makoni.</p>
          <div className="f-links">
            <button onClick={() => navigate('home')}>Asosiy</button>
            <button onClick={() => navigate('courses')}>Yo‘nalishlar</button>
            <button onClick={() => navigate('mentors')}>Mentorlar</button>
            <button onClick={() => navigate('results')}>Natijalar</button>
            <button onClick={() => navigate('contact')}>Aloqa</button>
          </div>
        </div>
      </footer>

      {/* MODAL */}
      {modalCourse && (
        <div className="modal-bg" onClick={() => setModalCourse(null)}>
          <div className="modal-card" onClick={e => e.stopPropagation()}>
            <button className="modal-x" onClick={() => setModalCourse(null)}>✕</button>
            <span className="sec-tag">VORTEX ADMISSIONS</span>
            <h3>{modalCourse}</h3>
            <p>Bepul sinov darsiga yozilish va grant imkoniyatini bilish uchun ma’lumot qoldiring.</p>

            {submitted ? (
              <div className="success-panel">
                <div className="ok-ring">✓</div>
                <h4>Muvaffaqiyatli yuborildi!</h4>
                <p>Tez orada siz bilan bog‘lanamiz.</p>
                <button className="btn-outline-glass" onClick={() => setModalCourse(null)}>Yopish</button>
              </div>
            ) : (
              <form onSubmit={handleLeadSubmit} className="pro-form">
                <input
                  type="text"
                  placeholder="Ismingiz"
                  required
                  value={form.name}
                  onChange={e => setForm({ ...form, name: e.target.value })}
                />
                <input
                  type="tel"
                  placeholder="+998 (__) ___-__-__"
                  required
                  value={form.phone}
                  onChange={e => setForm({ ...form, phone: e.target.value })}
                />
                <button type="submit" className="btn-neon full">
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