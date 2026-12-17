import { assetUrl } from '../utils/assets';
import type {
  AcademicProgram,
  AchievementItem,
  AnnouncementItem,
  FacilityItem,
  FacultyMember,
  GalleryItem,
  ITTopic,
  NoticeItem,
  PresentationSlide,
  RoadmapStep,
  StudentProject,
  TourStop,
} from '../types/school';

export const announcementsData: AnnouncementItem[] = [
  {
    id: 'ann-1',
    category: { en: 'School Info', te: 'పాఠశాల సమాచారం' },
    text: {
      en: 'Welcome to A.V.N (V) M.C.H. School, Gujarathipeta, Srikakulam — Co-educational Government School with IT Vocational Education.',
      te: 'శ్రీకాకుళం, గుజరాతిపేటలోని A.V.N (V) M.C.H. పాఠశాలకు స్వాగతం — ఐటీ వృత్తి విద్యతో కూడిన సహ-విద్య ప్రభుత్వ పాఠశాల.',
    },
    date: 'Official Info',
    isDemo: false,
  },
  {
    id: 'ann-2',
    category: { en: 'Demo Notice', te: 'నమూనా ప్రకటన' },
    text: {
      en: '[Sample Notice] Quarterly & Formative Assessment schedules will be updated here once released by school administration.',
      te: '[నమూనా ప్రకటన] త్రైమాసిక మరియు ఫార్మేటివ్ పరీక్షా షెడ్యూల్‌లు పాఠశాల విడుదల చేసిన తర్వాత ఇక్కడ నవీకరించబడతాయి.',
    },
    date: 'Demonstration',
    isDemo: true,
  },
  {
    id: 'ann-3',
    category: { en: 'Demo Event', te: 'నమూనా కార్యక్రమం' },
    text: {
      en: '[Sample Event] Parent-Teacher Interaction & Digital Literacy Awareness Session — editable schedule in schoolData.ts.',
      te: '[నమూనా కార్యక్రమం] తల్లిదండ్రులు-ఉపాధ్యాయుల సమావేశం & డిజిటల్ అక్షరాస్యత కార్యక్రమం — సవరించదగినది.',
    },
    date: 'Demonstration',
    isDemo: true,
  },
  {
    id: 'ann-4',
    category: { en: 'Timings', te: 'వేళలు' },
    text: {
      en: 'School Timings: Monday to Saturday, 9:00 AM to 5:00 PM (subject to confirmation by school office).',
      te: 'పాఠశాల వేళలు: సోమవారం నుండి శనివారం వరకు, ఉదయం 9:00 నుండి సాయంత్రం 5:00 వరకు (నిర్ధారణకు లోబడి).',
    },
    date: 'Schedule Info',
    isDemo: false,
  },
];

export const academicProgramsData: AcademicProgram[] = [
  {
    id: 'math',
    title: { en: 'Mathematics', te: 'గణితం' },
    summary: {
      en: 'Building analytical thinking, numerical fluency, and structured problem-solving.',
      te: 'విశ్లేషణాత్మక ఆలోచన, సంఖ్యా నైపుణ్యం మరియు సమస్య పరిష్కార శక్తిని పెంపొందించడం.',
    },
    details: {
      en: 'Covers arithmetic foundations, algebra, geometry, data interpretation, and practical calculations aligned with state government secondary curriculum (subject to school confirmation).',
      te: 'రాష్ట్ర ప్రభుత్వ పాఠ్యప్రణాళికకు అనుగుణంగా అంకగణితం, బీజగణితం, జ్యామితి మరియు డేటా విశ్లేషణ (పాఠశాల నిర్ధారణకు లోబడి).',
    },
    topics: [
      { en: 'Arithmetic & Number Systems', te: 'అంకగణితం & సంఖ్యా వ్యవస్థలు' },
      { en: 'Algebra & Linear Equations', te: 'బీజగణితం & సమీకరణాలు' },
      { en: 'Geometry & Mensuration', te: 'జ్యామితి & క్షేత్రమితి' },
    ],
    mediumNote: {
      en: 'Medium of instruction & class levels configurable by school.',
      te: 'బోధనా మాధ్యమం & తరగతులు పాఠశాల నిర్ధారణకు లోబడి ఉంటాయి.',
    },
    iconName: 'Calculator',
    verifiedStatus: 'subject-to-confirmation',
  },
  {
    id: 'science',
    title: { en: 'Science', te: 'విజ్ఞాన శాస్త్రం' },
    summary: {
      en: 'Encouraging curiosity through physical, chemical, and biological principles.',
      te: 'భౌతిక, రసాయన మరియు జీవ శాస్త్ర సూత్రాల ద్వారా జిజ్ఞాసను పెంపొందించడం.',
    },
    details: {
      en: 'Focuses on observation, scientific inquiry, environmental stewardship, and everyday applications of physics, chemistry, and biology.',
      te: 'పరిశీలన, శాస్త్రీయ విశ్లేషణ, పర్యావరణ పరిరక్షణ మరియు దైనందిన జీవితంలో విజ్ఞాన శాస్త్ర అనువర్తనాలు.',
    },
    topics: [
      { en: 'Physical Science & Optics', te: 'భౌతిక శాస్త్రం & కాంతి' },
      { en: 'Everyday Chemistry', te: 'దైనందిన రసాయన శాస్త్రం' },
      { en: 'Life Sciences & Ecology', te: 'జీవ శాస్త్రం & పర్యావరణం' },
    ],
    mediumNote: {
      en: 'Practical lab demonstrations subject to facility confirmation.',
      te: 'ప్రయోగశాల అభ్యాసం పాఠశాల నిర్ధారణకు లోబడి ఉంటుంది.',
    },
    iconName: 'FlaskConical',
    verifiedStatus: 'subject-to-confirmation',
  },
  {
    id: 'social',
    title: { en: 'Social Studies', te: 'సాంఘిక శాస్త్రం' },
    summary: {
      en: 'Understanding history, geography, civics, and responsible citizenship.',
      te: 'చరిత్ర, భూగోళ శాస్త్రం, పౌరశాస్త్రం మరియు బాధ్యతాయుత పౌరసత్వాన్ని అర్థం చేసుకోవడం.',
    },
    details: {
      en: 'Cultivates awareness of Indian constitutional values, Andhra Pradesh regional heritage, geography, and community economics.',
      te: 'భారత రాజ్యాంగ విలువలు, ఆంధ్రప్రదేశ్ ప్రాంతీయ వారసత్వం, భూగోళ శాస్త్రం మరియు ఆర్థిక అవగాహన.',
    },
    topics: [
      { en: 'History & Cultural Heritage', te: 'చరిత్ర & సాంస్కృతిక వారసత్వం' },
      { en: 'Geography & Map Skills', te: 'భూగోళ శాస్త్రం & మ్యాప్ నైపుణ్యాలు' },
      { en: 'Civics & Indian Constitution', te: 'పౌరశాస్త్రం & భారత రాజ్యాంగం' },
    ],
    mediumNote: {
      en: 'Syllabus details subject to official school confirmation.',
      te: 'పాఠ్యప్రణాళిక వివరాలు పాఠశాల నిర్ధారణకు లోబడి ఉంటాయి.',
    },
    iconName: 'Globe2',
    verifiedStatus: 'subject-to-confirmation',
  },
  {
    id: 'languages',
    title: { en: 'Languages', te: 'భాషలు' },
    summary: {
      en: 'Strengthening reading, writing, and expressive communication across languages.',
      te: 'తెలుగు, ఇంగ్లీష్ మరియు ఇతర భాషలలో చదవడం, రాయడం మరియు సంభాషణ నైపుణ్యాలను పెంపొందించడం.',
    },
    details: {
      en: 'Balanced emphasis on Telugu, English, and second-language literacy, comprehension, grammar, and public speaking (exact language tracks editable in config).',
      te: 'తెలుగు, ఇంగ్లీష్ మరియు ద్వితీయ భాషా సాహిత్యం, వ్యాకరణం మరియు ప్రసంగ నైపుణ్యాలు (ఖచ్చితమైన విభాగాలు సవరించదగినవి).',
    },
    topics: [
      { en: 'Telugu Literature & Composition', te: 'తెలుగు సాహిత్యం & రచన' },
      { en: 'English Communication & Grammar', te: 'ఇంగ్లీష్ కమ్యూనికేషన్ & వ్యాకరణం' },
      { en: 'Reading & Comprehension Labs', te: 'పఠనం & అవగాహన అభ్యాసం' },
    ],
    mediumNote: {
      en: 'First/Second/Third language offerings configurable by school.',
      te: 'భాషా విభాగాలు పాఠశాల ద్వారా సవరించదగినవి.',
    },
    iconName: 'BookOpenText',
    verifiedStatus: 'subject-to-confirmation',
  },
  {
    id: 'it',
    title: { en: 'Information Technology', te: 'ఇన్ఫర్మేషన్ టెక్నాలజీ' },
    summary: {
      en: 'Core digital skills, web fundamentals, and practical computing literacy.',
      te: 'కీలక డిజిటల్ నైపుణ్యాలు, వెబ్ ప్రాథమికాంశాలు మరియు కంప్యూటర్ అక్షరాస్యత.',
    },
    details: {
      en: 'Integrated with our flagship IT Vocational Education initiative to give students hands-on keyboard, document, internet safety, and coding experience.',
      te: 'విద్యార్థులకు ఆచరణాత్మక కీబోర్డ్, డాక్యుమెంట్, ఇంటర్నెట్ భద్రత మరియు కోడింగ్ అనుభవం అందించే ప్రధాన ఐటీ విద్యా కార్యక్రమం.',
    },
    topics: [
      { en: 'Digital Literacy & Office Tools', te: 'డిజిటల్ అక్షరాస్యత & ఆఫీస్ టూల్స్' },
      { en: 'HTML, CSS & Web Basics', te: 'HTML, CSS & వెబ్ ప్రాథమికాంశాలు' },
      { en: 'Safe & Ethical Computing', te: 'సురక్షితమైన కంప్యూటింగ్' },
    ],
    mediumNote: {
      en: 'Special highlight of A.V.N (V) M.C.H. School.',
      te: 'A.V.N (V) M.C.H. పాఠశాల యొక్క ప్రత్యేక విభాగం.',
    },
    iconName: 'Laptop',
    verifiedStatus: 'confirmed',
  },
  {
    id: 'pe',
    title: { en: 'Physical Education', te: 'వ్యాయామ విద్య' },
    summary: {
      en: 'Promoting teamwork, physical fitness, yoga, and sportsmanship.',
      te: 'జట్టుకృషి, శారీరక దృఢత్వం, యోగా మరియు క్రీడా స్ఫూర్తిని పెంపొందించడం.',
    },
    details: {
      en: 'Structured outdoor games, morning drills, and wellness awareness supporting healthy student growth (activities subject to school timetable).',
      te: 'ఆరోగ్యకరమైన విద్యార్థి అభివృద్ధి కోసం అవుట్‌డోర్ క్రీడలు, ఉదయపు వ్యాయామం మరియు యోగా.',
    },
    topics: [
      { en: 'Athletics & Team Sports', te: 'అథ్లెటిక్స్ & జట్టు క్రీడలు' },
      { en: 'Yoga & Mindfulness', te: 'యోగా & ఏకాగ్రత' },
      { en: 'Health & Hygiene Awareness', te: 'ఆరోగ్యం & పరిశుభ్రత' },
    ],
    mediumNote: {
      en: 'Schedule subject to school confirmation.',
      te: 'టైమ్‌టేబుల్ పాఠశాల నిర్ధారణకు లోబడి ఉంటుంది.',
    },
    iconName: 'Activity',
    verifiedStatus: 'subject-to-confirmation',
  },
  {
    id: 'vocational',
    title: { en: 'Vocational Education', te: 'వృత్తి విద్య' },
    summary: {
      en: 'Career-oriented practical training bridging school education and employability.',
      te: 'పాఠశాల విద్యను ఉపాధి నైపుణ్యాలతో అనుసంధానించే ఆచరణాత్మక శిక్షణ.',
    },
    details: {
      en: 'Focuses on Information Technology vocational pathways, real-world project creation, documentation, and presentation skills for future careers.',
      te: 'భవిష్యత్ కెరీర్‌ల కోసం ఐటీ వృత్తి విద్య, ప్రాజెక్ట్ నిర్మాణం, డాక్యుమెంటేషన్ మరియు ప్రజెంటేషన్ నైపుణ్యాలపై దృష్టి.',
    },
    topics: [
      { en: 'IT / ITeS Vocational Foundations', te: 'IT / ITeS వృత్తి విద్యా పునాది' },
      { en: 'Project-Based Learning', te: 'ప్రాజెక్ట్ ఆధారిత అభ్యాసం' },
      { en: 'Communication & Career Readiness', te: 'కమ్యూనికేషన్ & కెరీర్ సన్నద్ధత' },
    ],
    mediumNote: {
      en: 'Special Highlight: IT Vocational Education.',
      te: 'ప్రత్యేక ఆకర్షణ: ఐటీ వృత్తి విద్య.',
    },
    iconName: 'Wrench',
    verifiedStatus: 'confirmed',
  },
];

