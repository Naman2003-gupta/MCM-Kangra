import React, { useEffect, useRef, useState } from 'react';
import { createRoot } from 'react-dom/client';
import {
  ArrowDown, ArrowRight, ArrowUp, Bot, CalendarDays, ChevronRight, Clock3,
  ExternalLink, GraduationCap, Mail, MapPin, Menu, MessageCircle, Phone,
  Search, Send, Sparkles, X
} from 'lucide-react';
import ContentPage, { ContactForm } from './pages.jsx';
import collegeLogo from './assets/college-logo.png';
import './styles.css';

const photos = {
  hero: [
    'https://davkangra.in/wp-content/uploads/2024/06/DSC_0518-copy-min.webp',
    'https://davkangra.in/wp-content/uploads/2023/06/DSC_1484-copy.jpg',
    'https://davkangra.in/wp-content/uploads/2025/03/DSC_1026.jpg',
    'https://davkangra.in/wp-content/uploads/2025/03/DSC_0995.jpg',
    'https://davkangra.in/wp-content/uploads/2025/03/DSC_0894.jpg',
    'https://davkangra.in/wp-content/uploads/2025/03/DSC_0765.jpg',
    'https://davkangra.in/wp-content/uploads/2026/03/DSC_1148.jpg',
    'https://davkangra.in/wp-content/uploads/2026/03/DSC_1132.jpg',
    'https://davkangra.in/wp-content/uploads/2026/03/DSC_1130.jpg'
  ],
  principal: 'https://davkangra.in/wp-content/uploads/2024/06/principal.webp',
  activities: [
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1504609813442-a8924e83f76e?auto=format&fit=crop&w=500&q=80',
    'https://images.unsplash.com/photo-1528605248644-14dd04022da1?auto=format&fit=crop&w=500&q=80'
  ],
  news: [
    'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=750&q=80',
    'https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=750&q=80',
    'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=750&q=80'
  ],
  ug: 'https://images.unsplash.com/photo-1523580494863-6f3031224c94?auto=format&fit=crop&w=1500&q=80',
  pg: 'https://images.unsplash.com/photo-1523240795612-9a054b0db644?auto=format&fit=crop&w=1500&q=80'
};

const noticeLists = {
  'Important Dates': [
    ['2025–26 Admissions – Last date to apply for PG Courses', 'June 10, 2025'],
    ['Last date to fill examination forms for All PG Classes under HPU Shimla', 'June 24, 2023'],
    ['Prospectus available in the college for admission in PG Courses', 'July 10, 2023']
  ],
  Notifications: [
    ['Admission notice for undergraduate and postgraduate courses', 'June 10, 2025'],
    ['Examination form submission schedule – HPU Shimla', 'June 24, 2025'],
    ['Important instructions for students and applicants', 'May 30, 2025']
  ],
  Announcements: [
    ['College office notice for students and staff', 'June 12, 2025'],
    ['Scholarship applications are now open', 'May 22, 2025'],
    ['Updated academic calendar for the current session', 'May 10, 2025']
  ]
};

const activities = [
  ['District Level Awareness Seminar on End TB', photos.activities[0]],
  ['Campus-Placement-Drive-MCM-Kangra', photos.activities[1]],
  ['Students participating in dance and music', photos.activities[2]],
  ['MOU signed with Radisson Blu Resort & MCM DAV College Kangra', photos.activities[3]]
];

const news = [
  ['Principal Dr. Baljeet Singh Patial hoisted the flag at MCM DAV College Kangra.', 'January 26, 2024'],
  ['Need for Conservation of Species found in Himalayan Region: Prof. Dr. DR Thakur', 'March 22, 2024'],
  ['MCM DAV College Kangra becomes runner up in inter college cricket competition', 'November 8, 2023']
];

const events = [
  ['30', 'Apr', 'Declamation Contest', '3:00 pm'],
  ['29', 'Apr', 'Declamation Contest', '6:00 pm'],
  ['15', 'Apr', 'Declamation Contest', '11:00 am'],
  ['16', 'Apr', 'Declamation Contest', '2:00 pm']
];

const appPages = new Set(['home', 'courses', 'apply', 'activities', 'downloads', 'gallery', 'about', 'nirf', 'naac', 'iqac', 'iiqa', 'contact']);

