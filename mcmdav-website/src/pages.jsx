import React, { useEffect, useState } from 'react';
import {
  ArrowDownToLine, ArrowRight, ArrowUpRight, BadgeCheck, BookOpen,
  ChevronLeft, ChevronRight, ExternalLink, FileText, GraduationCap, Image as ImageIcon,
  Mail, MapPin, Phone, ShieldCheck, X
} from 'lucide-react';
import { courses, getCourseBySlug } from './courseData.js';
import iiqaPage01 from './assets/iiqa-page-01.png';
import iiqaPage02 from './assets/iiqa-page-02.png';
import iiqaPage03 from './assets/iiqa-page-03.png';
import iiqaPage04 from './assets/iiqa-page-04.png';
import iiqaPage05 from './assets/iiqa-page-05.png';

const collegeImages = [
  'DSC_0386', 'DSC_0408', 'DSC_0423', 'DSC_0433', 'DSC_0440', 'DSC_0452',
  'DSC_0456', 'DSC_0492-1', 'DSC_0494-1', 'DSC_0510', 'DSC_0510-1',
  'DSC_0513', 'DSC_0518', 'DSC_0577-1', 'DSC_0580-1', 'DSC_0581-1',
  'DSC_0616', 'DSC_0617', 'DSC_0625-1', 'DSC_0987', 'DSC_1002', 'DSC_1015',
  'DSC_1112', 'DSC_1422', 'DSC_1430', 'DSC_1471', 'DSC_1484',
  'DSC02136', 'DSC02178', 'DSC02181', 'DSCN1027', 'DSCN1033', 'DSCN1046',
  'DSCN1050', 'DSCN1056', 'DSCN1064', 'DSCN1065', 'DSCN1069', 'DSCN1070',
  'IMG_20170908_112509'
].map((name) => ({
  thumb: `https://davkangra.in/wp-content/uploads/2022/04/${name}-400x300.jpg`,
  full: `https://davkangra.in/wp-content/uploads/2022/04/${name}.jpg`
}));

const downloads = [
  ['Students Leave Form', 'Student forms', 'leave_application.pdf'],
  ['No Dues Certificate', 'Student forms', 'nodue.pdf'],
  ['Leave Form for College Hostel Boarders', 'Hostel forms', 'leave_application_hostel.pdf'],
  ['HPU Merit Holders of MCM DAV College Kangra', 'Student resources', 'merit-list.pdf'],
  ['Hostel Admission Form', 'Hostel forms', 'hostel-form-converted.pdf'],
  ['Application form for the post of Librarian', 'Recruitment', 'lib.pdf', '2023/12'],
  ['Application form for the post of Assistant Professor', 'Recruitment', 'Application-form-for-the-post-of-Assistant-Professor.pdf', '2024/10'],
  ['Admission Form – UG Classes', 'Admissions', 'admission-form-converted.pdf'],
  ['Admission Form – PG Classes', 'Admissions', 'PG-Admiddion-form-converted.pdf']
];

const activityPhotos = [
  ['Annual college gathering', 'DSC_0386-400x300.jpg'],
  ['Students and faculty at a college event', 'DSC_0408-400x300.jpg'],
  ['College ceremony', 'DSC_0423-400x300.jpg'],
  ['College celebration', 'DSC_0433-400x300.jpg'],
  ['Students at the campus event', 'DSC_0440-400x300.jpg'],
  ['College function', 'DSC_0452-400x300.jpg'],
  ['Campus event highlights', 'DSC_0456-400x300.jpg'],
  ['Students performing at a college event', 'DSC_0513-400x300.jpg']
].map(([title, image]) => ({
  title,
  image: `https://davkangra.in/wp-content/uploads/2022/04/${image}`
}));

const pageInfo = {
  courses: ['Find the path that fits you', 'Explore undergraduate and postgraduate programs offered at MCM DAV College, Kangra.'],
  apply: ['Course application', 'Start your admission enquiry with the college.'],
  activities: ['Campus life, beyond the classroom', 'A glimpse of the people, moments, and milestones that bring the MCM DAV community together.'],
  downloads: ['Downloads & student resources', 'Find college forms and resources in one easy-to-browse place.'],
  gallery: ['Moments from MCM DAV', 'A visual collection of campus gatherings, celebrations, and student life.'],
  about: ['A college with a purpose', 'Rooted in Kangra since 1975, creating opportunities through education and service.'],
  nirf: ['National Institutional Ranking Framework', 'Institutional information and official resources for NIRF.'],
  naac: ['Quality & accreditation', 'Our commitment to continuous improvement, transparency, and student-centred learning.'],
  iqac: ['Internal Quality Assurance Cell', 'Learn about the college’s quality assurance work and institutional resources.'],
  iiqa: ['Institutional Information for Quality Assessment', 'An overview of the college’s IIQA information and official quality documents.'],
  contact: ['We’d love to hear from you', 'Reach the college team, find the campus, or send a question.']
};