export const itTopicsData: ITTopic[] = [
  {
    id: 'comp-fund',
    title: { en: 'Computer Fundamentals', te: 'కంప్యూటర్ ప్రాథమికాంశాలు' },
    description: {
      en: 'Input/output devices, operating systems, file organization, and binary basics.',
      te: 'ఇన్‌పుట్/అవుట్‌పుట్ పరికరాలు, ఆపరేటింగ్ సిస్టమ్స్ మరియు ఫైల్ నిర్వహణ.',
    },
    level: { en: 'Foundation', te: 'పునాది స్థాయి' },
    iconName: 'Cpu',
  },
  {
    id: 'dig-lit',
    title: { en: 'Digital Literacy', te: 'డిజిటల్ అక్షరాస్యత' },
    description: {
      en: 'Confident typing, Telugu & English Unicode usage, email etiquette, and cloud basics.',
      te: 'టైపింగ్, తెలుగు & ఇంగ్లీష్ యూనికోడ్ వాడకం, ఇమెయిల్ మరియు డిజిటల్ సాధనాలు.',
    },
    level: { en: 'Foundation', te: 'పునాది స్థాయి' },
    iconName: 'Keyboard',
  },
  {
    id: 'html-css',
    title: { en: 'HTML and CSS', te: 'HTML మరియు CSS' },
    description: {
      en: 'Semantic page structure, responsive Flexbox/Grid layouts, and modern typography.',
      te: 'సెమాంటిక్ వెబ్ పేజీ నిర్మాణం, Flexbox/Grid లేఅవుట్లు మరియు ఆధునిక స్టైలింగ్.',
    },
    level: { en: 'Core Web', te: 'కోర్ వెబ్' },
    iconName: 'FileCode2',
  },
  {
    id: 'javascript',
    title: { en: 'JavaScript', te: 'జావాస్క్రిప్ట్ (JavaScript)' },
    description: {
      en: 'Variables, logic, DOM interactivity, form validation, and dynamic UI components.',
      te: 'వేరియబుల్స్, లాజిక్, DOM ఇంటరాక్టివిటీ మరియు ఫారం తనిఖీ.',
    },
    level: { en: 'Core Web', te: 'కోర్ వెబ్' },
    iconName: 'Braces',
  },
  {
    id: 'web-dev',
    title: { en: 'Website Development', te: 'వెబ్‌సైట్ అభివృద్ధి' },
    description: {
      en: 'Planning, building, and deploying real community and school portals cleanly.',
      te: 'పాఠశాల మరియు సమాజ ఉపయోగకర వెబ్‌సైట్ల రూపకల్పన మరియు ప్రచురణ.',
    },
    level: { en: 'Applied', te: 'ఆచరణాత్మకం' },
    iconName: 'Globe',
  },
  {
    id: 'office-tools',
    title: { en: 'Office Productivity Tools', te: 'ఆఫీస్ ప్రొడక్టివిటీ టూల్స్' },
    description: {
      en: 'Word processing, spreadsheets for marks & budgets, and clear slide presentations.',
      te: 'డాక్యుమెంట్స్, స్ప్రెడ్‌షీట్‌లు మరియు ప్రజెంటేషన్ స్లైడ్ల తయారీ.',
    },
    level: { en: 'Practical', te: 'ఆచరణాత్మకం' },
    iconName: 'FileSpreadsheet',
  },
  {
    id: 'hardware',
    title: { en: 'Computer Hardware', te: 'కంప్యూటర్ హార్డ్‌వేర్' },
    description: {
      en: 'Understanding CPU, RAM, storage, peripherals, and safe basic maintenance.',
      te: 'CPU, RAM, స్టోరేజ్, పెరిఫెరల్స్ మరియు ప్రాథమిక నిర్వహణ అవగాహన.',
    },
    level: { en: 'Technical', te: 'సాంకేతిక స్థాయి' },
    iconName: 'HardDrive',
  },
  {
    id: 'cyber-safety',
    title: { en: 'Internet and Cyber Safety', te: 'ఇంటర్నెట్ & సైబర్ భద్రత' },
    description: {
      en: 'Strong passwords, phishing awareness, privacy protection, and responsible browsing.',
      te: 'బలమైన పాస్‌వర్డ్‌లు, ఫిషింగ్ అవగాహన, గోప్యత మరియు సురక్షిత బ్రౌజింగ్.',
    },
    level: { en: 'Essential', te: 'అవసరమైనది' },
    iconName: 'ShieldCheck',
  },
  {
    id: 'prog-fund',
    title: { en: 'Programming Fundamentals', te: 'ప్రోగ్రామింగ్ ప్రాథమికాంశాలు' },
    description: {
      en: 'Algorithmic thinking, flowcharts, loops, conditions, and debugging mindset.',
      te: 'అల్గారిథమ్ ఆలోచన, ఫ్లోచార్ట్‌లు, లూప్‌లు మరియు డీబగ్గింగ్.',
    },
    level: { en: 'Logic', te: 'లాజిక్ స్థాయి' },
    iconName: 'Terminal',
  },
  {
    id: 'ai-awareness',
    title: { en: 'Artificial Intelligence Awareness', te: 'కృత్రిమ మేధస్సు (AI) అవగాహన' },
    description: {
      en: 'How AI works conceptually, ethical use in learning, and verifying information.',
      te: 'AI ఎలా పనిచేస్తుందో అవగాహన, విద్యలో నైతిక వినియోగం మరియు వాస్తవ నిర్ధారణ.',
    },
    level: { en: 'Future Ready', te: 'భవిష్యత్ సిద్ధత' },
    iconName: 'Sparkles',
  },
];

