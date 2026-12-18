import type { AcademicSubject, ClassStrength } from '../types/school';

/**
 * ACTUAL STUDENT STRENGTH DATA (Classes VI to X)
 * -----------------------------------------------------------------------------
 * Note: Do NOT assign an academic year or fabricate boys/girls split,
 * attendance percentages, or pass percentages until verified by the school.
 */

export const classStrengths: ClassStrength[] = [
  {
    id: 'class-6',
    className: 'Class VI',
    label: { en: 'Class VI', te: '6వ తరగతి' },
    students: 60,
  },
  {
    id: 'class-7',
    className: 'Class VII',
    label: { en: 'Class VII', te: '7వ తరగతి' },
    students: 89,
  },
  {
    id: 'class-8',
    className: 'Class VIII',
    label: { en: 'Class VIII', te: '8వ తరగతి' },
    students: 111,
  },
  {
    id: 'class-9',
    className: 'Class IX',
    label: { en: 'Class IX', te: '9వ తరగతి' },
    students: 101,
  },
  {
    id: 'class-10',
    className: 'Class X',
    label: { en: 'Class X', te: '10వ తరగతి' },
    students: 119,
  },
];

// Dynamically calculated totals from actual class-wise records
export const totalStudents = classStrengths.reduce((sum, item) => sum + item.students, 0); // 480
export const totalGradeLevels = classStrengths.length; // 5 (VI to X)

export const studentStrengthNote = {
  en: 'Based on school enrollment records for Classes VI to X (total 480 students). Academic year and demographic splits are not assigned until officially confirmed.',
  te: 'VI నుండి X తరగతుల పాఠశాల నమోదు వివరాల ప్రకారం (మొత్తం 480 మంది విద్యార్థులు). విద్యా సంవత్సరం మరియు ఇతర వివరాలు అధికారిక నిర్ధారణ తర్వాత మాత్రమే చేర్చబడతాయి.',
};

