import type { BilingualText } from '../types/school';

/**
 * CENTRAL SCHOOL IDENTITY & CONFIGURATION
 * -----------------------------------------------------------------------------
 * Actual verified school details for A.V.N (V) M.C.H. School, Gujarathipeta.
 * Do NOT fabricate establishment year, exam results, phone numbers, or emails.
 */

export const schoolInfo = {
  name: 'A.V.N (V) M.C.H. School',
  alternativeName: 'AVNMHS Gujarathipeta',
  tagline: {
    en: 'Educate. Empower. Excel.',
    te: 'విద్య. సాధికారత. శ్రేష్ఠత.',
  } satisfies BilingualText,
  schoolType: {
    en: 'Co-educational Government School',
    te: 'సహ-విద్య ప్రభుత్వ పాఠశాల',
  } satisfies BilingualText,
  diseCode: '28111990656',
  classesOffered: 'VI to X',
  pmShri: {
    displayedOnBoard: true,
    label: 'PM SHRI',
    logoApproved: false, // Flip to true only after confirming approved PM SHRI logo asset usage
    logoUrl: null as string | null,
    note: {
      en: 'PM SHRI branding is displayed on the school information board (official logo & detailed status subject to school confirmation).',
      te: 'పాఠశాల సమాచార బోర్డుపై PM SHRI గుర్తింపు ప్రదర్శించబడింది (అధికారిక లోగో మరియు వివరాలు పాఠశాల నిర్ధారణకు లోబడి ఉంటాయి).',
    } satisfies BilingualText,
  },
  location: {
    locality: 'Gujarathipeta',
    city: 'Srikakulam',
    state: 'Andhra Pradesh',
    country: 'India',
    pinCode: '532005',
    plusCode: '7VWP+FH4',
    landmark: {
      en: 'Near Jagannadha Temple',
      te: 'జగన్నాథ ఆలయం సమీపంలో',
    } satisfies BilingualText,
    shortLocation: {
      en: 'Gujarathipeta, Srikakulam, Andhra Pradesh',
      te: 'గుజరాతిపేట, శ్రీకాకుళం, ఆంధ్రప్రదేశ్',
    } satisfies BilingualText,
    fullAddress: {
      en: 'A.V.N (V) M.C.H. School, 7VWP+FH4, Gujarathipeta, Srikakulam, Andhra Pradesh – 532005, India',
      te: 'A.V.N (V) M.C.H. పాఠశాల, 7VWP+FH4, గుజరాతిపేట, శ్రీకాకుళం, ఆంధ్రప్రదేశ్ – 532005, భారతదేశం',
    } satisfies BilingualText,
    googleMapsLink:
      'https://www.google.com/maps/search/?api=1&query=7VWP%2BFH4%2C+Gujarathipeta%2C+Srikakulam%2C+Andhra+Pradesh',
    googleMapsEmbedUrl:
      'https://maps.google.com/maps?q=7VWP%2BFH4,Gujarathipeta,Srikakulam,Andhra+Pradesh&t=&z=16&ie=UTF8&iwloc=&output=embed',
  },
  contact: {
    phone: null as string | null,
    email: null as string | null,
    timings: null as BilingualText | null,
    verificationNote: {
      en: 'Verified phone number, official email address, and official school timings will be displayed once confirmed by the school office.',
      te: 'ధృవీకరించబడిన ఫోన్ నంబర్, అధికారిక ఇమెయిల్ మరియు పాఠశాల వేళలు కార్యాలయం నిర్ధారించిన తర్వాత ప్రచురించబడతాయి.',
    } satisfies BilingualText,
  },
  headmaster: {
    name: 'Sri A.V. Murali Krishna',
    designation: {
      en: 'Headmaster',
      te: 'ప్రధానోపాధ్యాయులు',
    } satisfies BilingualText,
    photoUrl: null as string | null, // Add authentic photo path when provided by the school
  },
  heroBackgroundImageUrl: null as string | null, // Optional single static authentic campus photo
  establishedYear: null as number | null,
  facilitiesList: [
    {
      name: { en: 'Classrooms (Classes VI to X)', te: 'తరగతి గదులు (VI నుండి X వరకు)' },
      status: { en: 'Core Academic Rooms', te: 'ప్రధాన విద్యా గదులు' },
    },
    {
      name: { en: 'Computer & IT/ITES Vocational Lab', te: 'కంప్యూటర్ & IT/ITES వృత్తి విద్యా ల్యాబ్' },
      status: { en: 'Vocational Education Stream', te: 'వృత్తి విద్యా విభాగం' },
    },
    {
      name: { en: 'Canva & Robotics Learning Spaces', te: 'కాన్వా & రోబోటిక్స్ ల్యాబ్' },
      status: { en: 'Special Instructor Support', te: 'ప్రత్యేక శిక్షకుల మార్గదర్శకత్వం' },
    },
    {
      name: { en: 'Healthcare & Electronics Vocational Labs', te: 'హెల్త్‌కేర్ & ఎలక్ట్రానిక్స్ ల్యాబ్‌లు' },
      status: { en: 'Vocational Education Stream', te: 'వృత్తి విద్యా విభాగం' },
    },
    {
      name: { en: 'Physical Education & Campus Grounds', te: 'వ్యాయామ విద్య & క్రీడా మైదానం' },
      status: { en: 'Subject to detailed confirmation', te: 'వివరాలు పాఠశాల నిర్ధారణకు లోబడి' },
    },
  ],
};