const qualityLinks = [
  ['NAAC', 'naac'],
  ['IQAC', 'iqac'],
  ['IIQA', 'iiqa']
];

const pageLabels = {
  courses: 'Courses',
  apply: 'Apply',
  activities: 'Activities',
  downloads: 'Downloads',
  gallery: 'Gallery',
  about: 'About Us',
  nirf: 'NIRF',
  naac: 'NAAC',
  iqac: 'IQAC',
  iiqa: 'IIQA',
  contact: 'Contact Us'
};

export function ContactForm() {
  const [status, setStatus] = useState('');

  const handleSubmit = (event) => {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    const name = String(formData.get('name') || '').trim();
    const email = String(formData.get('email') || '').trim();
    const subject = String(formData.get('subject') || '').trim();
    const message = String(formData.get('message') || '').trim();
    const body = `Name: ${name}\nEmail: ${email}\n\n${message}`;
    setStatus('Your email app should open with this message ready. Review it and press Send there; the website does not send or store it.');
    window.location.href = `mailto:info@davkangra.in?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <form className="contact-form" onSubmit={handleSubmit}>
      <div className="form-heading"><h3>Send us a message</h3><span>We’ll help point you in the right direction.</span></div>
      <div className="form-row">
        <label>Your name<input name="name" type="text" autoComplete="name" placeholder="e.g. Aanya Sharma" maxLength="80" required /></label>
        <label>Email address<input name="email" type="email" autoComplete="email" placeholder="you@example.com" maxLength="254" required /></label>
      </div>
      <label>What’s this about?<input name="subject" type="text" placeholder="Admissions, courses, general question…" maxLength="120" required /></label>
      <label>Your message<textarea name="message" rows="5" placeholder="Tell us how we can help…" maxLength="3000" required /></label>
      <button className="contact-submit" type="submit">Continue to email <ArrowRight size={17} /></button>
      <p className="form-note" aria-live="polite">{status || 'Your email app will open to send this message. The website does not store form submissions.'}</p>
    </form>
  );
}

export default function ContentPage({ page, onNavigate }) {
  const [lightboxIndex, setLightboxIndex] = useState(null);
  const [downloadFilter, setDownloadFilter] = useState('All');
  const courseSlug = window.location.hash.replace(/^#\/(?:courses|apply)\/?/, '');
  const routeCourse = (page === 'courses' || page === 'apply') ? getCourseBySlug(courseSlug) : null;
  const [fallbackTitle, fallbackSubtitle] = pageInfo[page] || pageInfo.about;
  const title = routeCourse ? routeCourse.name : fallbackTitle;
  const subtitle = routeCourse ? routeCourse.overview : fallbackSubtitle;
  const bannerPhoto = page === 'gallery' || page === 'activities'
    ? 'https://davkangra.in/wp-content/uploads/2024/06/DSC_0518-copy-min.webp'
    : 'https://davkangra.in/wp-content/uploads/2025/03/DSC_1026.jpg';

  useEffect(() => {
    if (lightboxIndex === null) return undefined;
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') setLightboxIndex(null);
      if (event.key === 'ArrowRight') setLightboxIndex((index) => (index + 1) % collegeImages.length);
      if (event.key === 'ArrowLeft') setLightboxIndex((index) => (index - 1 + collegeImages.length) % collegeImages.length);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [lightboxIndex]);

  return (
    <div className={`subpage subpage-${page}`}>
      <section className="subpage-hero" style={{ backgroundImage: `linear-gradient(100deg, #0c3025e8, #164b38a8 62%, #164b3860), url("${bannerPhoto}")` }}>
        <div className="page-width">
          <div className="subpage-breadcrumb"><a href="#/home" onClick={(event) => { event.preventDefault(); onNavigate('home'); }}>Home</a><span>/</span><span>{pageLabels[page] || 'About Us'}</span></div>
          <span className="subpage-kicker"><i></i> MCM D.A.V. COLLEGE · KANGRA</span>
          <h1>{title}</h1>
          <p>{subtitle}</p>
        </div>
      </section>

      <div className="page-width subpage-body">
        {page === 'courses' && (routeCourse ? <CourseDetailsPage course={routeCourse} /> : courseSlug ? <CourseNotFound /> : <CoursesPage />)}
        {page === 'apply' && <ApplicationPage initialCourse={courseSlug} />}
        {page === 'downloads' && <DownloadsPage filter={downloadFilter} setFilter={setDownloadFilter} />}
        {page === 'gallery' && <GalleryPage onOpenImage={setLightboxIndex} />}
        {page === 'about' && <AboutPage onNavigate={onNavigate} />}
        {page === 'activities' && <ActivitiesPage />}
        {page === 'nirf' && <NirfPage onNavigate={onNavigate} />}
        {page === 'naac' && <NaacPage onNavigate={onNavigate} />}
        {page === 'iqac' && <IqacPage onNavigate={onNavigate} />}
        {page === 'iiqa' && <IiqaPage onNavigate={onNavigate} />}
        {page === 'contact' && <ContactPage />}
      </div>

      {lightboxIndex !== null && (
        <div className="gallery-lightbox" role="dialog" aria-modal="true" aria-label="Photo viewer" onClick={() => setLightboxIndex(null)}>
          <button className="lightbox-close" onClick={() => setLightboxIndex(null)} aria-label="Close photo viewer"><X size={25} /></button>
          <button className="lightbox-prev" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex - 1 + collegeImages.length) % collegeImages.length); }} aria-label="Previous photo">‹</button>
          <img src={collegeImages[lightboxIndex].full} alt={`MCM DAV campus photograph ${lightboxIndex + 1}`} onClick={(event) => event.stopPropagation()} />
          <button className="lightbox-next" onClick={(event) => { event.stopPropagation(); setLightboxIndex((lightboxIndex + 1) % collegeImages.length); }} aria-label="Next photo">›</button>
          <span className="lightbox-count">{lightboxIndex + 1} / {collegeImages.length}</span>
        </div>
      )}
    </div>
  );
}

