import { SkillItem, ProjectItem, EducationItem, CertificationItem, ExperienceItem } from '../types';

export const PERSONAL_INFO = {
  name: "S.G. Dhanusri",
  role: "Video Editor & Graphic Designer",
  tagline: "Transforming ideas into high-impact visuals, cinematic edits, and AI-powered storytelling for modern brands.",
  phone: "+91 9500189565",
  email: "sgdhanusrikannan@gmail.com",
  linkedin: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356",
  instagram: "https://instagram.com",
  github: "https://github.com",
  behance: "https://behance.net",
  location: "Coimbatore, Tamil Nadu, India",
  college: "PSG College of Arts and Science",
  degree: "B.Sc. Visual Communication (V Semester)",
  summary: `Creative and detail-oriented B.Sc. Visual Communication student with hands-on experience in video editing, graphic design, AI video creation, and digital marketing. Skilled in crafting YouTube videos, Instagram Reels, promotional videos, product advertisements, posters, logos, and branding materials. Passionate about visual storytelling and creating engaging content for digital platforms with strong communication, creativity, and teamwork skills.`,
  softSkills: [
    "Visual Storytelling",
    "Creativity & Innovation",
    "Effective Communication",
    "Team Collaboration",
    "Time Management",
    "Problem Solving",
    "Rapid Adaptability"
  ],
  languages: [
    { name: "English", proficiency: "Professional Fluent" },
    { name: "Tamil", proficiency: "Native / Mother Tongue" }
  ],
  stats: [
    { label: "Creative Projects", value: "25+" },
    { label: "Video Edits & Reels", value: "60+" },
    { label: "AI Workflows", value: "100%" },
    { label: "Client Satisfaction", value: "99%" }
  ]
};

export const SKILLS_DATA: SkillItem[] = [
  {
    id: "premiere-pro",
    name: "Adobe Premiere Pro",
    category: "Video Editing",
    level: 95,
    experience: "Primary NLE Suite",
    iconName: "Film",
    description: "Multi-cam editing, pacing, dynamic audio syncing, sound effects mixing, color grading, and cinematic transitions.",
    tags: ["Timeline Editing", "Color Grading", "Audio Sync", "Render Optimization"],
    featured: true
  },
  {
    id: "photoshop",
    name: "Adobe Photoshop",
    category: "Graphic Design",
    level: 92,
    experience: "Poster & Asset Suite",
    iconName: "Image",
    description: "Photo manipulation, poster layout composition, raster graphics, thumbnail creation, and visual brand identity.",
    tags: ["Poster Design", "Thumbnails", "Photo Retouching", "Typography Layout"],
    featured: true
  },
  {
    id: "ai-video",
    name: "AI Video Creation",
    category: "AI & Tools",
    level: 90,
    experience: "Generative Video & Audio",
    iconName: "Sparkles",
    description: "AI-assisted animated storytelling, text-to-video pipelines, voiceover synthesis, and prompt-driven cinematic B-roll.",
    tags: ["Script-to-Video", "Voice Synthesis", "Storyboarding", "AI B-Roll"],
    featured: true
  },
  {
    id: "ai-poster",
    name: "AI Poster Creation",
    category: "AI & Tools",
    level: 90,
    experience: "Generative Art & Graphics",
    iconName: "Wand2",
    description: "Designing high-concept aesthetic posters combining AI image generation with refined typographic hierarchy and branding.",
    tags: ["Prompt Engineering", "Concept Posters", "Texture & Lighting", "Visual Aesthetics"],
    featured: true
  },
  {
    id: "capcut",
    name: "CapCut",
    category: "Video Editing",
    level: 94,
    experience: "Fast Viral Social Editing",
    iconName: "Scissors",
    description: "High-tempo Instagram Reels, TikTok-style short videos, speed ramping, beat matching, and animated kinetic subtitles.",
    tags: ["Reels & Shorts", "Speed Ramping", "Auto Captions", "Beat Syncing"],
    featured: true
  },
  {
    id: "canva",
    name: "Canva",
    category: "Graphic Design",
    level: 88,
    experience: "Rapid Social & Marketing",
    iconName: "LayoutGrid",
    description: "Fast-turnaround social media graphics, client presentation decks, promotional flyers, and brand kit design.",
    tags: ["Social Media Posts", "Flyers & Banners", "Marketing Assets", "Brand Kits"],
    featured: true
  },
  {
    id: "storyboarding",
    name: "Storyboarding & Scripting",
    category: "Branding & Marketing",
    level: 85,
    experience: "Pre-production Planning",
    iconName: "FileText",
    description: "Developing narrative arcs, scene breakdowns, shot lists, and scriptwriting for advertisement and animation videos.",
    tags: ["Shot Lists", "Visual Concepts", "Narrative Arc", "Client Pitches"]
  },
  {
    id: "digital-marketing",
    name: "Digital Marketing & Branding",
    category: "Branding & Marketing",
    level: 82,
    experience: "Campaign Strategy",
    iconName: "TrendingUp",
    description: "Social media marketing, audience engagement tactics, YouTube channel optimization, and creative brand consistency.",
    tags: ["Social Media Strategy", "YouTube SEO", "Ad Creatives", "Brand Identity"]
  }
];

