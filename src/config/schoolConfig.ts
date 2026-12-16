import type { BilingualText, StatItem } from '../types/school';

/**
 * CENTRAL SCHOOL CONFIGURATION FILE
 * -----------------------------------------------------------------------------
 * Students and school administrators can update all verified and unverified
 * school details from this single file without touching any UI components.
 *
 * Guidelines followed:
 * - Do NOT invent unverified history, establishment year, student numbers,
 *   faculty names, exam results, contact numbers, awards, or government affiliations.
 * - Set numeric values in `stats` to `null` until officially verified; the UI
 *   will automatically display "To be updated".
 */

export const schoolConfig = {
  identity: {
    name: 'A.V.N (V) M.C.H. School',
    shortName: 'Gujarathipeta, Srikakulam',
    tagline: {
      en: 'Educate. Empower. Excel.',
      te: 'విద్య. సాధికారత. శ్రేష్ఠత.',
    } satisfies BilingualText,
    schoolType: {
      en: 'Co-educational Government School',
      te: 'సహ-విద్య ప్రభుత్వ పాఠశాల',
    } satisfies BilingualText,
    specialHighlight: {
      en: 'Information Technology Vocational Education',
      te: 'ఇన్ఫర్మేషన్ టెక్నాలజీ వృత్తి విద్య',
    } satisfies BilingualText,
    exhibitionPurpose: {
      en: 'IT Vocational Student Innovation Portal',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థి ఆవిష్కరణ పోర్టల్',
    } satisfies BilingualText,
    heroBackgroundImageUrl: null as string | null, // Optional: add an authentic static school photo path (e.g. '/images/campus-authentic.webp') when available
    establishedYear: null as number | null, // Set verified year when confirmed
    affiliationNote: {
      en: 'Government affiliation and UDISE/school code details will be updated after official confirmation.',
      te: 'ప్రభుత్వ అనుబంధ వివరాలు మరియు పాఠశాల కోడ్ అధికారిక నిర్ధారణ తర్వాత నవీకరించబడతాయి.',
    } satisfies BilingualText,
  },

  location: {
    locality: 'Gujarathipeta',
    city: 'Srikakulam',
    state: 'Andhra Pradesh',
    country: 'India',
    postalCode: '532005',
    plusCode: '7VWP+FH4',
    landmark: {
      en: 'Near Jagannadha Temple',
      te: 'జగన్నాథ ఆలయం సమీపంలో',
    } satisfies BilingualText,
    fullAddress: {
      en: 'A.V.N (V) M.C.H. School, 7VWP+FH4, Gujarathipeta, Srikakulam, Andhra Pradesh – 532005, India',
      te: 'A.V.N (V) M.C.H. పాఠశాల, 7VWP+FH4, గుజరాతిపేట, శ్రీకాకుళం, ఆంధ్రప్రదేశ్ – 532005, భారతదేశం',
    } satisfies BilingualText,
    timings: {
      en: 'Monday to Saturday, 9:00 AM to 5:00 PM (subject to school confirmation)',
      te: 'సోమవారం నుండి శనివారం వరకు, ఉదయం 9:00 నుండి సాయంత్రం 5:00 వరకు (పాఠశాల నిర్ధారణకు లోబడి)',
    } satisfies BilingualText,
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=7VWP%2BFH4%2C+Gujarathipeta%2C+Srikakulam%2C+Andhra+Pradesh',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=7VWP%2BFH4,Gujarathipeta,Srikakulam,Andhra+Pradesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },

  contact: {
    // Keep null until verified phone/email are provided by the school office
    phone: null as string | null,
    email: null as string | null,
    officeHoursNote: {
      en: 'Verified phone number and official email will be published once confirmed by the school office.',
      te: 'ధృవీకరించబడిన ఫోన్ నంబర్ మరియు అధికారిక ఇమెయిల్ పాఠశాల కార్యాలయం నిర్ధారించిన తర్వాత ప్రచురించబడతాయి.',
    } satisfies BilingualText,
  },

  headmaster: {
    name: {
      en: 'Headmaster (Name to be updated)',
      te: 'ప్రధానోపాధ్యాయులు (పేరు నవీకరించబడుతుంది)',
    } satisfies BilingualText,
    designation: {
      en: 'Head of Institution — A.V.N (V) M.C.H. School',
      te: 'పాఠశాల ప్రధానోపాధ్యాయులు — A.V.N (V) M.C.H. పాఠశాల',
    } satisfies BilingualText,
    photoUrl: null as string | null, // Add '/images/headmaster.webp' when authentic photo & permission are available
    message: {
      en: 'Welcome to the digital portal of A.V.N (V) M.C.H. School, Gujarathipeta, Srikakulam. This platform highlights our commitment to equitable government education, foundational values, and practical Information Technology vocational learning that prepares our students for a rapidly evolving digital future. (Editable official welcome message — subject to Headmaster approval.)',
      te: 'శ్రీకాకుళం, గుజరాతిపేటలోని A.V.N (V) M.C.H. పాఠశాల డిజిటల్ పోర్టల్‌కు స్వాగతం. సమాన విద్యావకాశాలు, క్రమశిక్షణతో కూడిన విలువలు మరియు విద్యార్థులను డిజిటల్ భవిష్యత్తుకు సిద్ధం చేసే ఇన్ఫర్మేషన్ టెక్నాలజీ వృత్తి విద్యా నైపుణ్యాలను ఈ వేదిక ప్రతిబింబిస్తుంది. (ప్రధానోపాధ్యాయుల ఆమోదంతో సవరించదగిన స్వాగత సందేశం.)',
    } satisfies BilingualText,
    signaturePlaceholder: {
      en: 'Official Signature (To be updated with approval)',
      te: 'అధికారిక సంతకం (ఆమోదంతో నవీకరించబడుతుంది)',
    } satisfies BilingualText,
  },

  stats: [
    {
      id: 'students',
      label: { en: 'Total Students', te: 'మొత్తం విద్యార్థులు' },
      verifiedValue: null,
      note: { en: 'Awaiting official school record', te: 'అధికారిక పాఠశాల రికార్డు కోసం వేచి ఉంది' },
      iconName: 'Users',
    },
    {
      id: 'staff',
      label: { en: 'Teaching Staff', te: 'బోధనా సిబ్బంది' },
      verifiedValue: null,
      note: { en: 'Awaiting official school record', te: 'అధికారిక పాఠశాల రికార్డు కోసం వేచి ఉంది' },
      iconName: 'GraduationCap',
    },
    {
      id: 'classrooms',
      label: { en: 'Classrooms', te: 'తరగతి గదులు' },
      verifiedValue: null,
      note: { en: 'Awaiting official campus count', te: 'అధికారిక గదుల సంఖ్య కోసం వేచి ఉంది' },
      iconName: 'Building2',
    },
    {
      id: 'projects',
      label: { en: 'Student Projects', te: 'విద్యార్థి ప్రాజెక్టులు' },
      verifiedValue: 6, // 1 completed exhibition portal + 5 proposed/demonstration concepts showcased here
      suffix: '',
      note: { en: '1 Completed + 5 Proposed Concepts', te: '1 పూర్తయిన + 5 ప్రతిపాదిత ప్రాజెక్టులు' },
      iconName: 'Code2',
    },
    {
      id: 'achievements',
      label: { en: 'Achievements', te: 'విజయాలు' },
      verifiedValue: null,
      note: { en: 'Awaiting verified school records', te: 'ధృవీకరించబడిన విజయాల కోసం వేచి ఉంది' },
      iconName: 'Trophy',
    },
    {
      id: 'service',
      label: { en: 'Years of Educational Service', te: 'విద్యా సేవా సంవత్సరాలు' },
      verifiedValue: null,
      note: { en: 'Establishment year to be verified', te: 'స్థాపన సంవత్సరం ధృవీకరించాల్సి ఉంది' },
      iconName: 'CalendarCheck',
    },
  ] satisfies StatItem[],

  credits: {
    projectCreditLine1: {
      en: 'Designed and Developed as an IT Vocational Student Project.',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్‌గా రూపొందించబడింది మరియు అభివృద్ధి చేయబడింది.',
    } satisfies BilingualText,
    projectCreditLine2: {
      en: 'District-Level Student Innovation Exhibition – Srikakulam.',
      te: 'జిల్లా స్థాయి విద్యార్థి ఆవిష్కరణ ప్రదర్శన – శ్రీకాకుళం.',
    } satisfies BilingualText,
    studentTeam: {
      en: 'IT Vocational Student Team (Names editable with student & school permission)',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థుల బృందం (అనుమతితో పేర్లు సవరించవచ్చు)',
    } satisfies BilingualText,
    mentorTeacher: {
      en: 'IT Vocational Mentor / Instructor (Name editable with permission)',
      te: 'ఐటీ వృత్తి విద్యా మార్గదర్శక ఉపాధ్యాయులు (అనుమతితో పేరు సవరించవచ్చు)',
    } satisfies BilingualText,
  },
};
