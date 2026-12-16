import type { Language } from '../types/school';

export const translations = {
  en: {
    nav: {
      home: 'Home',
      about: 'About Us',
      academics: 'Academics',
      itVocational: 'IT Vocational',
      faculty: 'Faculty',
      projects: 'Student Projects',
      achievements: 'Achievements',
      gallery: 'Gallery',
      contact: 'Contact Us',
      notices: 'Notice Board',
      presentation: 'Project Presentation',
      skipIntro: 'Skip Intro',
    },
    hero: {
      welcomeLabel: 'Welcome to A.V.N (V) M.C.H. School',
      headingLine1: 'Empowering Young Minds.',
      headingLine2: 'Building a Brighter Tomorrow.',
      subheading:
        'Located in Gujarathipeta, Srikakulam, our school is committed to quality education, digital literacy, strong values and the holistic development of every student.',
      ctaExplore: 'Explore Our School',
      ctaInnovations: 'Discover Student Innovations',
      locationIndicator: 'Gujarathipeta, Srikakulam, Andhra Pradesh',
      repLabel: 'Representative Campus Visual — Replace with Authentic School Photo',
    },
    announcements: {
      label: 'School Notices',
      demoTag: 'Demonstration Content — Editable in Config',
      pause: 'Pause Ticker',
      resume: 'Resume Ticker',
    },
    about: {
      eyebrow: 'About Our School',
      title: 'Rooted in Government Education, Guided Towards the Digital Future',
      intro:
        'A.V.N (V) M.C.H. School (AVNMHS Gujarathipeta), located near Jagannadha Temple in Gujarathipeta, Srikakulam, Andhra Pradesh, serves as a co-educational government institution committed to accessible, inclusive learning.',
      visionTitle: 'Our Vision',
      visionText:
        'To nurture confident, disciplined, and curious young learners from every background by uniting foundational academic strength with practical digital and vocational skills.',
      missionTitle: 'Our Mission',
      missionText:
        'To deliver equitable government school education, foster ethical values and community spirit, and empower students through hands-on Information Technology vocational training.',
      pillars: [
        {
          title: 'Equal Learning Opportunities',
          desc: 'Strengthening public education in Gujarathipeta so every student has dignified access to knowledge and technology.',
        },
        {
          title: 'Academic Excellence',
          desc: 'Structured focus on mathematics, sciences, languages, and social studies for strong foundational understanding.',
        },
        {
          title: 'Discipline & Values',
          desc: 'Cultivating responsibility, respect, civic awareness, and cultural pride in daily school life.',
        },
        {
          title: 'Digital Literacy & Holistic Growth',
          desc: 'Bridging classroom concepts with IT vocational practice, creativity, sports, and teamwork.',
        },
      ],
      historyNote:
        'Note: Verified school history and establishment year are intentionally left editable in schoolConfig.ts until officially confirmed.',
    },
    stats: {
      eyebrow: 'School at a Glance',
      title: 'Verified Overview & Transparent Records',
      subtitle:
        'Authentic metrics appear with animated counters once verified by the school office; unverified figures transparently display "To be updated".',
      toBeUpdated: 'To be updated',
    },
    headmaster: {
      eyebrow: 'Leadership & Guidance',
      title: "Headmaster's Message",
      photoPlaceholder: 'Headmaster Photograph Placeholder (To be updated with permission)',
      editableBadge: 'Editable Welcome Message',
    },
    academics: {
      eyebrow: 'Academic Programs',
      title: 'Structured Curriculum & Foundational Learning',
      subtitle:
        'Explore our core subject areas. Class offerings, syllabus tracks, and medium of instruction remain configurable and subject to official school confirmation.',
      subjectToConfirm: 'Subject to school confirmation',
      expandMore: 'View Topics & Details',
      collapse: 'Hide Details',
      mediumLabel: 'Medium / Notes:',
    },
    itVocational: {
      eyebrow: 'Flagship Initiative • IT Vocational Education',
      title: 'From Classrooms to Careers — Empowering Students Through Technology.',
      subtitle:
        'Preparing government school students with practical digital literacy, modern web engineering, hardware fundamentals, and responsible AI awareness.',
      topicsTitle: 'Proposed Vocational Learning Topics',
      topicsNote: 'Subject to actual approved curriculum and timetable',
      roadmapTitle: 'Student Skill Progression Roadmap',
      roadmapSubtitle: 'Step-by-step journey from foundational computer literacy to real-world community projects',
      teacherTitle: 'IT Vocational Instructor Profile',
      teacherBadge: 'Editable Profile Placeholder',
    },
    projects: {
      eyebrow: 'Student Innovation & Project Showcase',
      title: 'Building Practical Solutions for Real School Needs',
      subtitle:
        'Showcasing completed student work alongside proposed and demonstration innovation concepts prepared for the District-Level Exhibition.',
      viewProject: 'View Project',
      liveDemo: 'Live Demo',
      problemLabel: 'Problem Addressed',
      solutionLabel: 'Proposed Solution',
      techLabel: 'Technologies Used',
      teamLabel: 'Project Team',
      closeModal: 'Close Details',
      statusCompleted: 'Completed',
      statusProposed: 'Proposed / Demonstration',
    },
    faculty: {
      eyebrow: 'Dedicated Educators',
      title: 'Faculty & Mentors',
      subtitle:
        'Faculty profiles use editable placeholders until authentic teacher names, photographs, qualifications, and publication permissions are provided by the school.',
      placeholderTag: 'Editable Placeholder',
    },
    facilities: {
      eyebrow: 'Campus Infrastructure',
      title: 'School Facilities',
      subtitle:
        'Infrastructure cards reflect verified highlights and configurable facility entries subject to official school confirmation.',
      confirmedHighlight: 'Key Program Highlight',
      pendingConfirm: 'Subject to school confirmation',
    },
    achievements: {
      eyebrow: 'Milestones & Activities',
      title: 'Achievements & School Events',
      subtitle:
        'Dedicated timeline covering academic, sports, cultural, and vocational milestones. Official awards and results will be added only from verified school records.',
    },
    gallery: {
      eyebrow: 'Visual Showcase',
      title: 'Interactive Photo Gallery',
      subtitle:
        'All visuals shown below are clearly marked temporary representative illustrations until authentic photographs of A.V.N (V) M.C.H. School are uploaded.',
      repNotice: 'Representative Visual — Replace with Authentic School Photograph',
      prev: 'Previous',
      next: 'Next',
      close: 'Close',
    },
    tour: {
      eyebrow: 'Explore the Campus',
      title: 'Guided Photographic School Tour',
      subtitle:
        'Step through key spaces of the campus with smooth photographic transitions. Designed to upgrade seamlessly to 360° panoramic imagery when authentic equirectangular photos are supplied.',
      modeNote: 'Guided Photographic Tour (360° Panorama activates when authentic panoramic photos are provided)',
      highlightsLabel: 'Location Highlights',
    },
    notices: {
      eyebrow: 'Digital Notice Board',
      title: 'Circulars, Schedules & Announcements',
      subtitle:
        'Filter notices by category, search keywords, or sort chronologically. Sample entries are clearly tagged as demonstration content.',
      searchPlaceholder: 'Search notices, events, circulars...',
      sortNewest: 'Newest First',
      sortOldest: 'Oldest First',
      viewCircular: 'Preview Circular',
      downloadCircular: 'Download Circular (.txt)',
      demoBadge: 'Demo Notice',
    },
    contact: {
      eyebrow: 'Visit & Connect',
      title: 'School Location & Contact',
      subtitle:
        'Located near Jagannadha Temple in Gujarathipeta, Srikakulam. Please verify the map pin before final publication.',
      addressLabel: 'School Address',
      timingsLabel: 'School Timings',
      landmarkLabel: 'Landmark',
      phoneLabel: 'Phone Number',
      emailLabel: 'Email Address',
      toBeUpdated: 'To be updated after office verification',
      getDirections: 'Get Directions',
      copyAddress: 'Copy Address',
      copied: 'Address Copied!',
      mapPinNote: 'Note: Please verify the exact Google Maps pin location before official publication.',
      formTitle: 'Send an Enquiry (Demonstration Form)',
      formDemoNotice:
        'Demonstration Mode: No backend server is connected. Submitting validates your inputs locally and does not transmit data externally.',
      nameLabel: 'Your Name',
      emailInputLabel: 'Email or Phone',
      subjectLabel: 'Enquiry Subject',
      messageLabel: 'Message',
      submitBtn: 'Submit Enquiry (Demo)',
      successTitle: 'Demonstration Enquiry Validated',
      successBody:
        'Thank you! Your message passed client-side validation. Because no backend is connected in this exhibition build, no external message was sent.',
    },
    assistant: {
      name: 'AVN Smart Assistant',
      subtitle: 'Local Verified FAQ Guide (Non-AI)',
      greeting:
        'Namaste! I am the AVN Smart Assistant. I answer questions using verified school details and local FAQs (no external AI API required). How can I help?',
      placeholder: 'Ask about timings, location, IT vocational...',
      send: 'Send',
      disclaimer: 'Local rule-based FAQ assistant grounded in verified site configuration.',
    },
    presentation: {
      badge: 'Competition Presentation Mode',
      exit: 'Exit to Live Website',
      prev: 'Previous Slide',
      next: 'Next Slide',
      keyboardHint: 'Use ← / → Arrow keys to navigate • Press Esc to exit',
    },
    footer: {
      quickLinks: 'Quick Links',
      academicsLinks: 'Academics & IT',
      locationTitle: 'Location & Info',
      privacyTitle: 'Privacy & Data Ethics',
      privacyText:
        'This portal collects zero personal student data, uses no tracking cookies, and stores only local theme/language preferences in your browser.',
      accessibilityTitle: 'Accessibility',
      accessibilityText:
        'Built with semantic HTML, keyboard navigation, high-contrast palettes, Telugu typography support, and reduced-motion support.',
    },
  },

  te: {
    nav: {
      home: 'హోమ్',
      about: 'పాఠశాల గురించి',
      academics: 'విద్యా కార్యక్రమాలు',
      itVocational: 'ఐటీ వృత్తి విద్య',
      faculty: 'ఉపాధ్యాయులు',
      projects: 'విద్యార్థి ప్రాజెక్టులు',
      achievements: 'విజయాలు',
      gallery: 'ఫోటో గ్యాలరీ',
      contact: 'సంప్రదించండి',
      notices: 'నోటీస్ బోర్డు',
      presentation: 'ప్రాజెక్ట్ ప్రజెంటేషన్',
      skipIntro: 'పరిచయం దాటవేయి',
    },
    hero: {
      welcomeLabel: 'A.V.N (V) M.C.H. పాఠశాలకు స్వాగతం',
      headingLine1: 'యువ మనస్సులకు శక్తినిద్దాం.',
      headingLine2: 'ఉజ్వల భవిష్యత్తును నిర్మిద్దాం.',
      subheading:
        'శ్రీకాకుళం, గుజరాతిపేటలో ఉన్న మా పాఠశాల నాణ్యమైన విద్య, డిజిటల్ అక్షరాస్యత, బలమైన విలువలు మరియు ప్రతి విద్యార్థి సమగ్ర అభివృద్ధికి కట్టుబడి ఉంది.',
      ctaExplore: 'పాఠశాలను చూడండి',
      ctaInnovations: 'విద్యార్థి ఆవిష్కరణలు',
      locationIndicator: 'గుజరాతిపేట, శ్రీకాకుళం, ఆంధ్రప్రదేశ్',
      repLabel: 'ప్రతినిధి క్యాంపస్ దృశ్యం — అసలు పాఠశాల ఫోటోతో మార్చబడుతుంది',
    },
    announcements: {
      label: 'పాఠశాల ప్రకటనలు',
      demoTag: 'నమూనా సమాచారం — కాన్ఫిగ్‌లో సవరించవచ్చు',
      pause: 'ఆపు',
      resume: 'కొనసాగించు',
    },
    about: {
      eyebrow: 'మా పాఠశాల గురించి',
      title: 'ప్రభుత్వ విద్యలో మూలాలు, డిజిటల్ భవిష్యత్తు వైపు అడుగులు',
      intro:
        'ఆంధ్రప్రదేశ్ రాష్ట్రం శ్రీకాకుళం జిల్లా గుజరాతిపేటలోని జగన్నాథ ఆలయం సమీపంలో ఉన్న A.V.N (V) M.C.H. పాఠశాల (AVNMHS గుజరాతిపేట) అందరికీ సమానమైన, నాణ్యమైన విద్యను అందించే సహ-విద్య ప్రభుత్వ పాఠశాల.',
      visionTitle: 'మా దృష్టి (Vision)',
      visionText:
        'ప్రతి నేపథ్యం నుండి వచ్చిన విద్యార్థులకు బలమైన విద్యా పునాదితో పాటు ఆచరణాత్మక డిజిటల్ మరియు వృత్తి విద్యా నైపుణ్యాలను అందించి ఆత్మవిశ్వాసంతో తీర్చిదిద్దడం.',
      missionTitle: 'మా లక్ష్యం (Mission)',
      missionText:
        'సమానమైన ప్రభుత్వ పాఠశాల విద్యను అందించడం, నైతిక విలువలు మరియు క్రమశిక్షణను పెంపొందించడం, ఐటీ వృత్తి విద్య ద్వారా విద్యార్థులను సాధికారులను చేయడం.',
      pillars: [
        {
          title: 'సమాన విద్యావకాశాలు',
          desc: 'గుజరాతిపేటలో ప్రతి విద్యార్థికి గౌరవప్రదమైన జ్ఞానం మరియు సాంకేతికత అందేలా ప్రభుత్వ విద్యను బలోపేతం చేయడం.',
        },
        {
          title: 'విద్యా శ్రేష్ఠత',
          desc: 'గణితం, విజ్ఞాన శాస్త్రం, భాషలు మరియు సాంఘిక శాస్త్రాలలో బలమైన అవగాహనపై దృష్టి.',
        },
        {
          title: 'క్రమశిక్షణ & విలువలు',
          desc: 'రోజువారీ పాఠశాల జీవితంలో బాధ్యత, గౌరవం, పౌర స్పృహ మరియు సాంస్కృతిక గౌరవాన్ని పెంపొందించడం.',
        },
        {
          title: 'డిజిటల్ అక్షరాస్యత & సమగ్ర అభివృద్ధి',
          desc: 'తరగతి గది పాఠాలను ఐటీ వృత్తి విద్యా అభ్యాసం, సృజనాత్మకత, క్రీడలు మరియు జట్టుకృషితో అనుసంధానించడం.',
        },
      ],
      historyNote:
        'గమనిక: ధృవీకరించబడిన పాఠశాల చరిత్ర మరియు స్థాపన సంవత్సరం అధికారికంగా నిర్ధారించబడే వరకు schoolConfig.ts లో సవరించదగినవిగా ఉంచబడ్డాయి.',
    },
    stats: {
      eyebrow: 'పాఠశాల సమాచారం',
      title: 'పారదర్శక గణాంకాలు & వివరాలు',
      subtitle:
        'పాఠశాల కార్యాలయం ధృవీకరించిన గణాంకాలు మాత్రమే సంఖ్యలలో చూపబడతాయి; ధృవీకరించనివి "నవీకరించబడుతుంది" అని చూపబడతాయి.',
      toBeUpdated: 'నవీకరించబడుతుంది',
    },
    headmaster: {
      eyebrow: 'నాయకత్వం & మార్గదర్శకత్వం',
      title: 'ప్రధానోపాధ్యాయుల సందేశం',
      photoPlaceholder: 'ప్రధానోపాధ్యాయుల ఫోటో స్థలం (అనుమతితో నవీకరించబడుతుంది)',
      editableBadge: 'సవరించదగిన స్వాగత సందేశం',
    },
    academics: {
      eyebrow: 'విద్యా కార్యక్రమాలు',
      title: 'వ్యవస్థీకృత పాఠ్యప్రణాళిక & పునాది విద్య',
      subtitle:
        'మా ప్రధాన విభాగాలను చూడండి. తరగతులు, పాఠ్యప్రణాళిక మరియు బోధనా మాధ్యమం పాఠశాల అధికారిక నిర్ధారణకు లోబడి ఉంటాయి.',
      subjectToConfirm: 'పాఠశాల నిర్ధారణకు లోబడి',
      expandMore: 'వివరాలు చూడండి',
      collapse: 'వివరాలు మూసివేయండి',
      mediumLabel: 'బోధనా మాధ్యమం / గమనిక:',
    },
    itVocational: {
      eyebrow: 'ప్రధాన కార్యక్రమం • ఐటీ వృత్తి విద్య',
      title: 'తరగతి గదుల నుండి కెరీర్‌ల వరకు — సాంకేతికత ద్వారా విద్యార్థుల సాధికారత.',
      subtitle:
        'ప్రభుత్వ పాఠశాల విద్యార్థులకు డిజిటల్ అక్షరాస్యత, వెబ్ డిజైన్, హార్డ్‌వేర్ ప్రాథమికాంశాలు మరియు బాధ్యతాయుత AI అవగాహనను అందించడం.',
      topicsTitle: 'ప్రతిపాదిత వృత్తి విద్యా అంశాలు',
      topicsNote: 'అసలు ఆమోదించబడిన పాఠ్యప్రణాళికకు లోబడి',
      roadmapTitle: 'విద్యార్థి నైపుణ్య అభివృద్ధి ప్రణాళిక',
      roadmapSubtitle: 'ప్రాథమిక కంప్యూటర్ పరిజ్ఞానం నుండి వాస్తవ ప్రాజెక్టుల వరకు క్రమబద్ధమైన ప్రయాణం',
      teacherTitle: 'ఐటీ వృత్తి విద్యా ఉపాధ్యాయుల వివరాలు',
      teacherBadge: 'సవరించదగిన నమూనా వివరాలు',
    },
    projects: {
      eyebrow: 'విద్యార్థి ఆవిష్కరణలు & ప్రాజెక్ట్ ప్రదర్శన',
      title: 'పాఠశాల అవసరాలకు ఆచరణాత్మక డిజిటల్ పరిష్కారాలు',
      subtitle:
        'జిల్లా స్థాయి ప్రదర్శన కోసం రూపొందించిన పూర్తయిన ప్రాజెక్ట్ మరియు ప్రతిపాదిత నమూనా ఆవిష్కరణలను చూడండి.',
      viewProject: 'ప్రాజెక్ట్ చూడండి',
      liveDemo: 'లైవ్ డెమో',
      problemLabel: 'పరిష్కరించిన సమస్య',
      solutionLabel: 'ప్రతిపాదిత పరిష్కారం',
      techLabel: 'ఉపయోగించిన సాంకేతికతలు',
      teamLabel: 'ప్రాజెక్ట్ బృందం',
      closeModal: 'వివరాలు మూసివేయండి',
      statusCompleted: 'పూర్తయినది',
      statusProposed: 'ప్రతిపాదిత / నమూనా',
    },
    faculty: {
      eyebrow: 'అంకితభావంగల ఉపాధ్యాయులు',
      title: 'ఉపాధ్యాయ బృందం & మార్గదర్శకులు',
      subtitle:
        'అసలు ఉపాధ్యాయుల పేర్లు, ఫోటోలు మరియు అనుమతి లభించే వరకు సవరించదగిన నమూనా కార్డులు చూపబడతాయి.',
      placeholderTag: 'సవరించదగిన స్థానం',
    },
    facilities: {
      eyebrow: 'క్యాంపస్ వసతులు',
      title: 'పాఠశాల సదుపాయాలు',
      subtitle:
        'ముఖ్య కార్యక్రమాలు మరియు పాఠశాల నిర్ధారణకు లోబడి సవరించదగిన సదుపాయాల వివరాలు.',
      confirmedHighlight: 'ప్రధాన కార్యక్రమ విభాగం',
      pendingConfirm: 'పాఠశాల నిర్ధారణకు లోబడి',
    },
    achievements: {
      eyebrow: 'మైలురాళ్ళు & కార్యక్రమాలు',
      title: 'విజయాలు & పాఠశాల వేడుకలు',
      subtitle:
        'విద్యా, క్రీడా, సాంస్కృతిక మరియు వృత్తి విద్యా విభాగాలు. అధికారిక అవార్డులు ధృవీకరించిన రికార్డుల ఆధారంగా మాత్రమే చేర్చబడతాయి.',
    },
    gallery: {
      eyebrow: 'దృశ్య ప్రదర్శన',
      title: 'ఇంటరాక్టివ్ ఫోటో గ్యాలరీ',
      subtitle:
        'అసలు A.V.N (V) M.C.H. పాఠశాల ఫోటోలు చేర్చే వరకు క్రింది చిత్రాలు తాత్కాలిక ప్రతినిధి దృశ్యాలుగా స్పష్టంగా గుర్తించబడ్డాయి.',
      repNotice: 'ప్రతినిధి దృశ్యం — అసలు పాఠశాల ఫోటోతో మార్చండి',
      prev: 'ముందుది',
      next: 'తరువాతిది',
      close: 'మూసివేయి',
    },
    tour: {
      eyebrow: 'క్యాంపస్ సందర్శన',
      title: 'మార్గదర్శక పాఠశాల ఫోటో టూర్',
      subtitle:
        'పాఠశాల ప్రాంగణంలోని ముఖ్య ప్రాంతాలను మృదువైన పరివర్తనలతో అన్వేషించండి. అసలు 360° పనోరమిక్ ఫోటోలు చేర్చినప్పుడు అవి స్వయంచాలకంగా మద్దతు ఇస్తాయి.',
      modeNote: 'మార్గదర్శక ఫోటో టూర్ (అసలు పనోరమిక్ ఫోటోలు అందించినప్పుడు 360° వీక్షణ ప్రారంభమవుతుంది)',
      highlightsLabel: 'ప్రదేశ ప్రత్యేకతలు',
    },
    notices: {
      eyebrow: 'డిజిటల్ నోటీస్ బోర్డు',
      title: 'ప్రకటనలు, పరీక్షా షెడ్యూల్ & సర్క్యులర్లు',
      subtitle:
        'వర్గం వారీగా వడపోత, కీవర్డ్ శోధన మరియు తేదీ ఆధారిత క్రమం. నమూనా ప్రకటనలు స్పష్టంగా గుర్తించబడ్డాయి.',
      searchPlaceholder: 'ప్రకటనలు, కార్యక్రమాలను వెతకండి...',
      sortNewest: 'తాజావి ముందుగా',
      sortOldest: 'పాతవి ముందుగా',
      viewCircular: 'సర్క్యులర్ చూడండి',
      downloadCircular: 'సర్క్యులర్ డౌన్‌లోడ్ (.txt)',
      demoBadge: 'నమూనా ప్రకటన',
    },
    contact: {
      eyebrow: 'సందర్శించండి & సంప్రదించండి',
      title: 'పాఠశాల చిరునామా & మ్యాప్',
      subtitle:
        'శ్రీకాకుళం, గుజరాతిపేటలోని జగన్నాథ ఆలయం సమీపంలో ఉంది. తుది ప్రచురణకు ముందు మ్యాప్ పిన్‌ను ధృవీకరించండి.',
      addressLabel: 'పాఠశాల చిరునామా',
      timingsLabel: 'పాఠశాల వేళలు',
      landmarkLabel: 'గుర్తు (Landmark)',
      phoneLabel: 'ఫోన్ నంబర్',
      emailLabel: 'ఇమెయిల్ చిరునామా',
      toBeUpdated: 'కార్యాలయ నిర్ధారణ తర్వాత నవీకరించబడుతుంది',
      getDirections: 'దారి చూపించు',
      copyAddress: 'చిరునామా కాపీ చేయి',
      copied: 'చిరునామా కాపీ చేయబడింది!',
      mapPinNote: 'గమనిక: అధికారిక ప్రచురణకు ముందు గూగుల్ మ్యాప్ పిన్ ఖచ్చితత్వాన్ని నిర్ధారించండి.',
      formTitle: 'విచారణ పంపండి (నమూనా ఫారం)',
      formDemoNotice:
        'నమూనా విధానం (Demo): బ్యాకెండ్ సర్వర్ కనెక్ట్ చేయబడలేదు. ఇది మీ వివరాలను బ్రౌజర్‌లో మాత్రమే తనిఖీ చేస్తుంది, బయటకు పంపదు.',
      nameLabel: 'మీ పేరు',
      emailInputLabel: 'ఇమెయిల్ లేదా ఫోన్',
      subjectLabel: 'విషయం',
      messageLabel: 'సందేశం',
      submitBtn: 'సమర్పించు (డెమో)',
      successTitle: 'నమూనా ఫారం తనిఖీ విజయవంతమైంది',
      successBody:
        'ధన్యవాదాలు! మీ వివరాలు బ్రౌజర్ తనిఖీని దాటాయి. ఇది ప్రదర్శన వెర్షన్ కాబట్టి బయటకు ఎటువంటి సందేశం పంపబడలేదు.',
    },
    assistant: {
      name: 'AVN స్మార్ట్ అసిస్టెంట్',
      subtitle: 'స్థానిక ధృవీకృత FAQ సహాయకుడు',
      greeting:
        'నమస్కారం! నేను AVN స్మార్ట్ అసిస్టెంట్‌ని. ధృవీకరించిన పాఠశాల సమాచారం ఆధారంగా మీ సందేహాలకు సమాధానం ఇస్తాను. ఏమి తెలుసుకోవాలనుకుంటున్నారు?',
      placeholder: 'వేళలు, చిరునామా, ఐటీ విద్య గురించి అడగండి...',
      send: 'పంపు',
      disclaimer: 'ధృవీకరించిన వెబ్‌సైట్ సమాచారం ఆధారిత స్థానిక FAQ సహాయకుడు.',
    },
    presentation: {
      badge: 'పోటీ ప్రజెంటేషన్ విధానం',
      exit: 'వెబ్‌సైట్‌కు తిరిగి వెళ్ళు',
      prev: 'ముందు స్లైడ్',
      next: 'తరువాతి స్లైడ్',
      keyboardHint: 'స్లైడ్‌ల కోసం ← / → కీలను వాడండి • నిష్క్రమించడానికి Esc నొక్కండి',
    },
    footer: {
      quickLinks: 'త్వరిత లింకులు',
      academicsLinks: 'విద్య & ఐటీ',
      locationTitle: 'చిరునామా & వివరాలు',
      privacyTitle: 'గోప్యత & డేటా నైతికత',
      privacyText:
        'ఈ పోర్టల్ విద్యార్థుల వ్యక్తిగత సమాచారాన్ని సేకరించదు. కేవలం మీ థీమ్ మరియు భాష ఎంపికలను బ్రౌజర్‌లో నిల్వ చేస్తుంది.',
      accessibilityTitle: 'అందుబాటు (Accessibility)',
      accessibilityText:
        'సెమాంటిక్ HTML, కీబోర్డ్ నావిగేషన్, తెలుగు ఫాంట్ మద్దతు మరియు తక్కువ కదలికల ప్రాధాన్యతతో రూపొందించబడింది.',
    },
  },
} as const;

export function getT(lang: Language) {
  return translations[lang];
}