function getCurrentPage() {
  const route = window.location.hash.match(/^#\/([a-z-]+)(?:\/[a-z0-9-]+)?\/?$/);
  return route && appPages.has(route[1]) ? route[1] : 'home';
}

function getApplicationCourse() {
  const route = window.location.hash.match(/^#\/apply\/([a-z0-9-]+)\/?$/);
  return route ? route[1] : '';
}

function getChatResponse(question) {
  const text = question.toLowerCase();
  if (/admission|apply|eligib|application/.test(text)) {
    return {
      text: 'I can point you to the current admission notices and application information. Please confirm dates and eligibility with the college before applying.',
      link: 'https://davkangra.in/',
      linkText: 'Open official college website'
    };
  }
  if (/course|program|programme|degree|subject/.test(text)) {
    return {
      text: 'The college offers undergraduate and postgraduate programs. Course availability and seat details can change, so check the official course list for the current session.',
      link: '#/courses',
      linkText: 'View courses'
    };
  }
  if (/notice|notification|date|calendar|scholarship/.test(text)) {
    return {
      text: 'For the latest notices, dates, and scholarship updates, use the college’s official website. I don’t want to give you an outdated deadline.',
      link: 'https://davkangra.in/',
      linkText: 'Check college notices'
    };
  }
  if (/contact|phone|call|email|address|location|where/.test(text)) {
    return {
      text: 'You can reach MCM DAV College, Kangra at +91-1892-265002 or info@davkangra.in. The college is in Kangra, Himachal Pradesh 176001.',
      link: 'mailto:info@davkangra.in',
      linkText: 'Email the college'
    };
  }
  return {
    text: 'I can help you find information about admissions, courses, notices, and college contact details. For personal records or official decisions, please contact the college directly.',
    link: 'https://davkangra.in/',
    linkText: 'Visit the college website'
  };
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [slide, setSlide] = useState(0);
  const [heroPaused, setHeroPaused] = useState(false);
  const [activePage, setActivePage] = useState(getCurrentPage);
  const [routeVersion, setRouteVersion] = useState(0);
  const [activeNotice, setActiveNotice] = useState('Important Dates');
  const [searchOpen, setSearchOpen] = useState(false);
  const [chatOpen, setChatOpen] = useState(false);
  const [chatInput, setChatInput] = useState('');
  const [chatMessages, setChatMessages] = useState([{
    id: 0,
    role: 'assistant',
    text: 'Hi! I’m the MCM DAV virtual assistant. I can help you find admissions, courses, notices, and contact details.'
  }]);
  const chatMessagesRef = useRef(null);
  const nav = [
    ['Home', 'home'], ['Courses', 'courses'], ['Activities', 'activities'], ['Downloads', 'downloads'],
    ['Gallery', 'gallery'], ['About Us', 'about'], ['NIRF', 'nirf'],
    ['NAAC', 'naac'], ['IQAC', 'iqac'], ['IIQA', 'iiqa'], ['Contact Us', 'contact']
  ];

  useEffect(() => {
    if (activePage !== 'home' || heroPaused || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return undefined;
    const timer = window.setInterval(() => {
      setSlide((current) => (current + 1) % photos.hero.length);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [activePage, heroPaused]);

  useEffect(() => {
    const updatePage = () => {
      setActivePage(getCurrentPage());
      setRouteVersion((version) => version + 1);
      setMenuOpen(false);
      window.scrollTo(0, 0);
    };
    window.addEventListener('hashchange', updatePage);
    return () => window.removeEventListener('hashchange', updatePage);
  }, []);

  useEffect(() => {
    const revealItems = document.querySelectorAll('.reveal');
    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reducedMotion || !('IntersectionObserver' in window)) {
      revealItems.forEach((item) => item.classList.add('is-visible'));
      return undefined;
    }

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    revealItems.forEach((item) => observer.observe(item));
    return () => observer.disconnect();
  }, [activePage]);

  useEffect(() => {
    const messages = chatMessagesRef.current;
    if (chatOpen && messages) messages.scrollTo({ top: messages.scrollHeight, behavior: 'smooth' });
  }, [chatMessages, chatOpen]);

  const navigate = (page) => {
    setMenuOpen(false);
    const targetHash = `#/${appPages.has(page) ? page : 'home'}`;
    if (window.location.hash === targetHash) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }
    window.location.hash = targetHash;
  };

  const scrollTo = (id) => {
    setMenuOpen(false);
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth' });
      return;
    }
    if (activePage !== 'home') {
      window.location.hash = '#/home';
      window.setTimeout(() => document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' }), 100);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const sendChatMessage = (message = chatInput) => {
    const question = message.trim();
    if (!question) return;
    const reply = getChatResponse(question);
    setChatMessages((messages) => [
      ...messages,
      { id: messages.length, role: 'user', text: question },
      { id: messages.length + 1, role: 'assistant', ...reply }
    ]);
    setChatInput('');
  };

  return (
    <>
      <div className="topbar">
        <div className="topbar-inner page-width">
          <a href="tel:+911892265002"><Phone size={17} /> +91-1892-265002</a>
          <a className="top-location" href="#footer" aria-label="College location"><MapPin size={20} /></a>
          <div className="top-actions">
            <a className="top-action apply-top" href="#/courses">✎ Apply</a>
            <button className="top-action programs-top" onClick={() => scrollTo('programs')}><GraduationCap size={16} /> Programs</button>
            <button className="top-action announcements-top" onClick={() => scrollTo('notices')}>▰ Announcements</button>
          </div>
          <button className="search-toggle" aria-label="Toggle search" onClick={() => setSearchOpen(!searchOpen)}>
            <Search size={24} />
          </button>
        </div>
        {searchOpen && (
          <form className="search-panel page-width" onSubmit={(event) => event.preventDefault()}>
            <label htmlFor="site-search">Search the college website</label>
            <input id="site-search" type="search" placeholder="Search courses, notices, activities…" autoFocus />
            <button type="button" onClick={() => setSearchOpen(false)} aria-label="Close search"><X size={18} /></button>
          </form>
        )}
      </div>

      <header className="site-header">
        <div className="nav-inner page-width">
          <a className="brand" href="#/home" onClick={(event) => { event.preventDefault(); navigate('home'); }}>
            <span className="brand-seal"><img src={collegeLogo} alt="" /></span>
            <span><b>MCM D.A.V. College</b><small>Kangra(Himachal Pradesh)</small></span>
          </a>
          <nav className={menuOpen ? 'main-nav is-open' : 'main-nav'} aria-label="Main navigation">
            {nav.map(([label, id]) => (
              <a key={label} href={`#/${id}`} aria-current={activePage === id ? 'page' : undefined} className={activePage === id ? 'is-active' : ''} onClick={(event) => { event.preventDefault(); navigate(id); }}>{label}</a>
            ))}
          </nav>
          <button className="menu-toggle" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle navigation">
            {menuOpen ? <X /> : <Menu />}
          </button>
        </div>
      </header>

      <main>
        {activePage === 'home' ? (
          <>
        <section className="hero" id="home" onMouseEnter={() => setHeroPaused(true)} onMouseLeave={() => setHeroPaused(false)} aria-roledescription="carousel" aria-label="College highlights">
          <img className="hero-image" key={photos.hero[slide]} src={photos.hero[slide]} alt="" aria-hidden="true" />
          <div className="hero-content page-width">
            <div className="hero-copy">
              <span className="hero-kicker"><Sparkles size={15} /> A DAV institution in Kangra since 1975</span>
              <h1>Find your place<br />to <em>grow.</em></h1>
              <p>Discover what you love, build your confidence, and make your next chapter count at MCM DAV College.</p>
              <div className="hero-actions">
                <button className="hero-primary" onClick={() => scrollTo('programs')}>Explore programs <ArrowRight size={17} /></button>
                <button className="hero-secondary" onClick={() => scrollTo('about')}>Meet the college</button>
              </div>
            </div>
            <div className="hero-note">
              <span className="hero-note-icon"><GraduationCap size={24} /></span>
              <span><small>YOUR NEXT CHAPTER</small><b>Starts right here.</b><i>Learn · Explore · Achieve</i></span>
            </div>
          </div>
          <div className="hero-facts page-width">
            <span><b>1975</b><small>Established</small></span>
            <span><b>UG + PG</b><small>Study pathways</small></span>
            <span><b>Kangra</b><small>Himachal Pradesh</small></span>
          </div>
          <div className="hero-dots" role="group" aria-label="Choose featured image">
            {photos.hero.map((_, index) => (
              <button key={index} type="button" className={slide === index ? 'selected' : ''} aria-pressed={slide === index} onClick={() => setSlide(index)} aria-label={`Show featured image ${index + 1}`} />
            ))}
          </div>
        </section>

        <section className="about-section page-width reveal" id="about">
          <div className="about-visual">
            <img src={photos.activities[0]} alt="Students gathered at a college event" />
            <span className="about-stamp"><b>50+</b><small>years of learning</small></span>
          </div>
          <div className="about-copy">
            <span className="eyebrow"><i></i> A LITTLE ABOUT US</span>
            <h2>Rooted in Kangra.<br /><em>Open to the world.</em></h2>
            <p>MCM DAV College was established in 1975 to widen access to higher education in Kangra. Named in memory of jurist Sh. Mehar Chand Mahajan, the college brings together a tradition of learning, service, and opportunity.</p>
            <p>Our students go on to make their mark in academics, public service, business, sports, and many more fields. Here, a strong foundation is just the beginning.</p>
            <button className="inline-action" onClick={() => scrollTo('principal')}>Our college story <ArrowRight size={16} /></button>
          </div>
        </section>

        <section className="principal-section page-width reveal" id="principal">
          <div className="principal-heading"><span>Message from Principal</span><h2>Dr Baljeet Singh</h2></div>
          <div className="principal-content">
            <img src={photos.principal} alt="College principal" />
            <p>
              Dear Students, I extend to you all a very warm welcome to MCM DAV College Kangra, one of the prestigious institutions of higher education in the state. Our endeavour is to provide high quality education to the students. Education literally means to provide ‘training of the mind’. To provide holistic education is also one of our goals. The college emphasises the importance of critical thinking and problem solving skills as well as promoting love of learning and curiosity. The college tries to provide ‘equitable and inclusive education’ so that no student is denied access to quality education because of their socio-cultural background. It is also our constant effort that the students should develop global perspectives. This is my firm belief that the rich values and traditions imbibed here would carry you to the greater heights. Education is about awakening – awakening to the power and beauty that lies within all of us. To my mind education is about building character, enriching minds and serving humanity. According to Confucius: ‘Education breeds confidence. Confidence breeds hope. Hope breeds peace’. Always remember that when it comes to success, there are absolutely no short cuts. With proud legacy of 48 years, the college has excelled in every field. Many students have registered their presence in the merit lists of the University, others have brought laurels in cultural and sports activities. I pay my gratitude to them for their faith in us. I, on behalf of DAV College Managing Committee, welcome all the students and wish you all the best for achieving greater success and scaling new heights in the coming session. With blessings and warm wishes, Dr. Baljeet Singh Patial
            </p>
          </div>
        </section>

        <section className="notice-section page-width reveal" id="notices">
          <div className="notice-tabs" role="tablist" aria-label="College updates">
            {Object.keys(noticeLists).map((tab) => (
              <button key={tab} role="tab" aria-selected={activeNotice === tab} className={activeNotice === tab ? 'active' : ''} onClick={() => setActiveNotice(tab)}>{tab}</button>
            ))}
          </div>
          <div className="notice-list">
            {noticeLists[activeNotice].map(([title, date]) => (
              <a href="https://davkangra.in/" key={title} className="notice-row">
                <span>{title}</span><time>{date}</time>
              </a>
            ))}
          </div>
          <div className="down-cue"><ArrowDown size={20} /></div>
        </section>

        <section className="programs-section page-width reveal" id="programs">
          <ProgramBanner image={photos.ug} title="UNDERGRADUATE PROGRAM" caption="Choose from Self Financed & CBCS Programs" />
          <div className="program-group">
            <h2>Choice Based Credit System (CBCS) courses</h2>
            <h2>Self Financing courses</h2>
          </div>
          <div className="program-cards ug-cards">
            <ProgramCard color="orange" title="Bachelor of Arts" detail="(Arts / Humanities / Languages)" />
            <ProgramCard color="orange" title="B.Sc." detail="(Physical Sciences / Life Sciences)" />
            <ProgramCard color="green" title="BHM" detail="(Self Financing · 60 Seats)" />
            <ProgramCard color="green" title="B.Com." detail="(Commerce / Management)" />
          </div>
          <ProgramBanner image={photos.pg} title="POST GRADUATE PROGRAM" caption="We offer special Post Graduate Programs" />
          <div className="program-cards pg-cards">
            <ProgramCard color="blue" title="PGDCA" detail="(60 Seats)" />
            <ProgramCard color="blue" title="MBA" detail="(60 Seats)" />
            <ProgramCard color="blue" title="M.Sc. Zoology" detail="(50 Seats)" />
            <ProgramCard color="blue" title="M.Sc. Physics" detail="(50 Seats)" />
          </div>
          <a className="view-all" href="#/courses">View All</a>
        </section>

        <section className="activities-section reveal" id="activities">
          <div className="page-width">
            <h2>Activities at a glance</h2>
            <div className="activity-grid">
              <span className="activity-intro">Glimpse of annual day 2025</span>
              {activities.map(([title, image]) => (
                <a className="activity-item" href="https://davkangra.in/" key={title}>
                  <img src={image} alt="" /><span>{title}</span>
                </a>
              ))}
            </div>
            <div className="carousel-dots"><i></i><i></i></div>
          </div>
        </section>

        <section className="news-section reveal" id="news">
          <div className="page-width">
            <SectionTitle title="College News" />
            <div className="news-grid">
              {news.map(([title, date], index) => (
                <article className="news-card" key={title}>
                  <img src={photos.news[index]} alt="" />
                  <div className="news-copy"><p>{title}</p><time><CalendarDays size={15} />{date}</time></div>
                </article>
              ))}
            </div>
            <div className="carousel-dots"><i></i><i></i></div>
          </div>
        </section>

        <section className="recruiters-section reveal">
          <div className="page-width">
            <SectionTitle title="Our Recruiters" />
            <div className="recruiter-grid">
              <div className="recruiter-logo indusind">IndusInd Bank</div>
              <div className="recruiter-logo justdial"><span>Just</span>dial</div>
              <div className="recruiter-logo majestic"><span>◉</span><b>MAJESTIC RISE<small>BRINGING PROSPERITY</small></b></div>
              <div className="recruiter-logo teleperformance"><span>◀</span><b>Teleperformance<small>each interaction matters</small></b></div>
            </div>
            <div className="carousel-dots"><i></i><i></i></div>
          </div>
        </section>

        <section className="events-section reveal" id="events">
          <div className="page-width">
            <SectionTitle title="Upcoming College Events" />
            <div className="events-grid">
              {events.map(([day, month, title, time]) => (
                <article className="event-card" key={`${day}-${time}`}>
                  <div className="event-date"><b>{day}</b><span>{month}</span></div>
                  <div className="event-info"><h3>{title}</h3><p>Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem</p><strong><Clock3 size={14} /> {time} <MapPin size={14} /> College Auditorium</strong></div>
                </article>
              ))}
            </div>
            <a className="more-events" href="https://davkangra.in/">See more events <ChevronRight size={24} /><ChevronRight size={24} /></a>
          </div>
        </section>

        <section className="contact-section reveal" id="contact">
          <div className="page-width contact-layout">
            <div className="contact-intro">
              <span className="eyebrow"><i></i> WE’RE HERE TO HELP</span>
              <h2>Let’s start a<br /><em>conversation.</em></h2>
              <p>Questions about studying at MCM DAV College? Send us a message or reach out directly using the details below.</p>
              <div className="contact-details">
                <a href="tel:+911892265002"><span><Phone size={18} /></span><div><small>CALL THE COLLEGE</small><b>+91-1892-265002</b></div></a>
                <a href="mailto:info@davkangra.in"><span><Mail size={18} /></span><div><small>EMAIL</small><b>info@davkangra.in</b></div></a>
                <div><span><MapPin size={18} /></span><div><small>VISIT</small><b>Kangra, Himachal Pradesh 176001</b></div></div>
              </div>
            </div>
            <ContactForm />
          </div>
        </section>
          </>
        ) : (
          <ContentPage key={routeVersion} page={activePage} onNavigate={navigate} />
        )}
      </main>

      <footer className="footer" id="footer">
        <div className="page-width">
          <div className="footer-columns">
            <FooterLinks title="Other Links" links={['Anti Ragging Cell', 'IQAC', 'IIQA', 'RTI', 'Women Grievance Cell']} />
            <FooterLinks title="Form Links" links={['Online Inquiry', 'Grievance Redressal Cell', 'Committee Against Caste And Other Types Of Discrimination', 'Alumni']} />
            <FooterLinks title="College" links={['Result', 'Courses', 'Events', 'NAAC']} />
            <div className="footer-contact"><h3>Contact Us</h3><p><MapPin size={18} /> Kangra H.P. 176001</p><a href="tel:+911892265002"><Phone size={17} /> +91-1892-265002</a><a href="mailto:info@davkangra.in"><Mail size={18} /> info@davkangra.in</a></div>
          </div>
          <div className="social-links" aria-label="Social media"><a href="#footer">f</a><a href="#footer">G+</a><a href="#footer">♥</a><a href="#footer">S</a><a href="#footer">in</a></div>
          <div className="footer-bottom"><span>Copyright © {new Date().getFullYear()}. All Rights Reserved by MCM DAV Kangra.</span><span>Website designed by Saisha Creations</span></div>
        </div>
        <button className="back-top" aria-label="Back to top" onClick={() => scrollTo('home')}><ArrowUp size={21} fill="currentColor" /></button>
      </footer>

      <div className="chat-assistant">
        {chatOpen && (
          <section className="chat-panel" aria-label="MCM DAV virtual assistant">
            <header className="chat-header">
              <span className="chat-avatar"><Bot size={21} /></span>
              <span><b>College help desk</b><small><i></i> Virtual assistant · here to help</small></span>
              <button onClick={() => setChatOpen(false)} aria-label="Close chat"><X size={19} /></button>
            </header>
            <div className="chat-messages" aria-live="polite" ref={chatMessagesRef}>
              {chatMessages.map((message) => (
                <div className={`chat-message ${message.role}`} key={message.id}>
                  <p>{message.text}</p>
                  {message.link && <a href={message.link} target={message.link.startsWith('http') ? '_blank' : undefined} rel={message.link.startsWith('http') ? 'noreferrer' : undefined}>{message.linkText}<ExternalLink size={13} /></a>}
                </div>
              ))}
            </div>
            <div className="chat-suggestions">
              {['Admissions', 'Courses', 'Contact'].map((prompt) => (
                <button key={prompt} onClick={() => sendChatMessage(prompt)}>{prompt}</button>
              ))}
            </div>
            <form className="chat-compose" onSubmit={(event) => { event.preventDefault(); sendChatMessage(); }}>
              <input aria-label="Ask the college assistant" value={chatInput} onChange={(event) => setChatInput(event.target.value)} placeholder="Ask a question…" />
              <button type="submit" disabled={!chatInput.trim()} aria-label="Send message"><Send size={17} /></button>
            </form>
            <p className="chat-disclaimer">For official decisions or current dates, please confirm with the college.</p>
          </section>
        )}
        <button className="chat-launcher" aria-label={chatOpen ? 'Close assistant' : 'Open college assistant'} aria-expanded={chatOpen} onClick={() => setChatOpen(!chatOpen)}>
          {chatOpen ? <X size={24} /> : <MessageCircle size={24} />}
          {!chatOpen && <span>Ask us</span>}
        </button>
      </div>
    </>
  );
}

function ProgramBanner({ image, title, caption }) {
  return <div className="program-banner" style={{ backgroundImage: `url("${image}")` }}>
    <h2>{title}</h2><span>{caption}</span>
  </div>;
}

function ProgramCard({ color, title, detail }) {
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
  const courseRoute = title === 'Bachelor of Arts' ? 'ba'
    : title === 'B.Sc.' ? 'bsc'
    : title === 'BHM' ? 'bhm'
    : title === 'B.Com.' ? 'bcom'
    : title === 'PGDCA' ? 'pgdca'
    : title === 'MBA' ? 'mba'
    : title === 'M.Sc. Zoology' ? 'msc-zoology'
    : title === 'M.Sc. Physics' ? 'msc-physics'
    : slug;
  return <a className={`program-card ${color}`} href={`#/courses/${courseRoute}`}>
    <GraduationCap size={42} fill="currentColor" strokeWidth={1.4} /><b>{title}</b><small>{detail}</small>
  </a>;
}

function SectionTitle({ title }) {
  return <div className="section-title"><h2>{title}</h2><span><i></i><GraduationCap size={18} fill="currentColor" /><i></i></span></div>;
}

function FooterLinks({ title, links }) {
  const routes = {
    'Anti Ragging Cell': 'iqac',
    'IQAC': 'iqac',
    'IIQA': 'iiqa',
    'RTI': 'about',
    'Women Grievance Cell': 'contact',
    'Online Inquiry': 'contact',
    'Grievance Redressal Cell': 'contact',
    'Committee Against Caste And Other Types Of Discrimination': 'contact',
    'Alumni': 'about',
    'Result': 'downloads',
    'Courses': 'courses',
    'Events': 'activities',
    'NAAC': 'naac'
  };
  return <div className="footer-links"><h3>{title}</h3>{links.map((link) => <a href={`#/${routes[link]}`} key={link}><ChevronRight size={14} />{link}</a>)}</div>;
}

createRoot(document.getElementById('root')).render(<App />);