export const itRoadmapData: RoadmapStep[] = [
  {
    step: 1,
    phase: { en: 'Stage 01', te: 'దశ 01' },
    title: { en: 'Digital Foundations', te: 'డిజిటల్ పునాది' },
    description: {
      en: 'Master keyboard comfort, hardware identification, file management, and safe browsing habits.',
      te: 'కీబోర్డ్ నైపుణ్యం, హార్డ్‌వేర్ గుర్తింపు, ఫైల్ నిర్వహణ మరియు సురక్షిత బ్రౌజింగ్.',
    },
    skills: ['Computer Basics', 'Typing & Unicode', 'Cyber Safety'],
  },
  {
    step: 2,
    phase: { en: 'Stage 02', te: 'దశ 02' },
    title: { en: 'Productivity & Documentation', te: 'ఆఫీస్ & డాక్యుమెంటేషన్' },
    description: {
      en: 'Create structured reports, analyze tables in spreadsheets, and design clear presentations.',
      te: 'నివేదికల తయారీ, స్ప్రెడ్‌షీట్ విశ్లేషణ మరియు స్పష్టమైన ప్రజెంటేషన్ రూపకల్పన.',
    },
    skills: ['Docs & Formatting', 'Spreadsheets', 'Slide Design'],
  },
  {
    step: 3,
    phase: { en: 'Stage 03', te: 'దశ 03' },
    title: { en: 'Web Design & Interactivity', te: 'వెబ్ డిజైన్ & ఇంటరాక్టివిటీ' },
    description: {
      en: 'Craft accessible web pages using semantic HTML, responsive CSS, and interactive JavaScript.',
      te: 'సెమాంటిక్ HTML, రెస్పాన్సివ్ CSS మరియు జావాస్క్రిప్ట్‌తో వెబ్ పేజీల నిర్మాణం.',
    },
    skills: ['HTML5', 'CSS3 / Tailwind', 'JavaScript'],
  },
  {
    step: 4,
    phase: { en: 'Stage 04', te: 'దశ 04' },
    title: { en: 'Logic & Emerging Tech', te: 'లాజిక్ & ఆధునిక సాంకేతికత' },
    description: {
      en: 'Build algorithmic problem-solving confidence and explore responsible AI concepts.',
      te: 'అల్గారిథమిక్ సమస్య పరిష్కారం మరియు బాధ్యతాయుత AI భావనల అన్వేషణ.',
    },
    skills: ['Problem Solving', 'UI/UX Thinking', 'AI Awareness'],
  },
  {
    step: 5,
    phase: { en: 'Stage 05', te: 'దశ 05' },
    title: { en: 'Real-World Student Projects', te: 'వాస్తవ విద్యార్థి ప్రాజెక్టులు' },
    description: {
      en: 'Collaborate in teams to build and present functional civic and school solutions at exhibitions.',
      te: 'జిల్లా స్థాయి ప్రదర్శనలలో పాఠశాల మరియు సమాజ ఉపయోగకర డిజిటల్ ప్రాజెక్టుల ప్రదర్శన.',
    },
    skills: ['Team Collaboration', 'Live Deployment', 'Exhibition Pitch'],
  },
];

export const itTeacherProfile: FacultyMember = {
  id: 'it-vocational-lead',
  name: {
    en: 'IT Vocational Instructor (Name editable with permission)',
    te: 'ఐటీ వృత్తి విద్యా ఉపాధ్యాయులు (అనుమతితో పేరు సవరించవచ్చు)',
  },
  designation: {
    en: 'Vocational Trainer — Information Technology',
    te: 'వృత్తి విద్యా శిక్షకులు — ఇన్ఫర్మేషన్ టెక్నాలజీ',
  },
  subject: {
    en: 'IT / ITeS Vocational Education & Web Development',
    te: 'IT / ITeS వృత్తి విద్య & వెబ్ అభివృద్ధి',
  },
  qualifications: {
    en: 'Qualifications (To be updated after official verification)',
    te: 'విద్యార్హతలు (అధికారిక నిర్ధారణ తర్వాత నవీకరించబడతాయి)',
  },
  bio: {
    en: 'Guides students from foundational computer literacy to designing real-world district exhibition technology solutions. Replace this placeholder profile with verified faculty details in src/data/schoolData.ts.',
    te: 'ప్రాథమిక కంప్యూటర్ పరిజ్ఞానం నుండి జిల్లా స్థాయి ప్రదర్శన ప్రాజెక్టుల రూపకల్పన వరకు విద్యార్థులకు మార్గదర్శకత్వం వహిస్తారు. ఈ వివరాలను src/data/schoolData.ts లో సవరించవచ్చు.',
  },
  isPlaceholder: true,
  isITVocational: true,
};