function PageSectionHeading({ eyebrow, title, copy }) {
  return (
    <div className="page-section-heading">
      <span className="eyebrow"><i></i>{eyebrow}</span>
      <h2>{title}</h2>
      {copy && <p>{copy}</p>}
    </div>
  );
}

function CoursesPage() {
  const undergraduate = courses.filter((item) => item.category === 'Undergraduate');
  const postgraduate = courses.filter((item) => item.category === 'Postgraduate');

  const CourseCard = ({ course, tone }) => {
    const detailsUrl = `#/courses/${course.id}`;
    const openDetails = (event) => {
      if (event.target.closest('a')) return;
      window.location.hash = `/courses/${course.id}`;
    };
    const openDetailsWithKeyboard = (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        window.location.hash = `/courses/${course.id}`;
      }
    };

    return (
      <article
        className={`course-card ${tone}`}
        role="link"
        tabIndex="0"
        aria-label={`View details for ${course.name}`}
        onClick={openDetails}
        onKeyDown={openDetailsWithKeyboard}
      >
        <a className="course-card-main" href={detailsUrl}>
          <span className="course-card-icon"><GraduationCap size={31} strokeWidth={1.8} /></span>
          <div>
            <small>{course.category} Program</small>
            <h3>{course.shortName}</h3>
            <p>{course.duration} · {course.totalSemesters} Semesters</p>
          </div>
        </a>
        <div className="course-card-actions">
          <a href={detailsUrl}>View details <ArrowRight size={14} /></a>
          <a href={`#/apply/${course.id}`}>Apply <ArrowUpRight size={14} /></a>
        </div>
      </article>
    );
  };

  return (
    <section className="courses-content">
      <PageSectionHeading eyebrow="ACADEMIC PROGRAMS" title="Choose your next step" copy="Study pathways designed to build knowledge, confidence, and a future-ready skill set." />

      <div className="course-section-heading">
        <span className="course-section-number">01</span>
        <div><small>FOUNDATION & DEGREE STUDIES</small><h2>Undergraduate Program</h2></div>
      </div>
      <div className="course-grid undergraduate-grid">
        {undergraduate.map((course) => (
          <CourseCard key={course.id} course={course} tone="sage" />
        ))}
      </div>

      <div className="course-section-heading postgraduate-heading">
        <span className="course-section-number">02</span>
        <div><small>ADVANCED SPECIALIZATION</small><h2>Post Graduate Program</h2></div>
      </div>
      <div className="course-grid postgraduate-grid">
        {postgraduate.map((course) => (
          <CourseCard key={course.id} course={course} tone="forest" />
        ))}
      </div>

      <div className="courses-help">
        <div><span>Need help choosing?</span><h3>Get guidance from the college office.</h3></div>
        <a href="#/contact" className="page-action">Contact the college <ArrowRight size={17} /></a>
      </div>
    </section>
  );
}

