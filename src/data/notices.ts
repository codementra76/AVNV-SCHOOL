import type { NoticeItem } from '../types/school';

/**
 * VERIFIED DIGITAL NOTICE BOARD DATA
 * -----------------------------------------------------------------------------
 * Display only verified notices. Do NOT fabricate exam schedules or holidays.
 * School administrators can append verified circulars and announcements here.
 */

export const noticesList: NoticeItem[] = [
  {
    id: 'notice-portal-launch',
    title: {
      en: 'A.V.N (V) M.C.H. School Digital Information Directory Updated',
      te: 'A.V.N (V) M.C.H. పాఠశాల డిజిటల్ సమాచార డైరెక్టరీ నవీకరణ',
    },
    category: 'Announcements',
    date: '2026-12-18',
    verified: true,
    summary: {
      en: 'Verified school information (DISE: 28111990656), Class VI–X student strength (480 total), and 31 listed staff directory entries transcribed from the school information board are now accessible online.',
      te: 'పాఠశాల సమాచార బోర్డు నుండి నమోదు చేసిన వివరాలు (DISE: 28111990656), VI–X తరగతుల విద్యార్థుల సంఖ్య (480) మరియు 31 మంది సిబ్బంది జాబితా పోర్టల్‌లో అందుబాటులో ఉన్నాయి.',
    },
    circularContent: {
      en: 'SCHOOL INFORMATION SUMMARY\nInstitution: A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta)\nDISE Code: 28111990656\nHeadmaster: Sri A.V. Murali Krishna\nClasses: VI to X (Total Students: 480)\nListed Staff Members: 31\nAddress: 7VWP+FH4, Near Jagannadha Temple, Gujarathipeta, Srikakulam, AP – 532005\nNote: Staff spellings/abbreviations and PM SHRI confirmation remain subject to school administrator review.',
      te: 'పాఠశాల సమాచార సారాంశం\nపాఠశాల: A.V.N (V) M.C.H. పాఠశాల (AVNMHS గుజరాతిపేట)\nDISE కోడ్: 28111990656\nప్రధానోపాధ్యాయులు: శ్రీ A.V. మురళీ కృష్ణ\nతరగతులు: VI నుండి X (మొత్తం విద్యార్థులు: 480)\nసిబ్బంది: 31 మంది',
    },
  },
  {
    id: 'notice-avn-digital-campus',
    title: {
      en: 'IT Vocational Student Project — AVN Digital Campus Portal',
      te: 'ఐటీ వృత్తి విద్యా విద్యార్థి ప్రాజెక్ట్ — AVN డిజిటల్ క్యాంపస్ పోర్టల్',
    },
    category: 'Student Projects',
    date: '2026-12-18',
    verified: true,
    summary: {
      en: 'Explore the AVN Digital Campus IT Vocational Student Project on the Student Projects page, designed to organize verified school academics, faculty, and campus resources.',
      te: 'పాఠశాల విద్య, ఉపాధ్యాయులు మరియు క్యాంపస్ సమాచారాన్ని అందించే AVN డిజిటల్ క్యాంపస్ విద్యార్థి ప్రాజెక్ట్ వివరాలను చూడండి.',
    },
  },
];
