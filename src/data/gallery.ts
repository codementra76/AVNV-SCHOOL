import type { GalleryCategory, GalleryItem } from '../types/school';
import { assetUrl } from '../utils/assets';

/**
 * AUTHENTIC PHOTO GALLERY DATA (19 Original School Photographs)
 * -----------------------------------------------------------------------------
 * All 19 images are genuine photographs of A.V.N (V) Municipal Corporation
 * High School, Gujarathipeta, Srikakulam, stored locally as optimized WebP assets.
 * Categories without authentic photographs yet display "Photos will be updated soon."
 */

export const galleryCategories: GalleryCategory[] = [
  'All',
  'School Campus',
  'Classrooms',
  'Faculty',
  'Computer Laboratory',
  'Robotics Laboratory',
  'Canva Laboratory',
  'Electronics Laboratory',
  'Healthcare Laboratory',
  'Vocational Education',
  'Skill Competitions',
  'Student Activities',
  'Sports',
  'Cultural Events',
  'School Celebrations',
];

export const galleryItems: GalleryItem[] = [
  // 1. Main School Building (Always First)
  {
    id: 'photo-01-main-building',
    title: {
      en: 'A.V.N (V) Municipal Corporation High School — Main Building',
      te: 'A.V.N (V) నగరపాలక ఉన్నత పాఠశాల — ప్రధాన భవనం',
    },
    caption: {
      en: 'Main academic building facade featuring PM SHRI branding, Telugu signboard, assembly stage, and memorial statue at Gujarathipeta, Srikakulam.',
      te: 'గుజరాతిపేట, శ్రీకాకుళంలోని ప్రధాన పాఠశాల భవనం, PM SHRI బోర్డు, అసెంబ్లీ వేదిక మరియు విగ్రహం.',
    },
    categories: ['School Campus'],
    image: assetUrl('images/gallery/01-main-school-building.webp'),
    isAuthentic: true,
  },
  // 2. Memorial Statue
  {
    id: 'photo-02-memorial-statue',
    title: {
      en: 'Founder Memorial Statue on Campus',
      te: 'పాఠశాల ప్రాంగణంలో స్మారక విగ్రహం',
    },
    caption: {
      en: 'Memorial statue of Sri Andhavarapu Varahanarasimham (Varam) located in front of the main academic block.',
      te: 'పాఠశాల ప్రధాన భవనం ముందు ఉన్న శ్రీ అంధవరపు వరహానరసింహం (వరం) గారి స్మారక విగ్రహం.',
    },
    categories: ['School Campus'],
    image: assetUrl('images/gallery/02-memorial-statue.webp'),
    isAuthentic: true,
  },
  // 3. School Courtyard & Academic Blocks
  {
    id: 'photo-03-courtyard',
    title: {
      en: 'School Courtyard & Multi-Storey Academic Blocks',
      te: 'పాఠశాల ప్రాంగణం & తరగతి గదుల భవనాలు',
    },
    caption: {
      en: 'Open campus courtyard connecting the main classroom building, accessibility ramps, library, and dining hall.',
      te: 'ప్రధాన తరగతి గదుల భవనం, గ్రంథాలయం మరియు భోజన శాలను అనుసంధానించే విశాలమైన ప్రాంగణం.',
    },
    categories: ['School Campus'],
    image: assetUrl('images/gallery/03-school-courtyard.webp'),
    isAuthentic: true,
  },
  // 4. Green Campus & Bicycle Parking
  {
    id: 'photo-04-green-campus-bicycles',
    title: {
      en: 'Green Campus, Playground & Student Bicycle Parking',
      te: 'పచ్చని ప్రాంగణం, ఆటస్థలం & విద్యార్థుల సైకిల్ పార్కింగ్',
    },
    caption: {
      en: 'Tree-lined campus walkway, organized student bicycle parking, kitchen garden, and open playground.',
      te: 'చెట్ల నీడలో ఉన్న నడకదారి, విద్యార్థుల సైకిల్ పార్కింగ్, కిచెన్ గార్డెన్ మరియు క్రీడా మైదానం.',
    },
    categories: ['School Campus'],
    image: assetUrl('images/gallery/04-green-campus-bicycle-parking.webp'),
    isAuthentic: true,
  },
  // 5. School Infrastructure
  {
    id: 'photo-05-infrastructure',
    title: {
      en: 'Campus Entrance, Shaded Trees & School Infrastructure',
      te: 'పాఠశాల మౌలిక వసతులు & ప్రవేశ ప్రాంగణం',
    },
    caption: {
      en: 'Shaded campus corridor, drinking water taps, and academic wing supporting daily student life.',
      te: 'చెట్ల నీడలో ఉన్న పాఠశాల ప్రవేశ మార్గం, తాగునీటి వసతి మరియు తరగతి భవనం.',
    },
    categories: ['School Campus'],
    image: assetUrl('images/gallery/05-school-infrastructure.webp'),
    isAuthentic: true,
  },
  // 6. Digital Computer Laboratory
  {
    id: 'photo-06-computer-lab',
    title: {
      en: 'Digital Computer Laboratory',
      te: 'డిజిటల్ కంప్యూటర్ ల్యాబొరేటరీ',
    },
    caption: {
      en: 'School computer laboratory equipped with desktop workstations, overhead projector, and student-made technology charts.',
      te: 'డెస్క్‌టాప్ కంప్యూటర్లు, ప్రొజెక్టర్ మరియు విద్యా చార్టులతో కూడిన పాఠశాల కంప్యూటర్ ల్యాబ్.',
    },
    categories: ['Computer Laboratory', 'Vocational Education'],
    image: assetUrl('images/gallery/06-digital-computer-lab.webp'),
    isAuthentic: true,
  },
  // 7. Computer Hardware Models
  {
    id: 'photo-07-computer-hardware',
    title: {
      en: 'Student-Built Computer Hardware Models',
      te: 'విద్యార్థులు నిర్మించిన కంప్యూటర్ హార్డ్‌వేర్ నమూనాలు',
    },
    caption: {
      en: 'Students showcasing handcrafted desktop monitor, keyboard, mouse, speaker, and printer hardware models.',
      te: 'మానిటర్, కీబోర్డ్, మౌస్, స్పీకర్లు మరియు ప్రింటర్ హార్డ్‌వేర్ నమూనాలను ప్రదర్శిస్తున్న విద్యార్థులు.',
    },
    categories: ['Computer Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/07-computer-hardware-models.webp'),
    isAuthentic: true,
  },
  // 8. Computer Networking Project
  {
    id: 'photo-08-networking-project',
    title: {
      en: 'Computer Networking & Transmission Model',
      te: 'కంప్యూటర్ నెట్‌వర్కింగ్ ప్రాజెక్ట్ నమూనా',
    },
    caption: {
      en: 'Students presenting a physical model demonstrating computer networking architecture and communication towers.',
      te: 'కంప్యూటర్ నెట్‌వర్కింగ్ మరియు కమ్యూనికేషన్ టవర్ల నమూనాను ప్రదర్శిస్తున్న విద్యార్థులు.',
    },
    categories: ['Computer Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/08-computer-networking-project.webp'),
    isAuthentic: true,
  },
  // 9. Social Networking & Cyber Safety Model
  {
    id: 'photo-09-cyber-safety',
    title: {
      en: 'Social Networking & Cyber Safety Project',
      te: 'సోషల్ నెట్‌వర్కింగ్ & సైబర్ భద్రతా నమూనా',
    },
    caption: {
      en: 'Student project illustrating responsible social networking, password protection, and online safety Do’s & Don’ts.',
      te: 'సైబర్ భద్రత, పాస్‌వర్డ్ రక్షణ మరియు సురక్షిత ఇంటర్నెట్ అలవాట్లను వివరించే విద్యార్థి నమూనా.',
    },
    categories: ['Computer Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/09-social-networking-cyber-safety.webp'),
    isAuthentic: true,
  },
  // 10. Student Robot Model Demonstration
  {
    id: 'photo-10-robot-demo',
    title: {
      en: 'Student Robot Model Demonstration',
      te: 'విద్యార్థి రోబోట్ నమూనా ప్రదర్శన',
    },
    caption: {
      en: 'Student presenting a creative serving robot model to faculty members during the school exhibition.',
      te: 'పాఠశాల ప్రదర్శనలో ఉపాధ్యాయులకు రోబోట్ నమూనాను వివరిస్తున్న విద్యార్థిని.',
    },
    categories: ['Robotics Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/10-robot-model-demonstration.webp'),
    isAuthentic: true,
  },
  // 11. Electronics Laboratory Equipment
  {
    id: 'photo-11-electronics-lab',
    title: {
      en: 'Vocational Electronics Laboratory & Equipment',
      te: 'వృత్తి విద్యా ఎలక్ట్రానిక్స్ ల్యాబ్ & పరికరాలు',
    },
    caption: {
      en: 'Electronics vocational lab featuring tools, safety helmet and gloves, motors, renewable energy model, and circuit diagrams.',
      te: 'పనిముట్లు, భద్రతా పరికరాలు, మోటార్లు మరియు సర్క్యూట్ చార్టులతో ఎలక్ట్రానిక్స్ ల్యాబ్.',
    },
    categories: ['Electronics Laboratory', 'Vocational Education'],
    image: assetUrl('images/gallery/11-electronics-laboratory.webp'),
    isAuthentic: true,
  },
  // 12. Electrical Circuit Practical Activity
  {
    id: 'photo-12-circuit-practical',
    title: {
      en: 'Hands-On Electrical Circuit Practical Activity',
      te: 'విద్యుత్ సర్క్యూట్ ఆచరణాత్మక అభ్యాసం',
    },
    caption: {
      en: 'Students collaborating to assemble and test electrical wiring and solar-powered circuit connections.',
      te: 'విద్యుత్ వైర్లు మరియు సోలార్ సర్క్యూట్‌లను కలిసి పరీక్షిస్తున్న విద్యార్థుల బృందం.',
    },
    categories: ['Electronics Laboratory', 'Vocational Education', 'Student Activities'],
    image: assetUrl('images/gallery/12-electrical-circuit-practical.webp'),
    isAuthentic: true,
  },
  // 13. Electrical Wiring & Buzzer Wire Game Project
  {
    id: 'photo-13-wiring-buzzer-project',
    title: {
      en: 'Electric Wiring, Energy Transmission & Buzzer Wire Game',
      te: 'ఎలక్ట్రిక్ వైరింగ్ & బజర్ వైర్ గేమ్ ప్రాజెక్ట్',
    },
    caption: {
      en: 'Students demonstrating open-house electric wiring, energy transmission, and a buzzer wire game to teachers.',
      te: 'ఉపాధ్యాయులకు ఎలక్ట్రిక్ వైరింగ్ మరియు బజర్ వైర్ గేమ్ ప్రాజెక్ట్‌ను ప్రదర్శిస్తున్న విద్యార్థులు.',
    },
    categories: ['Electronics Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/13-electrical-wiring-buzzer-project.webp'),
    isAuthentic: true,
  },
  // 14. Renewable Energy & Solar House Model
  {
    id: 'photo-14-renewable-energy-solar',
    title: {
      en: 'Renewable Energy & Solar Power Transmission Model',
      te: 'పునరుత్పాదక శక్తి & సోలార్ విద్యుత్ నమూనా',
    },
    caption: {
      en: 'Student team explaining solar and wind energy transmission models at the Vocational Education Skill Competition.',
      te: 'నైపుణ్య పోటీలో సౌర మరియు పవన విద్యుత్ నమూనాను వివరిస్తున్న విద్యార్థుల బృందం.',
    },
    categories: ['Electronics Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/14-renewable-energy-solar-model.webp'),
    isAuthentic: true,
  },
  // 15. Renewable Energy & Earthquake Alarm Demonstration
  {
    id: 'photo-15-earthquake-alarm',
    title: {
      en: 'Clean Energy & Earthquake Alarm Project Presentation',
      te: 'పునరుత్పాదక శక్తి & భూకంప హెచ్చరిక నమూనా ప్రదర్శన',
    },
    caption: {
      en: 'Students presenting wind energy and earthquake alarm working models to a visiting faculty reviewer.',
      te: 'సందర్శక ఉపాధ్యాయుడికి భూకంప హెచ్చరిక మరియు శక్తి నమూనాలను వివరిస్తున్న విద్యార్థులు.',
    },
    categories: ['Electronics Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/15-renewable-energy-earthquake-alarm.webp'),
    isAuthentic: true,
  },
  // 16. Healthcare Laboratory Facilities
  {
    id: 'photo-16-healthcare-lab',
    title: {
      en: 'Vocational Health Care Laboratory Facilities',
      te: 'వృత్తి విద్యా హెల్త్‌కేర్ ల్యాబొరేటరీ వసతులు',
    },
    caption: {
      en: 'Dedicated Health Care Lab equipped with clinical practice bed, spine board, vital signs charts, and biomedical waste bins.',
      te: 'క్లినికల్ ప్రాక్టీస్ బెడ్, వైటల్ సైన్స్ మరియు బయో-మెడికల్ వ్యర్థాల నిర్వహణ చార్టులతో హెల్త్‌కేర్ ల్యాబ్.',
    },
    categories: ['Healthcare Laboratory', 'Vocational Education'],
    image: assetUrl('images/gallery/16-healthcare-laboratory.webp'),
    isAuthentic: true,
  },
  // 17. Healthcare Skill Competition Models
  {
    id: 'photo-17-healthcare-competition',
    title: {
      en: 'Healthcare Skill Competition & Anatomy Exhibits',
      te: 'హెల్త్‌కేర్ నైపుణ్య పోటీ & మానవ శరీర నమూనాలు',
    },
    caption: {
      en: 'Instructor and students presenting Neuron, Respiratory System, Circulatory System, and First Aid projects at the Skill Competition.',
      te: 'నైపుణ్య పోటీలో న్యూరాన్, శ్వాసకోశ, రక్త ప్రసరణ మరియు ప్రథమ చికిత్స నమూనాలతో విద్యార్థులు.',
    },
    categories: ['Healthcare Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/17-healthcare-skill-competition.webp'),
    isAuthentic: true,
  },
  // 18. Respiratory System & Neuron Models
  {
    id: 'photo-18-respiratory-neuron',
    title: {
      en: 'Respiratory System & Neuron Model Demonstration',
      te: 'శ్వాసకోశ వ్యవస్థ & న్యూరాన్ నమూనా ప్రదర్శన',
    },
    caption: {
      en: 'Students explaining the human respiratory system and neuron structure models to a faculty mentor.',
      te: 'ఉపాధ్యాయుడికి మానవ శ్వాసకోశ వ్యవస్థ మరియు న్యూరాన్ నమూనాలను వివరిస్తున్న విద్యార్థులు.',
    },
    categories: ['Healthcare Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/18-respiratory-neuron-models.webp'),
    isAuthentic: true,
  },
  // 19. Circulatory System Demonstration
  {
    id: 'photo-19-circulatory-demo',
    title: {
      en: 'Circulatory System & First Aid Project Demonstration',
      te: 'రక్త ప్రసరణ వ్యవస్థ & ప్రథమ చికిత్స ప్రాజెక్ట్ ప్రదర్శన',
    },
    caption: {
      en: 'Student team demonstrating oxygenated and deoxygenated blood circulation to a visiting teacher.',
      te: 'సందర్శక ఉపాధ్యాయురాలికి రక్త ప్రసరణ వ్యవస్థ నమూనాను వివరిస్తున్న విద్యార్థుల బృందం.',
    },
    categories: ['Healthcare Laboratory', 'Vocational Education', 'Skill Competitions', 'Student Activities'],
    image: assetUrl('images/gallery/19-circulatory-system-demonstration.webp'),
    isAuthentic: true,
  },
];