export const PROJECTS_DATA: ProjectItem[] = [
  {
    id: "ai-herbal-product-ads",
    title: "AI Product Advertisement Videos",
    category: "AI Video",
    shortDesc: "High-conversion promotional video ads for herbal skincare & haircare products utilizing AI workflows and cinematic color grading.",
    fullDesc: "Crafted a series of dynamic, commercial-grade product advertisement videos tailored for herbal skincare and natural haircare brands. Used AI to generate lush organic nature backgrounds, 3D botanical textures, and fluid transitions combined with precise Premiere Pro editing and color grading.",
    features: [
      "AI-generated realistic organic nature backgrounds and ingredient visuals",
      "Dynamic typography emphasizing product benefits (cruelty-free, 100% natural)",
      "Syncing with upbeat ambient soundscapes for maximum social engagement",
      "Tailored aspect ratios for Instagram Reels (9:16) and YouTube Showcase (16:9)"
    ],
    toolsUsed: ["AI Video Generation", "Adobe Premiere Pro", "Adobe Photoshop", "CapCut"],
    imageUrl: "https://images.unsplash.com/photo-1608248597359-0a56e7279288?auto=format&fit=crop&w=1000&q=80",
    clientType: "Herbal Skincare & Natural Cosmetics Brand",
    stats: [
      { label: "Target ROI", value: "+320% CTR" },
      { label: "Output Formats", value: "9:16 / 16:9" },
      { label: "Turnaround", value: "48 Hours" }
    ],
    liveUrl: "#contact",
    githubOrAssetUrl: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
  },
  {
    id: "ai-story-animation",
    title: "AI Story Animation & Explainer",
    category: "AI Video",
    shortDesc: "Developed end-to-end AI-assisted animated storytelling videos featuring custom characters, scriptwriting, and voice sync.",
    fullDesc: "An animated narrative project showcasing AI-assisted character creation, visual continuity across scenes, emotive storytelling scripts, and sound design. Transformed abstract concepts into relatable animated stories.",
    features: [
      "Original scriptwriting & storyboarding breakdown",
      "AI visual generation with character consistency across scenes",
      "Expressive voiceover matching with pacing and ambient FX",
      "Adobe Premiere Pro master compilation with motion graphics"
    ],
    toolsUsed: ["AI Video Creation", "Adobe Premiere Pro", "Storyboarding", "CapCut"],
    imageUrl: "https://images.unsplash.com/photo-1536240478700-b869070f9279?auto=format&fit=crop&w=1000&q=80",
    clientType: "Educational & Storytelling Channels",
    stats: [
      { label: "Scene Count", value: "18 Scenes" },
      { label: "Resolution", value: "4K UHD" },
      { label: "Audio Sync", value: "100% Precision" }
    ],
    liveUrl: "#contact",
    githubOrAssetUrl: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
  },
  {
    id: "youtube-channel-branding",
    title: "YouTube Channel Visual Branding",
    category: "Branding",
    shortDesc: "Comprehensive YouTube package: banners, logo icons, high-CTR thumbnails, and cohesive video intro/outro branding.",
    fullDesc: "Engineered a visual identity system for content creators. Designed responsive channel banners that adapt flawlessly across mobile, TV, and desktop, alongside high-converting thumbnail templates that dramatically increase click-through rates.",
    features: [
      "Cross-device optimized channel banner (2560x1440)",
      "High-contrast, expressive YouTube thumbnails optimized for CTR",
      "Vector avatar logo icon and brand watermark overlays",
      "Consistent color scheme and typography system"
    ],
    toolsUsed: ["Adobe Photoshop", "Canva", "Graphic Design", "Logo Design"],
    imageUrl: "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?auto=format&fit=crop&w=1000&q=80",
    clientType: "Digital Content Creators & Streamers",
    stats: [
      { label: "CTR Increase", value: "+45%" },
      { label: "Assets Delivered", value: "12+ Creatives" },
      { label: "Brand Match", value: "Consistent" }
    ],
    liveUrl: "#contact",
    githubOrAssetUrl: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
  },
  {
    id: "social-media-content-design",
    title: "Social Media Marketing Campaign Creatives",
    category: "Social Media",
    shortDesc: "High-energy Instagram Reels, promotional carousels, and poster creatives for digital marketing campaigns.",
    fullDesc: "Designed engaging Instagram posts, multi-slide educational carousels, promotional sales banners, and short-form video reels that drove active user engagement and followers for diverse brand campaigns.",
    features: [
      "Eye-catching carousel layouts with visual continuity",
      "Kinetic captions and typography animations in CapCut and Premiere",
      "Optimized promotional posters for digital and print deployment",
      "Aesthetic curation aligned with modern youth trends"
    ],
    toolsUsed: ["CapCut", "Adobe Photoshop", "Canva", "Premiere Pro"],
    imageUrl: "https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=1000&q=80",
    clientType: "E-Commerce & Social Media Brands",
    stats: [
      { label: "Posts Created", value: "40+ Posts" },
      { label: "Engagement", value: "High Reach" },
      { label: "Format", value: "Carousels & Reels" }
    ],
    liveUrl: "#contact",
    githubOrAssetUrl: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
  },
  {
    id: "posters-branding-creatives",
    title: "Posters & Brand Identity Creatives",
    category: "Graphic Design",
    shortDesc: "Curated poster collection and artistic brand identities combining modern typography, AI concepts, and photo composition.",
    fullDesc: "A portfolio of bespoke poster designs created for events, brand launches, and visual communication assignments. Blends bold typography, striking color theory, and fine-tuned Photoshop manipulation.",
    features: [
      "Custom typographic layouts and grid architectures",
      "Visual hierarchy optimized for immediate viewer impact",
      "AI concept exploration refined into high-resolution print ready art",
      "Full vector logo exploration and branding guideline boards"
    ],
    toolsUsed: ["Adobe Photoshop", "AI Poster Creation", "Canva", "Graphic Design"],
    imageUrl: "https://images.unsplash.com/photo-1579783902614-a3fb3927b675?auto=format&fit=crop&w=1000&q=80",
    clientType: "Events & Creative Brand Launches",
    stats: [
      { label: "Resolution", value: "300 DPI Print" },
      { label: "Styles", value: "Modern / Minimal" },
      { label: "Concept Speed", value: "Same Day" }
    ],
    liveUrl: "#contact",
    githubOrAssetUrl: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
  },
  {
    id: "viral-reels-video-editing",
    title: "Dynamic Short-Form Video Reels",
    category: "Video Editing",
    shortDesc: "Punchy, retention-optimized video editing with sound effects, kinetic typography, and seamless transitions.",
    fullDesc: "Engineered high-retention short-form videos with custom motion graphics, sound design (SFX), zoom cuts, color pop, and seamless loop transitions designed to maximize viewer watch time.",
    features: [
      "Pattern interrupts and hook-optimized first 3 seconds",
      "Custom sound effects and musical beat drops",
      "Color grading matched to brand aesthetic",
      "Optimized render presets for Instagram & YouTube Shorts"
    ],
    toolsUsed: ["Adobe Premiere Pro", "CapCut", "Photoshop", "Sound Design"],
    imageUrl: "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=1000&q=80",
    clientType: "Influencers & Brand Campaigns",
    stats: [
      { label: "Avg Retention", value: "85%+" },
      { label: "Pacing", value: "Dynamic Cut" },
      { label: "SFX Layers", value: "10+ Tracks" }
    ],
    liveUrl: "#contact",
    githubOrAssetUrl: "https://www.linkedin.com/in/s-g-dhanusri-b836b8356"
  }
];