const applicationCourses = courses.map((item) => item.applicationName);

function formatFee(value) {
  return value === null || value === undefined ? 'To be confirmed' : `₹${value.toLocaleString('en-IN')}`;
}

function CourseNotFound() {
  return (
    <section className="course-not-found">
      <GraduationCap size={38} />
      <h2>Course not found</h2>
      <p>This course link is unavailable. Please return to the courses page to choose an offered program.</p>
      <a className="page-action" href="#/courses">View all courses <ArrowRight size={17} /></a>
    </section>
  );
}

function CourseDetailsPage({ course }) {
  const scrollToApplication = () => {
    document.getElementById('course-application-form')?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <section className="course-details-content">
      <div className="course-details-intro">
        <div>
          <span className="eyebrow"><i></i>{course.category.toUpperCase()} PROGRAM</span>
          <h2>{course.name}</h2>
        </div>
        <button className="course-apply-button" type="button" onClick={scrollToApplication}>Apply Now <ArrowRight size={17} /></button>
      </div>

      <div className="course-info-grid">
        <article><span><GraduationCap size={21} /></span><div><small>COURSE NAME</small><b>{course.shortName}</b></div></article>
        <article><span><BadgeCheck size={21} /></span><div><small>DURATION</small><b>{course.duration}</b></div></article>
        <article><span><BookOpen size={21} /></span><div><small>TOTAL SEMESTERS</small><b>{course.totalSemesters} Semesters</b></div></article>
        <article className="course-eligibility"><span><ShieldCheck size={21} /></span><div><small>ELIGIBILITY</small><b>{course.eligibility}</b></div></article>
      </div>

      <div className="course-overview-grid">
        <section className="course-overview-card">
          <PageSectionHeading eyebrow="COURSE OVERVIEW" title="What you will study" />
          <p>{course.overview}</p>
        </section>
        <section className="course-highlights-card">
          <PageSectionHeading eyebrow="COURSE HIGHLIGHTS" title="Key learning areas" />
          <ul>{course.highlights.map((highlight) => <li key={highlight}><span><BadgeCheck size={15} /></span>{highlight}</li>)}</ul>
        </section>
      </div>

      <section className="course-fee-section">
        <PageSectionHeading eyebrow="FEE INFORMATION" title="Semester-wise fee structure" copy={course.fees.note} />
        <div className="fee-table-wrap">
          <table className="fee-table">
            <thead><tr><th>Semester</th><th>Tuition Fee</th><th>Admission Fee</th><th>Examination Fee</th><th>Other Charges</th><th>Semester Total</th></tr></thead>
            <tbody>
              {course.fees.semesters.map((fee) => (
                <tr key={fee.semester}>
                  <td data-label="Semester"><b>{fee.semester}</b></td>
                  <td data-label="Tuition Fee">{formatFee(fee.tuitionFee)}</td>
                  <td data-label="Admission Fee">{formatFee(fee.admissionFee)}</td>
                  <td data-label="Examination Fee">{formatFee(fee.examinationFee)}</td>
                  <td data-label="Other Charges">{formatFee(fee.otherCharges)}</td>
                  <td data-label="Semester Total"><b>{formatFee(fee.total)}</b></td>
                </tr>
              ))}
            </tbody>
            <tfoot><tr><td colSpan="5">Total course fee</td><td>{formatFee(course.fees.totalCourseFee)}</td></tr></tfoot>
          </table>
        </div>
        <p className="fee-disclaimer"><ShieldCheck size={15} /> Fee values are placeholders and must be confirmed by the college office.</p>
      </section>

      <section className="course-syllabus-section">
        <span className="course-syllabus-icon"><FileText size={25} /></span>
        <div>
          <small>COURSE SYLLABUS</small>
          <h3>{course.name}</h3>
          {course.syllabusUrl ? <p>The official syllabus is available for download.</p> : <p>A verified syllabus PDF is not available in the current website files.</p>}
        </div>
        {course.syllabusUrl
          ? <a className="syllabus-download" href={course.syllabusUrl} download><ArrowDownToLine size={17} /> Download Syllabus</a>
          : <span className="syllabus-coming-soon">Syllabus Coming Soon</span>}
      </section>

      <div id="course-application-form" className="course-application-anchor">
        <ApplicationForm course={course} />
      </div>
    </section>
  );
}