export const studentProjectsData: StudentProject[] = [
  {
    id: 'digital-school-portal',
    title: {
      en: 'Digital School Portal – Connecting Education with Technology.',
      te: 'డిజిటల్ స్కూల్ పోర్టల్ – విద్యను సాంకేతికతతో అనుసంధానించడం.',
    },
    category: 'Web Development',
    status: 'Completed',
    featured: true,
    teamName: {
      en: 'IT Vocational Student Team — AVNMHS Gujarathipeta (Names editable with permission)',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థుల బృందం — AVNMHS గుజరాతిపేట',
    },
    thumbnail: assetUrl('images/student-exhibition.webp'),
    isRepresentativeImage: true,
    shortDescription: {
      en: 'This bilingual, accessible, responsive digital platform built for A.V.N (V) M.C.H. School for the District-Level IT Vocational Project Exhibition.',
      te: 'జిల్లా స్థాయి ఐటీ వృత్తి విద్యా ప్రాజెక్ట్ ప్రదర్శన కోసం రూపొందించబడిన ద్విభాషా డిజిటల్ పాఠశాల పోర్టల్.',
    },
    fullDescription: {
      en: 'Designed and developed as our flagship IT Vocational Student Project, this website bridges the information gap between a government school, its students, parents, and the community. It features bilingual English/Telugu support, light and dark accessibility modes, a notice board, campus tour, FAQ assistant, and a live competition presentation mode.',
      te: 'ప్రభుత్వ పాఠశాల, విద్యార్థులు, తల్లిదండ్రులు మరియు సమాజం మధ్య సమాచార అంతరాన్ని తగ్గించడానికి ఈ వెబ్ పోర్టల్ రూపొందించబడింది. ఇందులో తెలుగు/ఇంగ్లీష్ మద్దతు, లైట్/డార్క్ మోడ్, డిజిటల్ నోటీస్ బోర్డు మరియు ప్రజెంటేషన్ మోడ్ ఉన్నాయి.',
    },
    problemAddressed: {
      en: 'Many government schools lack an accessible, bilingual digital presence to share verified notices, showcase student vocational talent, and guide parents to campus location.',
      te: 'అనేక ప్రభుత్వ పాఠశాలలకు ప్రకటనలు పంచుకోవడానికి, విద్యార్థుల ప్రతిభను చూపడానికి మరియు తల్లిదండ్రులకు సమాచారం అందించడానికి సులభమైన డిజిటల్ వేదిక లేకపోవడం.',
    },
    proposedSolution: {
      en: 'A lightweight, zero-cost-hosting web portal controlled via a single configuration file so students and teachers can maintain notices, academics, and showcases sustainably.',
      te: 'తక్కువ ఖర్చుతో సులభంగా నిర్వహించగల కాన్ఫిగరేషన్ ఆధారిత డిజిటల్ పోర్టల్, తద్వారా ఉపాధ్యాయులు మరియు విద్యార్థులు సమాచారాన్ని సులభంగా నవీకరించగలరు.',
    },
    technologies: ['React', 'TypeScript', 'Tailwind CSS', 'Framer Motion', 'Lucide Icons'],
    liveDemoAvailable: true,
    liveDemoUrl: '#top',
  },
  {
    id: 'telugu-typing-tutor',
    title: {
      en: 'Bilingual Digital Literacy & Telugu Typing Companion',
      te: 'ద్విభాషా డిజిటల్ అక్షరాస్యత & తెలుగు టైపింగ్ సహాయకుడు',
    },
    category: 'Digital Education',
    status: 'Proposed / Demonstration',
    teamName: {
      en: 'Proposed Concept — IT Vocational Batch (Editable)',
      te: 'ప్రతిపాదిత ప్రాజెక్ట్ — ఐటీ వృత్తి విద్యా బృందం',
    },
    thumbnail: assetUrl('images/computer-lab.webp'),
    isRepresentativeImage: true,
    shortDescription: {
      en: 'An interactive browser-based practice guide helping school students master both English and Telugu Unicode typing.',
      te: 'విద్యార్థులు ఇంగ్లీష్ మరియు తెలుగు యూనికోడ్ టైపింగ్ సులభంగా నేర్చుకోవడానికి సహాయపడే ఇంటరాక్టివ్ అభ్యాస సాధనం.',
    },
    fullDescription: {
      en: 'A proposed student project demonstrating how browser-based exercises can improve keyboard confidence, bilingual document creation, and digital literacy among rural and semi-urban learners without expensive software.',
      te: 'ఖరీదైన సాఫ్ట్‌వేర్ అవసరం లేకుండా బ్రౌజర్ ద్వారానే ద్విభాషా టైపింగ్ మరియు డిజిటల్ అక్షరాస్యతను పెంచే ప్రతిపాదిత విద్యార్థి ప్రాజెక్ట్.',
    },
    problemAddressed: {
      en: 'Students transitioning to computer labs often struggle with bilingual keyboard layouts and lack structured offline-friendly practice tools.',
      te: 'కంప్యూటర్ ల్యాబ్‌కు వచ్చే విద్యార్థులకు తెలుగు మరియు ఇంగ్లీష్ కీబోర్డ్ అభ్యాస సాధనాలు అందుబాటులో లేకపోవడం.',
    },
    proposedSolution: {
      en: 'A lightweight offline-ready web module with visual key hints, accuracy feedback, and Telugu/English word drills.',
      te: 'కీబోర్డ్ సూచనలు మరియు ద్విభాషా పద అభ్యాసాలతో కూడిన ఆఫ్‌లైన్-సిద్ధమైన వెబ్ మాడ్యూల్.',
    },
    technologies: ['HTML5', 'CSS3', 'JavaScript', 'Unicode'],
    liveDemoAvailable: false,
  },
  {
    id: 'smart-study-planner',
    title: {
      en: 'AI-Aware Study & Cyber Safety Guide for Teens',
      te: 'విద్యార్థుల కోసం AI అవగాహన & సైబర్ భద్రతా మార్గదర్శి',
    },
    category: 'Artificial Intelligence',
    status: 'Proposed / Demonstration',
    teamName: {
      en: 'Proposed Concept — IT Vocational Team (Editable)',
      te: 'ప్రతిపాదిత ప్రాజెక్ట్ — ఐటీ వృత్తి విద్యా బృందం',
    },
    thumbnail: assetUrl('images/classroom-activity.webp'),
    isRepresentativeImage: true,
    shortDescription: {
      en: 'An educational awareness module teaching how AI works responsibly and how students can stay safe online.',
      te: 'AI ను బాధ్యతాయుతంగా ఎలా ఉపయోగించాలి మరియు ఆన్‌లైన్‌లో ఎలా సురక్షితంగా ఉండాలో నేర్పే అవగాహన మాడ్యూల్.',
    },
    fullDescription: {
      en: 'Designed as a classroom awareness companion that demystifies machine learning concepts through simple interactive examples while emphasizing fact-checking, privacy, and cyber hygiene.',
      te: 'సరళమైన ఉదాహరణలతో AI భావనలను వివరిస్తూ, ఆన్‌లైన్ గోప్యత మరియు సైబర్ భద్రతపై అవగాహన కల్పించే నమూనా ప్రాజెక్ట్.',
    },
    problemAddressed: {
      en: 'Rising smartphone exposure without structured guidance on misinformation, password hygiene, and responsible AI use.',
      te: 'స్మార్ట్‌ఫోన్ వాడకం పెరుగుతున్న నేపథ్యంలో సైబర్ భద్రత మరియు బాధ్యతాయుత AI వినియోగంపై అవగాహన లోపం.',
    },
    proposedSolution: {
      en: 'Interactive scenario cards in Telugu and English covering safe browsing, privacy checklists, and critical evaluation of digital answers.',
      te: 'తెలుగు మరియు ఇంగ్లీష్‌లో సురక్షిత బ్రౌజింగ్, గోప్యత చెక్‌లిస్ట్ మరియు విశ్లేషణాత్మక ఆలోచనా కార్డులు.',
    },
    technologies: ['TypeScript', 'Interactive Quiz Logic', 'Bilingual Content'],
    liveDemoAvailable: false,
  },
  {
    id: 'water-conservation-tracker',
    title: {
      en: 'Campus Eco & Water Conservation Awareness Dashboard',
      te: 'క్యాంపస్ పర్యావరణ & నీటి సంరక్షణ అవగాహన డ్యాష్‌బోర్డ్',
    },
    category: 'Science and Technology',
    status: 'Proposed / Demonstration',
    teamName: {
      en: 'Proposed Concept — Science & IT Collaboration',
      te: 'ప్రతిపాదిత ప్రాజెక్ట్ — సైన్స్ & ఐటీ విభాగం',
    },
    thumbnail: assetUrl('images/science-water-facility.webp'),
    isRepresentativeImage: true,
    shortDescription: {
      en: 'A student-led environmental log concept tracking campus greenery care, rainwater awareness, and zero-plastic pledges.',
      te: 'పాఠశాల ఆవరణలో మొక్కల సంరక్షణ, వర్షపు నీటి సంరక్షణ మరియు ప్లాస్టిక్ నివారణ అవగాహన నమూనా.',
    },
    fullDescription: {
      en: 'Connects Science curriculum concepts with simple web charts so student eco-clubs can record campus tree care and water conservation habits.',
      te: 'విజ్ఞాన శాస్త్ర పాఠాలను వెబ్ చార్ట్‌లతో అనుసంధానించి విద్యార్థుల ఎకో-క్లబ్ కార్యకలాపాలను నమోదు చేసే నమూనా.',
    },
    problemAddressed: {
      en: 'Need for engaging student participation in everyday school cleanliness, water saving, and tree plantation tracking.',
      te: 'పాఠశాలలో పరిశుభ్రత, నీటి పొదుపు మరియు మొక్కల పెంపకంలో విద్యార్థుల చురుకైన భాగస్వామ్యం పెంచడం.',
    },
    proposedSolution: {
      en: 'Visual eco-club checklist and seasonal conservation guides integrated into the school’s digital ecosystem.',
      te: 'ఎకో-క్లబ్ చెక్‌లిస్ట్ మరియు కాలానుగుణ నీటి సంరక్షణ మార్గదర్శక పట్టిక.',
    },
    technologies: ['HTML/CSS', 'SVG Visualization', 'Local Storage'],
    liveDemoAvailable: false,
  },
  {
    id: 'community-health-awareness',
    title: {
      en: 'Rural Digital Services & Public Awareness Directory',
      te: 'గ్రామీణ డిజిటల్ సేవలు & ప్రజా అవగాహన డైరెక్టరీ',
    },
    category: 'Social Awareness',
    status: 'Proposed / Demonstration',
    teamName: {
      en: 'Proposed Concept — Civic Tech Group',
      te: 'ప్రతిపాదిత ప్రాజెక్ట్ — సివిక్ టెక్ బృందం',
    },
    thumbnail: assetUrl('images/campus-exterior.webp'),
    isRepresentativeImage: true,
    shortDescription: {
      en: 'A clean Telugu-first reference guide helping families understand essential citizen e-governance and scholarship portals.',
      te: 'కుటుంబాలకు అవసరమైన ప్రజా సేవలు మరియు విద్యా సమాచారాన్ని తెలుగులో సులభంగా అందించే నమూనా మార్గదర్శి.',
    },
    fullDescription: {
      en: 'Demonstrates how IT vocational students can serve their local community in Gujarathipeta by organizing verified public information into an easy-to-read bilingual guide.',
      te: 'గుజరాతిపేటలోని కుటుంబాలకు ఉపయోగపడే సమాచారాన్ని విద్యార్థులు ద్విభాషా రూపంలో ఎలా అందించవచ్చో చూపే ప్రాజెక్ట్.',
    },
    problemAddressed: {
      en: 'Parents and elderly community members often find official digital forms and navigation steps confusing.',
      te: 'తల్లిదండ్రులు మరియు పెద్దలకు డిజిటల్ పోర్టల్స్ మరియు దరఖాస్తు విధానాలు క్లిష్టంగా అనిపించడం.',
    },
    proposedSolution: {
      en: 'Step-by-step illustrated checklists in Telugu and English using verified official links only.',
      te: 'ధృవీకరించబడిన అధికారిక లింకులతో తెలుగు మరియు ఇంగ్లీష్‌లో దశలవారీ మార్గదర్శకాలు.',
    },
    technologies: ['Web Accessibility', 'Bilingual UI', 'Semantic HTML'],
    liveDemoAvailable: false,
  },
  {
    id: 'smart-timetable-kiosk',
    title: {
      en: 'Offline-Ready Classroom Timetable & Revision Hub',
      te: 'ఆఫ్‌లైన్-సిద్ధమైన తరగతి టైమ్‌టేబుల్ & పునశ్చరణ కేంద్రం',
    },
    category: 'Innovative Solutions',
    status: 'Proposed / Demonstration',
    teamName: {
      en: 'Proposed Concept — IT Innovation Group',
      te: 'ప్రతిపాదిత ప్రాజెక్ట్ — ఐటీ ఆవిష్కరణ బృందం',
    },
    thumbnail: assetUrl('images/school-library.webp'),
    isRepresentativeImage: true,
    shortDescription: {
      en: 'A lightweight classroom utility for viewing daily periods, homework checklists, and subject glossaries even on low-bandwidth connections.',
      te: 'తక్కువ ఇంటర్నెట్ వేగంలోనూ రోజువారీ పీరియడ్లు మరియు అభ్యాస పదకోశాలను చూపే తేలికపాటి వెబ్ సాధనం.',
    },
    fullDescription: {
      en: 'Built around low-resource accessibility principles so students on basic mobile devices can quickly check school schedules and bilingual subject terms.',
      te: 'సాధారణ మొబైల్ పరికరాలలో కూడా వేగంగా పనిచేసేలా రూపొందించబడిన విద్యార్థి సహాయక నమూనా.',
    },
    problemAddressed: {
      en: 'Heavy websites fail to load smoothly in low-bandwidth environments or older student devices.',
      te: 'తక్కువ నెట్‌వర్క్ ఉన్న ప్రాంతాలలో భారీ వెబ్‌సైట్లు నెమ్మదిగా లోడ్ అవ్వడం.',
    },
    proposedSolution: {
      en: 'Static-first, cached web app architecture under 200 KB with instant Telugu/English term switching.',
      te: '200 KB లోపు పరిమాణంతో తక్షణ తెలుగు/ఇంగ్లీష్ మార్పిడి కలిగిన ఆఫ్‌లైన్-సిద్ధమైన నిర్మాణం.',
    },
    technologies: ['Progressive Web Concepts', 'TypeScript', 'Tailwind CSS'],
    liveDemoAvailable: false,
  },
];

export const facultyPlaceholders: FacultyMember[] = [
  {
    id: 'fac-1',
    name: { en: 'Faculty Profile Slot 01 (Editable)', te: 'ఉపాధ్యాయ ప్రొఫైల్ 01 (సవరించదగినది)' },
    designation: { en: 'School Assistant — Mathematics (Placeholder)', te: 'స్కూల్ అసిస్టెంట్ — గణితం (నమూనా)' },
    subject: { en: 'Mathematics', te: 'గణితం' },
    qualifications: { en: 'Qualifications to be updated with permission', te: 'విద్యార్హతలు అనుమతితో నవీకరించబడతాయి' },
    bio: {
      en: 'Dedicated to building strong mathematical foundations. Replace with verified faculty name, photo, and bio when approved.',
      te: 'బలమైన గణిత పునాదిని నిర్మించడంలో మార్గదర్శకత్వం. అనుమతి లభించిన తర్వాత అసలు వివరాలతో మార్చండి.',
    },
    isPlaceholder: true,
  },
  {
    id: 'fac-2',
    name: { en: 'Faculty Profile Slot 02 (Editable)', te: 'ఉపాధ్యాయ ప్రొఫైల్ 02 (సవరించదగినది)' },
    designation: { en: 'School Assistant — Science (Placeholder)', te: 'స్కూల్ అసిస్టెంట్ — విజ్ఞాన శాస్త్రం (నమూనా)' },
    subject: { en: 'Physical & Biological Sciences', te: 'భౌతిక & జీవ శాస్త్రాలు' },
    qualifications: { en: 'Qualifications to be updated with permission', te: 'విద్యార్హతలు అనుమతితో నవీకరించబడతాయి' },
    bio: {
      en: 'Fostering scientific inquiry and practical observation among learners. Editable placeholder in src/data/schoolData.ts.',
      te: 'విద్యార్థులలో శాస్త్రీయ దృక్పథాన్ని పెంపొందించడం. src/data/schoolData.ts లో సవరించదగినది.',
    },
    isPlaceholder: true,
  },
  {
    id: 'fac-3',
    name: { en: 'Faculty Profile Slot 03 (Editable)', te: 'ఉపాధ్యాయ ప్రొఫైల్ 03 (నమూనా)' },
    designation: { en: 'School Assistant — Languages (Placeholder)', te: 'స్కూల్ అసిస్టెంట్ — భాషలు (నమూనా)' },
    subject: { en: 'Telugu & English', te: 'తెలుగు & ఇంగ్లీష్' },
    qualifications: { en: 'Qualifications to be updated with permission', te: 'విద్యార్హతలు అనుమతితో నవీకరించబడతాయి' },
    bio: {
      en: 'Guiding reading fluency, grammar, and bilingual communication skills. Editable placeholder until school verification.',
      te: 'పఠన నైపుణ్యం మరియు ద్విభాషా కమ్యూనికేషన్‌లో మార్గదర్శకత్వం.',
    },
    isPlaceholder: true,
  },
  itTeacherProfile,
];