export const EDUCATION_DATA: EducationItem[] = [
  {
    id: "bsc-viscom",
    degree: "B.Sc. Visual Communication",
    institution: "PSG College of Arts and Science",
    location: "Coimbatore, Tamil Nadu",
    duration: "2024 – 2027 (Current – V Semester)",
    status: "In Progress",
    highlights: [
      "In-depth coursework in Video Production, Film Editing, Storyboarding, and Media Studies",
      "Extensive studio practicals in Graphic Design, Digital Imaging, and Animation",
      "Specialized research and projects in AI-assisted visual media and advertising strategies",
      "Active participant in media exhibitions and department creative workshops"
    ]
  },
  {
    id: "hsc-12th",
    degree: "12th Higher Secondary Certificate (HSC)",
    institution: "State Board of School Examinations",
    location: "Tamil Nadu, India",
    duration: "Completed",
    grade: "70.1%",
    status: "Completed",
    highlights: [
      "Built strong foundation in communication, analytical thinking, and arts",
      "Participated in school cultural design, poster competitions, and event presentations"
    ]
  },
  {
    id: "sslc-10th",
    degree: "10th Secondary School Leaving Certificate (SSLC)",
    institution: "State Board of School Examinations",
    location: "Tamil Nadu, India",
    duration: "Completed",
    grade: "57.6%",
    status: "Completed",
    highlights: [
      "Developed passion for digital visual media, computer arts, and video editing early on"
    ]
  }
];