function ApplicationForm({ course }) {
  const [selectedCourse, setSelectedCourse] = useState(course.applicationName);
  const [status, setStatus] = useState('');

  useEffect(() => setSelectedCourse(course.applicationName), [course]);

  const handleCourseChange = (event) => {
    const applicationName = event.target.value;
    setSelectedCourse(applicationName);
    const nextCourse = courses.find((item) => item.applicationName === applicationName);
    if (nextCourse) window.location.hash = `/courses/${nextCourse.id}`;
  };

  const handleApplicationSubmit = (event) => {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get('name') || '').trim();
    const fatherName = String(form.get('fatherName') || '').trim();
    const city = String(form.get('city') || '').trim();
    const mobile = String(form.get('mobile') || '').trim();
    const email = String(form.get('email') || '').trim();
    const message = String(form.get('message') || '').trim();
    const body = `Course: ${selectedCourse}\nName: ${name}\nFather's Name: ${fatherName}\nCity: ${city}\nMobile: ${mobile}\nEmail: ${email}\n\n${message}`;
    setStatus('Your email app should open with this application enquiry ready. Review it and press Send.');
    window.location.href = `mailto:info@davkangra.in?subject=${encodeURIComponent(`Admission enquiry - ${selectedCourse}`)}&body=${encodeURIComponent(body)}`;
  };

  return (
    <section className="application-content">
      <PageSectionHeading eyebrow="ADMISSION ENQUIRY" title={`Apply for ${selectedCourse}`} copy="Share your details and the college office will help you with the next admission steps." />
      <form className="application-form" onSubmit={handleApplicationSubmit}>
        <div className="application-form-heading">
          <span><GraduationCap size={22} /></span>
          <div><small>APPLICATION DETAILS</small><h3>{selectedCourse}</h3></div>
        </div>
        <div className="application-form-grid">
          <label>Your name<input name="name" type="text" placeholder="Enter your full name" maxLength="80" required /></label>
          <label>Father’s name<input name="fatherName" type="text" placeholder="Enter father’s name" maxLength="80" required /></label>
          <label>Select course<select name="course" value={selectedCourse} onChange={handleCourseChange}>{applicationCourses.map((name) => <option value={name} key={name}>{name}</option>)}</select></label>
          <label>City<input name="city" type="text" placeholder="Enter your city" maxLength="80" required /></label>
          <label>Mobile<input name="mobile" type="tel" placeholder="Enter mobile number" autoComplete="tel" pattern="[0-9 +()-]{7,20}" required /></label>
          <label>Email<input name="email" type="email" placeholder="you@example.com" maxLength="254" required /></label>
          <label className="application-message">Message<textarea name="message" rows="5" placeholder="Please provide any course or admission details you would like us to know…" maxLength="3000" required /></label>
        </div>
        <button className="application-submit" type="submit">Submit application enquiry <ArrowRight size={17} /></button>
        <p className="application-status" aria-live="polite">{status || 'Submitting opens your email app. The website does not store application details.'}</p>
      </form>
    </section>
  );
}

function ApplicationPage({ initialCourse }) {
  const routeCourse = getCourseBySlug(initialCourse);
  if (initialCourse && !routeCourse) return <CourseNotFound />;
  return <CourseDetailsPage course={routeCourse || courses[0]} />;
}

function DownloadsPage({ filter, setFilter }) {
  const filters = ['All', 'Student forms', 'Hostel forms', 'Student resources', 'Admissions', 'Recruitment'];
  const visibleDownloads = filter === 'All' ? downloads : downloads.filter((item) => item[1] === filter);
  return (
    <section className="downloads-content">
      <PageSectionHeading eyebrow="FORMS & RESOURCES" title="Useful forms, one click away" copy="Select a category or open a resource directly. Files are provided by the college’s official website." />
      <div className="download-filters" aria-label="Filter downloads">
        {filters.map((item) => <button key={item} className={filter === item ? 'active' : ''} onClick={() => setFilter(item)}>{item}</button>)}
      </div>
      <div className="download-list">
        {visibleDownloads.map(([label, category, file, folder = '2022/04']) => {
          const href = `https://davkangra.in/wp-content/uploads/${folder}/${file}`;
          return (
            <a className="download-card" href={href} target="_blank" rel="noreferrer" key={label}>
              <span className="download-file-icon"><FileText size={21} /></span>
              <span className="download-label"><small>{category}</small><b>{label}</b></span>
              <span className="download-open">Open PDF <ArrowDownToLine size={17} /></span>
            </a>
          );
        })}
      </div>
      <p className="page-footnote">For the latest versions and any updated forms, please confirm with the college office.</p>
    </section>
  );
}