export const facilitiesData: FacilityItem[] = [
  {
    id: 'comp-lab',
    name: { en: 'IT & Computer Learning Environment', te: 'ఐటీ & కంప్యూటర్ అభ్యాస కేంద్రం' },
    description: {
      en: 'Supports the school’s Information Technology Vocational Education highlight with practical digital literacy and web project sessions (exact workstation count configurable).',
      te: 'పాఠశాల ఐటీ వృత్తి విద్యా కార్యక్రమానికి తోడ్పడే ఆచరణాత్మక డిజిటల్ మరియు వెబ్ అభ్యాస వాతావరణం.',
    },
    image: assetUrl('images/computer-lab.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'highlight',
    iconName: 'Monitor',
  },
  {
    id: 'classrooms',
    name: { en: 'Classrooms', te: 'తరగతి గదులు' },
    description: {
      en: 'Structured learning rooms supporting co-educational instruction across core subjects (count and specifications subject to school confirmation).',
      te: 'ప్రధాన విద్యా విషయాల బోధనకు అనువైన తరగతి గదులు (గదుల సంఖ్య పాఠశాల నిర్ధారణకు లోబడి).',
    },
    image: assetUrl('images/classroom-activity.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'subject-to-confirmation',
    iconName: 'School',
  },
  {
    id: 'library',
    name: { en: 'Library & Reading Resources', te: 'గ్రంథాలయం & పఠన వనరులు' },
    description: {
      en: 'Reference textbooks, Telugu and English reading materials, and study space (inventory subject to school confirmation).',
      te: 'పాఠ్యపుస్తకాలు, తెలుగు మరియు ఇంగ్లీష్ పఠన సామగ్రి (వివరాలు పాఠశాల నిర్ధారణకు లోబడి).',
    },
    image: assetUrl('images/school-library.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'subject-to-confirmation',
    iconName: 'Library',
  },
  {
    id: 'science-lab',
    name: { en: 'Science Learning Aids', te: 'విజ్ఞాన శాస్త్ర ప్రయోగ వసతులు' },
    description: {
      en: 'Equipment and visual models supporting Science exploration and student exhibitions (subject to school confirmation).',
      te: 'విజ్ఞాన శాస్త్ర అభ్యాసం మరియు విద్యార్థి ప్రదర్శనలకు సహకరించే నమూనాలు (నిర్ధారణకు లోబడి).',
    },
    image: assetUrl('images/science-water-facility.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'subject-to-confirmation',
    iconName: 'Microscope',
  },
  {
    id: 'playground',
    name: { en: 'Playground & Assembly Grounds', te: 'క్రీడా మైదానం & అసెంబ్లీ ప్రాంగణం' },
    description: {
      en: 'Open campus ground for morning assemblies, physical education, and national celebrations (area details subject to school confirmation).',
      te: 'ఉదయపు ప్రార్థన, వ్యాయామ విద్య మరియు జాతీయ వేడుకల కోసం విశాలమైన ప్రాంగణం (నిర్ధారణకు లోబడి).',
    },
    image: assetUrl('images/school-grounds.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'subject-to-confirmation',
    iconName: 'Trees',
  },
  {
    id: 'drinking-water',
    name: { en: 'Drinking Water & Basic Amenities', te: 'తాగునీరు & ప్రాథమిక వసతులు' },
    description: {
      en: 'Essential student welfare facilities maintained on campus (specific capacity and filtration status subject to school confirmation).',
      te: 'విద్యార్థుల ఆరోగ్యం కోసం పాఠశాలలో కనీస తాగునీరు మరియు పారిశుద్ధ్య సదుపాయాలు (నిర్ధారణకు లోబడి).',
    },
    image: assetUrl('images/campus-exterior.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'subject-to-confirmation',
    iconName: 'Droplets',
  },
  {
    id: 'digital-resources',
    name: { en: 'Digital Learning Resources', te: 'డిజిటల్ అభ్యాస వనరులు' },
    description: {
      en: 'Educational web portals, interactive student project guides, and bilingual digital study materials prepared for IT vocational learners.',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థుల కోసం రూపొందించిన ద్విభాషా డిజిటల్ అభ్యాస వనరులు.',
    },
    image: assetUrl('images/student-exhibition.webp'),
    isRepresentativeImage: true,
    confirmationStatus: 'highlight',
    iconName: 'TabletSmartphone',
  },
];

export const achievementsData: AchievementItem[] = [
  {
    id: 'ach-exhibition',
    category: { en: 'District-Level Exhibitions', te: 'జిల్లా స్థాయి ప్రదర్శనలు' },
    title: {
      en: 'District-Level IT Vocational Student Project Exhibition Participation',
      te: 'జిల్లా స్థాయి ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్ ప్రదర్శన భాగస్వామ్యం',
    },
    yearOrPeriod: { en: 'Current Showcase', te: 'ప్రస్తుత ప్రదర్శన' },
    description: {
      en: 'Showcasing "Digital School Portal – Connecting Education with Technology" developed under the IT Vocational Education stream at A.V.N (V) M.C.H. School.',
      te: 'A.V.N (V) M.C.H. పాఠశాల ఐటీ వృత్తి విద్యా విభాగం ఆధ్వర్యంలో రూపొందించిన డిజిటల్ స్కూల్ పోర్టల్ ప్రదర్శన.',
    },
    status: 'Active Exhibition',
    iconName: 'Award',
  },
  {
    id: 'ach-vocational',
    category: { en: 'Vocational Project Achievements', te: 'వృత్తి విద్యా ప్రాజెక్ట్ విజయాలు' },
    title: {
      en: 'Student Web & Digital Innovation Portfolio',
      te: 'విద్యార్థి వెబ్ & డిజిటల్ ఆవిష్కరణ పోర్ట్‌ఫోలియో',
    },
    yearOrPeriod: { en: 'Editable Record', te: 'సవరించదగిన రికార్డు' },
    description: {
      en: 'Dedicated slot for verified vocational certifications, coding competitions, and district/state recognitions earned by students.',
      te: 'విద్యార్థులు సాధించిన వృత్తి విద్యా సర్టిఫికెట్లు మరియు పోటీ విజయాలను నమోదు చేయడానికి కేటాయించిన విభాగం.',
    },
    status: 'Awaiting Verified Records',
    iconName: 'Laptop',
  },
  {
    id: 'ach-academic',
    category: { en: 'Academic Achievements', te: 'విద్యా విజయాలు' },
    title: {
      en: 'Board Results & Merit Honours (To be updated)',
      te: 'పరీక్షా ఫలితాలు & ప్రతిభా పురస్కారాలు (నవీకరించబడుతుంది)',
    },
    yearOrPeriod: { en: 'Verified Records Only', te: 'ధృవీకరించిన రికార్డులు మాత్రమే' },
    description: {
      en: 'Official academic pass percentages, merit scholarships, and topper honours will be published here strictly from verified school records.',
      te: 'పాఠశాల అధికారిక రికార్డుల ఆధారంగా మాత్రమే పరీక్షా ఫలితాలు మరియు ప్రతిభా పురస్కారాలు ప్రచురించబడతాయి.',
    },
    status: 'Awaiting Verified Records',
    iconName: 'BookOpen',
  },
  {
    id: 'ach-sports',
    category: { en: 'Sports Achievements', te: 'క్రీడా విజయాలు' },
    title: {
      en: 'Mandal & District Sports Participation (To be updated)',
      te: 'మండల & జిల్లా స్థాయి క్రీడా పోటీలు (నవీకరించబడుతుంది)',
    },
    yearOrPeriod: { en: 'Verified Records Only', te: 'ధృవీకరించిన రికార్డులు మాత్రమే' },
    description: {
      en: 'Placeholder timeline card for verified athletics, kho-kho, kabaddi, and school sports milestones.',
      te: 'ధృవీకరించబడిన అథ్లెటిక్స్ మరియు క్రీడా విజయాలను నమోదు చేయడానికి కేటాయించిన విభాగం.',
    },
    status: 'Awaiting Verified Records',
    iconName: 'Medal',
  },
  {
    id: 'ach-cultural',
    category: { en: 'Cultural Activities & Competitions', te: 'సాంస్కృతిక కార్యక్రమాలు & పోటీలు' },
    title: {
      en: 'Independence Day, Republic Day & Youth Talent Events',
      te: 'స్వాతంత్ర్య, గణతంత్ర దినోత్సవాలు & విద్యార్థి ప్రతిభా కార్యక్రమాలు',
    },
    yearOrPeriod: { en: 'Annual Calendar', te: 'వార్షిక క్యాలెండర్' },
    description: {
      en: 'Celebrating civic values, Telugu literary competitions, science fairs, and national festivals with student participation.',
      te: 'తెలుగు సాహిత్య పోటీలు, విజ్ఞాన ప్రదర్శనలు మరియు జాతీయ పండుగలలో విద్యార్థుల భాగస్వామ్యం.',
    },
    status: 'Awaiting Verified Records',
    iconName: 'Sparkles',
  },
];

export const galleryData: GalleryItem[] = [
  {
    id: 'gal-1',
    title: { en: 'School Campus Exterior', te: 'పాఠశాల ప్రాంగణ దృశ్యం' },
    caption: {
      en: 'Representative illustration of a coastal Andhra Pradesh government school campus. Replace with authentic photograph of A.V.N (V) M.C.H. School.',
      te: 'కోస్తా ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల ప్రతినిధి చిత్రం. అసలు ఫోటోతో మార్చండి.',
    },
    category: 'School Campus',
    image: assetUrl('images/campus-exterior.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-2',
    title: { en: 'Computer Laboratory Session', te: 'కంప్యూటర్ ల్యాబ్ అభ్యాసం' },
    caption: {
      en: 'Representative illustration showing IT vocational students practicing web design. Replace with authentic lab photo with permission.',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థుల అభ్యాస ప్రతినిధి చిత్రం. అనుమతితో అసలు ఫోటోను చేర్చండి.',
    },
    category: 'Computer Laboratory',
    image: assetUrl('images/computer-lab.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-3',
    title: { en: 'Interactive Classroom Learning', te: 'తరగతి గది అభ్యాసం' },
    caption: {
      en: 'Representative illustration of core subject instruction in a sunlit classroom.',
      te: 'తరగతి గది బోధన యొక్క ప్రతినిధి దృశ్యం.',
    },
    category: 'Classrooms',
    image: assetUrl('images/classroom-activity.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-4',
    title: { en: 'District IT Project Exhibition', te: 'జిల్లా స్థాయి ఐటీ ప్రాజెక్ట్ ప్రదర్శన' },
    caption: {
      en: 'Representative visual of students presenting digital projects at an academic exhibition.',
      te: 'విద్యార్థులు డిజిటల్ ప్రాజెక్టులను ప్రదర్శిస్తున్న ప్రతినిధి చిత్రం.',
    },
    category: 'Project Exhibitions',
    image: assetUrl('images/student-exhibition.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-5',
    title: { en: 'Student Innovation Teamwork', te: 'విద్యార్థుల జట్టుకృషి' },
    caption: {
      en: 'Representative illustration highlighting collaborative problem-solving among students.',
      te: 'విద్యార్థుల సహకార అభ్యాస ప్రతినిధి దృశ్యం.',
    },
    category: 'Student Activities',
    image: assetUrl('images/student-exhibition.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-6',
    title: { en: 'Playground & Sports Grounds', te: 'క్రీడా మైదానం' },
    caption: {
      en: 'Representative illustration of school outdoor sports and morning assembly ground.',
      te: 'పాఠశాల ఆటస్థలం మరియు ఉదయపు అసెంబ్లీ ప్రాంగణ ప్రతినిధి చిత్రం.',
    },
    category: 'Sports',
    image: assetUrl('images/school-grounds.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-7',
    title: { en: 'Cultural Events & Celebrations', te: 'సాంస్కృతిక వేడుకలు' },
    caption: {
      en: 'Representative illustration of school cultural programs and festive stage activities.',
      te: 'పాఠశాల సాంస్కృతిక కార్యక్రమాల ప్రతినిధి చిత్రం.',
    },
    category: 'Cultural Events',
    image: assetUrl('images/cultural-celebration.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-8',
    title: { en: 'Independence Day Celebrations', te: 'స్వాతంత్ర్య దినోత్సవ వేడుకలు' },
    caption: {
      en: 'Representative illustration for August 15 flag hoisting and patriotic events (upload authentic photo with permission).',
      te: 'ఆగస్టు 15 జెండా వందనం మరియు దేశభక్తి కార్యక్రమాల ప్రతినిధి చిత్రం.',
    },
    category: 'Independence Day',
    image: assetUrl('images/school-grounds.webp'),
    isRepresentative: true,
  },
  {
    id: 'gal-9',
    title: { en: 'Republic Day Celebrations', te: 'గణతంత్ర దినోత్సవ వేడుకలు' },
    caption: {
      en: 'Representative illustration for January 26 Republic Day assembly and student cultural parade.',
      te: 'జనవరి 26 గణతంత్ర దినోత్సవ వేడుకల ప్రతినిధి చిత్రం.',
    },
    category: 'Republic Day',
    image: assetUrl('images/cultural-celebration.webp'),
    isRepresentative: true,
  },
];

export const virtualTourStops: TourStop[] = [
  {
    id: 'entrance',
    name: { en: 'School Entrance & Courtyard', te: 'పాఠశాల ప్రవేశ ద్వారం & ప్రాంగణం' },
    subtitle: { en: '7VWP+FH4, Near Jagannadha Temple, Gujarathipeta', te: '7VWP+FH4, జగన్నాథ ఆలయం సమీపంలో, గుజరాతిపేట' },
    description: {
      en: 'Welcoming entry into A.V.N (V) M.C.H. School. This guided photographic tour transitions smoothly through campus spaces and automatically unlocks 360° panoramic viewing once authentic panoramic photographs are supplied.',
      te: 'A.V.N (V) M.C.H. పాఠశాల ప్రవేశ మార్గం. అసలు పనోరమిక్ ఫోటోలు అందించినప్పుడు 360° వీక్షణ అందుబాటులోకి వస్తుంది.',
    },
    highlights: [
      { en: 'Accessible Gujarathipeta neighborhood location', te: 'గుజరాతిపేటలో సులభంగా చేరుకోగల ప్రదేశం' },
      { en: 'Co-educational government school environment', te: 'సహ-విద్య ప్రభుత్వ పాఠశాల వాతావరణం' },
      { en: 'Representative visual placeholder', te: 'ప్రతినిధి దృశ్య నమూనా' },
    ],
    image: assetUrl('images/campus-exterior.webp'),
    isRepresentative: true,
    is360Available: false,
  },
  {
    id: 'classrooms',
    name: { en: 'Academic Classrooms', te: 'విద్యా తరగతి గదులు' },
    subtitle: { en: 'Foundational Subjects & Interactive Teaching', te: 'ప్రధాన విషయాలు & ఇంటరాక్టివ్ బోధన' },
    description: {
      en: 'Bright classrooms designed for Mathematics, Science, Social Studies, and Languages, nurturing discipline and curiosity.',
      te: 'గణితం, విజ్ఞాన శాస్త్రం, సాంఘిక శాస్త్రం మరియు భాషల బోధనకు అనువైన తరగతి గదులు.',
    },
    highlights: [
      { en: 'Structured blackboard & visual instruction', te: 'క్రమబద్ధమైన బోర్డు & దృశ్య బోధన' },
      { en: 'Bilingual Telugu & English learning focus', te: 'తెలుగు & ఇంగ్లీష్ అభ్యాస దృష్టి' },
    ],
    image: assetUrl('images/classroom-activity.webp'),
    isRepresentative: true,
    is360Available: false,
  },
  {
    id: 'it-lab',
    name: { en: 'IT Vocational Computer Laboratory', te: 'ఐటీ వృత్తి విద్యా కంప్యూటర్ ల్యాబ్' },
    subtitle: { en: 'Heart of Student Innovation & Digital Skills', te: 'విద్యార్థి ఆవిష్కరణల కేంద్రం' },
    description: {
      en: 'Where students transition from learning computer fundamentals to building HTML, CSS, JavaScript, and React web portals like this exhibition project.',
      te: 'కంప్యూటర్ ప్రాథమికాంశాల నుండి వెబ్ పోర్టల్స్ నిర్మాణం వరకు విద్యార్థులు నేర్చుకునే ఆచరణాత్మక ప్రయోగశాల.',
    },
    highlights: [
      { en: 'Hands-on web & digital literacy practice', te: 'ఆచరణాత్మక వెబ్ & డిజిటల్ అభ్యాసం' },
      { en: 'Cyber safety & responsible computing', te: 'సైబర్ భద్రత & బాధ్యతాయుత వినియోగం' },
    ],
    image: assetUrl('images/computer-lab.webp'),
    isRepresentative: true,
    is360Available: false,
  },
  {
    id: 'grounds',
    name: { en: 'School Grounds & Assembly Area', te: 'పాఠశాల ఆటస్థలం & అసెంబ్లీ ప్రాంతం' },
    subtitle: { en: 'Sports, Morning Assembly & Celebrations', te: 'క్రీడలు, ఉదయపు ప్రార్థన & వేడుకలు' },
    description: {
      en: 'Open outdoor space supporting morning assemblies, physical education, and national celebrations in Gujarathipeta.',
      te: 'ఉదయపు ప్రార్థన, వ్యాయామ విద్య మరియు జాతీయ దినోత్సవ వేడుకల కోసం విశాలమైన ఆటస్థలం.',
    },
    highlights: [
      { en: 'Physical fitness & team games', te: 'శారీరక దృఢత్వం & జట్టు క్రీడలు' },
      { en: 'Independence & Republic Day gatherings', te: 'స్వాతంత్ర్య & గణతంత్ర వేడుకలు' },
    ],
    image: assetUrl('images/school-grounds.webp'),
    isRepresentative: true,
    is360Available: false,
  },
];

export const noticesData: NoticeItem[] = [
  {
    id: 'not-1',
    title: {
      en: 'District-Level IT Vocational Student Project Exhibition Showcase',
      te: 'జిల్లా స్థాయి ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్ ప్రదర్శన',
    },
    category: 'Project Submissions',
    date: '2026-12-16',
    summary: {
      en: 'Submission of "Digital School Portal – Connecting Education with Technology" for A.V.N (V) M.C.H. School, Gujarathipeta, Srikakulam.',
      te: 'శ్రీకాకుళం, గుజరాతిపేటలోని A.V.N (V) M.C.H. పాఠశాల కోసం రూపొందించిన డిజిటల్ స్కూల్ పోర్టల్ సమర్పణ.',
    },
    isDemo: false,
    circularContent: {
      en: 'PROJECT EXHIBITION BRIEF\nInstitution: A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta)\nLocation: 7VWP+FH4, Near Jagannadha Temple, Gujarathipeta, Srikakulam, AP - 532005\nProject Title: Digital School Portal – Connecting Education with Technology\nCategory: Information Technology Vocational Education\nNote: Verified school details are displayed transparently; placeholders remain clearly marked until confirmed by school authorities.',
      te: 'ప్రాజెక్ట్ ప్రదర్శన వివరాలు\nపాఠశాల: A.V.N (V) M.C.H. పాఠశాల (AVNMHS గుజరాతిపేట)\nచిరునామా: 7VWP+FH4, జగన్నాథ ఆలయం సమీపంలో, గుజరాతిపేట, శ్రీకాకుళం, ఆంధ్రప్రదేశ్ - 532005\nప్రాజెక్ట్ శీర్షిక: డిజిటల్ స్కూల్ పోర్టల్ – విద్యను సాంకేతికతతో అనుసంధానించడం.',
    },
  },
  {
    id: 'not-2',
    title: {
      en: '[Demo Notice] Half-Yearly / Formative Assessment Timetable Placeholder',
      te: '[నమూనా ప్రకటన] పరీక్షా టైమ్‌టేబుల్ నమూనా',
    },
    category: 'Examinations',
    date: '2026-12-10',
    summary: {
      en: 'Demonstration entry showing how examination circulars and schedules can be published and searched by students and parents.',
      te: 'విద్యార్థులు మరియు తల్లిదండ్రులు పరీక్షా షెడ్యూల్‌లను ఎలా సులభంగా చూడవచ్చో చూపే నమూనా ప్రకటన.',
    },
    isDemo: true,
    circularContent: {
      en: 'DEMONSTRATION CIRCULAR — NOT AN OFFICIAL EXAM SCHEDULE\nThis sample circular shows how A.V.N (V) M.C.H. School can publish verified examination dates, subject timetables, and instructions in English and Telugu once approved by the Headmaster.',
      te: 'నమూనా సర్క్యులర్ — ఇది అధికారిక పరీక్షా షెడ్యూల్ కాదు\nప్రధానోపాధ్యాయుల ఆమోదం తర్వాత అసలు పరీక్షా తేదీలను ఇక్కడ ప్రచురించవచ్చు.',
    },
  },
  {
    id: 'not-3',
    title: {
      en: '[Demo Notice] School Working Hours & Campus Guidance',
      te: '[నమూనా ప్రకటన] పాఠశాల పని వేళలు & మార్గదర్శకాలు',
    },
    category: 'Latest',
    date: '2026-12-05',
    summary: {
      en: 'Reference notice reflecting Monday to Saturday, 9:00 AM to 5:00 PM timings (subject to confirmation by school administration).',
      te: 'సోమవారం నుండి శనివారం వరకు ఉదయం 9:00 నుండి సాయంత్రం 5:00 వరకు పని వేళల సూచన (నిర్ధారణకు లోబడి).',
    },
    isDemo: true,
  },
  {
    id: 'not-4',
    title: {
      en: '[Demo Event] IT Vocational Coding & Cyber Safety Workshop',
      te: '[నమూనా కార్యక్రమం] ఐటీ వృత్తి విద్యా కోడింగ్ & సైబర్ భద్రతా వర్క్‌షాప్',
    },
    category: 'Events',
    date: '2026-11-28',
    summary: {
      en: 'Sample event announcement demonstrating event filtering and bilingual updates for school workshops.',
      te: 'పాఠశాల వర్క్‌షాప్‌ల సమాచారాన్ని చూపడానికి ఉంచిన నమూనా కార్యక్రమ ప్రకటన.',
    },
    isDemo: true,
  },
  {
    id: 'not-5',
    title: {
      en: '[Demo Notice] Public Holiday Calendar Slot',
      te: '[నమూనా ప్రకటన] ప్రభుత్వ సెలవుల క్యాలెండర్ విభాగం',
    },
    category: 'Holidays',
    date: '2026-11-20',
    summary: {
      en: 'Placeholder for official Andhra Pradesh government school holiday notifications once confirmed for the academic term.',
      te: 'ఆంధ్రప్రదేశ్ ప్రభుత్వ పాఠశాల సెలవుల అధికారిక ప్రకటనల కోసం కేటాయించిన నమూనా విభాగం.',
    },
    isDemo: true,
  },
];

export const presentationSlidesData: PresentationSlide[] = [
  {
    id: 1,
    tag: { en: '01 • Introduction', te: '01 • పరిచయం' },
    title: {
      en: 'Digital School Portal – Connecting Education with Technology',
      te: 'డిజిటల్ స్కూల్ పోర్టల్ – విద్యను సాంకేతికతతో అనుసంధానించడం',
    },
    subtitle: {
      en: 'IT Vocational Student Innovation Project for A.V.N (V) M.C.H. School, Gujarathipeta, Srikakulam',
      te: 'A.V.N (V) M.C.H. పాఠశాల, గుజరాతిపేట, శ్రీకాకుళం కోసం ఐటీ వృత్తి విద్యా ప్రాజెక్ట్',
    },
    points: [
      { en: 'School: A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta), Near Jagannadha Temple', te: 'పాఠశాల: A.V.N (V) M.C.H. పాఠశాల, జగన్నాథ ఆలయం సమీపంలో' },
      { en: 'Purpose: District-Level IT Vocational Student Project Exhibition', te: 'లక్ష్యం: జిల్లా స్థాయి ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్ ప్రదర్శన' },
      { en: 'Core Motto: "Educate. Empower. Excel."', te: 'ప్రధాన నినాదం: "విద్య. సాధికారత. శ్రేష్ఠత."' },
    ],
    highlightMetric: { en: 'Bilingual • Ethical • Zero-Fabrication Design', te: 'ద్విభాషా • నైతిక • పారదర్శక రూపకల్పన' },
  },
  {
    id: 2,
    tag: { en: '02 • Problem Statement', te: '02 • సమస్య వివరణ' },
    title: {
      en: 'Bridging the Digital Visibility Gap in Government Schools',
      te: 'ప్రభుత్వ పాఠశాలలలో డిజిటల్ సమాచార అంతరాన్ని తగ్గించడం',
    },
    subtitle: {
      en: 'Why a dedicated, transparent digital platform matters for local communities',
      te: 'స్థానిక సమాజానికి పారదర్శక డిజిటల్ వేదిక ఎందుకు అవసరం',
    },
    points: [
      { en: 'Parents and visitors often lack accurate location, timings, and verified notice access online.', te: 'తల్లిదండ్రులకు పాఠశాల చిరునామా, వేళలు మరియు ప్రకటనలు ఆన్‌లైన్‌లో సులభంగా లభించకపోవడం.' },
      { en: 'Student IT vocational skills and projects rarely get a permanent public showcase.', te: 'విద్యార్థుల ఐటీ వృత్తి విద్యా ప్రాజెక్టులకు సరైన డిజిటల్ ప్రదర్శన వేదిక లేకపోవడం.' },
      { en: 'Many school sites are English-only, excluding Telugu-preferring families.', te: 'చాలా వెబ్‌సైట్లు ఇంగ్లీష్‌లోనే ఉండటం వల్ల తెలుగు తల్లిదండ్రులకు సమాచారం అందకపోవడం.' },
    ],
  },
  {
    id: 3,
    tag: { en: '03 • Project Objectives', te: '03 • ప్రాజెక్ట్ లక్ష్యాలు' },
    title: {
      en: 'Clear, Measurable Educational Goals',
      te: 'స్పష్టమైన విద్యా లక్ష్యాలు',
    },
    subtitle: {
      en: 'Building trust through accuracy, accessibility, and practical IT learning',
      te: 'ఖచ్చితత్వం, అందుబాటు మరియు ఆచరణాత్మక ఐటీ అభ్యాసం ద్వారా విశ్వాసాన్ని పెంచడం',
    },
    points: [
      { en: 'Provide a bilingual (English & Telugu) official-ready school web portal.', te: 'ఇంగ్లీష్ & తెలుగు ద్విభాషా పాఠశాల వెబ్ పోర్టల్‌ను అందించడం.' },
      { en: 'Showcase IT vocational education from computer basics to web deployment.', te: 'కంప్యూటర్ ప్రాథమికాంశాల నుండి వెబ్ నిర్మాణం వరకు ఐటీ వృత్తి విద్యను ప్రదర్శించడం.' },
      { en: 'Maintain strict data honesty: no fabricated numbers, awards, or unverified claims.', te: 'ఎటువంటి కల్పిత సంఖ్యలు లేదా అవార్డులు లేకుండా పూర్తి పారదర్శకతను పాటించడం.' },
    ],
  },
  {
    id: 4,
    tag: { en: '04 • Proposed Digital Solution', te: '04 • ప్రతిపాదిత డిజిటల్ పరిష్కారం' },
    title: {
      en: 'Config-Driven, Bilingual School Web Platform',
      te: 'కాన్ఫిగ్ ఆధారిత ద్విభాషా పాఠశాల వెబ్ వేదిక',
    },
    subtitle: {
      en: 'Easy for teachers and IT students to update without editing UI code',
      te: 'కోడ్ మార్చకుండానే ఉపాధ్యాయులు మరియు విద్యార్థులు సులభంగా నవీకరించగల నిర్మాణం',
    },
    points: [
      { en: 'Central configuration file (schoolConfig.ts) separates data from design.', te: 'సెంట్రల్ కాన్ఫిగరేషన్ ఫైల్ (schoolConfig.ts) ద్వారా డేటా మరియు డిజైన్ వేరు చేయడం.' },
      { en: 'Instant English / తెలుగు switcher and Light / Dark mode saved in LocalStorage.', te: 'తక్షణ ఇంగ్లీష్ / తెలుగు మార్పిడి మరియు లైట్ / డార్క్ మోడ్.' },
      { en: 'Zero paid APIs — runs seamlessly on static hosting like Vercel or Netlify.', te: 'చెల్లింపు API ల అవసరం లేకుండా Vercel లేదా Netlify లో ఉచితంగా హోస్ట్ చేయవచ్చు.' },
    ],
  },
  {
    id: 5,
    tag: { en: '05 • Technologies Used', te: '05 • ఉపయోగించిన సాంకేతికతలు' },
    title: {
      en: 'Modern Web Engineering Stack',
      te: 'ఆధునిక వెబ్ ఇంజనీరింగ్ స్టాక్',
    },
    subtitle: {
      en: 'Industry-standard tools learned and applied by IT Vocational students',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థులు నేర్చుకుని అమలు చేసిన ఆధునిక సాంకేతికతలు',
    },
    points: [
      { en: 'React 18 + TypeScript for modular, type-safe UI architecture.', te: 'మాడ్యులర్ మరియు సురక్షితమైన UI కోసం React 18 + TypeScript.' },
      { en: 'Tailwind CSS with Poppins, Inter & Noto Sans Telugu typography.', te: 'Poppins, Inter & Noto Sans Telugu ఫాంట్లతో Tailwind CSS.' },
      { en: 'Framer Motion (with reduced-motion support), Lucide Icons & WebP image optimization.', te: 'Framer Motion యానిమేషన్లు, Lucide Icons మరియు WebP చిత్రాలు.' },
    ],
  },
  {
    id: 6,
    tag: { en: '06 • Website Features', te: '06 • వెబ్‌సైట్ ప్రత్యేకతలు' },
    title: {
      en: 'Comprehensive Interactive Modules',
      te: 'సమగ్ర ఇంటరాక్టివ్ విభాగాలు',
    },
    subtitle: {
      en: 'Every component built for real school utility',
      te: 'ప్రతి విభాగం వాస్తవ పాఠశాల అవసరాల కోసం రూపొందించబడింది',
    },
    points: [
      { en: 'Cinematic Intro, Bilingual Navbar, Hero Slider & Pausable Notice Ticker.', te: 'సినిమాటిక్ పరిచయం, ద్విభాషా నావ్‌బార్, హీరో స్లైడర్ & నోటీస్ టిక్కర్.' },
      { en: 'IT Vocational Roadmap, Filterable Project Portfolio & Masonry Lightbox Gallery.', te: 'ఐటీ రోడ్‌మ్యాప్, ప్రాజెక్ట్ పోర్ట్‌ఫోలియో & ఫోటో గ్యాలరీ.' },
      { en: 'Guided Campus Tour, Searchable Notice Board, Google Map & AVN Smart Assistant.', te: 'మార్గదర్శక క్యాంపస్ టూర్, నోటీస్ బోర్డు, గూగుల్ మ్యాప్ & AVN స్మార్ట్ అసిస్టెంట్.' },
    ],
  },
  {
    id: 7,
    tag: { en: '07 • Benefits to Students', te: '07 • విద్యార్థులకు ప్రయోజనాలు' },
    title: {
      en: 'From Passive Consumers to Digital Creators',
      te: 'కేవలం వినియోగదారుల నుండి డిజిటల్ సృష్టికర్తలుగా విద్యార్థులు',
    },
    subtitle: {
      en: 'Hands-on vocational empowerment inside a government school',
      te: 'ప్రభుత్వ పాఠశాలలోనే ఆచరణాత్మక వృత్తి విద్యా సాధికారత',
    },
    points: [
      { en: 'Real-world portfolio experience in web development, UI/UX, and documentation.', te: 'వెబ్ అభివృద్ధి, UI/UX మరియు డాక్యుమెంటేషన్‌లో వాస్తవ పోర్ట్‌ఫోలియో అనుభవం.' },
      { en: 'Clear 5-stage IT skill roadmap connecting school lessons to future careers.', te: 'పాఠశాల పాఠాలను భవిష్యత్ కెరీర్‌లతో కలిపే 5-దశల ఐటీ ప్రణాళిక.' },
      { en: 'Instant access to notices, exam schedules, and project ideas in Telugu & English.', te: 'తెలుగు మరియు ఇంగ్లీష్‌లో ప్రకటనలు మరియు ప్రాజెక్ట్ ఆలోచనలు.' },
    ],
  },
  {
    id: 8,
    tag: { en: '08 • Benefits to Teachers', te: '08 • ఉపాధ్యాయులకు ప్రయోజనాలు' },
    title: {
      en: 'Streamlined Communication & Showcase',
      te: 'సులభమైన సమాచార మార్పిడి & ప్రదర్శన',
    },
    subtitle: {
      en: 'Reducing repetitive inquiries and highlighting academic efforts',
      te: 'పునరావృత ప్రశ్నలను తగ్గించి విద్యా ప్రయత్నాలను చూపడం',
    },
    points: [
      { en: 'Publish circulars and event notices centrally in structured JSON/TS files.', te: 'కేంద్రీకృత ఫైల్‌లో ప్రకటనలు మరియు సర్క్యులర్లను సులభంగా ప్రచురించడం.' },
      { en: 'Showcase academic programs, faculty roles, and student innovations cleanly.', te: 'విద్యా కార్యక్రమాలు మరియు విద్యార్థి ఆవిష్కరణలను స్పష్టంగా ప్రదర్శించడం.' },
      { en: 'Safe placeholder architecture respects teacher & student privacy until consent.', te: 'అనుమతి లభించే వరకు వ్యక్తిగత గోప్యతను కాపాడే సురక్షిత నిర్మాణం.' },
    ],
  },
  {
    id: 9,
    tag: { en: '09 • Benefits to Parents', te: '09 • తల్లిదండ్రులకు ప్రయోజనాలు' },
    title: {
      en: 'Accessible, Transparent & Parent-Friendly',
      te: 'అందుబాటులో, పారదర్శకంగా & తల్లిదండ్రులకు అనుకూలంగా',
    },
    subtitle: {
      en: 'Designed for clarity on mobile phones in Telugu and English',
      te: 'మొబైల్ ఫోన్లలో తెలుగు మరియు ఇంగ్లీష్‌లో స్పష్టంగా కనిపించేలా రూపకల్పన',
    },
    points: [
      { en: 'Full Telugu interface so parents can read school notices effortlessly.', te: 'తల్లిదండ్రులు పాఠశాల సమాచారాన్ని తెలుగులో సులభంగా చదవగలరు.' },
      { en: 'One-tap Google Maps directions and copy-address button for Gujarathipeta campus.', te: 'గుజరాతిపేట పాఠశాలకు ఒక్క క్లిక్‌తో గూగుల్ మ్యాప్స్ దారి.' },
      { en: '24/7 AVN Smart Assistant answers common questions about timings and programs.', te: 'పాఠశాల వేళలు మరియు కార్యక్రమాలపై AVN స్మార్ట్ అసిస్టెంట్ సమాధానాలు.' },
    ],
  },
  {
    id: 10,
    tag: { en: '10 • Social Impact', te: '10 • సామాజిక ప్రభావం' },
    title: {
      en: 'Strengthening Public Education & Digital Inclusion',
      te: 'ప్రభుత్వ విద్య మరియు డిజిటల్ సమానత్వాన్ని బలోపేతం చేయడం',
    },
    subtitle: {
      en: 'Proving government school students can build world-class digital solutions',
      te: 'ప్రభుత్వ పాఠశాల విద్యార్థులు ప్రపంచ స్థాయి డిజిటల్ పరిష్కారాలను నిర్మించగలరని నిరూపించడం',
    },
    points: [
      { en: 'Demonstrates high-impact vocational outcomes in Srikakulam district.', te: 'శ్రీకాకుళం జిల్లాలో వృత్తి విద్య యొక్క ఉన్నత ఫలితాలను ప్రదర్శిస్తుంది.' },
      { en: 'Open, reusable blueprint that other government schools in Andhra Pradesh can adopt.', te: 'ఆంధ్రప్రదేశ్‌లోని ఇతర ప్రభుత్వ పాఠశాలలు కూడా అనుసరించగల నమూనా.' },
      { en: 'Promotes digital ethics, privacy protection, and honest public communication.', te: 'డిజిటల్ నైతికత, గోప్యత మరియు నిజాయితీ గల సమాచార వ్యవస్థను ప్రోత్సహిస్తుంది.' },
    ],
  },
  {
    id: 11,
    tag: { en: '11 • Future Scope', te: '11 • భవిష్యత్ ప్రణాళిక' },
    title: {
      en: 'Roadmap After School Approval',
      te: 'పాఠశాల ఆమోదం తర్వాత తదుపరి దశలు',
    },
    subtitle: {
      en: 'Scalable upgrades ready to plug in when authentic assets are available',
      te: 'అధికారిక సమాచారం అందుబాటులోకి వచ్చినప్పుడు సులభంగా జోడించగల విస్తరణలు',
    },
    points: [
      { en: 'Upload authentic campus photographs, Headmaster message, and verified statistics.', te: 'అసలు క్యాంపస్ ఫోటోలు, ప్రధానోపాధ్యాయుల సందేశం మరియు ధృవీకరించిన గణాంకాలను చేర్చడం.' },
      { en: 'Upgrade Guided Photo Tour to true 360° panoramic campus exploration.', te: 'గైడెడ్ ఫోటో టూర్‌ను అసలు 360° పనోరమిక్ టూర్‌గా అప్‌గ్రేడ్ చేయడం.' },
      { en: 'Optional secure backend integration for downloadable PDFs and enquiry routing.', te: 'అధికారిక PDF సర్క్యులర్లు మరియు విచారణల కోసం సురక్షిత బ్యాకెండ్ అనుసంధానం.' },
    ],
  },
  {
    id: 12,
    tag: { en: '12 • Development Team', te: '12 • ప్రాజెక్ట్ బృందం' },
    title: {
      en: 'Thank You — Judges & Guests',
      te: 'న్యాయనిర్ణేతలు & అతిథులకు ధన్యవాదాలు',
    },
    subtitle: {
      en: 'Designed and Developed as an IT Vocational Student Project — Srikakulam',
      te: 'జిల్లా స్థాయి విద్యార్థి ఆవిష్కరణ ప్రదర్శన – శ్రీకాకుళం',
    },
    points: [
      { en: 'Institution: A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta), Srikakulam, AP.', te: 'పాఠశాల: A.V.N (V) M.C.H. పాఠశాల, గుజరాతిపేట, శ్రీకాకుళం.' },
      { en: 'Student Creators: IT Vocational Student Team (Names editable in schoolConfig.ts with permission).', te: 'విద్యార్థి బృందం: ఐటీ వృత్తి విద్యా విద్యార్థులు (అనుమతితో పేర్లు సవరించవచ్చు).' },
      { en: 'Mentor Guidance: IT Vocational Instructor (Editable with permission).', te: 'మార్గదర్శకత్వం: ఐటీ వృత్తి విద్యా ఉపాధ్యాయులు.' },
    ],
    highlightMetric: { en: 'Press Esc or click "Exit to Live Website" to explore live!', te: 'లైవ్ వెబ్‌సైట్ చూడటానికి Esc నొక్కండి!' },
  },
];