export const CERTIFICATIONS_DATA: CertificationItem[] = [
  {
    id: "cert-ai-video",
    title: "AI Video Creator Certification",
    issuer: "Specialized AI Media & Video Production Program",
    year: "2024",
    skillsGained: [
      "AI Prompt Engineering for Video",
      "Text-to-Video Generators",
      "Voiceover AI Synthesis",
      "Generative B-Roll Integration"
    ]
  },
  {
    id: "cert-digital-marketing",
    title: "Digital Marketing Certification",
    issuer: "Digital Marketing & Brand Strategy Academy",
    year: "2024",
    skillsGained: [
      "Social Media Campaign Management",
      "Content Marketing & CTR Optimization",
      "Audience Targeting & Analytics",
      "Visual Brand Consistency"
    ]
  },
  {
    id: "cert-viscom-skills",
    title: "Visual Communication & Design Excellence",
    issuer: "PSG College of Arts and Science / Media Wing",
    year: "2024",
    skillsGained: [
      "Adobe Suite Masterclass",
      "Advanced Video Editing & Color Grading",
      "Storyboarding & Screenplay Frameworks"
    ]
  }
];

export const EXPERIENCE_DATA: ExperienceItem[] = [
  {
    id: "exp-freelance",
    role: "Freelance Video Editor & Graphic Designer",
    company: "Creative Studio & Independent Clients",
    period: "2023 – Present",
    type: "Freelance / Remote",
    description: "Collaborating with e-commerce brands, content creators, and local businesses to create high-performing visual assets.",
    achievements: [
      "Produced 25+ promotional AI product videos for herbal skincare and cosmetic brands",
      "Created dozens of Instagram reels with custom sound design and retention-focused pacing",
      "Designed full YouTube branding kits (banners, logos, thumbnails) improving channel CTR",
      "Formulated visual storytelling workflows integrating AI tools to reduce production turnaround by 50%"
    ]
  }
];