export const academicSubjects: AcademicSubject[] = [
  {
    id: 'mathematics',
    title: { en: 'Mathematics', te: 'గణితం' },
    summary: {
      en: 'Core quantitative reasoning, algebra, geometry, and problem-solving across Classes VI to X.',
      te: 'VI నుండి X తరగతుల వరకు గణిత ఆలోచన, బీజగణితం మరియు జ్యామితి అభ్యాసం.',
    },
    details: {
      en: 'Supported by Mathematics School Assistants on the teaching faculty. Exact textbook editions and medium tracks remain subject to school confirmation.',
      te: 'గణిత స్కూల్ అసిస్టెంట్ల మార్గదర్శకత్వంలో బోధన. మాధ్యమం మరియు సిలబస్ వివరాలు పాఠశాల నిర్ధారణకు లోబడి ఉంటాయి.',
    },
    topics: [
      { en: 'Arithmetic & Number Systems', te: 'అంకగణితం & సంఖ్యా వ్యవస్థలు' },
      { en: 'Algebra & Coordinate Geometry', te: 'బీజగణితం & జ్యామితి' },
      { en: 'Mensuration & Data Handling', te: 'క్షేత్రమితి & డేటా విశ్లేషణ' },
    ],
    iconName: 'Calculator',
    status: 'subject-to-confirmation',
  },
  {
    id: 'physical-science',
    title: { en: 'Physical Science', te: 'భౌతిక శాస్త్రం' },
    summary: {
      en: 'Physics and chemistry concepts connecting classroom theory to everyday natural phenomena.',
      te: 'దైనందిన జీవితంతో అనుసంధానమైన భౌతిక మరియు రసాయన శాస్త్ర పాఠ్యాంశాలు.',
    },
    details: {
      en: 'Taught by Physical Science School Assistants covering matter, energy, optics, electricity, and chemical reactions.',
      te: 'భౌతిక శాస్త్ర స్కూల్ అసిస్టెంట్ల ద్వారా శక్తి, కాంతి, విద్యుత్ మరియు రసాయన శాస్త్ర అంశాల బోధన.',
    },
    topics: [
      { en: 'Force, Motion & Energy', te: 'బలం, చలనం & శక్తి' },
      { en: 'Light, Sound & Electricity', te: 'కాంతి, ధ్వని & విద్యుత్' },
      { en: 'Acids, Bases & Materials', te: 'ఆమ్లాలు, క్షారాలు & పదార్థాలు' },
    ],
    iconName: 'Atom',
    status: 'subject-to-confirmation',
  },
  {
    id: 'biological-science',
    title: { en: 'Biological Science', te: 'జీవ శాస్త్రం' },
    summary: {
      en: 'Life sciences, human health, botany, and environmental conservation.',
      te: 'జీవ శాస్త్రం, మానవ ఆరోగ్యం, వృక్షశాస్త్రం మరియు పర్యావరణ పరిరక్షణ.',
    },
    details: {
      en: 'Guided by Biological Science School Assistants, encouraging scientific observation of living systems and ecology.',
      te: 'జీవ శాస్త్ర స్కూల్ అసిస్టెంట్ల ద్వారా జీవ వ్యవస్థలు మరియు పర్యావరణ అవగాహన బోధన.',
    },
    topics: [
      { en: 'Cell Structure & Organisms', te: 'కణ నిర్మాణం & జీవులు' },
      { en: 'Nutrition, Health & Ecosystems', te: 'పోషణ, ఆరోగ్యం & పర్యావరణం' },
    ],
    iconName: 'Microscope',
    status: 'subject-to-confirmation',
  },
  {
    id: 'languages',
    title: { en: 'Languages (Telugu, English & Hindi)', te: 'భాషలు (తెలుగు, ఇంగ్లీష్ & హిందీ)' },
    summary: {
      en: 'Multilingual literacy, literature, grammar, and communication proficiency.',
      te: 'తెలుగు, ఇంగ్లీష్ మరియు హిందీ భాషలలో పఠనం, రచన మరియు సంభాషణ నైపుణ్యాలు.',
    },
    details: {
      en: 'Dedicated Telugu, English, and Hindi School Assistants (including deputation faculty) strengthen reading comprehension and expression.',
      te: 'తెలుగు, ఇంగ్లీష్ మరియు హిందీ ఉపాధ్యాయుల ద్వారా సమగ్ర భాషా వికాసం.',
    },
    topics: [
      { en: 'Telugu Language & Literature', te: 'తెలుగు భాష & సాహిత్యం' },
      { en: 'English Grammar & Communication', te: 'ఇంగ్లీష్ వ్యాకరణం & కమ్యూనికేషన్' },
      { en: 'Hindi Reading & Writing', te: 'హిందీ పఠనం & రచన' },
    ],
    iconName: 'BookOpenText',
    status: 'subject-to-confirmation',
  },
  {
    id: 'social-studies',
    title: { en: 'Social Studies', te: 'సాంఘిక శాస్త్రం' },
    summary: {
      en: 'History, geography, civics, and constitutional awareness for responsible citizenship.',
      te: 'చరిత్ర, భూగోళ శాస్త్రం, పౌరశాస్త్రం మరియు రాజ్యాంగ విలువల అవగాహన.',
    },
    details: {
      en: 'Taught by Social Studies School Assistants covering Indian heritage, democratic institutions, and regional geography.',
      te: 'సాంఘిక శాస్త్ర ఉపాధ్యాయుల ద్వారా చరిత్ర, భౌగోళికం మరియు పౌరశాస్త్ర బోధన.',
    },
    topics: [
      { en: 'History & Cultural Heritage', te: 'చరిత్ర & సాంస్కృతిక వారసత్వం' },
      { en: 'Geography & Civics', te: 'భూగోళ శాస్త్రం & పౌరశాస్త్రం' },
    ],
    iconName: 'Globe2',
    status: 'subject-to-confirmation',
  },
  {
    id: 'vocational-tech',
    title: { en: 'Vocational & Technology Education', te: 'వృత్తి & సాంకేతిక విద్య' },
    summary: {
      en: 'IT/ITES, Computer Education, Healthcare, Electronics, Canva Lab, and Robotics.',
      te: 'IT/ITES, కంప్యూటర్ విద్య, హెల్త్‌కేర్, ఎలక్ట్రానిక్స్, కాన్వా & రోబోటిక్స్.',
    },
    details: {
      en: 'Practical skill tracks delivered by vocational and special instructors to bridge classroom education with future careers.',
      te: 'వృత్తి విద్యా మరియు ప్రత్యేక శిక్షకుల ద్వారా ఆచరణాత్మక నైపుణ్య శిక్షణ.',
    },
    topics: [
      { en: 'IT/ITES & Computer Fundamentals', te: 'IT/ITES & కంప్యూటర్ ప్రాథమికాంశాలు' },
      { en: 'Electronics & Healthcare', te: 'ఎలక్ట్రానిక్స్ & హెల్త్‌కేర్' },
      { en: 'Canva Design & Robotics Lab', te: 'కాన్వా డిజైన్ & రోబోటిక్స్ ల్యాబ్' },
    ],
    iconName: 'Laptop',
    status: 'confirmed-highlight',
  },
];
