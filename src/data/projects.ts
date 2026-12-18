import type { RoadmapStep, StudentProject, VocationalArea } from '../types/school';
import { assetUrl } from '../utils/assets';

/**
 * STUDENT INNOVATION HUB & IT VOCATIONAL DATA
 * -----------------------------------------------------------------------------
 * Only authentic / actually built student projects are marked Completed.
 * Do NOT invent other completed student projects.
 */

export const studentProjects: StudentProject[] = [
  {
    id: 'avn-digital-campus',
    title: {
      en: 'AVN Digital Campus',
      te: 'AVN డిజిటల్ క్యాంపస్',
    },
    category: 'IT Vocational Student Project',
    status: 'Completed',
    featured: true,
    isITVocationalProject: true,
    teamName: {
      en: 'IT Vocational Student Team — A.V.N (V) M.C.H. School (Individual names published only with permission)',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థుల బృందం — A.V.N (V) M.C.H. పాఠశాల (అనుమతితో మాత్రమే పేర్లు ప్రచురించబడతాయి)',
    },
    thumbnail: assetUrl('images/gallery/06-digital-computer-lab.webp'),
    isRepresentativeImage: false,
    shortDescription: {
      en: 'A digital school portal designed to improve access to school information, academic resources, faculty details and student innovations.',
      te: 'పాఠశాల సమాచారం, విద్యా వనరులు, ఉపాధ్యాయుల వివరాలు మరియు విద్యార్థి ఆవిష్కరణలను సులభంగా అందించే డిజిటల్ పాఠశాల పోర్టల్.',
    },
    fullDescription: {
      en: 'Built as an IT Vocational Student Project for A.V.N (V) M.C.H. School, Gujarathipeta, Srikakulam, AVN Digital Campus transforms static school board records into an accessible, bilingual (English & Telugu) multi-page web portal. It organizes actual class-wise enrollment data (480 students across Classes VI to X), all 31 listed staff members, interactive academic charts, campus location maps, and an intelligent FAQ assistant grounded in verified school records.',
      te: 'శ్రీకాకుళం, గుజరాతిపేటలోని A.V.N (V) M.C.H. పాఠశాల కోసం ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్‌గా రూపొందించబడిన AVN డిజిటల్ క్యాంపస్, పాఠశాల సమాచార బోర్డు వివరాలను అందరికీ అందుబాటులోకి తెచ్చే ద్విభాషా (ఇంగ్లీష్ & తెలుగు) మల్టీ-పేజీ వెబ్ పోర్టల్.',
    },
    problemAddressed: {
      en: 'Parents, students, and visitors lacked a unified, bilingual digital directory for verified school identity (DISE: 28111990656), faculty departments, class enrollment insights, and campus directions.',
      te: 'తల్లిదండ్రులు మరియు విద్యార్థులకు పాఠశాల వివరాలు (DISE: 28111990656), ఉపాధ్యాయ విభాగాలు మరియు చిరునామాను ఒకే చోట అందించే డిజిటల్ వేదిక లేకపోవడం.',
    },
    proposedSolution: {
      en: 'A structured React + TypeScript multi-page portal backed by centralized editable data files (school, students, faculty, notices, gallery) so staff and students can maintain updates sustainably.',
      te: 'సవరించదగిన డేటా ఫైళ్ళ ఆధారంగా పనిచేసే ఆధునిక React + TypeScript మల్టీ-పేజీ వెబ్ పోర్టల్.',
    },
    technologies: ['React 18', 'React Router', 'TypeScript', 'Tailwind CSS', 'Recharts', 'Framer Motion'],
    liveDemoAvailable: true,
    liveDemoUrl: '/',
  },
];

