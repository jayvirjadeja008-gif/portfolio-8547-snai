export interface StatItem {
  value: string;
  label: string;
}

export interface NumberStat {
  index: string;
  value: string;
  numericTarget?: number;
  decimals?: number;
  suffix?: string;
  description: string;
}

export interface AchievementPhoto {
  src: string;
  caption: string;
}

export interface AchievementItem {
  id: string;
  title: string;
  rank: string;
  date: string;
  venue: string;
  summary: string;
  photos: AchievementPhoto[];
}

export interface ProjectItem {
  id: string;
  index: string;
  name: string;
  subtitle: string;
  badge: string;
  description: string;
  tech: string[];
  githubUrl: string | 'private';
  liveUrl?: string;
  previewLabel: string;
  previewImage: string;
  caseStudy: {
    categoryPath: string;
    problem: string;
    whatIBuilt: string;
    myRole: string;
    results: string;
  };
}

export interface SkillGroup {
  index: string;
  area: string;
  description: string;
  tools: string[];
}

export interface JourneyItem {
  index: string;
  category: 'EDUCATION' | 'LEADERSHIP' | 'HACKATHONS' | 'QUANT & AI';
  years: string;
  title: string;
  place: string;
  detail: string;
}

export const content = {
  profile: {
    name: 'Jayvir Jadeja',
    firstName: 'Jayvir',
    lastName: 'Jadeja',
    initials: 'JJ.',
    role: 'B.Tech CS & AI Student, Competitive Programmer & Builder',
    city: 'Bengaluru, India',
    timezone: 'Asia/Kolkata',
    tagline:
      'Building AI systems, quantitative trading alphas on WorldQuant BRAIN, and rapid hackathon prototypes from Bengaluru.',
    email: 'jayvirjadeja008@gmail.com',
    socials: {
      linkedin: 'https://www.linkedin.com/in/jayvir-jadeja-66643743a/',
      github: 'https://github.com/jayvirjadeja008-gif',
      swipit: 'https://swipit.in',
      anaconda: 'https://jayvirjadeja008-gif.github.io/anaconda-titan-coil/',
    },
    photoPath: '/images/me.jpg',
  },

  hero: {
    bgWord: 'BUILDER',
    leftLabels: ['B.TECH CS & AI', 'COMPETITIVE PROGRAMMER'],
    rightTopLabel: 'PORTFOLIO 2026 ✦',
    rightIntro: 'Turning algorithms, alphas, and prototypes into shipped systems.',
  },

  heroStats: [
    { value: '94.85%ile', label: 'JEE Mains · JEE Adv 131/360' },
    { value: 'ICPC', label: 'Team LEVIATHAN · Amritapuri Round' },
    { value: '08 BUILDS', label: 'Hackathon & Systems Prototypes' },
  ] as StatItem[],

  ribbonItems: [
    'B.TECH CS & AI · NST BENGALURU',
    'ICPC TEAM LEVIATHAN',
    'WORLDQUANT BRAIN · INDIA CHALLENGE',
    'TECH4BHARAT GRAND FINALE',
    'JEE MAINS 94.85%ILE · JEE ADV 131/360',
    'GO FOR GOLD WINTER CAMP',
  ],

  about: {
    sentence:
      'I study *Computer Science* & *AI* in Bengaluru, engineer *Fast Expression* alphas on WorldQuant BRAIN, and ship *hackathon* prototypes under pressure.',
    bio: 'I am an undergraduate B.Tech student in Computer Science & Engineering (AI & ML) at Newton School of Technology, Bengaluru (2026 to 2030), having qualified JEE Mains 2026 with a 94.85 Percentile (All India Rank 80,708), scored 131 out of 360 in JEE Advanced 2026, and completed the NST Innovation Bootcamp in October 2026. My technical foundation spans Python, Data Structures & Algorithms, Linux Command-Line Administration, Git & GitHub Workflows, HTML5, CSS3, and Artificial Intelligence & Machine Learning lab coursework. Outside the classroom, I engineer and backtest Fast Expression trading alphas on WorldQuant BRAIN across TOP500, TOP1000, and TOP3000 stock universes for the India Country Challenge, compete with Team LEVIATHAN in the ICPC Amritapuri Preliminary Online Round, serve on the Organizing Committee for the Go For Gold ICPC Winter Camp, and build rapid prototypes across national hackathons.',
    infoGrid: [
      { label: 'BASED IN', value: 'Bengaluru, India' },
      { label: 'STUDYING', value: 'B.Tech CSE (AI & ML) · NST' },
      { label: 'JEE 2026', value: '94.85%ile · Adv 131/360' },
      { label: 'QUANT', value: 'WorldQuant BRAIN · India' },
    ],
  },

  numbers: [
    {
      index: '01',
      value: '94.85%',
      numericTarget: 94.85,
      decimals: 2,
      suffix: '%',
      description: 'JEE Mains 2026 Percentile (AIR 80,708) · JEE Advanced 131/360',
    },
    {
      index: '02',
      value: '8',
      numericTarget: 8,
      decimals: 0,
      suffix: '',
      description: 'Technical & Hackathon Prototypes Built',
    },
    {
      index: '03',
      value: '3000',
      numericTarget: 3000,
      decimals: 0,
      suffix: '',
      description: 'TOP3000 Equity Universe on WorldQuant BRAIN',
    },
    {
      index: '04',
      value: 'ICPC',
      description: 'Team LEVIATHAN Amritapuri Online Round',
    },
    {
      index: '05',
      value: '2030',
      numericTarget: 2030,
      decimals: 0,
      suffix: '',
      description: 'B.Tech CSE (AI & ML) Cohort at NST',
    },
  ] as NumberStat[],

  storySteps: [
    {
      step: 'THINK.',
      label: '01 / START WITH THE PROBLEM',
      line: 'From kirana store voice ledgers and MSME workflows to CI/CD dependency auditing, cloud spend waste, and equity alpha signals.',
    },
    {
      step: 'BUILD.',
      label: '02 / ALGORITHMS, ALPHAS, INTERFACES',
      line: 'Engineering with Python, Data Structures & Algorithms, Linux CLI, Git workflows, HTML5/CSS3, AI/ML labs, and WorldQuant Fast Expressions.',
    },
    {
      step: 'SHIP.',
      label: '03 / DEPLOY, COMPETE, PRESENT',
      line: 'Deployed on AWS Free Tier, GitHub Pages, and swipit.in; competed in ICPC Amritapuri Preliminaries and Tech4Bharat Grand Finale.',
    },
  ],

  achievements: [
    {
      id: 'icpc-leviathan',
      title: 'ICPC Amritapuri Preliminary Online Round',
      rank: 'TEAM LEVIATHAN',
      date: '2026',
      venue: 'ICPC Amritapuri Region',
      summary: 'Competed in algorithmic problem solving under strict time constraints as a member of Team LEVIATHAN.',
      photos: [
        { src: '/images/ach-icpc.svg', caption: 'Team LEVIATHAN competing in the ICPC Amritapuri Preliminary Online Round.' },
        { src: '/images/ach-camp.svg', caption: 'Algorithmic training and problem-solving sessions at Newton School of Technology.' },
      ],
    },
    {
      id: 'tech4bharat',
      title: 'Tech4Bharat Hackathon',
      rank: 'GRAND FINALE',
      date: 'DEC 2026',
      venue: 'Bengaluru, India',
      summary: 'Advanced to the Grand Finale of the MSME-focused Tech4Bharat Hackathon in Bengaluru.',
      photos: [
        { src: '/images/ach-tech4bharat.svg', caption: 'Tech4Bharat MSME Hackathon Grand Finale in Bengaluru (December 2026).' },
      ],
    },
    {
      id: 'goforgold',
      title: 'Go For Gold ICPC Winter Camp',
      rank: 'ORGANIZING COMMITTEE',
      date: '2026',
      venue: 'Newton School of Technology, Bengaluru',
      summary: 'Member of the Organizing Committee supporting competitive programming bootcamp logistics and execution.',
      photos: [
        { src: '/images/ach-camp.svg', caption: 'Go For Gold ICPC Winter Camp at Newton School of Technology.' },
      ],
    },
    {
      id: 'worldquant-brain',
      title: 'WorldQuant BRAIN India Country Challenge',
      rank: 'QUANT RESEARCH',
      date: '2026',
      venue: 'TOP500 / TOP1000 / TOP3000',
      summary: 'Engineered and backtested Fast Expression trading alphas across Indian and global equity universes.',
      photos: [
        { src: '/images/ach-quant.svg', caption: 'Backtesting Fast Expression alphas across TOP500, TOP1000, and TOP3000 universes.' },
      ],
    },
  ] as AchievementItem[],

  projects: [
    {
      id: 'aws-storefront',
      index: '01 / 08',
      name: 'AWS Campus to Cloud Storefront',
      subtitle: 'Cloud-deployed online storefront prototype',
      badge: 'TECHFEST IIT BOMBAY · AWS',
      description:
        'Online store prototype built and deployed on AWS Free Tier for the AWS-sponsored Campus to Cloud Hackathon at Techfest, IIT Bombay.',
      tech: ['AWS Free Tier', 'Cloud Deployment', 'Web Storefront', 'HTML5 / CSS3'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      previewLabel: 'aws-storefront · deploy',
      previewImage: '/images/prj-aws.svg',
      caseStudy: {
        categoryPath: '01 / CLOUD INFRASTRUCTURE · TECHFEST IIT BOMBAY',
        problem:
          'Building and hosting a functional e-commerce storefront prototype within strict AWS Free Tier resource limits under Techfest hackathon time constraints.',
        whatIBuilt:
          'An end-to-end online storefront prototype structured for product browsing and deployed directly on AWS Free Tier cloud infrastructure.',
        myRole:
          'Cloud architecture setup, AWS Free Tier provisioning, deployment, and storefront implementation for the AWS-sponsored Campus to Cloud Hackathon.',
        results:
          'Successfully deployed and demonstrated live as part of the Campus to Cloud Hackathon at Techfest, IIT Bombay.',
      },
    },
    {
      id: 'swipit',
      index: '02 / 08',
      name: 'Swipit',
      subtitle: 'Credit card & payment deal optimization',
      badge: 'REPLIT HACKATHON · LIVE',
      description:
        'Credit card and payment deal optimization web prototype built for a month-long Replit hackathon to help users pick the best payment method at checkout.',
      tech: ['Web Prototype', 'FinTech', 'Replit', 'Deal Matching'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      liveUrl: 'https://swipit.in',
      previewLabel: 'swipit.in · live',
      previewImage: '/images/prj-swipit.svg',
      caseStudy: {
        categoryPath: '02 / FINTECH OPTIMIZATION · REPLIT HACKATHON',
        problem:
          'Consumers frequently miss out on credit card rewards, discounts, and cashback because bank and merchant offers are fragmented across cards and platforms.',
        whatIBuilt:
          'A live web prototype at swipit.in that helps users compare payment options and identify optimal credit card and payment deals before paying.',
        myRole:
          'Product concept, interface design, and full web prototype engineering during the month-long Replit hackathon.',
        results:
          'Shipped and hosted live at swipit.in as a working payment deal optimization prototype.',
      },
    },
    {
      id: 'voice-khata',
      index: '03 / 08',
      name: 'Voice Khata',
      subtitle: 'Push-to-talk ledger for Indian kirana stores',
      badge: 'GNANI VOICE HACKATHON',
      description:
        'Push-to-talk voice ledger prototype for Indian kirana stores built collaboratively with Team Cup O\' Code for the Gnani Voice Hackathon.',
      tech: ['Voice AI', 'Push-to-Talk', 'Kirana Ledger', 'Team Cup O\' Code'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      previewLabel: 'voice-khata · demo',
      previewImage: '/images/prj-voice.svg',
      caseStudy: {
        categoryPath: '03 / VOICE AI FOR BHARAT · GNANI VOICE HACKATHON',
        problem:
          'Local Indian kirana store owners handle high customer volume and struggle to type credit/debit khata entries manually during busy counter hours.',
        whatIBuilt:
          'A push-to-talk voice ledger prototype designed to capture spoken transaction entries and convert them into structured kirana ledger records.',
        myRole:
          'Built collaboratively as part of Team Cup O\' Code for the Gnani Voice Hackathon, focusing on the push-to-talk capture flow and ledger interface.',
        results:
          'Delivered a functional voice-first kirana bookkeeping prototype tailored for real-world Indian retail workflows.',
      },
    },
    {
      id: 'devforge-syncron',
      index: '04 / 08',
      name: 'Devforge-SYNCRON',
      subtitle: 'Open-source GitHub automation with 3D transitions',
      badge: 'DEVFORGE X HACKTOBERFEST',
      description:
        'Open-source GitHub automation web application featuring 3D transitions, built for DevForge x Hacktoberfest in Bengaluru.',
      tech: ['GitHub Automation', 'Open Source', '3D Transitions', 'CSS3 / Web'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      previewLabel: 'devforge-syncron · 3d',
      previewImage: '/images/prj-syncron.svg',
      caseStudy: {
        categoryPath: '04 / DEVELOPER WORKFLOWS · DEVFORGE X HACKTOBERFEST',
        problem:
          'Open-source maintainers and contributors spend excessive time on repetitive GitHub repository sync, triage, and workflow actions.',
        whatIBuilt:
          'An open-source GitHub automation web application combining repository workflow automation with interactive 3D UI transitions.',
        myRole:
          'Core web engineering, GitHub workflow integration, and 3D transition implementation for DevForge x Hacktoberfest in Bengaluru.',
        results:
          'Released as an open-source hackathon application demonstrating automated GitHub workflows with tactile 3D motion.',
      },
    },
    {
      id: 'supply-chain-sentinel',
      index: '05 / 08',
      name: 'Supply Chain Sentinel',
      subtitle: 'Automated CI/CD dependency audit & security gatekeeper',
      badge: 'DEVFORGE HACKATHON',
      description:
        'Automated CI/CD dependency audit and security gatekeeper prototype built for the DevForge hackathon to catch risky packages before deployment.',
      tech: ['CI/CD', 'Dependency Audit', 'Security Gatekeeper', 'Git Workflows'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      previewLabel: 'supply-chain-sentinel · ci',
      previewImage: '/images/prj-sentinel.svg',
      caseStudy: {
        categoryPath: '05 / DEVSECOPS · DEVFORGE HACKATHON',
        problem:
          'Modern software pipelines rely heavily on third-party packages, where unverified or vulnerable dependencies can enter production builds silently.',
        whatIBuilt:
          'An automated CI/CD dependency audit and security gatekeeper prototype that inspects project dependencies and flags risks prior to merge or release.',
        myRole:
          'Designed the security gatekeeper pipeline logic and automated dependency audit workflow for the DevForge hackathon.',
        results:
          'Demonstrated an automated CI/CD security checkpoint prototype capable of gating unsafe dependency updates.',
      },
    },
    {
      id: 'cloud-cost-janitor',
      index: '06 / 08',
      name: 'Cloud Cost Janitor',
      subtitle: 'AI-agent cloud cost optimization dashboard',
      badge: 'POLARIS AI AGENT HACKATHON',
      description:
        'Interactive cloud cost optimization prototype dashboard built during an AI agent hackathon at Polaris to surface and reduce wasted cloud spend.',
      tech: ['AI Agents', 'FinOps', 'Cloud Dashboard', 'Cost Analysis'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      previewLabel: 'cloud-cost-janitor · finops',
      previewImage: '/images/prj-janitor.svg',
      caseStudy: {
        categoryPath: '06 / AI AGENTS & FINOPS · POLARIS HACKATHON',
        problem:
          'Engineering teams accumulate idle instances, unattached storage, and over-provisioned cloud services that silently drive up monthly infrastructure bills.',
        whatIBuilt:
          'An interactive FinOps prototype dashboard that pairs AI agent analysis with clear cost-saving recommendations and resource cleanup views.',
        myRole:
          'Built the interactive cost optimization dashboard and agent recommendation presentation during the Polaris AI agent hackathon.',
        results:
          'Delivered a working AI-agent FinOps prototype highlighting actionable cloud spend reductions.',
      },
    },
    {
      id: 'anaconda-titan-coil',
      index: '07 / 08',
      name: 'ANACONDA: TITAN COIL',
      subtitle: 'Urban destruction snake web game & full GDD',
      badge: 'GITHUB PAGES · PLAYABLE',
      description:
        'Urban destruction snake web game published on GitHub Pages with a full Game Design Document detailing mechanics, progression, and level design.',
      tech: ['HTML5', 'CSS3', 'Game Design Doc', 'GitHub Pages'],
      githubUrl: 'https://github.com/jayvirjadeja008-gif',
      liveUrl: 'https://jayvirjadeja008-gif.github.io/anaconda-titan-coil/',
      previewLabel: 'anaconda-titan-coil · game',
      previewImage: '/images/prj-anaconda.svg',
      caseStudy: {
        categoryPath: '07 / INTERACTIVE WEB GAME · GITHUB PAGES',
        problem:
          'Reimagining classic arcade snake gameplay into a high-stakes urban destruction experience playable directly in any modern browser.',
        whatIBuilt:
          'A playable browser-based urban destruction snake game hosted on GitHub Pages alongside a comprehensive Game Design Document (GDD).',
        myRole:
          'Solo game designer and web developer responsible for core gameplay mechanics, visual styling, GDD authoring, and GitHub Pages deployment.',
        results:
          'Published live on GitHub Pages with complete Game Design Document specifications.',
      },
    },
    {
      id: 'ecoscrap-network',
      index: '08 / 08',
      name: 'EcoScrap Network',
      subtitle: 'Tech-enabled e-waste micro-recovery hubs',
      badge: 'TEAM LEADER · 8-SLIDE DECK',
      description:
        'Startup concept and 8-slide pitch deck (as Team Leader) for converting informal e-waste scrapyards into tech-enabled micro-recovery hubs.',
      tech: ['Climate Tech', 'Circular Economy', 'Product Strategy', 'Pitch Deck'],
      githubUrl: 'private',
      previewLabel: 'ecoscrap-network · pitch',
      previewImage: '/images/prj-ecoscrap.svg',
      caseStudy: {
        categoryPath: '08 / CLIMATE TECH & VENTURE STRATEGY',
        problem:
          'Informal e-waste scrapyards lack standardized sorting, tracking, and safe recovery workflows, causing both environmental harm and lost material value.',
        whatIBuilt:
          'A structured startup concept and 8-slide pitch deck detailing how informal scrapyards can be upgraded into tech-enabled micro-recovery hubs.',
        myRole:
          'Team Leader overseeing venture thesis, operational model, circular-economy positioning, and the 8-slide pitch deck narrative.',
        results:
          'Completed an investor-ready 8-slide pitch deck for tech-enabled e-waste micro-recovery.',
      },
    },
  ] as ProjectItem[],

  education: [
    {
      degree: 'B.Tech in Computer Science & Engineering (AI & ML)',
      years: '2026 – 2030',
      place: 'Newton School of Technology, Bengaluru',
      score: 'AI & ML Lab Work · Algorithms · Systems',
    },
    {
      degree: 'Innovation Bootcamp Graduate',
      years: 'OCTOBER 2026',
      place: 'Newton School of Technology, Bengaluru',
      score: 'Intensive Product Engineering & Rapid Prototyping',
    },
    {
      degree: 'JEE Mains & JEE Advanced 2026',
      years: '2026',
      place: 'National Testing Agency / IIT',
      score: 'Mains: 94.85 Percentile (AIR 80,708) · Advanced: 131 / 360',
    },
  ],

  processSteps: [
    { num: '01', name: 'UNDERSTAND', line: 'Break down the problem constraints and user pain points.' },
    { num: '02', name: 'DATA', line: 'Structure datasets, signals, or equity universes cleanly.' },
    { num: '03', name: 'MODEL', line: 'Design algorithms, Fast Expressions, or AI/ML pipelines.' },
    { num: '04', name: 'BUILD', line: 'Implement interfaces, CLI tools, and cloud services.' },
    { num: '05', name: 'SHIP', line: 'Deploy to AWS, GitHub Pages, or live web URLs and iterate.' },
  ],

  quote: 'Every system starts with clear logic, sharp execution, and the discipline to ship.',

  skillGroups: [
    {
      index: '01',
      area: 'AI / ML & QUANT',
      description: 'Machine learning lab work and quantitative alpha engineering on WorldQuant BRAIN.',
      tools: ['AI & ML Lab Work', 'WorldQuant BRAIN', 'Fast Expression Alphas', 'TOP500 / TOP1000 / TOP3000'],
    },
    {
      index: '02',
      area: 'PROGRAMMING & DSA',
      description: 'Core algorithmic problem solving for ICPC and systems coursework.',
      tools: ['Python', 'Data Structures & Algorithms', 'Competitive Programming', 'Backtesting'],
    },
    {
      index: '03',
      area: 'SYSTEMS & LINUX',
      description: 'Command-line administration, version control, and CI/CD hygiene.',
      tools: ['Linux CLI Administration', 'Git & GitHub Workflows', 'CI/CD Auditing', 'Shell Scripting'],
    },
    {
      index: '04',
      area: 'WEB & INTERFACES',
      description: 'Semantic web engineering, 3D CSS choreography, and interactive prototypes.',
      tools: ['HTML5', 'CSS3', 'React & TypeScript', 'Tailwind CSS'],
    },
    {
      index: '05',
      area: 'CLOUD & DEPLOYMENT',
      description: 'Shipping prototypes to cloud infrastructure and static hosting.',
      tools: ['AWS Free Tier', 'GitHub Pages', 'FinOps Dashboards', 'Replit'],
    },
    {
      index: '06',
      area: 'LEADERSHIP & PRODUCT',
      description: 'Hackathon team leadership, event organizing, and technical communication.',
      tools: ['ICPC Winter Camp Org', 'Team Leadership', 'Game Design Docs', 'Startup Pitch Decks'],
    },
  ] as SkillGroup[],

  community: {
    sectionLabel: 'COMPETITIVE & LEADERSHIP',
    handle: 'TEAM LEVIATHAN · NST',
    headingLine1: 'Competing &',
    headingLine2: 'organizing.',
    description:
      'Beyond solo builds, I compete in ICPC with Team LEVIATHAN, help organize the Go For Gold ICPC Winter Camp at Newton School of Technology, and backtest trading alphas for the WorldQuant BRAIN India Country Challenge.',
    ctaLabel: 'VIEW GITHUB',
    ctaUrl: 'https://github.com/jayvirjadeja008-gif',
    statValue: 'ICPC',
    statLabel: 'TEAM LEVIATHAN · AMRITAPURI',
    highlightsTitle: 'ACTIVE INVOLVEMENT',
    highlights: [
      'ICPC Amritapuri Preliminary Online Round (Team LEVIATHAN)',
      'Go For Gold ICPC Winter Camp Organizing Committee',
      'Tech4Bharat Hackathon Grand Finale (Dec 2026)',
      'WorldQuant BRAIN India Country Challenge',
    ],
  },

  journey: [
    {
      index: '01',
      category: 'EDUCATION',
      years: '2026',
      title: 'JEE Mains & Advanced 2026',
      place: 'AIR 80,708 · 131 / 360',
      detail: 'Achieved 94.85 Percentile in JEE Mains and scored 131 out of 360 in JEE Advanced.',
    },
    {
      index: '02',
      category: 'EDUCATION',
      years: '2026 – 2030',
      title: 'B.Tech CSE (AI & ML)',
      place: 'Newton School of Technology, Bengaluru',
      detail: 'Studying Python, DSA, Linux administration, Git workflows, and AI/ML labs.',
    },
    {
      index: '03',
      category: 'EDUCATION',
      years: 'OCT 2026',
      title: 'Innovation Bootcamp',
      place: 'Newton School of Technology',
      detail: 'Completed hands-on product building and rapid prototyping bootcamp.',
    },
    {
      index: '04',
      category: 'LEADERSHIP',
      years: '2026',
      title: 'ICPC & Go For Gold Camp',
      place: 'Team LEVIATHAN · NST',
      detail: 'Competed in ICPC Amritapuri Preliminaries and served on the Winter Camp Organizing Committee.',
    },
    {
      index: '05',
      category: 'QUANT & AI',
      years: '2026',
      title: 'WorldQuant BRAIN',
      place: 'India Country Challenge',
      detail: 'Engineered and backtested Fast Expression alphas across TOP500, TOP1000, and TOP3000 universes.',
    },
    {
      index: '06',
      category: 'HACKATHONS',
      years: 'DEC 2026',
      title: 'Tech4Bharat Grand Finale',
      place: 'Bengaluru, India',
      detail: 'Advanced to the Grand Finale of the MSME-focused hackathon alongside 8 shipped builds.',
    },
  ] as JourneyItem[],

  certifications: [
    'JEE Mains 2026: 94.85 Percentile (AIR 80,708) · JEE Advanced: 131 / 360',
    'Innovation Bootcamp Graduate (NST, Oct 2026)',
    'ICPC Amritapuri Preliminary Online Round (Team LEVIATHAN)',
    'Go For Gold ICPC Winter Camp Organizing Committee',
    'Tech4Bharat Hackathon Grand Finalist (Dec 2026)',
  ],
};
