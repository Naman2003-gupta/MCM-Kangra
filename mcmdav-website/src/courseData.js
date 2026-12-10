export function makeCourseSlug(value) {
  return value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

function placeholderFees(totalSemesters) {
  return {
    published: false,
    note: 'Official fee amounts are not available in the current website data. Confirm current fees with the college office.',
    semesters: Array.from({ length: totalSemesters }, (_, index) => ({
      semester: `Semester ${index + 1}`,
      tuitionFee: null,
      admissionFee: null,
      examinationFee: null,
      otherCharges: null,
      total: null
    })),
    totalCourseFee: null
  };
}

const course = (data) => ({
  syllabusUrl: null,
  fees: placeholderFees(data.totalSemesters),
  aliases: [],
  ...data
});

export const courses = [
  course({
    id: 'ba',
    name: 'Bachelor of Arts - BA',
    shortName: 'Bachelor of Arts',
    applicationName: 'Bachelor of Arts',
    duration: '3 Years',
    eligibility: '10+2 or equivalent from a recognized board',
    totalSemesters: 6,
    overview: 'Bachelor of Arts develops knowledge across humanities, languages, and social sciences. Students build communication, critical-thinking, research, and analytical skills through the subjects offered in the BA curriculum.',
    highlights: ['Arts, humanities, and language studies', 'Communication and critical thinking', 'History, society, and contemporary issues', 'Research-oriented and analytical learning', 'Preparation for civil services, education, media, public service, and postgraduate study'],
    category: 'Undergraduate',
    aliases: ['b-a', 'ba', 'bachelor-of-arts']
  }),
  course({
    id: 'bsc',
    name: 'Bachelor of Science - B.Sc.',
    shortName: 'B.Sc.',
    applicationName: 'B.Sc.',
    duration: '3 Years',
    eligibility: '10+2 with relevant science subjects or equivalent',
    totalSemesters: 6,
    overview: 'Bachelor of Science combines theoretical scientific study with laboratory practice and experimentation. Subject combinations and practical areas follow the applicable HPU and college curriculum.',
    highlights: ['Physical and life science subjects', 'Laboratory and practical learning', 'Scientific methods and data analysis', 'Experimental and problem-solving skills', 'Career options in research, education, laboratories, industry, and higher studies'],
    category: 'Undergraduate',
    aliases: ['b-sc']
  }),
  course({
    id: 'bhm',
    name: 'Bachelor of Hotel Management - BHM',
    shortName: 'BHM',
    applicationName: 'BHM',
    duration: 'As per current HPU curriculum',
    eligibility: '10+2 or equivalent; confirm the current prospectus requirements',
    totalSemesters: 6,
    overview: 'BHM introduces students to hotel operations, hospitality management, food and beverage service, front office operations, housekeeping, and customer service.',
    highlights: ['Hotel and hospitality operations', 'Food production and beverage service', 'Front office and housekeeping', 'Customer service and event operations', 'Industry-oriented practical training'],
    category: 'Undergraduate',
    aliases: ['b-h-m', 'bhm-60-seats']
  }),
  course({
    id: 'bcom',
    name: 'Bachelor of Commerce - B.Com',
    shortName: 'B.Com.',
    applicationName: 'B.Com',
    duration: '3 Years',
    eligibility: '10+2 or equivalent from a recognized board',
    totalSemesters: 6,
    overview: 'B.Com builds a foundation in accounting, finance, taxation, economics, business law, and commercial practice. Students learn financial reporting, costing, banking, and applied business concepts.',
    highlights: ['Accounting and financial reporting', 'Business economics and taxation', 'Business law and corporate fundamentals', 'Auditing, costing, and banking', 'Career preparation for banking, finance, accounting, and commerce'],
    category: 'Undergraduate',
    aliases: ['b-com', 'bcom']
  }),
  course({
    id: 'bca',
    name: 'Bachelor of Computer Applications - BCA',
    shortName: 'B.C.A.',
    applicationName: 'BCA',
    duration: '3 Years',
    eligibility: '10+2 or equivalent from a recognized board',
    totalSemesters: 6,
    overview: 'BCA provides a foundation in programming, databases, networking, web technologies, software engineering, and computer applications through theory and practical projects.',
    highlights: ['Programming and data structures', 'Database management systems', 'Computer networks and operating systems', 'Web and software development', 'Careers in software, IT support, data, and web development'],
    category: 'Undergraduate',
    aliases: ['b-c-a', 'bca']
  }),
  course({
    id: 'pgdca',
    name: 'Post Graduate Diploma in Computer Applications - PGDCA',
    shortName: 'PGDCA',
    applicationName: 'PGDCA',
    duration: '1 Year',
    eligibility: 'Bachelor’s degree or equivalent from a recognized university',
    totalSemesters: 2,
    overview: 'PGDCA provides practical training in computer applications, programming, databases, operating systems, office systems, and web technologies.',
    highlights: ['Computer fundamentals and operating systems', 'Programming and database concepts', 'Office automation and web applications', 'Practical project work', 'Careers in IT support, software, administration, and digital services'],
    category: 'Postgraduate',
    aliases: ['pgdca']
  }),
  course({
    id: 'mba',
    name: 'Master of Business Administration - MBA',
    shortName: 'MBA',
    applicationName: 'MBA',
    duration: '2 Years',
    eligibility: 'Bachelor’s degree or equivalent meeting the current HPU admission requirements',
    totalSemesters: 4,
    overview: 'MBA develops knowledge across finance, marketing, human resources, operations, strategy, and organizational behavior through management concepts and applied learning.',
    highlights: ['Management principles and organizational behavior', 'Finance, marketing, and human resources', 'Operations and strategic management', 'Case analysis and project-based learning', 'Careers in management, consulting, finance, marketing, operations, and entrepreneurship'],
    category: 'Postgraduate',
    aliases: ['m-b-a', 'mba']
  }),
  course({
    id: 'msc-zoology',
    name: 'M.Sc. Zoology',
    shortName: 'M.Sc. Zoology',
    applicationName: 'M.Sc. (Zoology)',
    duration: '2 Years',
    eligibility: 'B.Sc. with Zoology or relevant life science degree as prescribed by HPU',
    totalSemesters: 4,
    overview: 'M.Sc. Zoology explores animal diversity, physiology, genetics, ecology, developmental biology, evolution, and molecular biology.',
    highlights: ['Animal physiology and developmental biology', 'Genetics and molecular biology', 'Ecology and biodiversity', 'Laboratory and microscopic techniques', 'Careers in research, wildlife, laboratories, education, and life sciences'],
    category: 'Postgraduate',
    aliases: ['m-sc-zoology']
  }),
  course({
    id: 'msc-physics',
    name: 'M.Sc. Physics',
    shortName: 'M.Sc. Physics',
    applicationName: 'M.Sc. (Phy)',
    duration: '2 Years',
    eligibility: 'B.Sc. with Physics or equivalent degree as prescribed by HPU',
    totalSemesters: 4,
    overview: 'M.Sc. Physics advances study in classical and quantum physics, electromagnetism, condensed matter, electronics, mathematical physics, and laboratory experimentation.',
    highlights: ['Quantum and classical mechanics', 'Electromagnetic theory and electronics', 'Condensed matter or modern physics', 'Advanced laboratory techniques', 'Careers in research, laboratories, education, technology, and competitive examinations'],
    category: 'Postgraduate',
    aliases: ['m-sc-physics', 'm-sc-phy']
  }),
  course({
    id: 'msc-math',
    name: 'M.Sc. Mathematics',
    shortName: 'M.Sc. Mathematics',
    applicationName: 'M.Sc. (Math)',
    duration: '2 Years',
    eligibility: 'B.Sc. with Mathematics or equivalent degree as prescribed by HPU',
    totalSemesters: 4,
    overview: 'M.Sc. Mathematics develops advanced mathematical reasoning across algebra, analysis, differential equations, topology, numerical methods, and applied mathematics.',
    highlights: ['Advanced algebra and real analysis', 'Differential equations and numerical analysis', 'Discrete mathematics and topology', 'Mathematical modeling and problem solving', 'Careers in teaching, research, data analysis, finance, and higher studies'],
    category: 'Postgraduate',
    aliases: ['m-sc-math', 'm-sc-mathematics']
  }),
  course({
    id: 'msc-botany',
    name: 'M.Sc. Botany',
    shortName: 'M.Sc. Botany',
    applicationName: 'M.Sc. (Botany)',
    duration: '2 Years',
    eligibility: 'B.Sc. with Botany or relevant life science degree as prescribed by HPU',
    totalSemesters: 4,
    overview: 'M.Sc. Botany studies plant structure, physiology, taxonomy, ecology, genetics, biotechnology, and environmental plant science.',
    highlights: ['Plant physiology and taxonomy', 'Cell biology and genetics', 'Ecology and environmental science', 'Laboratory and field work', 'Careers in research, conservation, education, agriculture, and biotechnology'],
    category: 'Postgraduate',
    aliases: ['m-sc-botany']
  }),
  course({
    id: 'ma-english',
    name: 'M.A. English',
    shortName: 'M.A. English',
    applicationName: 'M.A. (Eng)',
    duration: '2 Years',
    eligibility: 'BA or relevant undergraduate degree with English or as prescribed by HPU',
    totalSemesters: 4,
    overview: 'M.A. English develops advanced literary understanding, critical interpretation, linguistics, creative and academic writing, and cultural analysis.',
    highlights: ['English literature and literary criticism', 'Linguistics and language study', 'Academic and creative writing', 'Comparative and cultural perspectives', 'Careers in teaching, writing, media, publishing, and public communication'],
    category: 'Postgraduate',
    aliases: ['m-a-eng', 'ma-english']
  }),
  course({
    id: 'msc-chemistry',
    name: 'M.Sc. Chemistry',
    shortName: 'M.Sc. Chemistry',
    applicationName: 'M.Sc. (Chemistry)',
    duration: '2 Years',
    eligibility: 'B.Sc. with Chemistry or equivalent degree as prescribed by HPU',
    totalSemesters: 4,
    overview: 'M.Sc. Chemistry covers organic, inorganic, physical, and analytical chemistry with advanced laboratory methods, instrumentation, and research practices.',
    highlights: ['Organic and inorganic chemistry', 'Physical and analytical chemistry', 'Laboratory instrumentation and analysis', 'Research methodology and scientific communication', 'Careers in laboratories, industry, research, education, and quality control'],
    category: 'Postgraduate',
    aliases: ['m-sc-chemistry']
  }),
  course({
    id: 'mcom',
    name: 'Master of Commerce - M.Com',
    shortName: 'M.Com',
    applicationName: 'M.Com',
    duration: '2 Years',
    eligibility: 'B.Com or relevant commerce degree meeting HPU eligibility criteria',
    totalSemesters: 4,
    overview: 'M.Com advances study in accounting, finance, taxation, economics, corporate practices, and business research.',
    highlights: ['Advanced accounting and finance', 'Taxation and auditing', 'Corporate and business economics', 'Research methodology', 'Careers in accounting, finance, banking, teaching, and research'],
    category: 'Postgraduate',
    aliases: ['m-com']
  })
];

export function getCourseBySlug(slug) {
  const normalized = makeCourseSlug(slug || '');
  return courses.find((item) =>
    makeCourseSlug(item.id) === normalized ||
    makeCourseSlug(item.shortName) === normalized ||
    makeCourseSlug(item.name) === normalized ||
    makeCourseSlug(item.applicationName) === normalized ||
    item.aliases.some((alias) => makeCourseSlug(alias) === normalized)
  );
}