export const vocationalLearningAreas: VocationalArea[] = [
  {
    id: 'area-it',
    title: { en: 'Information Technology', te: 'ఇన్ఫర్మేషన్ టెక్నాలజీ' },
    description: {
      en: 'IT/ITES vocational foundations guided by Sri G. Sai Krishna, building practical software and web literacy.',
      te: 'శ్రీ జి. సాయి కృష్ణ మార్గదర్శకత్వంలో IT/ITES వృత్తి విద్యా ప్రాథమికాంశాలు.',
    },
    instructorName: 'Sri G. Sai Krishna',
    status: 'Confirmed Stream',
    iconName: 'Cpu',
  },
  {
    id: 'area-computer',
    title: { en: 'Computer Education', te: 'కంప్యూటర్ విద్య' },
    description: {
      en: 'Structured computer lab practice, keyboard proficiency, and core digital computing skills.',
      te: 'కంప్యూటర్ ల్యాబ్ అభ్యాసం, కీబోర్డ్ నైపుణ్యం మరియు ప్రాథమిక కంప్యూటింగ్.',
    },
    instructorName: 'Smt. B. Dhanalakshmi',
    status: 'Confirmed Stream',
    iconName: 'Monitor',
  },
  {
    id: 'area-healthcare',
    title: { en: 'Healthcare', te: 'హెల్త్‌కేర్ (ఆరోగ్య సంరక్షణ)' },
    description: {
      en: 'Vocational healthcare awareness, hygiene fundamentals, and foundational patient-care concepts.',
      te: 'ఆరోగ్య సంరక్షణ అవగాహన, పరిశుభ్రత మరియు ప్రాథమిక వైద్య సహాయక నైపుణ్యాలు.',
    },
    instructorName: 'Smt. M. Mallika',
    status: 'Confirmed Stream',
    iconName: 'HeartPulse',
  },
  {
    id: 'area-electronics',
    title: { en: 'Electronics', te: 'ఎలక్ట్రానిక్స్' },
    description: {
      en: 'Understanding electrical components, simple circuits, safety practices, and hardware fundamentals.',
      te: 'విద్యుత్ పరికరాలు, సర్క్యూట్‌లు మరియు ఎలక్ట్రానిక్స్ హార్డ్‌వేర్ ప్రాథమికాంశాలు.',
    },
    instructorName: 'Smt. B. Sharmila',
    status: 'Confirmed Stream',
    iconName: 'CircuitBoard',
  },
  {
    id: 'area-canva',
    title: { en: 'Graphic Design and Canva', te: 'గ్రాఫిక్ డిజైన్ & కాన్వా' },
    description: {
      en: 'Visual communication, educational posters, digital layouts, and creative presentation skills in the Canva Lab.',
      te: 'కాన్వా ల్యాబ్‌లో పోస్టర్లు, డిజిటల్ డిజైన్‌లు మరియు దృశ్య ప్రదర్శన నైపుణ్యాలు.',
    },
    instructorName: 'Sri Swathi',
    status: 'Confirmed Stream',
    iconName: 'Palette',
  },
  {
    id: 'area-robotics',
    title: { en: 'Robotics', te: 'రోబోటిక్స్' },
    description: {
      en: 'Hands-on logic, sensors, basic automation concepts, and creative STEM problem-solving.',
      te: 'లాజిక్, సెన్సార్లు, ఆటోమేషన్ మరియు సృజనాత్మక STEM సమస్య పరిష్కార అభ్యాసం.',
    },
    instructorName: 'Sri Jeevan',
    status: 'Confirmed Stream',
    iconName: 'Bot',
  },
  {
    id: 'area-digital-literacy',
    title: { en: 'Digital Literacy', te: 'డిజిటల్ అక్షరాస్యత' },
    description: {
      en: 'Responsible internet habits, cyber safety, Unicode Telugu/English typing, and productivity tools.',
      te: 'సురక్షిత ఇంటర్నెట్ వినియోగం, సైబర్ భద్రత మరియు తెలుగు/ఇంగ్లీష్ టైపింగ్.',
    },
    status: 'Proposed / Lab Activity',
    iconName: 'ShieldCheck',
  },
  {
    id: 'area-innovation',
    title: { en: 'Student Innovation', te: 'విద్యార్థి ఆవిష్కరణలు' },
    description: {
      en: 'Applying classroom skills to build real community-focused projects such as AVN Digital Campus.',
      te: 'తరగతి గది నైపుణ్యాలతో AVN డిజిటల్ క్యాంపస్ వంటి ఆచరణాత్మక ప్రాజెక్టుల నిర్మాణం.',
    },
    status: 'Confirmed Stream',
    iconName: 'Lightbulb',
  },
];