function GalleryPage({ onOpenImage }) {
  return (
    <section className="gallery-content">
      <PageSectionHeading eyebrow="CAMPUS MOMENTS" title="A gallery of college life" copy="Browse photographs from campus events, gatherings, and student celebrations." />
      <div className="gallery-photo-grid">
        {collegeImages.map((photo, index) => (
          <button className="gallery-photo" key={photo.thumb} onClick={() => onOpenImage(index)} aria-label={`View campus photo ${index + 1}`}>
            <img src={photo.thumb} alt={`MCM DAV College event ${index + 1}`} loading="lazy" />
            <span><ImageIcon size={16} /> View photo</span>
          </button>
        ))}
      </div>
    </section>
  );
}

function AboutPage({ onNavigate }) {
  return (
    <section className="about-page-content">
      <div className="about-page-grid">
        <div className="about-page-copy">
          <span className="about-years"><b>1975</b><small>Established in Kangra</small></span>
          <PageSectionHeading eyebrow="OUR STORY" title="Learning that lifts a community" />
          <p>MCM DAV College Kangra is part of the DAV network of institutions serving education and social upliftment. Established in 1975, it was later named in memory of Sh. Mehar Chand Mahajan, the eminent jurist from the region.</p>
          <p>At a time when Kangra had limited access to higher education, the college helped create new opportunities for local students. Its alumni have gone on to contribute across academics, public service, the armed forces, sports, business, and governance.</p>
          <p>The college is affiliated with Himachal Pradesh University, Shimla, and is included under sections 2(f) and 12(B) of the UGC Act, 1956.</p>
          <button className="page-action" onClick={() => onNavigate('contact')}>Connect with the college <ArrowRight size={17} /></button>
        </div>
        <div className="about-page-photo">
          <img src="https://davkangra.in/wp-content/uploads/2024/06/DSC_0518-copy-min.webp" alt="MCM DAV College gathering in Kangra" loading="lazy" />
          <span><GraduationCap size={21} /> A tradition of learning and service</span>
        </div>
      </div>
      <div className="about-value-grid">
        <article><span>01</span><h3>Opportunity</h3><p>Supporting access to higher education for students in Kangra and nearby communities.</p></article>
        <article><span>02</span><h3>Learning</h3><p>Encouraging curiosity, critical thinking, and learning beyond the classroom.</p></article>
        <article><span>03</span><h3>Service</h3><p>Building character and a sense of contribution to the wider community.</p></article>
      </div>
    </section>
  );
}

function ActivitiesPage() {
  return (
    <section className="activities-content">
      <PageSectionHeading eyebrow="STUDENT EXPERIENCE" title="Make memories. Find your people." copy="From cultural celebrations to campus initiatives, student life is shaped by the community around you." />
      <div className="activity-page-grid">
        {activityPhotos.map((activity, index) => (
          <article className="activity-page-card" key={activity.title}>
            <img src={activity.image} alt={activity.title} loading="lazy" />
            <div><small>COLLEGE LIFE · {String(index + 1).padStart(2, '0')}</small><h3>{activity.title}</h3><p>Discover moments from the MCM DAV College community.</p></div>
          </article>
        ))}
      </div>
    </section>
  );
}

