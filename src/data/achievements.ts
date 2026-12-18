import type { AchievementCategoryInfo, AchievementRecord } from '../types/school';

/**
 * ACHIEVEMENTS DATA
 * -----------------------------------------------------------------------------
 * Maintain strict authenticity: do NOT invent awards or competition results.
 * Add verified achievements to `verifiedAchievements` once confirmed by school.
 */

export const achievementCategories: AchievementCategoryInfo[] = [
  {
    id: 'academic',
    category: { en: 'Academic Achievements', te: 'విద్యా విజయాలు' },
    description: {
      en: 'Board results, subject toppers, and merit scholarships verified by school records.',
      te: 'పాఠశాల అధికారిక రికార్డుల ఆధారిత పరీక్షా ఫలితాలు మరియు ప్రతిభా పురస్కారాలు.',
    },
    iconName: 'BookOpen',
  },
  {
    id: 'sports',
    category: { en: 'Sports Achievements', te: 'క్రీడా విజయాలు' },
    description: {
      en: 'Mandal, district, and state-level athletics and team sports milestones.',
      te: 'మండల, జిల్లా మరియు రాష్ట్ర స్థాయి క్రీడా విజయాలు.',
    },
    iconName: 'Medal',
  },
  {
    id: 'cultural',
    category: { en: 'Cultural Achievements', te: 'సాంస్కృతిక విజయాలు' },
    description: {
      en: 'Literary, arts, drawing, craft, and cultural recognition.',
      te: 'సాహిత్య, కళా, చిత్రలేఖనం మరియు సాంస్కృతిక పురస్కారాలు.',
    },
    iconName: 'Sparkles',
  },
  {
    id: 'competitions',
    category: { en: 'Student Competitions', te: 'విద్యార్థి పోటీలు' },
    description: {
      en: 'Science fairs, quiz competitions, and talent search honours.',
      te: 'సైన్స్ ఫెయిర్, క్విజ్ మరియు ప్రతిభా పోటీలు.',
    },
    iconName: 'Trophy',
  },
  {
    id: 'vocational-tech',
    category: { en: 'Technology & Vocational Projects', te: 'సాంకేతిక & వృత్తి విద్యా ప్రాజెక్టులు' },
    description: {
      en: 'IT/ITES, Robotics, Canva Lab, Healthcare, and Electronics project milestones.',
      te: 'IT/ITES, రోబోటిక్స్, కాన్వా, హెల్త్‌కేర్ మరియు ఎలక్ట్రానిక్స్ ప్రాజెక్టులు.',
    },
    iconName: 'Cpu',
  },
  {
    id: 'exhibitions',
    category: { en: 'District-Level Exhibitions', te: 'జిల్లా స్థాయి ప్రదర్శనలు' },
    description: {
      en: 'Official recognitions from district-level vocational and innovation exhibitions.',
      te: 'జిల్లా స్థాయి వృత్తి విద్యా మరియు ఆవిష్కరణ ప్రదర్శన గుర్తింపులు.',
    },
    iconName: 'Award',
  },
];

// Keep empty until verified achievement records are supplied by the school
export const verifiedAchievements: AchievementRecord[] = [];