export const itSkillsRoadmap: RoadmapStep[] = [
  {
    step: 1,
    phase: { en: 'Step 01', te: 'దశ 01' },
    title: { en: 'Computer Fundamentals', te: 'కంప్యూటర్ ప్రాథమికాంశాలు' },
    description: {
      en: 'Hardware components, operating systems, file organization, and confident keyboard/mouse control.',
      te: 'కంప్యూటర్ భాగాలు, ఆపరేటింగ్ సిస్టమ్స్ మరియు ఫైల్ నిర్వహణ.',
    },
    curriculumStatus: 'Subject to School Curriculum',
    skills: ['Input/Output', 'File Management', 'OS Basics'],
  },
  {
    step: 2,
    phase: { en: 'Step 02', te: 'దశ 02' },
    title: { en: 'Internet & Digital Safety', te: 'ఇంటర్నెట్ & డిజిటల్ భద్రత' },
    description: {
      en: 'Safe browsing, password hygiene, verifying online sources, and protecting student privacy.',
      te: 'సురక్షిత బ్రౌజింగ్, బలమైన పాస్‌వర్డ్‌లు మరియు గోప్యతా రక్షణ.',
    },
    curriculumStatus: 'Suggested Learning Activity',
    skills: ['Cyber Hygiene', 'Safe Search', 'Privacy'],
  },
  {
    step: 3,
    phase: { en: 'Step 03', te: 'దశ 03' },
    title: { en: 'Office Productivity', te: 'ఆఫీస్ ప్రొడక్టివిటీ' },
    description: {
      en: 'Creating formatted school documents, tables, spreadsheets, and structured slide decks.',
      te: 'డాక్యుమెంట్స్, స్ప్రెడ్‌షీట్‌లు మరియు ప్రజెంటేషన్ల తయారీ.',
    },
    curriculumStatus: 'Subject to School Curriculum',
    skills: ['Documents', 'Spreadsheets', 'Presentations'],
  },
  {
    step: 4,
    phase: { en: 'Step 04', te: 'దశ 04' },
    title: { en: 'Graphic Design', te: 'గ్రాఫిక్ డిజైన్ (కాన్వా)' },
    description: {
      en: 'Designing educational posters, charts, and clean visual layouts in the Canva Lab.',
      te: 'కాన్వా ల్యాబ్‌లో విద్యా పోస్టర్లు మరియు దృశ్య లేఅవుట్ల రూపకల్పన.',
    },
    curriculumStatus: 'Subject to School Curriculum',
    skills: ['Visual Hierarchy', 'Canva Lab', 'Typography'],
  },
  {
    step: 5,
    phase: { en: 'Step 05', te: 'దశ 05' },
    title: { en: 'HTML & CSS', te: 'HTML మరియు CSS' },
    description: {
      en: 'Semantic web page structure, responsive grid/flex layouts, and accessible color contrast.',
      te: 'సెమాంటిక్ వెబ్ నిర్మాణం, రెస్పాన్సివ్ లేఅవుట్ మరియు స్టైలింగ్.',
    },
    curriculumStatus: 'Suggested Learning Activity',
    skills: ['HTML5', 'CSS3', 'Responsive Design'],
  },
  {
    step: 6,
    phase: { en: 'Step 06', te: 'దశ 06' },
    title: { en: 'Programming Fundamentals', te: 'ప్రోగ్రామింగ్ ప్రాథమికాంశాలు' },
    description: {
      en: 'Algorithmic thinking, flowcharts, variables, conditionals, loops, and JavaScript logic.',
      te: 'అల్గారిథమ్ ఆలోచన, వేరియబుల్స్, లూప్స్ మరియు లాజిక్.',
    },
    curriculumStatus: 'Suggested Learning Activity',
    skills: ['Flowcharts', 'JavaScript Logic', 'Debugging'],
  },
  {
    step: 7,
    phase: { en: 'Step 07', te: 'దశ 07' },
    title: { en: 'Website Development', te: 'వెబ్‌సైట్ అభివృద్ధి' },
    description: {
      en: 'Building multi-page web portals with React, TypeScript, clean navigation, and live deployment.',
      te: 'React మరియు TypeScript ఉపయోగించి మల్టీ-పేజీ వెబ్ పోర్టల్ నిర్మాణం.',
    },
    curriculumStatus: 'Suggested Learning Activity',
    skills: ['React', 'Routing', 'Deployment'],
  },
  {
    step: 8,
    phase: { en: 'Step 08', te: 'దశ 08' },
    title: { en: 'Robotics', te: 'రోబోటిక్స్' },
    description: {
      en: 'Exploring sensors, simple automation models, and interdisciplinary electronics concepts.',
      te: 'సెన్సార్లు, ఆటోమేషన్ నమూనాలు మరియు ఎలక్ట్రానిక్స్ అనుసంధానం.',
    },
    curriculumStatus: 'Subject to School Curriculum',
    skills: ['Sensors', 'Circuits', 'STEM Logic'],
  },
  {
    step: 9,
    phase: { en: 'Step 09', te: 'దశ 09' },
    title: { en: 'Practical Student Projects', te: 'ఆచరణాత్మక విద్యార్థి ప్రాజెక్టులు' },
    description: {
      en: 'Collaborating in teams to solve real school needs — demonstrated by AVN Digital Campus.',
      te: 'AVN డిజిటల్ క్యాంపస్ వంటి నిజమైన పాఠశాల ఉపయోగకర ప్రాజెక్టుల రూపకల్పన.',
    },
    curriculumStatus: 'Suggested Learning Activity',
    skills: ['Teamwork', 'Problem Solving', 'AVN Digital Campus'],
  },
];