function NirfPage({ onNavigate }) {
  return (
    <section className="quality-content quality-page">
      <PageSectionHeading eyebrow="INSTITUTIONAL DATA & RANKING" title="Transparency in every measure" copy="NIRF provides a national framework for evaluating teaching, learning, resources, research, outreach, and graduation outcomes." />

      <div className="quality-dashboard">
        <div className="quality-dashboard-main">
          <span className="quality-dashboard-icon"><GraduationCap size={28} /></span>
          <div>
            <small>NATIONAL RANKING FRAMEWORK</small>
            <h2>Institutional information</h2>
            <p>Explore the college’s current data, institutional profile, and quality resources in the modern website.</p>
          </div>
        </div>
        <div className="quality-stat-grid">
          <article><small>FRAMEWORK</small><b>NIRF</b></article>
          <article><small>FOCUS</small><b>Quality</b></article>
          <article><small>REPORTING</small><b>Institutional</b></article>
        </div>
      </div>

      <div className="quality-resource-grid">
        <article>
          <span><BookOpen size={22} /></span>
          <div><small>INSTITUTIONAL PROFILE</small><h3>Overview & identity</h3><p>Institutional details, academic structure, and the college’s public profile.</p></div>
        </article>
        <article>
          <span><BadgeCheck size={22} /></span>
          <div><small>REPORTING AREAS</small><h3>Teaching & outcomes</h3><p>Information covering student achievement, resources, outreach, and institutional outcomes.</p></div>
        </article>
        <article>
          <span><ShieldCheck size={22} /></span>
          <div><small>QUALITY CONTEXT</small><h3>Accreditation</h3><p>Navigate to the college’s accreditation and quality-assurance pages.</p></div>
        </article>
      </div>

      <div className="quality-page-actions">
        <button type="button" onClick={() => onNavigate('naac')}><span>NAAC</span><b>Accreditation updates</b><ArrowRight size={17} /></button>
        <button type="button" onClick={() => onNavigate('iqac')}><span>IQAC</span><b>Quality assurance</b><ArrowRight size={17} /></button>
        <button type="button" onClick={() => onNavigate('iiqa')}><span>IIQA</span><b>Institutional information</b><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}

function NaacPage({ onNavigate }) {
  return (
    <section className="quality-content">
      <PageSectionHeading eyebrow="QUALITY ASSURANCE" title="Building a culture of quality" copy="Explore the college’s quality-assurance information and public documents." />
      <div className="naac-status-card">
        <span><ShieldCheck size={26} /></span>
        <div><small>ACCREDITATION UPDATE</small><h3>Quality improvement in progress</h3><p>The college has started the process for being accredited by NAAC. Refer to official notices for current updates.</p></div>
      </div>
      <div className="quality-link-grid">
        {qualityLinks.map(([label, id]) => <button key={id} onClick={() => onNavigate(id)}><span><BadgeCheck size={20} /></span><b>{label}</b><ArrowRight size={17} /></button>)}
      </div>
    </section>
  );
}

function IqacPage({ onNavigate }) {
  return (
    <section className="quality-content quality-page">
      <PageSectionHeading eyebrow="CONTINUOUS IMPROVEMENT" title="Internal Quality Assurance" copy="IQAC works across academic, administrative, and student-support areas to build a culture of transparent and measurable improvement." />

      <div className="iqac-layout">
        <div className="iqac-principle">
          <span><ShieldCheck size={30} /></span>
          <div><small>QUALITY ASSURANCE</small><h2>Plan. Improve. Measure.</h2><p>Strengthening institutional processes through coordinated planning, monitoring, and review.</p></div>
        </div>
        <div className="iqac-pillars">
          <article><span>01</span><div><b>Academic quality</b><p>Curriculum, teaching, learning, and student outcomes.</p></div></article>
          <article><span>02</span><div><b>Institutional processes</b><p>Policies, governance, documentation, and accountability.</p></div></article>
          <article><span>03</span><div><b>Student support</b><p>Student services, wellbeing, and future-ready opportunities.</p></div></article>
        </div>
      </div>

      <div className="quality-resource-grid iqac-resource-grid">
        <article><span><FileText size={22} /></span><div><small>DOCUMENTATION</small><h3>Reports & records</h3><p>Institutional reporting and quality-assurance documentation.</p></div></article>
        <article><span><BadgeCheck size={22} /></span><div><small>SELF REVIEW</small><h3>Monitoring & evaluation</h3><p>Ongoing review of academic and administrative initiatives.</p></div></article>
        <article><span><GraduationCap size={22} /></span><div><small>LEARNING CULTURE</small><h3>Academic development</h3><p>Supporting effective teaching and continuous student development.</p></div></article>
      </div>

      <div className="quality-page-actions">
        <button type="button" onClick={() => onNavigate('iiqa')}><span>IIQA</span><b>Institutional information</b><ArrowRight size={17} /></button>
        <button type="button" onClick={() => onNavigate('naac')}><span>NAAC</span><b>Accreditation updates</b><ArrowRight size={17} /></button>
        <button type="button" onClick={() => onNavigate('nirf')}><span>NIRF</span><b>National ranking framework</b><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}

function IiqaPage({ onNavigate }) {
  const iiqaPages = [iiqaPage01, iiqaPage02, iiqaPage03, iiqaPage04, iiqaPage05];
  const [activeIiqaPage, setActiveIiqaPage] = useState(0);
  const previousIiqaPage = () => setActiveIiqaPage((page) => (page + iiqaPages.length - 1) % iiqaPages.length);
  const nextIiqaPage = () => setActiveIiqaPage((page) => (page + 1) % iiqaPages.length);

  return (
    <section className="quality-content quality-page">
      <PageSectionHeading eyebrow="INSTITUTIONAL PROFILE" title="A clear view of the institution" copy="Institutional Information for Quality Assessment presents the college profile, academic structure, governance, and accreditation information." />

      <div className="iiqa-facts">
        <article><small>ESTABLISHED</small><b>1975</b><span>Kangra, Himachal Pradesh</span></article>
        <article><small>AFFILIATION</small><b>HPU Shimla</b><span>Himachal Pradesh University</span></article>
        <article><small>UGC STATUS</small><b>2(f) & 12(B)</b><span>UGC Act, 1956</span></article>
      </div>

      <section className="iiqa-document-section" aria-label="IIQA document viewer">
        <div className="iiqa-document-heading">
          <div>
            <span><FileText size={21} /></span>
            <div><small>SUBMITTED DOCUMENT</small><h2>Institutional Information for Quality Assessment</h2></div>
          </div>
          <a href={iiqaPages[activeIiqaPage]} target="_blank" rel="noreferrer">Open page <ExternalLink size={15} /></a>
        </div>

        <div className="iiqa-document-viewer">
          <aside className="iiqa-document-thumbnails" aria-label="IIQA document pages">
            {iiqaPages.map((page, index) => (
              <button
                type="button"
                className={activeIiqaPage === index ? 'is-active' : ''}
                onClick={() => setActiveIiqaPage(index)}
                key={page}
                aria-label={`View IIQA document page ${index + 1}`}
              >
                <img src={page} alt="" loading="lazy" />
                <span>{String(index + 1).padStart(2, '0')}</span>
              </button>
            ))}
          </aside>

          <div className="iiqa-document-stage">
            <div className="iiqa-document-toolbar">
              <b>Page {activeIiqaPage + 1} of {iiqaPages.length}</b>
              <div>
                <button type="button" onClick={previousIiqaPage} aria-label="Previous IIQA document page"><ChevronLeft size={18} /></button>
                <button type="button" onClick={nextIiqaPage} aria-label="Next IIQA document page"><ChevronRight size={18} /></button>
              </div>
            </div>
            <div className="iiqa-document-page">
              <img
                src={iiqaPages[activeIiqaPage]}
                alt={`IIQA document page ${activeIiqaPage + 1}`}
                loading="eager"
              />
            </div>
          </div>
        </div>
      </section>

      <div className="quality-page-actions">
        <button type="button" onClick={() => onNavigate('iqac')}><span>IQAC</span><b>Quality assurance</b><ArrowRight size={17} /></button>
        <button type="button" onClick={() => onNavigate('naac')}><span>NAAC</span><b>Accreditation updates</b><ArrowRight size={17} /></button>
        <button type="button" onClick={() => onNavigate('nirf')}><span>NIRF</span><b>National ranking framework</b><ArrowRight size={17} /></button>
      </div>
    </section>
  );
}

function ContactPage() {
  return (
    <section className="contact-page-content">
      <div className="contact-page-grid">
        <div className="contact-page-info">
          <PageSectionHeading eyebrow="CONTACT THE COLLEGE" title="We’re here to help" copy="For course, admission, and general enquiries, contact the college office." />
          <a href="tel:+911892265002"><span><Phone size={18} /></span><div><small>PHONE</small><b>+91-1892-265002</b></div></a>
          <a href="mailto:info@davkangra.in"><span><Mail size={18} /></span><div><small>EMAIL</small><b>info@davkangra.in</b></div></a>
          <div><span><MapPin size={18} /></span><div><small>ADDRESS</small><b>Kangra, Himachal Pradesh 176001</b></div></div>
          <a className="map-link" href="https://www.google.com/maps/place/MCM+DAV+College/@32.105688,76.271993,15z/" target="_blank" rel="noreferrer">Get directions <ArrowUpRight size={16} /></a>
        </div>
        <ContactForm />
      </div>
      <div className="map-card">
        <div><MapPin size={20} /><span><b>Find us in Kangra</b><small>MCM DAV College, Himachal Pradesh</small></span></div>
        <iframe title="Map showing MCM DAV College in Kangra" src="https://maps.google.com/maps?q=MCM%20DAV%20College%20Kangra&z=14&output=embed" loading="lazy" referrerPolicy="no-referrer-when-downgrade" />
      </div>
    </section>
  );
}
