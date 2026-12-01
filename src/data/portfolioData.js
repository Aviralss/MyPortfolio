import portraitHero from '../assets/images/portrait-hero.webp';
import portraitAbout from '../assets/images/portrait-about.webp';

export const portfolioData = {
  personal: {
    name: 'Aviral Sharma',
    monogram: 'AS',
    headline: 'B.Tech Computer Science & Engineering | Software Development | AI/ML',
    badge: 'Open to Software Engineering & AI/ML Internships',
    roles: [
      'Full-Stack Developer',
      'AI / ML & LLM Builder',
      'Computer Vision Engineer',
      'B.Tech CSE Student',
    ],
    summary:
      'Quantum University Computer Science and Engineering student with hands-on experience in full-stack web development, AI/ML, LLM fine-tuning, and computer vision. Built production web applications and AI systems spanning financial reasoning, road safety, and e-waste recycling—actively seeking a relevant software engineering internship.',
    fullBio: [
      'I am a 3rd-year B.Tech Computer Science and Engineering student at Quantum University, Roorkee, Uttarakhand (expected graduation June 2028, current CGPA 7.6/10). My work sits at the intersection of full-stack web engineering and applied artificial intelligence.',
      'Across academic and independent builds, I have fine-tuned 1.3B-parameter language models with PEFT/LoRA for Indian financial reasoning (SARETY), built YOLOv8 computer vision pipelines for pothole detection and e-waste classification, and shipped live full-stack web applications on Vercel and custom domains.',
      'I enjoy fast-paced collaborative engineering—having competed in the NASA Space Apps Challenge 2026, earned 2nd Runner-Up in the Smart India Hackathon internal university round, secured 7th position nationally at Parivartan Fest (CGC Landran), and participated in three additional interuniversity hackathons.',
    ],
    location: 'Roorkee, Uttarakhand, India',
    email: 'avirals130@gmail.com',
    phone: '+91 98083 20320',
    links: {
      linkedin: 'https://www.linkedin.com/in/aviral-sharma-67a276335',
      linkedinHandle: 'in/aviral-sharma-67a276335',
      github: 'https://github.com/Aviralss',
      githubHandle: 'github.com/Aviralss',
    },
    resume: {
      url: '/Aviral_Sharma_Resume.pdf',
      fileName: 'Aviral_Sharma_Resume.pdf',
      originalFileName: 'Aviral Sharma.pdf',
      format: 'PDF',
      size: '58 KB',
      statusNote: 'Updated Resume · Ready for Download & Preview',
    },
    images: {
      hero: {
        src: portraitHero,
        alt: 'Aviral Sharma portrait cutout',
      },
      about: {
        src: portraitAbout,
        alt: 'Aviral Sharma portrait cutout',
      },
    },
    heroFloatingPills: ['React & Next.js', 'Python & PyTorch', 'LLM Fine-Tuning', 'YOLOv8 Vision'],
  },

  highlights: [
    {
      label: 'Education',
      value: 'B.Tech CSE · 3rd Year',
      subtext: 'Quantum University · CGPA 7.6/10',
      to: '/about',
    },
    {
      label: 'Shipped & Built',
      value: '8 Real Projects',
      subtext: '6 Live Deployed Web & AI Apps',
      to: '/projects',
    },
    {
      label: 'Core Stack',
      value: 'Full-Stack & AI/ML',
      subtext: 'React, Next.js, Python, LLMs, YOLOv8',
      to: '/skills',
    },
    {
      label: 'Competitions',
      value: 'SIH & NASA Space Apps',
      subtext: '2nd Runner-Up SIH Round · 7th CGC Fest',
      to: '/achievements',
    },
  ],

  education: [
    {
      degree: 'Bachelor of Technology (B.Tech) – Computer Science and Engineering',
      institution: 'Quantum University, Roorkee, Uttarakhand',
      period: 'Currently pursuing – 3rd Year · Expected Graduation: June 2028',
      score: 'Current CGPA: 7.6/10',
      highlights: [
        'Focused on Full-Stack Software Development, Artificial Intelligence, Machine Learning, and Computer Vision.',
        'Represented university teams in Smart India Hackathon (SIH), NASA Space Apps Challenge 2026, Parivartan Fest, and interuniversity hackathons.',
      ],
    },
    {
      degree: 'Senior Secondary Education (Class XII)',
      institution: 'Saraswati Vihar Senior Secondary School',
      period: 'Completed',
      score: 'Percentage: 66%',
      highlights: ['Completed senior secondary schooling prior to undergraduate engineering studies.'],
    },
    {
      degree: 'Secondary Education (Class X)',
      institution: 'Saraswati Vihar Senior Secondary School',
      period: 'Completed',
      score: 'Percentage: 86%',
      highlights: ['Strong academic foundation in mathematics and sciences.'],
    },
  ],

  skillCategories: [
    {
      id: 'all',
      label: 'All Skills',
    },
    {
      id: 'frontend',
      label: 'Web & Frameworks',
    },
    {
      id: 'languages',
      label: 'Languages',
    },
    {
      id: 'databases',
      label: 'Databases',
    },
    {
      id: 'aiml',
      label: 'AI / ML & Vision',
    },
    {
      id: 'tools',
      label: 'Tools & Platforms',
    },
  ],

  skills: [
    // Web & Frameworks
    { name: 'React.js', category: 'frontend', context: 'Resume Core · SPA & Interactive UIs' },
    { name: 'Next.js', category: 'frontend', context: 'Full-Stack Apps · E-Waste Kabadi Connect' },
    { name: 'Node.js', category: 'frontend', context: 'Resume Core · Backend & APIs' },
    { name: 'JavaScript', category: 'frontend', context: 'Resume Core · Modern ES6+' },
    { name: 'HTML5', category: 'frontend', context: 'Resume Core · Semantic Markup' },
    { name: 'CSS3', category: 'frontend', context: 'Resume Core · Responsive Layouts' },
    { name: 'Tailwind CSS', category: 'frontend', context: 'Resume Core · Utility-First Styling' },
    { name: 'Django', category: 'frontend', context: 'Applied in Smart Pothole Detection' },

    // Languages
    { name: 'Python', category: 'languages', context: 'Resume Core · AI/ML & Backend' },
    { name: 'C++', category: 'languages', context: 'Resume Core · Problem Solving' },
    { name: 'JavaScript', category: 'languages', context: 'Resume Core · Full-Stack Web' },

    // Databases
    { name: 'PostgreSQL', category: 'databases', context: 'Resume Core · Relational Data' },
    { name: 'Supabase', category: 'databases', context: 'Resume Core · Auth & Realtime DB' },

    // AI / ML & Vision
    { name: 'AI / ML', category: 'aiml', context: 'Resume Core · Applied Intelligent Systems' },
    { name: 'LLM Fine-Tuning', category: 'aiml', context: 'Resume Core · 1.3B Models & Financial QA' },
    { name: 'PEFT / LoRA', category: 'aiml', context: 'Applied in SARETY Assistant' },
    { name: 'Hugging Face', category: 'aiml', context: 'Applied in SARETY Model Training' },
    { name: 'PyTorch', category: 'aiml', context: 'Applied in SARETY Fine-Tuning' },
    { name: 'Computer Vision', category: 'aiml', context: 'Resume Core · Detection & Classification' },
    { name: 'YOLOv8', category: 'aiml', context: 'Applied in Pothole & E-Waste Projects' },
    { name: 'TensorFlow', category: 'aiml', context: 'Applied in Smart Pothole Detection' },
    { name: 'RAG', category: 'aiml', context: 'Applied in SARETY & E-Waste Connect' },

    // Tools & Platforms
    { name: 'Git', category: 'tools', context: 'Resume Core · Version Control' },
    { name: 'GitHub', category: 'tools', context: 'Resume Core · Collaboration & Hosting' },
    { name: 'Vercel', category: 'tools', context: 'Resume Core · Live Deployments' },
    { name: 'Netlify', category: 'tools', context: 'Resume Core · Web Hosting' },
    { name: 'Google Colab', category: 'tools', context: 'Resume Core · GPU ML Training' },
    { name: 'Cursor', category: 'tools', context: 'Resume Core · AI Code Editor' },
    { name: 'ClaudeCode', category: 'tools', context: 'Resume Core · Agentic Development' },
    { name: 'CODEX', category: 'tools', context: 'Resume Core · AI Engineering Tooling' },
    { name: 'Antigravity', category: 'tools', context: 'Resume Core · Agentic IDE' },
  ],

  projects: [
    {
      id: 'sarety',
      title: 'SARETY – Indian Financial Reasoning Assistant',
      category: 'AI / ML',
      timeline: 'Featured AI Project',
      featured: true,
      liveUrl: 'https://sarety.com',
      technologies: ['Python', 'LLMs', 'Hugging Face', 'PyTorch', 'PEFT/LoRA', 'Google Colab', 'RAG'],
      summary:
        'AI-powered financial reasoning assistant focused on Indian financial information, numerical reasoning, and analytical tasks.',
      bullets: [
        'Developing an AI-powered financial reasoning assistant focused on Indian financial information and analytical tasks.',
        'Fine-tuned a 1.3B-parameter language model using financial reasoning datasets, including FinQA, ConvFinQA, and TAT-DQA.',
        'Implemented parameter-efficient fine-tuning using LoRA to adapt the base model for financial question answering and numerical reasoning.',
        'Working on integrating specialized mathematical reasoning capabilities and retrieval-augmented generation to improve response accuracy.',
      ],
      architectureNote:
        'Combines a 1.3B-parameter LoRA fine-tuned base model trained on FinQA, ConvFinQA, and TAT-DQA with retrieval-augmented generation (RAG) for accurate Indian financial analysis.',
    },
    {
      id: 'smart-pothole-detection',
      title: 'Smart Pothole Detection & Reporting System',
      category: 'Computer Vision',
      timeline: 'Award-Winning CV Project',
      featured: true,
      liveUrl: null,
      recognition: '2nd Runner-Up (SIH Internal Round) · 7th Position (Parivartan Fest, CGC Landran)',
      technologies: ['YOLOv8', 'Python', 'TensorFlow', 'Node.js', 'Django', 'Supabase'],
      summary:
        'AI-powered pothole detection and reporting solution using YOLOv8 computer vision on road and dashcam footage with a live monitoring dashboard.',
      bullets: [
        'Developed an AI-powered pothole detection and reporting solution using computer vision.',
        'Implemented YOLOv8-based object detection to identify potholes from road and dashcam footage.',
        'Worked on a reporting dashboard to support pothole identification and monitoring.',
        'Project selected and awarded at university-level and national-level innovation competitions.',
      ],
      architectureNote:
        'Processes road and dashcam video frames through YOLOv8 object detection and surfaces actionable road-hazard reports through a Django/Node.js + Supabase dashboard.',
    },
    {
      id: 'e-waste-kabadi-connect',
      title: 'E-Waste Kabadi Connect',
      category: 'AI / ML',
      timeline: 'Computer Vision & RAG',
      featured: true,
      liveUrl: null,
      technologies: ['Next.js', 'Python', 'YOLOv8', 'Computer Vision', 'RAG'],
      summary:
        'Technology-driven platform connecting users with e-waste recycling and collection services using YOLOv8 classification and RAG pricing.',
      bullets: [
        'Developed a technology-driven platform connecting users with e-waste recycling and collection services.',
        'Implemented a YOLOv8-based computer vision model to identify and classify different categories of electronic waste.',
        'Integrated a Retrieval-Augmented Generation (RAG) approach for accessing current e-waste pricing information.',
        "Worked on connecting AI-based waste classification with the platform's recycling workflow.",
      ],
      architectureNote:
        'Pairs Next.js user workflows with a Python YOLOv8 e-waste classifier and RAG pricing retrieval so users can classify discarded electronics and schedule collection.',
    },
    {
      id: 'abandoned-but-not-forgotten',
      title: 'Abandoned, But Not Forgotten – NASA Space Apps Challenge',
      category: 'Hackathon',
      timeline: '2026',
      featured: true,
      liveUrl: 'https://abandoned-but-not-forgottenn-iuvad19j4-aviral-f96f.vercel.app',
      recognition: 'Presented at Chandigarh University Local Chapter (Results Awaited)',
      technologies: ['Web Development', 'Data Analysis', 'AI/ML'],
      summary:
        'Technology-based solution built and presented for the NASA Space Apps Challenge 2026 at the Chandigarh University local chapter.',
      bullets: [
        'Participated in the NASA Space Apps Challenge 2026 with a project titled "Abandoned, But Not Forgotten."',
        'Collaborated on developing a technology-based solution addressing the challenge theme.',
        'Presented the project at the local chapter hosted by Chandigarh University.',
      ],
      architectureNote:
        'Built under hackathon constraints combining interactive web visualization, data analysis, and AI/ML insights, deployed live on Vercel.',
    },
    {
      id: 'vishuddha-yoga',
      title: 'Vishuddha Yoga',
      category: 'Live Web',
      timeline: 'Selected Live Project',
      featured: false,
      liveUrl: 'https://www.vishuddhayoga.com',
      technologies: ['Web Development', 'Bilingual Content', 'Trial Registration'],
      summary:
        'Yoga and wellness website featuring bilingual content support and an online trial registration experience.',
      bullets: [
        'Yoga and wellness website with bilingual content and online trial registration.',
        'Designed for clear navigation, accessible class discovery, and seamless visitor sign-ups.',
      ],
    },
    {
      id: 'trikal-tours-travels',
      title: 'Trikal Tours & Travels',
      category: 'Live Web',
      timeline: 'Selected Live Project',
      featured: false,
      liveUrl: 'https://www.trikaltourandtravels.com',
      technologies: ['Web Development', 'Travel & Tourism'],
      summary:
        'Live travel and tourism website showcasing curated packages, destinations, and travel services.',
      bullets: [
        'Travel and tourism website built and deployed on a custom domain.',
        'Focused on structured tour presentation and user-friendly destination exploration.',
      ],
    },
    {
      id: 'notes-quizzes-platform',
      title: 'Notes & Quizzes Learning Platform',
      category: 'Live Web',
      timeline: 'Selected Live Project',
      featured: false,
      liveUrl: 'https://web-dev-note-swebsite-79qbzteac-aviral-f96f.vercel.app',
      technologies: ['Web Development', 'Learning Resources', 'Quizzes & Tracking'],
      summary:
        'Educational website focused on structured learning resources, study notes, interactive quizzes, and progress tracking.',
      bullets: [
        'Educational website focused on learning resources, notes, quizzes, and tracking.',
        'Deployed live on Vercel for fast student access.',
      ],
    },
    {
      id: 'soundly-music',
      title: 'Soundly.music',
      category: 'Live Web',
      timeline: 'Selected Live Project',
      featured: false,
      liveUrl: 'https://soundly-mu.vercel.app',
      technologies: ['Web Development', 'Interactive UI', 'Music Streaming'],
      summary:
        'An interactive music streaming platform deployed live on Vercel.',
      bullets: [
        'An interactive music streaming platform with responsive playback controls and modern UI.',
        'Deployed live on Vercel.',
      ],
    },
  ],

  achievements: [
    {
      title: '2nd Runner-Up – Smart India Hackathon (SIH) Internal University Selection Round',
      badge: 'Podium Finish',
      project: 'Smart Pothole Detection and Reporting System',
      description:
        'Recognized for the Smart Pothole Detection and Reporting System at the Smart India Hackathon internal university selection round.',
    },
    {
      title: '7th Position – Parivartan Fest, CGC Landran',
      badge: 'National-Level Ideathon',
      project: 'Smart Pothole Detection Project',
      description:
        'Achieved national-level ideathon recognition for the Smart Pothole Detection project at Parivartan Fest, CGC Landran.',
    },
    {
      title: 'NASA Space Apps Challenge 2026',
      badge: '2026 · Results Awaited',
      project: 'Abandoned, But Not Forgotten',
      liveUrl: 'https://abandoned-but-not-forgottenn-iuvad19j4-aviral-f96f.vercel.app',
      description:
        'Participated in the local chapter hosted by Chandigarh University with the project "Abandoned, But Not Forgotten." (Results Awaited)',
    },
    {
      title: '3+ Interuniversity Hackathons',
      badge: 'Hackathon Experience',
      project: 'Collaborative Rapid Prototyping',
      description:
        'Participated in 3 more Interuniversity Hackathons and gained extensive hands-on engineering, pitching, and team collaboration experience.',
    },
  ],

  interests: [
    {
      title: 'Exploring Emerging Technologies & AI Applications',
      description: 'Experimenting with LLM fine-tuning, computer vision models, RAG pipelines, and modern agentic coding tools.',
      iconKey: 'cpu',
    },
    {
      title: 'Singing and Music',
      description: 'Vocal music and audio appreciation—which also inspired building the Soundly.music web platform.',
      iconKey: 'music',
    },
    {
      title: 'Playing Cricket and Football',
      description: 'Team sports, competitive matchplay, and staying sharp on the field.',
      iconKey: 'trophy',
    },
    {
      title: 'Fitness and Gym Training',
      description: 'Consistent strength training, discipline, and physical conditioning.',
      iconKey: 'dumbbell',
    },
    {
      title: 'Trekking and Adventure Activities',
      description: 'Exploring mountain trails and outdoor adventure across Uttarakhand and beyond.',
      iconKey: 'mountain',
    },
  ],
};
