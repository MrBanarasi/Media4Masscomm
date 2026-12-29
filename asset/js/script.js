const M4M_CONFIG = {
  googleScriptUrl: "https://script.google.com/macros/s/AKfycbxef_sQbjmAGjpUcZfWDtZ_knxOy3G8k6fC-tbHzhABOdEiERQqnYMPYPRx_tVKAEo8GA/exec",

  // Optional: Backend/Edge proxy URL if an LLM endpoint is ever wired (keep all secret API keys server-side only)
  chatbotProxyUrl: "",

  // Optional: Paste Supabase Project URL & Public Anon Key here for cross-device live chat & CRM capture
  supabasePublic: {
    url: "",
    anonKey: ""
  },

  // Social media URLs (automatically applied to footer icons)
  socialLinks: {
    instagram: "https://www.instagram.com/media4masscomm_private_limited",
    whatsapp: "https://wa.me/919871509943",
    linkedin: "https://www.linkedin.com/company/media-4-masscomm-private-limited/",
    pinterest: "https://www.pinterest.com/",
    facebook: "https://www.facebook.com/",
    x: "https://x.com/"
  },

  clientLogos: [
    "img/portfolio/brand logo/278.png",
    "img/portfolio/brand logo/279.png",
    "img/portfolio/brand logo/280.png",
    "img/portfolio/brand logo/281.png",
    "img/portfolio/brand logo/282.png",
    "img/portfolio/brand logo/283.png",
    "img/portfolio/brand logo/284.png",
    "img/portfolio/brand logo/285.png",
    "img/portfolio/brand logo/286.png",
    "img/portfolio/brand logo/287.png",
    "img/portfolio/brand logo/288.png",
    "img/portfolio/brand logo/289.png",
    "img/portfolio/brand logo/290.png",
    "img/portfolio/brand logo/291.png",
    "img/portfolio/brand logo/292.png",
    "img/portfolio/brand logo/293.png",
    "img/portfolio/brand logo/294.png",
    "img/portfolio/brand logo/295.png",
    "img/portfolio/brand logo/296.png",
    "img/portfolio/brand logo/297.png",
    "img/portfolio/brand logo/298.png",
    "img/portfolio/brand logo/299.png",
    "img/portfolio/brand logo/300.png"
  ],

  sixRowImages: [
    [
      "img/portfolio/main/17.png",
      "img/portfolio/main/232.png",
      "img/portfolio/main/244.png",
      "img/portfolio/main/254.png",
      "img/portfolio/main/263.jpg",
      "img/portfolio/main/269.jpg",
      "img/portfolio/main/275.jpg"
    ],
    [
      "img/portfolio/main/18.png",
      "img/portfolio/main/233.png",
      "img/portfolio/main/246.png",
      "img/portfolio/main/256.jpg",
      "img/portfolio/main/264.jpg",
      "img/portfolio/main/270.jpg"
    ],
    [
      "img/portfolio/main/21.png",
      "img/portfolio/main/234.png",
      "img/portfolio/main/249.png",
      "img/portfolio/main/257.jpg",
      "img/portfolio/main/265.jpg",
      "img/portfolio/main/271.jpg"
    ],
    [
      "img/portfolio/main/23.png",
      "img/portfolio/main/241.png",
      "img/portfolio/main/251.png",
      "img/portfolio/main/259.jpg",
      "img/portfolio/main/266.jpg",
      "img/portfolio/main/272.jpg"
    ],
    [
      "img/portfolio/main/115.jpg",
      "img/portfolio/main/242.png",
      "img/portfolio/main/252.png",
      "img/portfolio/main/261.jpg",
      "img/portfolio/main/267.jpg",
      "img/portfolio/main/273.jpg"
    ],
    [
      "img/portfolio/main/230.png",
      "img/portfolio/main/243.png",
      "img/portfolio/main/253.png",
      "img/portfolio/main/262.jpg",
      "img/portfolio/main/268.png",
      "img/portfolio/main/274.jpg"
    ]
  ],

  // Instagram Reel URLs rendered via official embed.js
  workReels: [
    "https://www.instagram.com/reel/DgKBS-OzlN9/",
    "https://www.instagram.com/reel/DgHv3MXzj_w/",
    "https://www.instagram.com/reel/Dfrh35HzIzp/",
    "https://www.instagram.com/reel/DfpFlgSz6OO/",
    "https://www.instagram.com/reel/DfkAeVbzOwR/",
    "https://www.instagram.com/reel/DfbtowBhLaN/",
    "https://www.instagram.com/reel/DfKbjIgTZQx/",
    "https://www.instagram.com/reel/DfIFaZvzp6Y/",
    "https://www.instagram.com/reel/De9Ccq2zDH8/",
    "https://www.instagram.com/reel/Det0uzhhFLJ/",
    "https://www.instagram.com/reel/Del_QsTTq9s/",
    "https://www.instagram.com/reel/DeZXKCrTkpw/"
  ],

  renderVsActual: [
    { renderImg: "img/portfolio/3d/24 3d.png", actualImg: "img/portfolio/3d/24 real.png" },
    { renderImg: "img/portfolio/3d/30 3d.png", actualImg: "img/portfolio/3d/30 real.png" },
    { renderImg: "img/portfolio/3d/106 3d.png", actualImg: "img/portfolio/3d/106 real.jpg" },
    { renderImg: "img/portfolio/3d/108 3d.jpg", actualImg: "img/portfolio/3d/108 real.jpg" },
    { renderImg: "img/portfolio/3d/110 3d.jpg", actualImg: "img/portfolio/3d/110 real.jpg" },
    { renderImg: "img/portfolio/3d/117 3d.jpg", actualImg: "img/portfolio/3d/117 real.jpg" },
    { renderImg: "img/portfolio/3d/119 3d.jpg", actualImg: "img/portfolio/3d/119 real.jpg" },
    { renderImg: "img/portfolio/3d/130 3d.jpg", actualImg: "img/portfolio/3d/130 real.jpg" },
    { renderImg: "img/portfolio/3d/139 3d.jpg", actualImg: "img/portfolio/3d/139 real.jpg" },
    { renderImg: "img/portfolio/3d/142 3d.jpg", actualImg: "img/portfolio/3d/143 real.jpg" },
    { renderImg: "img/portfolio/3d/149 3d.jpg", actualImg: "img/portfolio/3d/149 real.jpg" },
    { renderImg: "img/portfolio/3d/150 3d.jpg", actualImg: "img/portfolio/3d/150 real.jpg" },
    { renderImg: "img/portfolio/3d/169 3d.jpg", actualImg: "img/portfolio/3d/169 real.jpg" },
    { renderImg: "img/portfolio/3d/170 3d.jpg", actualImg: "img/portfolio/3d/170 real.jpg" },
    { renderImg: "img/portfolio/3d/191 3d.jpg", actualImg: "img/portfolio/3d/191 real.jpg" },
    { renderImg: "img/portfolio/3d/192 3d.jpg", actualImg: "img/portfolio/3d/192 real.jpg" },
    { renderImg: "img/portfolio/3d/198 3d.jpg", actualImg: "img/portfolio/3d/198 real.jpg" },
    { renderImg: "img/portfolio/3d/201 3d.jpg", actualImg: "img/portfolio/3d/201 real.jpg" }
  ],

  remainingImages: [
    "img/portfolio/gallery/32.png",
    "img/portfolio/gallery/33.png",
    "img/portfolio/gallery/34.png",
    "img/portfolio/gallery/35.png",
    "img/portfolio/gallery/36.png",
    "img/portfolio/gallery/37.png",
    "img/portfolio/gallery/38.png",
    "img/portfolio/gallery/39.png",
    "img/portfolio/gallery/40.png",
    "img/portfolio/gallery/41.png",
    "img/portfolio/gallery/42.png",
    "img/portfolio/gallery/43.png",
    "img/portfolio/gallery/44.png",
    "img/portfolio/gallery/45.png",
    "img/portfolio/gallery/46.png",
    "img/portfolio/gallery/75.png",
    "img/portfolio/gallery/76.png",
    "img/portfolio/gallery/77.png",
    "img/portfolio/gallery/78.png",
    "img/portfolio/gallery/79.png",
    "img/portfolio/gallery/80.png",
    "img/portfolio/gallery/81.png",
    "img/portfolio/gallery/82.png",
    "img/portfolio/gallery/83.png",
    "img/portfolio/gallery/84.png",
    "img/portfolio/gallery/85.png",
    "img/portfolio/gallery/86.png",
    "img/portfolio/gallery/87.png",
    "img/portfolio/gallery/88.png",
    "img/portfolio/gallery/89.png",
    "img/portfolio/gallery/90.png",
    "img/portfolio/gallery/91.png",
    "img/portfolio/gallery/92.png",
    "img/portfolio/gallery/93.png",
    "img/portfolio/gallery/94.png",
    "img/portfolio/gallery/95.png",
    "img/portfolio/gallery/96.png",
    "img/portfolio/gallery/97.png",
    "img/portfolio/gallery/98.png",
    "img/portfolio/gallery/99.png",
    "img/portfolio/gallery/100.png",
    "img/portfolio/gallery/101.png",
    "img/portfolio/gallery/102.png",
    "img/portfolio/gallery/103.png",
    "img/portfolio/gallery/226.png",
    "img/portfolio/gallery/227.png",
    "img/portfolio/gallery/228.png",
    "img/portfolio/gallery/229.png",
    "img/portfolio/other/19.png",
    "img/portfolio/other/22.png",
    "img/portfolio/other/26.png",
    "img/portfolio/other/27.png",
    "img/portfolio/other/28.png",
    "img/portfolio/other/29.png",
    "img/portfolio/other/49.png",
    "img/portfolio/other/50.png",
    "img/portfolio/other/51.png",
    "img/portfolio/other/52.png",
    "img/portfolio/other/57.png",
    "img/portfolio/other/58.png",
    "img/portfolio/other/59.png",
    "img/portfolio/other/60.png",
    "img/portfolio/other/65.png",
    "img/portfolio/other/66.png",
    "img/portfolio/other/67.png",
    "img/portfolio/other/112.jpg",
    "img/portfolio/other/113.jpg",
    "img/portfolio/other/116.jpg",
    "img/portfolio/other/121.jpg",
    "img/portfolio/other/122.jpg",
    "img/portfolio/other/123.jpg",
    "img/portfolio/other/124.jpg",
    "img/portfolio/other/125.jpg",
    "img/portfolio/other/126.jpg",
    "img/portfolio/other/127.jpg",
    "img/portfolio/other/128.jpg",
    "img/portfolio/other/129.jpg",
    "img/portfolio/other/131.jpg",
    "img/portfolio/other/133.jpg",
    "img/portfolio/other/134.jpg",
    "img/portfolio/other/135.jpg",
    "img/portfolio/other/136.jpg",
    "img/portfolio/other/137.jpg",
    "img/portfolio/other/138.jpg",
    "img/portfolio/other/140.jpg",
    "img/portfolio/other/144.jpg",
    "img/portfolio/other/145.jpg",
    "img/portfolio/other/146.jpg",
    "img/portfolio/other/147.jpg",
    "img/portfolio/other/148.jpg",
    "img/portfolio/other/151.jpg",
    "img/portfolio/other/154.jpg",
    "img/portfolio/other/155.jpg",
    "img/portfolio/other/156.jpg",
    "img/portfolio/other/157.jpg",
    "img/portfolio/other/158.jpg",
    "img/portfolio/other/159.jpg",
    "img/portfolio/other/160.jpg",
    "img/portfolio/other/161.jpg",
    "img/portfolio/other/162.jpg",
    "img/portfolio/other/163.jpg",
    "img/portfolio/other/164.jpg",
    "img/portfolio/other/165.jpg",
    "img/portfolio/other/166.jpg",
    "img/portfolio/other/167.jpg",
    "img/portfolio/other/168.jpg",
    "img/portfolio/other/173.jpg",
    "img/portfolio/other/174.jpg",
    "img/portfolio/other/175.jpg",
    "img/portfolio/other/176.jpg",
    "img/portfolio/other/177.jpg",
    "img/portfolio/other/178.jpg",
    "img/portfolio/other/179.jpg",
    "img/portfolio/other/180.jpg",
    "img/portfolio/other/181.jpg",
    "img/portfolio/other/182.jpg",
    "img/portfolio/other/183.jpg",
    "img/portfolio/other/184.jpg",
    "img/portfolio/other/185.jpg",
    "img/portfolio/other/186.jpg",
    "img/portfolio/other/187.jpg",
    "img/portfolio/other/188.jpg",
    "img/portfolio/other/189.jpg",
    "img/portfolio/other/190.jpg",
    "img/portfolio/other/195.jpg",
    "img/portfolio/other/196.jpg",
    "img/portfolio/other/197.jpg",
    "img/portfolio/other/203.jpg",
    "img/portfolio/other/204.jpg",
    "img/portfolio/other/205.jpg",
    "img/portfolio/other/206.jpg",
    "img/portfolio/other/207.jpg",
    "img/portfolio/other/208.jpg",
    "img/portfolio/other/209.jpg",
    "img/portfolio/other/210.jpg",
    "img/portfolio/other/211.jpg",
    "img/portfolio/other/212.jpg",
    "img/portfolio/other/213.jpg",
    "img/portfolio/other/214.jpg",
    "img/portfolio/other/215.jpg",
    "img/portfolio/other/216.jpg",
    "img/portfolio/other/217.jpg",
    "img/portfolio/other/218.jpg",
    "img/portfolio/other/219.jpg",
    "img/portfolio/other/220.jpg",
    "img/portfolio/other/221.jpg",
    "img/portfolio/other/222.jpg",
    "img/portfolio/other/223.jpg",
    "img/portfolio/other/224.jpg",
    "img/portfolio/other/225.jpg",
    "img/portfolio/other/231.png",
    "img/portfolio/other/235.png",
    "img/portfolio/other/236.png",
    "img/portfolio/other/237.png",
    "img/portfolio/other/238.png",
    "img/portfolio/other/239.png",
    "img/portfolio/other/240.png",
    "img/portfolio/other/245.png",
    "img/portfolio/other/247.png",
    "img/portfolio/other/248.png",
    "img/portfolio/other/250.png",
    "img/portfolio/other/255.png",
    "img/portfolio/other/258.jpg",
    "img/portfolio/other/260.jpg"
  ],

  teamImages: {
    director1: "img/portfolio/person/sunil.webp",
    director2: "img/portfolio/person/shubham.webp"
  },

  teamData: {
    directors: [
      {
        name: "Mr. Sunil Negi",
        initials: "SN",
        roleKey: "role_dir_ops",
        roleDefault: "Director – Operations",
        expKey: "exp_dir_ops",
        expDefault: "12+ Years in Event Production & Logistics",
        bioKey: "bio_dir_ops",
        bioDefault: "Spearheads pan-India production, structural fabrication, vendor ecosystems, and live event logistics—ensuring every complex stage, pavilion, and site installation is delivered safely and on schedule.",
        photo: "img/portfolio/person/sunil.webp"
      },
      {
        name: "Mr. Shubham Varshney",
        initials: "SV",
        roleKey: "role_dir_biz",
        roleDefault: "Director – Business",
        expKey: "exp_dir_biz",
        expDefault: "7+ Years in Brand Strategy & Corporate Events",
        bioKey: "bio_dir_biz",
        bioDefault: "Drives enterprise client relationships, creative pitch strategy, and experiential campaign architecture—aligning brand vision with measurable on-ground engagement across India.",
        photo: "img/portfolio/person/shubham.webp"
      }
    ],
    heads: [
      {
        name: "Archana Bajpai",
        initials: "AB",
        roleKey: "role_chro",
        roleDefault: "CHRO",
        deptKey: "dept_tag_hr",
        deptDefault: "Human Resources & Culture",
        bioKey: "bio_chro",
        bioDefault: "Leads organizational strategy, talent acquisition, leadership development, and workplace culture across M4M’s creative and operational teams.",
        photo: "img/portfolio/person/archana.webp"
      },
      {
        name: "Anuj Vishwakarma",
        initials: "AV",
        roleKey: "role_creative_head",
        roleDefault: "Creative Head",
        deptKey: "dept_tag_creative",
        deptDefault: "3D Design & Brand Visuals",
        bioKey: "bio_creative_head",
        bioDefault: "Directs 3D event visualization, exhibition pavilion aesthetics, Anamorphic LED storytelling, and high-impact brand design standards.",
        photo: "img/portfolio/person/anuj.webp"
      },
      {
        name: "Sachin Saini",
        initials: "SS",
        roleKey: "role_finance_head",
        roleDefault: "Finance Head",
        deptKey: "dept_tag_finance",
        deptDefault: "Finance & Commercial Strategy",
        bioKey: "bio_finance_head",
        bioDefault: "Oversees financial planning, commercial budgeting, vendor governance, and audit-ready fiscal operations for large-scale enterprise mandates.",
        photo: "img/portfolio/person/sachin.webp"
      },
      {
        name: "Sanjay Singh",
        initials: "SS",
        roleKey: "role_op_head",
        roleDefault: "Operation Head",
        deptKey: "dept_tag_ops",
        deptDefault: "Pan-India Execution",
        bioKey: "bio_op_head",
        bioDefault: "Commands end-to-end production workflows, multi-city site rollouts, quality benchmarks, and on-ground team deployment across India.",
        photo: "img/portfolio/person/sanjay.webp"
      }
    ],
    operations: [
      {
        name: "Abhishek Singh Rawat",
        initials: "AR",
        roleKey: "role_sr_op_mgr",
        roleDefault: "Sr. Operation Manager",
        deptKey: "dept_tag_ops_lead",
        deptDefault: "Senior Operations Lead",
        bioKey: "bio_sr_op_mgr",
        bioDefault: "Manages flagship corporate events, Grand Allotment Days, and complex multi-vendor exhibition setups with tight timeline discipline.",
        photo: "img/portfolio/person/abhishek.webp"
      },
      {
        name: "Shikha Sharma",
        initials: "SS",
        roleKey: "role_op_mgr",
        roleDefault: "Operation Manager",
        deptKey: "dept_tag_ops_exec",
        deptDefault: "Events & Client Coordination",
        bioKey: "bio_op_mgr_1",
        bioDefault: "Coordinates live show logistics, client deliverables, RWA activation schedules, and hospitality execution on the ground.",
        photo: "img/portfolio/person/shikha.webp"
      },
      {
        name: "Harsh Singh",
        initials: "HS",
        roleKey: "role_op_mgr",
        roleDefault: "Operation Manager",
        deptKey: "dept_tag_ops_site",
        deptDefault: "Site Branding & Fabrication",
        bioKey: "bio_op_mgr_2",
        bioDefault: "Supervises on-site branding installations, architectural LED signage, outdoor totems, and production quality checks.",
        photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=400&q=80"
      }
    ]
  },

  testimonials: [
    {
      name: "Rajesh Malhotra",
      designation: "VP – Marketing",
      company: "Godrej Properties",
      photo: "https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=200&q=80",
      quote: "Media 4 Masscomm executed our Grand Allotment Day and Channel Partner Meet with zero flaws. Their 3D visualization matched the final stage 100%."
    },
    {
      name: "Ananya Deshmukh",
      designation: "Head – Brand Experience",
      company: "Sobha Realty",
      photo: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=200&q=80",
      quote: "From perimeter site branding to backlit architectural signage across Gurugram and Bengaluru, their fabrication finish and speed are unmatched."
    },
    {
      name: "Vikramaditya Nair",
      designation: "National Events Manager",
      company: "Vredestein Tyres",
      photo: "https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=200&q=80",
      quote: "Their Anamorphic LED installation and exhibition booth drew the highest footfall at our national launch showcase."
    },
    {
      name: "Priya Kapoor",
      designation: "Associate Director – Marcom",
      company: "Emaar India",
      photo: "https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=200&q=80",
      quote: "Every luxury launch setup felt bespoke and disciplined. M4M’s production team handled tight hotel timelines effortlessly."
    },
    {
      name: "Sandeep Kulkarni",
      designation: "GM – Regional Marketing",
      company: "Brigade Group",
      photo: "https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=200&q=80",
      quote: "Their multi-city coordination for our South and NCR roadshows gave us consistent branding standards at every venue."
    },
    {
      name: "Meera Krishnan",
      designation: "Lead – Experiential & BTL",
      company: "BPTP",
      photo: "https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80",
      quote: "Our residential RWA carnivals and site activations achieved record family engagement and qualified walk-ins."
    },
    {
      name: "Arjun Khanna",
      designation: "DGM – Brand & OOH",
      company: "Smart World Developers",
      photo: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80",
      quote: "From highway unipoles to glowing monolith totems, Media 4 Masscomm elevated our Golf Course Extension Road visibility."
    },
    {
      name: "Neha Verma",
      designation: "Senior Manager – Corporate Events",
      company: "Eldeco Group",
      photo: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=200&q=80",
      quote: "Transparent budgeting, punctual rigging, and zero last-minute surprises—truly a dependable turnkey agency."
    },
    {
      name: "Karanveer Bedi",
      designation: "Head – Channel Relations",
      company: "Alphacorp",
      photo: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80",
      quote: "Our annual Channel Partner Gala looked extraordinary. Audio clarity, stage lighting, and hospitality were top-tier."
    },
    {
      name: "Ritu Chauhan",
      designation: "Brand Lead",
      company: "Silverglades",
      photo: "https://images.unsplash.com/photo-1531746020798-e6953c6e8e04?auto=format&fit=crop&w=200&q=80",
      quote: "Their sales gallery branding and backlit 3D signage brought refined luxury to our flagship project experience center."
    },
    {
      name: "Siddharth Mehta",
      designation: "Marketing Head – North",
      company: "Kalpataru Limited",
      photo: "https://images.unsplash.com/photo-1556157382-97eda2d62296?auto=format&fit=crop&w=200&q=80",
      quote: "Precision carpentry and crisp UV print quality made our exhibition pavilion stand out across the entire expo floor."
    },
    {
      name: "Devansh Aggarwal",
      designation: "Director – Growth & Brand",
      company: "Roots Developers",
      photo: "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&w=200&q=80",
      quote: "Media 4 Masscomm handles site branding, outdoor hoardings, and launch events under one roof with unmatched ownership."
    }
  ]
};

const TRANSLATIONS = {
  en: {
    nav_home: "Home", nav_about: "About", nav_service: "Service", nav_work: "Our Work",
    nav_team: "Team", nav_blog: "Blog", nav_workbench: "Writer Workbench", nav_contact: "Contact Us", nav_career: "Career", nav_privacy: "Privacy Policy",
    srv_menu_event: "Event", srv_menu_exhibition: "Exhibition", srv_menu_site: "Site Branding",
    srv_menu_outdoor: "Out Door Branding", srv_menu_rwa: "RWA Activities",
    btn_top: "Back to Top ↑",

    hero_tag: "Events • Exhibitions • Site Branding",
    hero_title: 'Welcome to <span class="gold-gradient-text">Media 4 Masscomm</span>',
    hero_sub: "Empowering brands across India with unforgettable corporate events, bespoke exhibitions, RWA activations, and architectural site branding.",
    hero_cta_work: "Explore Our Work", hero_cta_contact: "Get In Touch",
    clients_heading: "Our Esteemed Clients",
    about_heading: "Experience & Work Done",
    about_text: "Media 4 Masscomm Private Limited (Media 4 Masscomm Pvt. Ltd. / M4M) is a full-service experiential marketing, event production, exhibition fabrication, and site branding agency delivering end-to-end execution across India.",
    stat_exp: "Years Experience", stat_projects: "Work Done", stat_clients: "Enterprise Brands", stat_cities: "Cities Across India",
    services_heading: "Our Core Services",
    srv_1: "Event", srv_1_desc: "Corporate launches, channel partner meets, award galas, sound & stage lighting.",
    srv_2: "Exhibition", srv_2_desc: "Custom 3D pavilions, expo stalls, and anamorphic LED installations.",
    srv_3: "RWA Activities", srv_3_desc: "Residential society carnivals, marathons, sports tournaments & live engagement.",
    srv_4: "Site Branding", srv_4_desc: "Architectural facades, backlit LED signage, directional totems & experience centers.",
    srv_5: "Out Door Branding", srv_5_desc: "High-impact OOH hoardings, unipoles, transit media, and city-wide perimeter displays.",
    marquee_gallery_heading: "Work Showcase Stream",
    reels_heading: "Live Work & Instagram Reels",
    reels_sub: "Watch our live on-ground event executions directly below",
    render_actual_heading: "3D Render vs Actual Work",
    label_3d: "3D Render", label_actual: "Actual Work",
    full_gallery_heading: "Complete Image Gallery",
    team_heading: "Leadership Team",
    testimonial_heading: "Client Testimonials",
    contact_heading: "Contact Us", career_heading: "Career at M4M",
    btn_send: "Send Inquiry", btn_apply: "Apply Now",

    breadcrumb_about: "About Us",
    about_hero_tag: "Who We Are • Media 4 Masscomm Pvt. Ltd.",
    about_hero_title: 'Turning Bold Concepts Into <span class="gold-gradient-text">Iconic Brand Experiences</span>',
    about_hero_sub: "Headquartered in Gurugram, Media 4 Masscomm Pvt. Ltd. is a turnkey experiential marketing, corporate event production, exhibition fabrication, RWA activation, and architectural site branding agency trusted across India.",
    cta_story: "Discover Our Journey", cta_partner: "Partner With Us",
    story_kicker: "Our Story & Heritage",
    story_heading: "Precision Fabrication Meets Experiential Storytelling",
    story_p1: "Built on over 12 years of hands-on industry mastery, Media 4 Masscomm Pvt. Ltd. bridges the gap between high-concept creative visualization and flawless on-ground execution. Whether orchestrating high-stakes real estate Allotment Days, engineering custom 3D exhibition pavilions, or illuminating towering corporate facades, we bring discipline, speed, and luxury craftsmanship to every square foot.",
    story_p2: "Our multidisciplinary team of 3D visualizers, structural fabricators, AV specialists, and client servicing strategists operates as a single cohesive unit—ensuring every 3D render we present translates into an exact, high-impact physical reality on event day.",
    highlight_1_title: "100% Render Fidelity", highlight_1_desc: "Seamless alignment from 3D stage concepts to live setups.",
    highlight_2_title: "Turnkey Pan-India", highlight_2_desc: "End-to-end logistics & fabrication across 25+ Indian cities.",
    impact_heading: "Our Footprint in Numbers",
    impact_sub: "Measured by scale, client trust, and consistent delivery across corporate India.",
    purpose_kicker: "Guiding Principles", purpose_heading: "Vision, Mission & Craftsmanship",
    vision_title: "Our Vision", vision_desc: "To be India’s most trusted experiential partner—redefining how brands connect with audiences through architectural site branding, immersive events, and next-generation Anamorphic LED storytelling.",
    mission_title: "Our Mission", mission_desc: "To deliver zero-compromise production quality, rapid turnaround, and cost-efficient turnkey execution backed by in-house 3D design, rigorous quality checks, and passionate on-site teams.",
    promise_title: "Our Promise", promise_desc: "What you approve in 3D is what stands on the ground. Every pavilion, gala stage, RWA carnival, and illuminated totem is engineered for visual prestige and structural reliability.",
    cap_kicker: "Core Capabilities", cap_heading: "Four Pillars of Excellence", cap_link: "Explore Live Work Showcase →",
    process_kicker: "How We Deliver", process_heading: "Concept to Ground Execution",
    step_1_title: "Brief & Ideation", step_1_desc: "Site recce, brand objective alignment, spatial planning, and experiential strategy tailored to your audience.",
    step_2_title: "3D Visualization", step_2_desc: "Photorealistic 3D renders, lighting simulations, Anamorphic content mapping, and engineering blueprints.",
    step_3_title: "Fabrication & Print", step_3_desc: "Precision carpentry, metal trussing, acrylic & LED fabrication, and high-resolution UV branding finishes.",
    step_4_title: "Live Orchestration", step_4_desc: "On-time rigging, AV & lighting show-calling, hospitality management, and post-event handover.",
    why_kicker: "The M4M Advantage", why_heading: "Why Leading Brands Trust Us",
    why_1_t: "Real Estate & Enterprise Specialists", why_1_d: "Deep domain experience executing Grand Allotment Days, Channel Partner Meets, and experience-center branding for India’s top developers.",
    why_2_t: "Anamorphic & Digital Innovation", why_2_d: "Showstopping 3D Anamorphic LED walls and immersive visual domes engineered to command maximum social and physical footfall.",
    why_3_t: "Rapid Multi-City Deployment", why_3_d: "Synchronized execution capabilities across Gurugram, Delhi NCR, Bengaluru, Mumbai, Pune, Lucknow, and 25+ key markets.",
    why_4_t: "Single-Window Accountability", why_4_d: "One dedicated project lead from initial 3D concept through electrical safety, structural stability, and live show management.",
    why_5_t: "Architectural Finish Standards", why_5_d: "Weather-resistant outdoor totems, seamless backlit signage, and premium-grade materials built for long-term site presence.",
    why_6_t: "650+ Proven Deliveries", why_6_d: "Over a decade of zero-miss deadlines, transparent budgeting, and repeat partnerships with 45+ enterprise organizations.",
    team_kicker: "Board of Directors",
    dir1_role: "Director – Operations", dir1_exp: "12+ Years in Event Production & Logistics",
    dir1_bio: "Spearheads pan-India production, structural fabrication, vendor ecosystems, and live event logistics—ensuring every complex stage, pavilion, and site installation is delivered safely and on schedule.",
    dir2_role: "Director – Business", dir2_exp: "7+ Years in Brand Strategy & Corporate Events",
    dir2_bio: "Drives enterprise client relationships, creative pitch strategy, and experiential campaign architecture—aligning brand vision with measurable on-ground engagement across India.",
    clients_kicker: "Trusted Partnerships",
    cta_kicker: "Let’s Build Together", cta_heading: "Ready to Elevate Your Next Brand Experience?",
    cta_desc: "Visit us at 101, 1st Floor, Vipul Business Park, Central Park II Road, Vipul World, Sector 48, Gurugram, Haryana, or reach out to discuss your upcoming event, exhibition, RWA activation, or site branding mandate.",
    cta_btn_contact: "Start a Project", cta_btn_work: "View Our Work", cta_btn_career: "Join Our Team",

    breadcrumb_service: "Services",
    srv_hero_tag: "End-to-End Turnkey Solutions • Pan-India",
    srv_hero_title: 'Five Pillars of <span class="gold-gradient-text">Experiential Mastery</span>',
    srv_hero_sub: "From bespoke 3D exhibition pavilions and grand corporate events to architectural site branding, outdoor OOH displays, and community RWA activations—we deliver 100% concept-to-ground execution.",
    srv_1_long: "We orchestrate high-stakes corporate launches, Grand Allotment Days for premier real estate developers, Channel Partner Meets, and black-tie award galas with zero-error live production.",
    srv_2_long: "Architectural 3D exhibition pavilions, custom multi-tier trade show stalls, and showstopping Anamorphic LED installations engineered to command maximum visitor footfall.",
    srv_4_long: "Elevate real estate project sites, sales lounges, and corporate campuses with weather-proof architectural facades, backlit acrylic LED signage, directional totems, and luxury experience-center interiors.",
    srv_5_long: "Dominate arterial highways and urban corridors with large-format OOH hoardings, unipoles, gantry displays, perimeter site walls, and high-visibility transit media across 25+ cities.",
    srv_3_long: "Connect directly with premium residential communities through vibrant society carnivals, festive melas, morning wellness marathons, sports tournaments, and hyper-local product demos.",
    btn_quote: "Request Quote", btn_see_work: "View Projects",
    srv_cta_kicker: "Pan-India Execution", srv_cta_title: "Need a Custom Turnkey Proposal?",
    srv_cta_sub: "Share your event date, exhibition booth size, or site branding locations and our Gurugram team will prepare a tailored 3D concept and commercial plan.",
    btn_contact_now: "Get a Custom Proposal",

    breadcrumb_work: "Our Work",
    work_hero_tag: "650+ Executed Mandates • Pan-India Portfolio",
    work_hero_title: 'Showcasing <span class="gold-gradient-text">Live Executions & Craft</span>',
    work_hero_sub: "Explore our continuous on-ground reels, 3D Render vs Actual Work comparisons, and multi-city portfolio across luxury real estate, automotive, and enterprise sectors.",

    breadcrumb_team: "Our Team",
    team_hero_tag: "Leadership & Core Specialists • M4M",
    team_hero_title: 'The People Powering <span class="gold-gradient-text">Every Execution</span>',
    team_hero_sub: "From strategic vision and 3D creative direction to finance governance, talent leadership, and relentless on-ground operations—meet the professionals driving Media 4 Masscomm Pvt. Ltd. across India.",
    filter_all: "All Members (9)", filter_directors: "Board of Directors", filter_heads: "Department Heads", filter_ops: "Operations Managers",
    dir_kicker: "Founding Leadership", dir_heading: "Board of Directors",
    heads_kicker: "Functional Pillars", heads_heading: "Executive & Department Heads",
    heads_sub: "Leading people strategy, creative excellence, financial discipline, and pan-India operational scale.",
    ops_kicker: "On-Ground Command", ops_heading: "Operations Management Team",
    ops_sub: "Executing stages, exhibition pavilions, RWA activations, and site branding installations with zero-delay precision.",
    dept_kicker: "Cross-Functional Synergy", dept_heading: "How Our Teams Work Together",
    dept_1_t: "People & Culture", dept_1_d: "Building high-performance teams, fostering leadership accountability, and supporting pan-India talent growth.",
    dept_2_t: "Creative & 3D Studio", dept_2_d: "Concept ideation, photorealistic 3D pavilion rendering, Anamorphic LED visuals, and experiential spatial design.",
    dept_3_t: "Finance & Governance", dept_3_d: "Transparent project budgeting, vendor compliance, procurement efficiency, and seamless enterprise billing.",
    dept_4_t: "Pan-India Operations", dept_4_d: "End-to-end rigging, fabrication supervision, site branding rollouts, and live show-calling across 25+ cities.",
    role_dir_ops: "Director – Operations", exp_dir_ops: "12+ Years in Event Production & Logistics",
    bio_dir_ops: "Spearheads pan-India production, structural fabrication, vendor ecosystems, and live event logistics—ensuring every complex stage, pavilion, and site installation is delivered safely and on schedule.",
    role_dir_biz: "Director – Business", exp_dir_biz: "7+ Years in Brand Strategy & Corporate Events",
    bio_dir_biz: "Drives enterprise client relationships, creative pitch strategy, and experiential campaign architecture—aligning brand vision with measurable on-ground engagement across India.",
    role_chro: "CHRO", dept_tag_hr: "Human Resources & Culture",
    bio_chro: "Leads organizational strategy, talent acquisition, leadership development, and workplace culture across M4M’s creative and operational teams.",
    role_creative_head: "Creative Head", dept_tag_creative: "3D Design & Brand Visuals",
    bio_creative_head: "Directs 3D event visualization, exhibition pavilion aesthetics, Anamorphic LED storytelling, and high-impact brand design standards.",
    role_finance_head: "Finance Head", dept_tag_finance: "Finance & Commercial Strategy",
    bio_finance_head: "Oversees financial planning, commercial budgeting, vendor governance, and audit-ready fiscal operations for large-scale enterprise mandates.",
    role_op_head: "Operation Head", dept_tag_ops: "Pan-India Execution",
    bio_op_head: "Commands end-to-end production workflows, multi-city site rollouts, quality benchmarks, and on-ground team deployment across India.",
    role_sr_op_mgr: "Sr. Operation Manager", dept_tag_ops_lead: "Senior Operations Lead",
    bio_sr_op_mgr: "Manages flagship corporate events, Grand Allotment Days, and complex multi-vendor exhibition setups with tight timeline discipline.",
    role_op_mgr: "Operation Manager", dept_tag_ops_exec: "Events & Client Coordination",
    bio_op_mgr_1: "Coordinates live show logistics, client deliverables, RWA activation schedules, and hospitality execution on the ground.",
    dept_tag_ops_site: "Site Branding & Fabrication",
    bio_op_mgr_2: "Supervises on-site branding installations, architectural LED signage, outdoor totems, and production quality checks.",

    breadcrumb_contact: "Contact Us",
    contact_hero_tag: "Let’s Collaborate • Gurugram HQ & Pan-India",
    contact_hero_title: 'Start Your Next <span class="gold-gradient-text">Brand Mandate</span>',
    contact_hero_sub: "Reach out to Media 4 Masscomm Pvt. Ltd. for custom 3D concepts, event production budgets, exhibition stalls, RWA activations, and site or outdoor branding across India.",
    hq_label: "Corporate Headquarters", hours_title: "Working Hours", coverage_title: "Operational Footprint",
    contact_form_sub: "Fill in your requirement below and our business team will connect with you shortly.",
    map_heading: "Visit Our Gurugram Office",

    breadcrumb_career: "Career",
    career_hero_tag: "Build Your Future • Gurugram HQ",
    career_hero_title: 'Create Iconic Experiences <span class="gold-gradient-text">With Team M4M</span>',
    career_hero_sub: "Join our fast-growing creative studio, 3D visualization unit, operations command, and client servicing team delivering landmark events and branding across 25+ Indian cities.",
    btn_apply_scroll: "Apply Now", openings_kicker: "Current Openings", openings_heading: "Open Positions at M4M",
    career_form_sub: "Submit your details and portfolio link. Our HR team will review your profile and reach out.",
    recent_blogs_heading: "Recent Blogs & Insights",
    recent_blogs_sub: "Latest articles on Gurugram events, site branding, and exhibition craft",
    btn_all_blogs: "View All Blogs →",
    breadcrumb_blog: "Blog",
    blog_hero_tag: "Insights • Case Studies • Guides",
    blog_hero_title: 'Event & Site Branding <span class="gold-gradient-text">Journal</span>',
    blog_hero_sub: "Playbooks, production cost breakdowns, and real-world case studies from our Sector 48 Gurugram studio across corporate events, exhibitions, and real estate branding.",
    footer_about: "Turnkey experiential marketing, corporate events, 3D exhibition pavilions, architectural site branding, outdoor OOH, and RWA activations across 25+ Indian cities.",
    footer_quick_menu: "Quick Menu", footer_get_in_touch: "Get In Touch",
    footer_hours: "Mon – Sat: 10:00 AM – 7:00 PM IST", footer_social: "Social Media Links",
    footer_copy: "© 2026 Media 4 Masscomm Pvt. Ltd. All Rights Reserved."
  },
  hi: {
    nav_home: "होम", nav_about: "हमारे बारे में", nav_service: "सेवाएं", nav_work: "हमारा काम",
    nav_team: "टीम", nav_blog: "ब्लॉग", nav_workbench: "लेखक वर्कबेंच", nav_contact: "संपर्क करें", nav_career: "करियर", nav_privacy: "गोपनीयता नीति",
    srv_menu_event: "इवेंट", srv_menu_exhibition: "एग्जीबिशन", srv_menu_site: "साइट ब्रांडिंग",
    srv_menu_outdoor: "आउटडोर ब्रांडिंग", srv_menu_rwa: "RWA एक्टिविटीज़",
    btn_top: "ऊपर जाएं ↑",

    hero_tag: "इवेंट्स • एग्जीबिशन • साइट ब्रांडिंग",
    hero_title: '<span class="gold-gradient-text">मीडिया 4 मासकॉम</span> में आपका स्वागत है',
    hero_sub: "पूरे भारत में कॉर्पोरेट इवेंट्स, भव्य एग्जीबिशन, आरडब्ल्यूए एक्टिविटी और प्रीमियम साइट ब्रांडिंग के साथ आपके ब्रांड को नई ऊंचाई देते हैं।",
    hero_cta_work: "हमारा काम देखें", hero_cta_contact: "संपर्क करें",
    clients_heading: "हमारे सम्मानित क्लाइंट्स",
    about_heading: "अनुभव और किया गया कार्य",
    about_text: "मीडिया 4 मासकॉम प्रा. लि. एक संपूर्ण इवेंट प्रोडक्शन, एग्जीबिशन फैब्रिकेशन और साइट ब्रांडिंग एजेंसी है जो पूरे भारत में सेवाएं प्रदान करती है।",
    stat_exp: "वर्षों का अनुभव", stat_projects: "पूर्ण प्रोजेक्ट्स", stat_clients: "प्रमुख ब्रांड्स", stat_cities: "शहरों में उपस्थिति",
    services_heading: "हमारी प्रमुख सेवाएं",
    srv_1: "इवेंट", srv_1_desc: "कॉर्पोरेट लॉन्च, चैनल पार्टनर मीट, अवार्ड शो, साउंड और स्टेज लाइटिंग।",
    srv_2: "एग्जीबिशन", srv_2_desc: "कस्टम 3D पवेलियन, एक्सपो स्टॉल और एनामॉर्फिक LED इंस्टॉलेशन।",
    srv_3: "RWA एक्टिविटीज़", srv_3_desc: "रेजिडेंशियल सोसाइटी कार्निवल, मैराथन और लाइव एंगेजमेंट।",
    srv_4: "साइट ब्रांडिंग", srv_4_desc: "आर्किटेक्चरल फसाड, बैकलिट LED साइनेज, टोटेम और एक्सपीरियंस सेंटर।",
    srv_5: "आउटडोर ब्रांडिंग", srv_5_desc: "हाई-इम्पैक्ट OOH होर्डिंग्स, यूनिपोल, ट्रांजिट मीडिया और सिटी-वाइड डिस्प्ले।",
    marquee_gallery_heading: "वर्क गैलरी",
    reels_heading: "लाइव वर्क और इंस्टाग्राम रील्स",
    reels_sub: "हमारे लाइव ऑन-ग्राउंड इवेंट्स की झलक नीचे देखें",
    render_actual_heading: "3D रेंडर बनाम वास्तविक कार्य",
    label_3d: "3D रेंडर", label_actual: "वास्तविक कार्य",
    full_gallery_heading: "संपूर्ण इमेज गैलरी",
    team_heading: "नेतृत्व टीम",
    testimonial_heading: "क्लाइंट अनुभव",
    contact_heading: "संपर्क करें", career_heading: "करियर",
    btn_send: "संदेश भेजें", btn_apply: "आवेदन करें",

    breadcrumb_about: "हमारे बारे में",
    about_hero_tag: "हम कौन हैं • मीडिया 4 मासकॉम प्रा. लि.",
    about_hero_title: 'अभिनव विचारों को <span class="gold-gradient-text">यादगार ब्रांड अनुभव</span> में बदलना',
    about_hero_sub: "गुरुग्राम में स्थित मीडिया 4 मासकॉम प्रा. लि. कॉर्पोरेट इवेंट्स, एग्जीबिशन फैब्रिकेशन, आरडब्ल्यूए एक्टिवेशन और आर्किटेक्चरल साइट ब्रांडिंग में भारत की अग्रणी टर्नकी एजेंसी है।",
    cta_story: "हमारी यात्रा जानें", cta_partner: "हमारे साथ जुड़ें",
    story_kicker: "हमारी कहानी और विरासत", story_heading: "सटीक फैब्रिकेशन और रचनात्मक स्टोरीटेलिंग का संगम",
    story_p1: "12+ वर्षों के अनुभव के साथ, मीडिया 4 मासकॉम प्रा. लि. क्रिएटिव 3D विज़ुअलाइज़ेशन और ज़मीनी स्तर पर बेदाग़ क्रियान्वयन के बीच की दूरी को पाटती है।",
    story_p2: "हमारी 3D डिज़ाइनर्स, फैब्रिकेशन विशेषज्ञों, AV इंजीनियर्स और क्लाइंट सर्विसिंग टीम की एकजुट कार्यप्रणाली यह सुनिश्चित करती है कि आपका स्वीकृत 3D रेंडर 100% वास्तविकता में बदले।",
    highlight_1_title: "100% रेंडर सटीकता", highlight_1_desc: "3D स्टेज कॉन्सेप्ट से लाइव सेटअप तक पूर्ण तालमेल।",
    highlight_2_title: "संपूर्ण भारत में सेवा", highlight_2_desc: "25+ भारतीय शहरों में एंड-टू-एंड लॉजिस्टिक्स और फैब्रिकेशन।",
    impact_heading: "आंकड़ों में हमारी पहचान", impact_sub: "बड़े पैमाने पर कार्य, क्लाइंट का भरोसा और लगातार उत्कृष्ट डिलीवरी।",
    purpose_kicker: "मार्गदर्शक सिद्धांत", purpose_heading: "दृष्टिकोण, मिशन और कार्यशैली",
    vision_title: "हमारा विज़न", vision_desc: "आर्किटेक्चरल साइट ब्रांडिंग, भव्य इवेंट्स और आधुनिक एनामॉर्फिक LED स्टोरीटेलिंग के ज़रिए भारत का सबसे भरोसेमंद एक्सपीरिएंशल पार्टनर बनना।",
    mission_title: "हमारा मिशन", mission_desc: "इन-हाउस 3D डिज़ाइन, सख्त गुणवत्ता जांच और समर्पित ऑन-साइट टीमों के साथ समय पर टर्नकी समाधान प्रदान करना।",
    promise_title: "हमारा वादा", promise_desc: "आप जो 3D डिज़ाइन में देखते हैं, वही ज़मीन पर खड़ा होता है—हर पवेलियन और स्टेज उच्चतम फिनिश के साथ बनता है।",
    cap_kicker: "मुख्य क्षमताएं", cap_heading: "उत्कृष्टता के चार स्तंभ", cap_link: "हमारा काम देखें →",
    process_kicker: "कार्य प्रक्रिया", process_heading: "कॉन्सेप्ट से ग्राउंड एग्जीक्यूशन तक",
    step_1_title: "ब्रीफ और आइडिएशन", step_1_desc: "साइट सर्वे, ब्रांड लक्ष्य और दर्शकों के अनुरूप अनुभव की रणनीति।",
    step_2_title: "3D विज़ुअलाइज़ेशन", step_2_desc: "रियलिस्टिक 3D रेंडर, लाइटिंग सिमुलेशन और एनामॉर्फिक कंटेंट मैपिंग।",
    step_3_title: "फैब्रिकेशन और प्रिंट", step_3_desc: "सटीक कारपेंट्री, मेटल ट्रसिंग, एक्रेलिक-LED निर्माण और हाई-रेज़ोल्यूशन ब्रांडिंग।",
    step_4_title: "लाइव संचालन", step_4_desc: "समय पर रिगिंग, AV और लाइटिंग शो मैनेजमेंट एवं सुरक्षित हैंडओवर।",
    why_kicker: "M4M की विशेषता", why_heading: "प्रमुख ब्रांड्स हम पर भरोसा क्यों करते हैं",
    why_1_t: "रियल एस्टेट और कॉर्पोरेट विशेषज्ञ", why_1_d: "भारत के प्रमुख डेवलपर्स के लिए ग्रैंड अलॉटमेंट डे और चैनल पार्टनर मीट्स का व्यापक अनुभव।",
    why_2_t: "एनामॉर्फिक और डिजिटल नवाचार", why_2_d: "दर्शकों का ध्यान खींचने वाली 3D एनामॉर्फिक LED स्क्रीन और इमर्सिव सेटअप।",
    why_3_t: "तेज़ मल्टी-सिटी डिप्लॉयमेंट", why_3_d: "गुरुग्राम, दिल्ली NCR, बेंगलुरु, मुंबई, पुणे और 25+ शहरों में समकालिक कार्य।",
    why_4_t: "सिंगल-विंडो जिम्मेदारी", why_4_d: "3D डिज़ाइन से लेकर सुरक्षा मानकों और लाइव शो तक एक समर्पित प्रोजेक्ट लीड।",
    why_5_t: "आर्किटेक्चरल फिनिश मानक", why_5_d: "मौसम-प्रतिरोधी आउटडोर टोटेम और प्रीमियम बैकलिट साइनेज।",
    why_6_t: "650+ सफल प्रोजेक्ट्स", why_6_d: "एक दशक से अधिक की समयबद्ध डिलीवरी और 45+ एंटरप्राइज़ ब्रांड्स का विश्वास।",
    team_kicker: "निदेशक मंडल",
    dir1_role: "निदेशक – ऑपरेशंस", dir1_exp: "इवेंट प्रोडक्शन और लॉजिस्टिक्स में 12+ वर्ष",
    dir1_bio: "पैन-इंडिया प्रोडक्शन, स्ट्रक्चरल फैब्रिकेशन और लाइव इवेंट लॉजिस्टिक्स का नेतृत्व करते हैं।",
    dir2_role: "निदेशक – बिज़नेस", dir2_exp: "ब्रांड स्ट्रैटेजी और कॉर्पोरेट इवेंट्स में 7+ वर्ष",
    dir2_bio: "एंटरप्राइज़ क्लाइंट पार्टनरशिप, क्रिएटिव पिच स्ट्रैटेजी और ब्रांड ग्रोथ का संचालन करते हैं।",
    clients_kicker: "विश्वसनीय साझेदारी",
    cta_kicker: "आइए साथ मिलकर निर्माण करें", cta_heading: "अपने अगले ब्रांड अनुभव को भव्य बनाने के लिए तैयार हैं?",
    cta_desc: "101, पहली मंजिल, विपुल बिज़नेस पार्क, सेक्टर 48, गुरुग्राम में मिलें या अपने आगामी प्रोजेक्ट के लिए संपर्क करें।",
    cta_btn_contact: "प्रोजेक्ट शुरू करें", cta_btn_work: "हमारा काम देखें", cta_btn_career: "टीम से जुड़ें",

    breadcrumb_service: "सेवाएं",
    srv_hero_tag: "संपूर्ण टर्नकी समाधान • पैन-इंडिया",
    srv_hero_title: 'ब्रांड अनुभव के <span class="gold-gradient-text">पांच प्रमुख स्तंभ</span>',
    srv_hero_sub: "कस्टम 3D एग्जीबिशन पवेलियन और कॉर्पोरेट इवेंट्स से लेकर आर्किटेक्चरल साइट ब्रांडिंग, आउटडोर OOH डिस्प्ले और RWA एक्टिवेशन तक।",
    srv_1_long: "हम कॉर्पोरेट लॉन्च, ग्रैंड अलॉटमेंट डे, चैनल पार्टनर मीट और अवार्ड शो का बेदाग़ लाइव प्रोडक्शन करते हैं।",
    srv_2_long: "अधिकतम विज़िटर फुटफॉल के लिए कस्टम 3D पवेलियन, एक्सपो स्टॉल और भव्य एनामॉर्फिक LED इंस्टॉलेशन।",
    srv_4_long: "आर्किटेक्चरल फसाड, बैकलिट एक्रेलिक LED साइनेज, टोटेम और लग्ज़री एक्सपीरियंस सेंटर ब्रांडिंग।",
    srv_5_long: "25+ शहरों में हाई-इम्पैक्ट OOH होर्डिंग्स, यूनिपोल, पेरीमीटर वॉल और ट्रांजिट मीडिया।",
    srv_3_long: "रेजिडेंशियल सोसाइटी कार्निवल, फेस्टिव मेले, मैराथन और स्पोर्ट्स टूर्नामेंट के ज़रिए सीधा जुड़ाव।",
    btn_quote: "कोटेशन मांगें", btn_see_work: "प्रोजेक्ट्स देखें",
    srv_cta_kicker: "पैन-इंडिया सेवा", srv_cta_title: "क्या आपको कस्टम टर्नकी प्रस्ताव चाहिए?",
    srv_cta_sub: "अपने इवेंट की तारीख, बूथ साइज या साइट लोकेशन साझा करें—हमारी गुरुग्राम टीम 3D कॉन्सेप्ट और बजट प्लान तैयार करेगी।",
    btn_contact_now: "प्रस्ताव प्राप्त करें",

    breadcrumb_work: "हमारा काम",
    work_hero_tag: "650+ सफल प्रोजेक्ट्स • पैन-इंडिया पोर्टफोलियो",
    work_hero_title: 'लाइव इवेंट्स और <span class="gold-gradient-text">शानदार निर्माण की झलक</span>',
    work_hero_sub: "हमारी लगातार चलने वाली रील्स, 3D रेंडर बनाम वास्तविक कार्य और संपूर्ण प्रोजेक्ट गैलरी देखें।",

    breadcrumb_team: "हमारी टीम",
    team_hero_tag: "नेतृत्व और मुख्य विशेषज्ञ • M4M",
    team_hero_title: 'हर भव्य आयोजन के पीछे <span class="gold-gradient-text">हमारी सशक्त टीम</span>',
    team_hero_sub: "रणनीतिक विज़न और 3D क्रिएटिव डिज़ाइन से लेकर वित्त प्रबंधन, मानव संसाधन और ऑन-ग्राउंड संचालन तक—हमारी कोर टीम से मिलें।",
    filter_all: "सभी सदस्य (9)", filter_directors: "निदेशक मंडल", filter_heads: "विभाग प्रमुख", filter_ops: "ऑपरेशंस मैनेजर",
    dir_kicker: "संस्थापक नेतृत्व", dir_heading: "निदेशक मंडल",
    heads_kicker: "प्रमुख स्तंभ", heads_heading: "एग्जीक्यूटिव और विभाग प्रमुख",
    heads_sub: "पीपल स्ट्रैटेजी, क्रिएटिव उत्कृष्टता, वित्तीय अनुशासन और पैन-इंडिया ऑपरेशंस का नेतृत्व।",
    ops_kicker: "ऑन-ग्राउंड कमान", ops_heading: "ऑपरेशंस मैनेजमेंट टीम",
    ops_sub: "स्टेज, एग्जीबिशन पवेलियन, RWA एक्टिवेशन और साइट ब्रांडिंग का समयबद्ध क्रियान्वयन।",
    dept_kicker: "विभागीय तालमेल", dept_heading: "हमारी टीमें कैसे कार्य करती हैं",
    dept_1_t: "मानव संसाधन और संस्कृति", dept_1_d: "सशक्त टीमों का निर्माण, नेतृत्व विकास और पैन-इंडिया टैलेंट को बढ़ावा देना।",
    dept_2_t: "क्रिएटिव और 3D स्टूडियो", dept_2_d: "कॉन्सेप्ट आइडिएशन, 3D पवेलियन रेंडरिंग, एनामॉर्फिक LED और विज़ुअल डिज़ाइन।",
    dept_3_t: "वित्त और अनुपालन", dept_3_d: "पारदर्शी बजट प्रबंधन, वेंडर गवर्नेंस और सुगम वित्तीय संचालन।",
    dept_4_t: "पैन-इंडिया ऑपरेशंस", dept_4_d: "25+ शहरों में रिगिंग, फैब्रिकेशन, साइट ब्रांडिंग और लाइव शो मैनेजमेंट।",
    role_dir_ops: "निदेशक – ऑपरेशंस", exp_dir_ops: "इवेंट प्रोडक्शन और लॉजिस्टिक्स में 12+ वर्ष",
    bio_dir_ops: "पैन-इंडिया प्रोडक्शन, स्ट्रक्चरल फैब्रिकेशन और लाइव इवेंट लॉजिस्टिक्स का नेतृत्व करते हैं।",
    role_dir_biz: "निदेशक – बिज़नेस", exp_dir_biz: "ब्रांड स्ट्रैटेजी और कॉर्पोरेट इवेंट्स में 7+ वर्ष",
    bio_dir_biz: "एंटरप्राइज़ क्लाइंट पार्टनरशिप, क्रिएटिव पिच स्ट्रैटेजी और ब्रांड ग्रोथ का संचालन करते हैं।",
    role_chro: "CHRO", dept_tag_hr: "मानव संसाधन और संस्कृति",
    bio_chro: "संगठनात्मक रणनीति, प्रतिभा चयन, नेतृत्व विकास और कार्यस्थल संस्कृति का नेतृत्व करती हैं।",
    role_creative_head: "क्रिएटिव हेड", dept_tag_creative: "3D डिज़ाइन और ब्रांड विज़ुअल्स",
    bio_creative_head: "3D इवेंट विज़ुअलाइज़ेशन, एग्जीबिशन पवेलियन डिज़ाइन और एनामॉर्फिक LED स्टोरीटेलिंग का निर्देशन करते हैं।",
    role_finance_head: "फाइनेंस हेड", dept_tag_finance: "वित्त और वाणिज्यिक रणनीति",
    bio_finance_head: "बड़े प्रोजेक्ट्स के लिए वित्तीय योजना, बजटिंग, वेंडर अनुपालन और ऑडिट संचालन देखते हैं।",
    role_op_head: "ऑपरेशन हेड", dept_tag_ops: "पैन-इंडिया संचालन",
    bio_op_head: "एंड-टू-एंड प्रोडक्शन वर्कफ़्लो, मल्टी-सिटी रोलआउट और गुणवत्ता मानकों की कमान संभालते हैं।",
    role_sr_op_mgr: "सीनियर ऑपरेशन मैनेजर", dept_tag_ops_lead: "सीनियर ऑपरेशंस लीड",
    bio_sr_op_mgr: "प्रमुख कॉर्पोरेट इवेंट्स, ग्रैंड अलॉटमेंट डे और जटिल एग्जीबिशन सेटअप का समयबद्ध प्रबंधन करते हैं।",
    role_op_mgr: "ऑपरेशन मैनेजर", dept_tag_ops_exec: "इवेंट्स और क्लाइंट समन्वय",
    bio_op_mgr_1: "लाइव शो लॉजिस्टिक्स, क्लाइंट डिलीवरी, RWA एक्टिवेशन और ऑन-ग्राउंड संचालन का समन्वय करती हैं।",
    dept_tag_ops_site: "साइट ब्रांडिंग और फैब्रिकेशन",
    bio_op_mgr_2: "ऑन-साइट ब्रांडिंग इंस्टॉलेशन, LED साइनेज, आउटडोर टोटेम और गुणवत्ता जांच की निगरानी करते हैं।",

    breadcrumb_contact: "संपर्क करें",
    contact_hero_tag: "आइए साथ काम करें • गुरुग्राम मुख्यालय",
    contact_hero_title: 'अपना अगला <span class="gold-gradient-text">ब्रांड प्रोजेक्ट शुरू करें</span>',
    contact_hero_sub: "कस्टम 3D कॉन्सेप्ट, इवेंट प्रोडक्शन, एग्जीबिशन स्टॉल, RWA एक्टिवेशन और साइट या आउटडोर ब्रांडिंग के लिए संपर्क करें।",
    hq_label: "कॉर्पोरेट मुख्यालय", hours_title: "कार्य समय", coverage_title: "सेवा क्षेत्र",
    contact_form_sub: "अपनी आवश्यकता भरें और हमारी टीम आपसे शीघ्र संपर्क करेगी।",
    map_heading: "हमारे गुरुग्राम कार्यालय आएं",

    breadcrumb_career: "करियर",
    career_hero_tag: "अपना भविष्य बनाएं • गुरुग्राम मुख्यालय",
    career_hero_title: 'टीम M4M के साथ <span class="gold-gradient-text">यादगार अनुभव गढ़ें</span>',
    career_hero_sub: "हमारे क्रिएटिव स्टूडियो, 3D विज़ुअलाइज़ेशन, ऑपरेशंस और क्लाइंट सर्विसिंग टीम से जुड़ें।",
    btn_apply_scroll: "अभी आवेदन करें", openings_kicker: "वर्तमान अवसर", openings_heading: "M4M में रिक्त पद",
    career_form_sub: "अपना विवरण और पोर्टफोलियो लिंक जमा करें। हमारी HR टीम आपसे संपर्क करेगी।",
    recent_blogs_heading: "ताज़ा ब्लॉग और केस स्टडीज़",
    recent_blogs_sub: "गुरुग्राम इवेंट्स, साइट ब्रांडिंग और एग्जीबिशन पर हमारे नवीनतम लेख",
    btn_all_blogs: "सभी ब्लॉग देखें →",
    breadcrumb_blog: "ब्लॉग",
    blog_hero_tag: "अंतर्दृष्टि • केस स्टडी • गाइड्स",
    blog_hero_title: 'इवेंट और साइट ब्रांडिंग <span class="gold-gradient-text">जर्नल</span>',
    blog_hero_sub: "कॉर्पोरेट इवेंट्स, एग्जीबिशन और रियल एस्टेट ब्रांडिंग पर हमारे सेक्टर 48 गुरुग्राम स्टूडियो के विशेषज्ञ लेख और केस स्टडीज़।",
    footer_about: "पूरे भारत के 25+ शहरों में कॉर्पोरेट इवेंट्स, 3D एग्जीबिशन पवेलियन, आर्किटेक्चरल साइट ब्रांडिंग, आउटडोर OOH और RWA एक्टिवेशन की टर्नकी एजेंसी।",
    footer_quick_menu: "त्वरित मेनू", footer_get_in_touch: "संपर्क विवरण",
    footer_hours: "सोम – शनि: सुबह 10:00 – शाम 7:00 IST", footer_social: "सोशल मीडिया लिंक",
    footer_copy: "© 2026 मीडिया 4 मासकॉम प्रा. लि. सर्वाधिकार सुरक्षित।"
  },
  ta: {
    nav_home: "முகப்பு", nav_about: "எங்களைப் பற்றி", nav_service: "சேவைகள்", nav_work: "எங்கள் படைப்புகள்",
    nav_team: "குழு", nav_blog: "வலைப்பதிவு", nav_workbench: "எழுத்தாளர் தளம்", nav_contact: "தொடர்பு கொள்ள", nav_career: "வேலைவாய்ப்பு", nav_privacy: "தனியுரிமைக் கொள்கை",
    srv_menu_event: "நிகழ்வுகள்", srv_menu_exhibition: "கண்காட்சிகள்", srv_menu_site: "சைட் பிராண்டிங்",
    srv_menu_outdoor: "வெளிப்புற பிராண்டிங்", srv_menu_rwa: "RWA செயல்பாடுகள்",
    btn_top: "மேலே செல்ல ↑",

    hero_tag: "நிகழ்வுகள் • கண்காட்சிகள் • சைட் பிராண்டிங்",
    hero_title: '<span class="gold-gradient-text">மீடியா 4 மாஸ்காம்</span> உங்களை வரவேற்கிறது',
    hero_sub: "இந்தியா முழுவதும் கார்ப்பரேட் நிகழ்வுகள், கண்காட்சிகள், RWA செயல்பாடுகள் மற்றும் சைட் பிராண்டிங் மூலம் உங்கள் பிராண்டை மேம்படுத்துகிறோம்.",
    hero_cta_work: "படைப்புகளைப் பார்க்க", hero_cta_contact: "தொடர்பு கொள்ள",
    clients_heading: "எங்கள் மதிப்புமிக்க வாடிக்கையாளர்கள்",
    about_heading: "அனுபவம் மற்றும் சாதனைகள்",
    about_text: "மீடியா 4 மாஸ்காம் பிரைவேட் லிமிடெட் இந்தியா முழுவதும் நிகழ்வு மேலாண்மை, கண்காட்சி வடிவமைப்பு மற்றும் சைட் பிராண்டிங் சேவைகளை வழங்குகிறது.",
    stat_exp: "ஆண்டுகள் அனுபவம்", stat_projects: "முடிக்கப்பட்ட திட்டங்கள்", stat_clients: "முன்னணி பிராண்டுகள்", stat_cities: "நகரங்களில் சேவை",
    services_heading: "எங்கள் முக்கிய சேவைகள்",
    srv_1: "நிகழ்வுகள்", srv_1_desc: "கார்ப்பரேட் வெளியீடுகள், விருது விழாக்கள், ஒலி மற்றும் மேடை விளக்குகள்.",
    srv_2: "கண்காட்சிகள்", srv_2_desc: "3D அரங்குகள், எக்ஸ்போ ஸ்டால்கள் மற்றும் அனமார்பிக் LED காட்சிகள்.",
    srv_3: "RWA செயல்பாடுகள்", srv_3_desc: "குடியிருப்பு சங்க விழாக்கள், மாரத்தான் மற்றும் நேரடி நிகழ்ச்சிகள்.",
    srv_4: "சைட் பிராண்டிங்", srv_4_desc: "LED சைனேஜ், டோட்டம்கள் மற்றும் அனுபவ மையங்கள்.",
    srv_5: "வெளிப்புற பிராண்டிங்", srv_5_desc: "OOH விளம்பர பலகைகள், யூனிபோல்கள் மற்றும் நகர அளவிலான விளம்பரங்கள்.",
    marquee_gallery_heading: "படைப்புகள் தொகுப்பு",
    reels_heading: "நேரடி படைப்புகள் & இன்ஸ்டாகிராம் ரீல்கள்",
    reels_sub: "எங்கள் நேரடி நிகழ்வுகளின் காட்சிகளை கீழே காண்க",
    render_actual_heading: "3D வடிவமைப்பு மற்றும் நேரடி செயல்பாடு",
    label_3d: "3D வடிவமைப்பு", label_actual: "நேரடி செயல்பாடு",
    full_gallery_heading: "முழு புகைப்பட தொகுப்பு",
    team_heading: "தலைமைக் குழு",
    testimonial_heading: "வாடிக்கையாளர் கருத்துக்கள்",
    contact_heading: "தொடர்பு கொள்ள", career_heading: "வேலைவாய்ப்பு",
    btn_send: "அனுப்புக", btn_apply: "விண்ணப்பிக்கவும்",

    breadcrumb_about: "எங்களைப் பற்றி",
    about_hero_tag: "நாங்கள் யார் • மீடியா 4 மாஸ்காம் பிரைவேட் லிமிடெட்",
    about_hero_title: 'புதிய சிந்தனைகளை <span class="gold-gradient-text">சிறந்த பிராண்ட் அனுபவங்களாக</span> மாற்றுகிறோம்',
    about_hero_sub: "குருகிராமை தலைமையிடமாகக் கொண்டு, இந்தியா முழுவதும் கார்ப்பரேட் நிகழ்வுகள், கண்காட்சி வடிவமைப்பு மற்றும் சைட் பிராண்டிங் சேவைகளை வழங்கி வருகிறோம்.",
    cta_story: "எங்கள் பயணம்", cta_partner: "இணைந்து பணியாற்ற",
    story_kicker: "எங்கள் கதை மற்றும் பாரம்பரியம்", story_heading: "துல்லியமான தயாரிப்பும் அனுபவப்பூர்வ கதைசொல்லலும்",
    story_p1: "12+ ஆண்டுகால அனுபவத்துடன், மீடியா 4 மாஸ்காம் 3D வடிவமைப்புக்கும் நேரடி கள செயல்பாட்டுக்கும் இடையிலான இடைவெளியை நிரப்புகிறது.",
    story_p2: "எங்கள் குழுவினர் ஒன்றிணைந்து நீங்கள் அங்கீகரிக்கும் 3D வடிவமைப்பை 100% நேரடி யதார்த்தமாக மாற்றுகிறார்கள்.",
    highlight_1_title: "100% 3D துல்லியம்", highlight_1_desc: "3D வடிவமைப்பிலிருந்து நேரடி மேடை அமைப்பு வரை முழுமையான ஒத்திசைவு.",
    highlight_2_title: "இந்தியா முழுவதும் சேவை", highlight_2_desc: "25+ இந்திய நகரங்களில் முழுமையான செயல்பாடு மற்றும் தயாரிப்பு.",
    impact_heading: "எண்களில் எங்கள் சாதனை", impact_sub: "அளவு, வாடிக்கையாளர் நம்பிக்கை மற்றும் நிலையான செயல்திறன்.",
    purpose_kicker: "வழிகட்டும் கொள்கைகள்", purpose_heading: "தொலைநோக்கு, நோக்கம் மற்றும் தரம்",
    vision_title: "எங்கள் தொலைநோக்கு", vision_desc: "சைட் பிராண்டிங், பிரமாண்ட நிகழ்வுகள் மற்றும் அனமார்பிக் LED தொழில்நுட்பம் மூலம் இந்தியாவின் நம்பகமான பிராண்ட் கூட்டாளராக திகழ்வது.",
    mission_title: "எங்கள் நோக்கம்", mission_desc: "உள்-நிறுவன 3D வடிவமைப்பு மற்றும் அர்ப்பணிப்புள்ள களக் குழுக்களுடன் விரைவான சேவைகளை வழங்குவது.",
    promise_title: "எங்கள் வாக்குறுதி", promise_desc: "3D-யில் நீங்கள் காண்பதே களத்திலும் அமையும்—ஒவ்வொரு அரங்கும் நீடித்த தரத்துடன் உருவாக்கப்படுகிறது.",
    cap_kicker: "முக்கிய திறன்கள்", cap_heading: "சிறப்பின் நான்கு தூண்கள்", cap_link: "எங்கள் படைப்புகளைப் பார்க்க →",
    process_kicker: "செயல்முறை", process_heading: "கருத்திலிருந்து கள செயல்பாடு வரை",
    step_1_title: "திட்டமிடல்", step_1_desc: "கள ஆய்வு, பிராண்ட் இலக்குகள் மற்றும் பார்வையாளர் அனுபவ உத்தி.",
    step_2_title: "3D வடிவமைப்பு", step_2_desc: "துல்லியமான 3D மாதிரிகள், ஒளி அமைப்பு மற்றும் அனமார்பிக் LED திட்டம்.",
    step_3_title: "தயாரிப்பு & அச்சிடுதல்", step_3_desc: "உயர்தர மரவேலை, உலோக அமைப்பு, LED சைனேஜ் மற்றும் UV பிரிண்டிங்.",
    step_4_title: "நேரடி இயக்கம்", step_4_desc: "சரியான நேரத்தில் அமைப்பு, AV கட்டுப்பாடு மற்றும் பாதுகாப்பான நிறைவு.",
    why_kicker: "M4M சிறப்புகள்", why_heading: "முன்னணி பிராண்டுகள் எங்களைத் தேர்ந்தெடுப்பது ஏன்",
    why_1_t: "ரியல் எஸ்டேட் & கார்ப்பரேட் நிபுணர்கள்", why_1_d: "இந்தியாவின் முன்னணி நிறுவனங்களுக்கு Grand Allotment Day மற்றும் Channel Partner Meet நடத்திய அனுபவம்.",
    why_2_t: "அனமார்பிக் & டிஜிட்டல் புதுமை", why_2_d: "அதிக பார்வையாளர்களை ஈர்க்கும் 3D அனமார்பிக் LED திரைகள்.",
    why_3_t: "விரைவான பல-நகர செயல்பாடு", why_3_d: "குருகிராம், டெல்லி NCR, பெங்களூரு, மும்பை உட்பட 25+ நகரங்களில் சேவை.",
    why_4_t: "ஒற்றை சாளர பொறுப்பு", why_4_d: "3D வடிவமைப்பிலிருந்து நேரடி நிகழ்ச்சி வரை ஒருங்கிணைந்த திட்ட மேலாண்மை.",
    why_5_t: "உயர்தர கட்டிடக்கலை தரம்", why_5_d: "வானிலை தாங்கும் டோட்டம்கள் மற்றும் நீடித்த LED சைனேஜ்.",
    why_6_t: "650+ வெற்றிகரமான திட்டங்கள்", why_6_d: "12+ ஆண்டுகால நம்பிக்கை மற்றும் 45+ முன்னணி நிறுவனங்களின் கூட்டாண்மை.",
    team_kicker: "இயக்குநர்கள்",
    dir1_role: "இயக்குநர் – செயல்பாடுகள்", dir1_exp: "நிகழ்வு தயாரிப்பில் 12+ ஆண்டுகள் அனுபவம்",
    dir1_bio: "இந்தியா முழுவதும் தயாரிப்பு, கட்டமைப்பு மற்றும் நேரடி நிகழ்வு செயல்பாடுகளை வழிநடத்துகிறார்.",
    dir2_role: "இயக்குநர் – வணிகம்", dir2_exp: "பிராண்ட் உத்தி மற்றும் கார்ப்பரேட் நிகழ்வுகளில் 7+ ஆண்டுகள்",
    dir2_bio: "வாடிக்கையாளர் உறவுகள், படைப்பாற்றல் உத்தி மற்றும் பிராண்ட் வளர்ச்சியை வழிநடத்துகிறார்.",
    clients_kicker: "நம்பகமான கூட்டாண்மை",
    cta_kicker: "இணைந்து உருவாக்குவோம்", cta_heading: "உங்கள் அடுத்த பிராண்ட் அனுபவத்தை உயர்த்த தயாரா?",
    cta_desc: "குருகிராம் செக்டர் 48, விபுல் பிசினஸ் பார்க் அலுவலகத்தில் எங்களைச் சந்திக்கவும்.",
    cta_btn_contact: "திட்டத்தைத் தொடங்குங்கள்", cta_btn_work: "படைப்புகளைப் பார்க்க", cta_btn_career: "குழுவில் இணைய",

    breadcrumb_service: "சேவைகள்",
    srv_hero_tag: "முழுமையான டர்ன்கீ தீர்வுகள் • இந்தியா முழுவதும்",
    srv_hero_title: 'சிறந்த பிராண்ட் அனுபவத்தின் <span class="gold-gradient-text">ஐந்து தூண்கள்</span>',
    srv_hero_sub: "3D கண்காட்சி அரங்குகள், கார்ப்பரேட் நிகழ்வுகள், சைட் பிராண்டிங், வெளிப்புற OOH மற்றும் RWA செயல்பாடுகள் வரை முழுமையான சேவைகள்.",
    srv_1_long: "கார்ப்பரேட் வெளியீடுகள், Grand Allotment Days, விருது விழாக்கள் மற்றும் நேரடி மேடை நிகழ்ச்சிகள்.",
    srv_2_long: "3D கண்காட்சி அரங்குகள், எக்ஸ்போ ஸ்டால்கள் மற்றும் அனமார்பிக் LED காட்சிகள்.",
    srv_4_long: "LED சைனேஜ், டோட்டம்கள், கட்டிடக்கலை முகப்புகள் மற்றும் அனுபவ மையங்கள்.",
    srv_5_long: "25+ நகரங்களில் OOH விளம்பர பலகைகள், யூனிபோல்கள் மற்றும் போக்குவரத்து விளம்பரங்கள்.",
    srv_3_long: "குடியிருப்பு சங்க விழாக்கள், மாரத்தான் மற்றும் விளையாட்டுப் போட்டிகள்.",
    btn_quote: "விலைப்பட்டியல் கோரவும்", btn_see_work: "திட்டங்களைப் பார்க்க",
    srv_cta_kicker: "இந்தியா முழுவதும்", srv_cta_title: "பிரத்யேக திட்ட அறிக்கை தேவையா?",
    srv_cta_sub: "உங்கள் நிகழ்வு விவரங்களைப் பகிருங்கள்; எங்கள் குருகிராம் குழு 3D வடிவமைப்பு மற்றும் திட்ட அறிக்கையை வழங்கும்.",
    btn_contact_now: "திட்ட அறிக்கை பெற",

    breadcrumb_work: "எங்கள் படைப்புகள்",
    work_hero_tag: "650+ திட்டங்கள் • இந்தியா முழுவதும்",
    work_hero_title: 'நேரடி செயல்பாடு மற்றும் <span class="gold-gradient-text">படைப்புகளின் தொகுப்பு</span>',
    work_hero_sub: "தொடர்ந்து இயங்கும் ரீல்கள், 3D வடிவமைப்பு மற்றும் நேரடி செயல்பாடு ஒப்பீடுகளைப் பாருங்கள்.",

    breadcrumb_team: "எங்கள் குழு",
    team_hero_tag: "தலைமை மற்றும் நிபுணர்கள் • M4M",
    team_hero_title: 'ஒவ்வொரு சாதனைக்கும் பின்னால் <span class="gold-gradient-text">எங்கள் வலிமையான குழு</span>',
    team_hero_sub: "மூலோபாய பார்வை, 3D படைப்பாற்றல், நிதி மேலாண்மை, மனிதவளம் மற்றும் கள செயல்பாடுகளை வழிநடத்தும் மீடியா 4 மாஸ்காம் குழுவைச் சந்திக்கவும்.",
    filter_all: "அனைவரும் (9)", filter_directors: "இயக்குநர்கள்", filter_heads: "துறைத் தலைவர்கள்", filter_ops: "செயல்பாட்டு மேலாளர்கள்",
    dir_kicker: "நிறுவன தலைமை", dir_heading: "இயக்குநர்கள் குழு",
    heads_kicker: "முக்கிய துறைகள்", heads_heading: "நிர்வாக மற்றும் துறைத் தலைவர்கள்",
    heads_sub: "மனிதவள உத்தி, படைப்பாற்றல், நிதி ஒழுங்கு மற்றும் இந்தியா முழுவதுமான செயல்பாடுகளை வழிநடத்துபவர்கள்.",
    ops_kicker: "கள செயல்பாடு", ops_heading: "செயல்பாட்டு மேலாண்மை குழு",
    ops_sub: "மேடைகள், கண்காட்சி அரங்குகள், RWA நிகழ்வுகள் மற்றும் சைட் பிராண்டிங்கைத் துல்லியமாக நிறைவேற்றுபவர்கள்.",
    dept_kicker: "ஒருங்கிணைந்த செயல்பாடு", dept_heading: "எங்கள் குழுக்கள் எவ்வாறு இணைந்து செயல்படுகின்றன",
    dept_1_t: "மனிதவளம் & கலாச்சாரம்", dept_1_d: "சிறந்த குழுக்களை உருவாக்குதல் மற்றும் தலைமைத்துவ வளர்ச்சியை ஊக்குவித்தல்.",
    dept_2_t: "படைப்பாற்றல் & 3D ஸ்டுடியோ", dept_2_d: "3D அரங்கு வடிவமைப்பு, அனமார்பிக் LED காட்சிகள் மற்றும் பிராண்ட் வடிவமைப்பு.",
    dept_3_t: "நிதி & நிர்வாகம்", dept_3_d: "வெளிப்படையான திட்ட பட்ஜெட், ஒப்பந்ததாரர் மேலாண்மை மற்றும் நிதி ஒழுங்கு.",
    dept_4_t: "இந்தியா முழுவதுமான செயல்பாடு", dept_4_d: "25+ நகரங்களில் தயாரிப்பு, சைட் பிராண்டிங் மற்றும் நேரடி நிகழ்ச்சி மேலாண்மை.",
    role_dir_ops: "இயக்குநர் – செயல்பாடுகள்", exp_dir_ops: "நிகழ்வு தயாரிப்பில் 12+ ஆண்டுகள் அனுபவம்",
    bio_dir_ops: "இந்தியா முழுவதும் தயாரிப்பு, கட்டமைப்பு மற்றும் நேரடி நிகழ்வு செயல்பாடுகளை வழிநடத்துகிறார்.",
    role_dir_biz: "இயக்குநர் – வணிகம்", exp_dir_biz: "பிராண்ட் உத்தி மற்றும் கார்ப்பரேட் நிகழ்வுகளில் 7+ ஆண்டுகள்",
    bio_dir_biz: "வாடிக்கையாளர் உறவுகள், படைப்பாற்றல் உத்தி மற்றும் பிராண்ட் வளர்ச்சியை வழிநடத்துகிறார்.",
    role_chro: "CHRO", dept_tag_hr: "மனிதவளம் & கலாச்சாரம்",
    bio_chro: "நிறுவன உத்தி, திறன் தேர்வு, தலைமைத்துவ மேம்பாடு மற்றும் பணிச்சூழல் கலாச்சாரத்தை வழிநடத்துகிறார்.",
    role_creative_head: "Creative Head", dept_tag_creative: "3D வடிவமைப்பு & காட்சிப்படுத்தல்",
    bio_creative_head: "3D நிகழ்வு காட்சிப்படுத்தல், கண்காட்சி அரங்குகள் மற்றும் அனமார்பிக் LED படைப்புகளை வழிநடத்துகிறார்.",
    role_finance_head: "Finance Head", dept_tag_finance: "நிதி & வணிக உத்தி",
    bio_finance_head: "பெரிய திட்டங்களுக்கான நிதி திட்டமிடல், பட்ஜெட் மற்றும் கணக்கு நிர்வாகத்தை மேற்பார்வையிடுகிறார்.",
    role_op_head: "Operation Head", dept_tag_ops: "இந்தியா முழுவதுமான செயல்பாடு",
    bio_op_head: "தயாரிப்பு பணிகள், பல நகர செயல்பாடுகள் மற்றும் தர நிலைகளை வழிநடத்துகிறார்.",
    role_sr_op_mgr: "Sr. Operation Manager", dept_tag_ops_lead: "மூத்த செயல்பாட்டுத் தலைவர்",
    bio_sr_op_mgr: "முக்கிய கார்ப்பரேட் நிகழ்வுகள், Grand Allotment Days மற்றும் கண்காட்சி அமைப்புகளைத் துல்லியமாக நிர்வகிக்கிறார்.",
    role_op_mgr: "Operation Manager", dept_tag_ops_exec: "நிகழ்வுகள் & வாடிக்கையாளர் ஒருங்கிணைப்பு",
    bio_op_mgr_1: "நேரடி நிகழ்ச்சி செயல்பாடுகள், வாடிக்கையாளர் தேவைகள் மற்றும் RWA நிகழ்வுகளை ஒருங்கிணைக்கிறார்.",
    dept_tag_ops_site: "சைட் பிராண்டிங் & தயாரிப்பு",
    bio_op_mgr_2: "சைட் பிராண்டிங் அமைப்புகள், LED சைனேஜ் மற்றும் தர சோதனைகளை மேற்பார்வையிடுகிறார்.",

    breadcrumb_contact: "தொடர்பு கொள்ள",
    contact_hero_tag: "இணைந்து பணியாற்றுவோம் • குருகிராம்",
    contact_hero_title: 'உங்கள் அடுத்த <span class="gold-gradient-text">பிராண்ட் திட்டத்தைத் தொடங்குங்கள்</span>',
    contact_hero_sub: "3D வடிவமைப்பு, நிகழ்வு தயாரிப்பு, கண்காட்சி மற்றும் பிராண்டிங் தேவைகளுக்கு தொடர்பு கொள்ளுங்கள்.",
    hq_label: "தலைமையகம்", hours_title: "அலுவலக நேரம்", coverage_title: "சேவை நகரங்கள்",
    contact_form_sub: "கீழே உள்ள படிவத்தை நிரப்பவும்; எங்கள் குழு உங்களைத் தொடர்பு கொள்ளும்.",
    map_heading: "எங்கள் குருகிராம் அலுவலகம்",

    breadcrumb_career: "வேலைவாய்ப்பு",
    career_hero_tag: "எதிர்காலத்தை உருவாக்குங்கள் • குருகிராம்",
    career_hero_title: 'M4M குழுவுடன் <span class="gold-gradient-text">சிறந்த அனுபவங்களை உருவாக்குங்கள்</span>',
    career_hero_sub: "எங்கள் 3D வடிவமைப்பு, செயல்பாட்டு மற்றும் வாடிக்கையாளர் சேவைக் குழுவில் இணையுங்கள்.",
    btn_apply_scroll: "இப்போது விண்ணப்பிக்கவும்", openings_kicker: "தற்போதைய வாய்ப்புகள்", openings_heading: "M4M வேலைவாய்ப்புகள்",
    career_form_sub: "உங்கள் விவரங்களைச் சமர்ப்பிக்கவும்; எங்கள் HR குழு உங்களைத் தொடர்பு கொள்ளும்.",
    recent_blogs_heading: "சமீபத்திய கட்டுரைகள் & நுண்ணறிவுகள்",
    recent_blogs_sub: "குருகிராம் நிகழ்வுகள், சைட் பிராண்டிங் மற்றும் கண்காட்சி கலை பற்றிய சமீபத்திய கட்டுரைகள்",
    btn_all_blogs: "அனைத்து கட்டுரைகள் →",
    breadcrumb_blog: "வலைப்பதிவு",
    blog_hero_tag: "நுண்ணறிவுகள் • ஆய்வுகள் • வழிகாட்டிகள்",
    blog_hero_title: 'நிகழ்வு & சைட் பிராண்டிங் <span class="gold-gradient-text">இதழ்</span>',
    blog_hero_sub: "கார்ப்பரேட் நிகழ்வுகள், கண்காட்சிகள் மற்றும் ரியல் எஸ்டேட் பிராண்டிங் குறித்த எங்கள் குருகிராம் குழுவின் கட்டுரைகள்.",
    footer_about: "இந்தியா முழுவதும் 25+ நகரங்களில் கார்ப்பரேட் நிகழ்வுகள், 3D கண்காட்சி அரங்குகள், சைட் பிராண்டிங், OOH மற்றும் RWA செயல்பாடுகளை வழங்கும் முன்னணி நிறுவனம்.",
    footer_quick_menu: "விரைவு மெனு", footer_get_in_touch: "தொடர்பு விவரங்கள்",
    footer_hours: "திங்கள் – சனி: காலை 10:00 – மாலை 7:00 IST", footer_social: "சமூக வலைத்தளங்கள்",
    footer_copy: "© 2026 மீடியா 4 மாஸ்காம் பிரைவேட் லிமிடெட். அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை."
  }
};

function getPathContext() {
  const path = window.location.pathname;
  if (/\/asset\/blog\/[^/]+\/?(?:index\.html)?$/i.test(path)) {
    return { depth: 2, assetPrefix: "../../", rootPrefix: "../../../", inBlogPost: true };
  }
  if (/\/asset\/[^/]*$/i.test(path)) {
    return { depth: 1, assetPrefix: "", rootPrefix: "../", inBlogPost: false };
  }
  return { depth: 0, assetPrefix: "asset/", rootPrefix: "", inBlogPost: false };
}

function isInsideAssetFolder() {
  return getPathContext().depth >= 1;
}

function getAssetPrefix() {
  return getPathContext().assetPrefix;
}

function resolveBlogHref(slug) {
  const { assetPrefix } = getPathContext();
  const cleanSlug = window.M4MBlogEngine ? window.M4MBlogEngine.slugify(slug) : String(slug || "").trim();
  const fileSuffix = window.location.protocol === "file:" ? "index.html" : "";
  return `${assetPrefix}blog/${cleanSlug}/${fileSuffix}`;
}

function getFallbackHeaderHtml() {
  return `
<header class="fixed top-0 left-0 right-0 z-50 bg-black/85 backdrop-blur-md border-b gold-border">
  <div class="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
    <a href="../index.html" data-page-link="index.html" class="flex items-center shrink-0">
      <img data-img-link="img/logo.webp" alt="Media 4 Masscomm Logo"
        class="h-14 sm:h-16 w-auto max-w-[240px] object-contain" />
    </a>
    <nav class="hidden lg:flex items-center gap-7 text-sm font-medium text-zinc-300">
      <a href="../index.html" data-page-link="index.html" data-nav="index.html" data-i18n="nav_home" class="nav-link hover:text-amber-400 transition">Home</a>
      <a href="about.html" data-page-link="about.html" data-nav="about.html" data-i18n="nav_about" class="nav-link hover:text-amber-400 transition">About</a>
      <div class="relative group" id="serviceDropdownWrapper">
        <div class="inline-flex items-center gap-1 py-2">
          <a href="service.html" data-page-link="service.html" data-nav="service.html" data-i18n="nav_service" class="nav-link hover:text-amber-400 transition">Service</a>
          <button type="button" id="serviceDropdownBtn" aria-expanded="false" aria-haspopup="true" aria-label="Toggle Service Menu" class="hover:text-amber-400 transition focus:outline-none p-0.5">
            <svg id="serviceDropdownChevron" class="w-3.5 h-3.5 transition-transform duration-200 group-hover:rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
            </svg>
          </button>
        </div>
        <div id="serviceDropdownMenu" class="invisible opacity-0 translate-y-2 group-hover:visible group-hover:opacity-100 group-hover:translate-y-0 transition-all duration-200 absolute left-0 top-full pt-2 w-60 z-50">
          <div class="bg-zinc-950/95 backdrop-blur-md border gold-border rounded-2xl py-2 shadow-2xl gold-glow">
            <a href="service.html#service-event" data-page-link="service.html#service-event" data-i18n="srv_menu_event" class="service-dropdown-item block px-4 py-2.5 text-sm text-zinc-200 hover:bg-amber-400/10 hover:text-amber-300 transition">Event</a>
            <a href="service.html#service-exhibition" data-page-link="service.html#service-exhibition" data-i18n="srv_menu_exhibition" class="service-dropdown-item block px-4 py-2.5 text-sm text-zinc-200 hover:bg-amber-400/10 hover:text-amber-300 transition">Exhibition</a>
            <a href="service.html#service-site-branding" data-page-link="service.html#service-site-branding" data-i18n="srv_menu_site" class="service-dropdown-item block px-4 py-2.5 text-sm text-zinc-200 hover:bg-amber-400/10 hover:text-amber-300 transition">Site Branding</a>
            <a href="service.html#service-outdoor-branding" data-page-link="service.html#service-outdoor-branding" data-i18n="srv_menu_outdoor" class="service-dropdown-item block px-4 py-2.5 text-sm text-zinc-200 hover:bg-amber-400/10 hover:text-amber-300 transition">Out Door Branding</a>
            <a href="service.html#service-rwa" data-page-link="service.html#service-rwa" data-i18n="srv_menu_rwa" class="service-dropdown-item block px-4 py-2.5 text-sm text-zinc-200 hover:bg-amber-400/10 hover:text-amber-300 transition">RWA Activities</a>
          </div>
        </div>
      </div>
      <a href="work.html" data-page-link="work.html" data-nav="work.html" data-i18n="nav_work" class="nav-link hover:text-amber-400 transition">Our Work</a>
      <a href="blog.html" data-page-link="blog.html" data-nav="blog.html" data-i18n="nav_blog" class="nav-link hover:text-amber-400 transition">Blog</a>
      <a href="team.html" data-page-link="team.html" data-nav="team.html" data-i18n="nav_team" class="nav-link hover:text-amber-400 transition">Team</a>
      <a href="contact.html" data-page-link="contact.html" data-nav="contact.html" data-i18n="nav_contact" class="nav-link hover:text-amber-400 transition">Contact Us</a>
      <a href="career.html" data-page-link="career.html" data-nav="career.html" data-i18n="nav_career" class="nav-link hover:text-amber-400 transition">Career</a>
    </nav>
    <div class="flex items-center gap-3">
      <select id="langSwitcher" aria-label="Language" class="bg-zinc-900/90 text-amber-300 border gold-border rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-medium focus:outline-none focus:border-amber-400 cursor-pointer">
        <option value="en">English</option>
        <option value="hi">हिंदी (Hindi)</option>
        <option value="ta">தமிழ் (Tamil)</option>
      </select>
      <button id="mobileMenuBtn" aria-label="Toggle Menu" class="lg:hidden p-2 rounded-lg border gold-border text-amber-300">
        <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
    </div>
  </div>
  <div id="mobileMenu" class="hidden lg:hidden bg-zinc-950 border-b gold-border px-6 py-4 space-y-3 text-sm">
    <a href="../index.html" data-page-link="index.html" data-nav="index.html" data-i18n="nav_home" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">Home</a>
    <a href="about.html" data-page-link="about.html" data-nav="about.html" data-i18n="nav_about" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">About</a>
    <div>
      <div class="flex items-center justify-between py-1">
        <a href="service.html" data-page-link="service.html" data-nav="service.html" data-i18n="nav_service" class="mobile-nav-item text-zinc-200 hover:text-amber-400">Service</a>
        <button type="button" id="mobileServiceBtn" aria-expanded="false" aria-label="Expand Services" class="p-1 text-amber-300 focus:outline-none">
          <svg id="mobileServiceChevron" class="w-4 h-4 transition-transform duration-200" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 9l-7 7-7-7" />
          </svg>
        </button>
      </div>
      <div id="mobileServiceSubmenu" class="hidden pl-4 mt-1.5 space-y-2 border-l gold-border">
        <a href="service.html#service-event" data-page-link="service.html#service-event" data-i18n="srv_menu_event" class="mobile-nav-link block py-1 text-zinc-300 hover:text-amber-300">Event</a>
        <a href="service.html#service-exhibition" data-page-link="service.html#service-exhibition" data-i18n="srv_menu_exhibition" class="mobile-nav-link block py-1 text-zinc-300 hover:text-amber-300">Exhibition</a>
        <a href="service.html#service-site-branding" data-page-link="service.html#service-site-branding" data-i18n="srv_menu_site" class="mobile-nav-link block py-1 text-zinc-300 hover:text-amber-300">Site Branding</a>
        <a href="service.html#service-outdoor-branding" data-page-link="service.html#service-outdoor-branding" data-i18n="srv_menu_outdoor" class="mobile-nav-link block py-1 text-zinc-300 hover:text-amber-300">Out Door Branding</a>
        <a href="service.html#service-rwa" data-page-link="service.html#service-rwa" data-i18n="srv_menu_rwa" class="mobile-nav-link block py-1 text-zinc-300 hover:text-amber-300">RWA Activities</a>
      </div>
    </div>
    <a href="work.html" data-page-link="work.html" data-nav="work.html" data-i18n="nav_work" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">Our Work</a>
    <a href="blog.html" data-page-link="blog.html" data-nav="blog.html" data-i18n="nav_blog" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">Blog</a>
    <a href="team.html" data-page-link="team.html" data-nav="team.html" data-i18n="nav_team" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">Team</a>
    <a href="contact.html" data-page-link="contact.html" data-nav="contact.html" data-i18n="nav_contact" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">Contact Us</a>
    <a href="career.html" data-page-link="career.html" data-nav="career.html" data-i18n="nav_career" class="mobile-nav-item block py-1 text-zinc-200 hover:text-amber-400">Career</a>
  </div>
</header>`;
}

function getFallbackFooterHtml() {
  return `
<footer class="bg-black pt-16 pb-8 px-4 sm:px-6 lg:px-8 border-t gold-border">
  <div class="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10 pb-12 border-b gold-border">
    <div class="lg:col-span-4 space-y-4">
      <a href="../index.html" data-page-link="index.html" class="inline-flex items-center">
        <img data-img-link="img/logo.webp" alt="Media 4 Masscomm Logo" class="h-14 w-auto max-w-[220px] object-contain" />
      </a>
      <div class="font-display font-bold text-base gold-gradient-text">MEDIA 4 MASSCOMM PRIVATE LIMITED</div>
      <p class="text-[11px] uppercase tracking-widest text-amber-400/80">Media 4 Masscomm Pvt. Ltd. • M4M</p>
      <p data-i18n="footer_about" class="text-zinc-400 text-sm leading-relaxed">
        Turnkey experiential marketing, corporate events, 3D exhibition pavilions, architectural site branding, outdoor OOH, and RWA activations across 25+ Indian cities.
      </p>
    </div>
    <div class="lg:col-span-2">
      <h3 data-i18n="footer_quick_menu" class="font-display text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">Quick Menu</h3>
      <ul class="space-y-2.5 text-sm text-zinc-400">
        <li><a href="../index.html" data-page-link="index.html" data-i18n="nav_home" class="hover:text-amber-300 transition">Home</a></li>
        <li><a href="about.html" data-page-link="about.html" data-i18n="nav_about" class="hover:text-amber-300 transition">About</a></li>
        <li><a href="service.html" data-page-link="service.html" data-i18n="nav_service" class="hover:text-amber-300 transition">Service</a></li>
        <li><a href="work.html" data-page-link="work.html" data-i18n="nav_work" class="hover:text-amber-300 transition">Our Work</a></li>
        <li><a href="blog.html" data-page-link="blog.html" data-i18n="nav_blog" class="hover:text-amber-300 transition">Blog</a></li>
        <li><a href="team.html" data-page-link="team.html" data-i18n="nav_team" class="hover:text-amber-300 transition">Team</a></li>
        <li><a href="contact.html" data-page-link="contact.html" data-i18n="nav_contact" class="hover:text-amber-300 transition">Contact Us</a></li>
        <li><a href="career.html" data-page-link="career.html" data-i18n="nav_career" class="hover:text-amber-300 transition">Career</a></li>
        <li><a href="privacy-policy.html" data-page-link="privacy-policy.html" data-i18n="nav_privacy" class="hover:text-amber-300 transition">Privacy Policy</a></li>
      </ul>
    </div>
    <div class="lg:col-span-3 space-y-3 text-sm text-zinc-400">
      <h3 data-i18n="footer_get_in_touch" class="font-display text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">Get In Touch</h3>
      <div class="text-white font-semibold">Media 4 Masscomm Pvt. Ltd.</div>
      <p class="leading-relaxed">
        <a href="https://maps.app.goo.gl/fnmJSdQf45tYvAuh7" target="_blank" rel="noopener noreferrer" class="hover:text-amber-300 transition">
          101, 1st Floor, Vipul Business Park, Sohna - Gurgaon Rd, Sector 48, Gurugram, Haryana 122018, India ↗
        </a>
      </p>
      <p class="text-xs text-zinc-300">
        Phone: <a href="tel:+919871509943" class="text-amber-300 hover:text-amber-200 transition">+91 98715 09943</a>
      </p>
      <p class="text-xs text-zinc-300">
        Email: <a href="mailto:media4masscomm2023@gmail.com" class="text-amber-300 hover:text-amber-200 transition">media4masscomm2023@gmail.com</a>
      </p>
      <p data-i18n="footer_hours" class="text-xs text-zinc-400">Mon – Sat: 10:00 AM – 7:00 PM IST</p>
      <p class="text-xs text-zinc-500">Gurugram HQ • Delhi NCR • 25+ Cities Across India</p>
    </div>
    <div class="lg:col-span-3 space-y-4">
      <h3 data-i18n="footer_social" class="font-display text-sm font-bold uppercase tracking-widest text-amber-300 mb-4">Social Media Links</h3>
      <div class="flex flex-wrap items-center gap-3">
        <a href="https://www.instagram.com/media4masscomm_private_limited" data-social-link="instagram" target="_blank" rel="noopener noreferrer" aria-label="Instagram" title="Instagram"
          class="w-11 h-11 rounded-full bg-zinc-900/90 border gold-border text-amber-300 flex items-center justify-center hover:bg-amber-400 hover:text-black hover:border-amber-400 transition">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M7.75 2h8.5A5.75 5.75 0 0 1 22 7.75v8.5A5.75 5.75 0 0 1 16.25 22h-8.5A5.75 5.75 0 0 1 2 16.25v-8.5A5.75 5.75 0 0 1 7.75 2Zm0 1.5A4.25 4.25 0 0 0 3.5 7.75v8.5a4.25 4.25 0 0 0 4.25 4.25h8.5a4.25 4.25 0 0 0 4.25-4.25v-8.5a4.25 4.25 0 0 0-4.25-4.25h-8.5Zm9.5 2.25a1 1 0 1 1 0 2 1 1 0 0 1 0-2ZM12 7a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 1.5a3.5 3.5 0 1 0 0 7 3.5 3.5 0 0 0 0-7Z"/>
          </svg>
        </a>
        <a href="https://wa.me/919871509943" data-social-link="whatsapp" target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" title="WhatsApp"
          class="w-11 h-11 rounded-full bg-zinc-900/90 border gold-border text-amber-300 flex items-center justify-center hover:bg-amber-400 hover:text-black hover:border-amber-400 transition">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12.04 2C6.51 2 2.02 6.49 2.02 12.02c0 1.77.46 3.5 1.34 5.02L2 22l5.09-1.33a9.98 9.98 0 0 0 4.95 1.31h.01c5.53 0 10.02-4.49 10.02-10.02C22.07 6.49 17.57 2 12.04 2Zm5.82 14.23c-.25.7-1.44 1.34-1.99 1.42-.51.08-1.15.11-1.85-.11-.43-.14-.98-.32-1.69-.63-2.97-1.28-4.91-4.27-5.06-4.47-.15-.2-1.21-1.61-1.21-3.07 0-1.46.76-2.18 1.03-2.48.27-.3.59-.37.79-.37.2 0 .39 0 .56.01.18.01.42-.07.66.5.25.59.84 2.04.91 2.19.08.15.13.33.03.53-.1.2-.15.33-.3.5-.15.18-.32.4-.45.54-.15.15-.31.31-.13.61.18.3.79 1.31 1.7 2.12 1.17 1.04 2.16 1.36 2.46 1.51.3.15.48.13.66-.08.18-.2.76-.88.96-1.18.2-.3.4-.25.68-.15.28.1 1.77.83 2.07.98.3.15.5.23.58.35.08.13.08.73-.17 1.43Z"/>
          </svg>
        </a>
        <a href="https://www.linkedin.com/company/media-4-masscomm-private-limited/" data-social-link="linkedin" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn" title="LinkedIn"
          class="w-11 h-11 rounded-full bg-zinc-900/90 border gold-border text-amber-300 flex items-center justify-center hover:bg-amber-400 hover:text-black hover:border-amber-400 transition">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77Z"/>
          </svg>
        </a>
        <a href="https://www.pinterest.com/" data-social-link="pinterest" target="_blank" rel="noopener noreferrer" aria-label="Pinterest" title="Pinterest"
          class="w-11 h-11 rounded-full bg-zinc-900/90 border gold-border text-amber-300 flex items-center justify-center hover:bg-amber-400 hover:text-black hover:border-amber-400 transition">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.64 19.31c-.05-.79-.09-2 .02-2.86.1-.78.65-4.99.65-4.99s-.17-.34-.17-.83c0-.78.45-1.36 1.02-1.36.48 0 .71.36.71.79 0 .48-.31 1.2-.46 1.87-.13.56.28 1.02.83 1.02 1 0 1.77-1.05 1.77-2.57 0-1.34-.96-2.28-2.34-2.28-1.6 0-2.53 1.2-2.53 2.43 0 .48.18 1 .42 1.28.05.06.05.11.04.17l-.16.64c-.03.1-.09.13-.2.08-.72-.34-1.17-1.39-1.17-2.24 0-1.82 1.32-3.49 3.82-3.49 2 0 3.56 1.43 3.56 3.34 0 1.99-1.26 3.6-3 3.6-.59 0-1.14-.31-1.33-.67l-.36 1.38c-.13.5-.48 1.13-.72 1.52.54.17 1.12.26 1.72.26a10 10 0 1 0 0-20Z"/>
          </svg>
        </a>
        <a href="https://www.facebook.com/" data-social-link="facebook" target="_blank" rel="noopener noreferrer" aria-label="Facebook" title="Facebook"
          class="w-11 h-11 rounded-full bg-zinc-900/90 border gold-border text-amber-300 flex items-center justify-center hover:bg-amber-400 hover:text-black hover:border-amber-400 transition">
          <svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5Z"/>
          </svg>
        </a>
        <a href="https://x.com/" data-social-link="x" target="_blank" rel="noopener noreferrer" aria-label="X" title="X"
          class="w-11 h-11 rounded-full bg-zinc-900/90 border gold-border text-amber-300 flex items-center justify-center hover:bg-amber-400 hover:text-black hover:border-amber-400 transition">
          <svg class="w-4 h-4" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true">
            <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
          </svg>
        </a>
      </div>
    </div>
  </div>
  <div class="max-w-7xl mx-auto pt-6 flex flex-col sm:flex-row items-center justify-between gap-4">
    <div class="flex flex-wrap items-center justify-center sm:justify-start gap-x-4 gap-y-1 text-zinc-500 text-xs">
      <p data-i18n="footer_copy">© 2026 Media 4 Masscomm Pvt. Ltd. All Rights Reserved.</p>
      <span aria-hidden="true" class="text-zinc-700">•</span>
      <a href="privacy-policy.html" data-page-link="privacy-policy.html" data-i18n="nav_privacy" class="text-zinc-400 hover:text-amber-300 transition">Privacy Policy</a>
    </div>
    <div class="flex flex-wrap items-center gap-4">
      <a href="#top" id="backToTopBtn" data-i18n="btn_top" class="text-xs text-zinc-400 hover:text-amber-300">Back to Top ↑</a>
    </div>
  </div>
</footer>`;
}

async function loadPartials() {
  const prefix = getAssetPrefix();
  const headerSlot = document.getElementById("siteHeader");
  const footerSlot = document.getElementById("siteFooter");

  if (headerSlot && !headerSlot.querySelector("header")) {
    try {
      const res = await fetch(`${prefix}header.html`);
      if (!res.ok) throw new Error("Header fetch failed");
      headerSlot.innerHTML = await res.text();
    } catch (_) {
      headerSlot.innerHTML = getFallbackHeaderHtml();
    }
  }

  if (footerSlot && !footerSlot.querySelector("footer")) {
    try {
      const res = await fetch(`${prefix}footer.html`);
      if (!res.ok) throw new Error("Footer fetch failed");
      footerSlot.innerHTML = await res.text();
    } catch (_) {
      footerSlot.innerHTML = getFallbackFooterHtml();
    }
  }

  resolveRelativePageLinks();
}

function resolveRelativePageLinks() {
  const { assetPrefix, rootPrefix } = getPathContext();
  document.querySelectorAll("[data-page-link]").forEach(el => {
    const target = el.getAttribute("data-page-link");
    if (!target) return;
    if (target === "index.html") {
      const homeHref = window.location.protocol === "file:"
        ? `${rootPrefix}index.html`
        : (rootPrefix || "./");
      el.setAttribute("href", homeHref);
    } else {
      el.setAttribute("href", `${assetPrefix}${target}`);
    }
  });

  document.querySelectorAll("[data-img-link]").forEach(el => {
    const target = el.getAttribute("data-img-link");
    if (!target) return;
    const resolved = `${assetPrefix}${target}`;
    if (el.getAttribute("src") !== resolved) {
      el.classList.remove("hidden");
      if (el.nextElementSibling) el.nextElementSibling.classList.add("hidden");
      el.setAttribute("src", resolved);
    }
  });

  if (M4M_CONFIG.socialLinks) {
    document.querySelectorAll("[data-social-link]").forEach(el => {
      const network = el.getAttribute("data-social-link");
      if (network && M4M_CONFIG.socialLinks[network]) {
        el.setAttribute("href", M4M_CONFIG.socialLinks[network]);
      }
    });
  }
}

function getCurrentPageName() {
  const ctx = getPathContext();
  if (ctx.inBlogPost) return "blog.html";
  const path = window.location.pathname;
  if (path.endsWith("/")) return "index.html";
  let seg = path.split("/").pop().toLowerCase();
  if (!seg) return "index.html";
  if (!seg.includes(".")) seg += ".html";
  const knownPages = new Set([
    "index.html", "about.html", "service.html",
    "work.html", "blog.html", "workbench.html", "crm.html", "privacy-policy.html",
    "team.html", "contact.html", "career.html"
  ]);
  return knownPages.has(seg) ? seg : "index.html";
}

function highlightActiveNav() {
  const page = getCurrentPageName();

  document.querySelectorAll(".nav-link").forEach(el => {
    const target = (el.getAttribute("data-nav") || "").toLowerCase();
    if (target === page) {
      el.classList.add("text-amber-400", "border-b", "border-amber-400", "pb-0.5");
    } else {
      el.classList.remove("text-amber-400", "border-b", "border-amber-400", "pb-0.5");
    }
  });

  document.querySelectorAll(".mobile-nav-item").forEach(el => {
    const target = (el.getAttribute("data-nav") || "").toLowerCase();
    if (target === page) {
      el.classList.add("text-amber-400", "font-semibold");
      el.classList.remove("text-zinc-200");
    } else {
      el.classList.remove("text-amber-400", "font-semibold");
      el.classList.add("text-zinc-200");
    }
  });
}

function initNavigationMenus() {
  const mobileBtn = document.getElementById("mobileMenuBtn");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileBtn && mobileMenu) {
    mobileBtn.addEventListener("click", () => mobileMenu.classList.toggle("hidden"));
  }

  const serviceBtn = document.getElementById("serviceDropdownBtn");
  const serviceMenu = document.getElementById("serviceDropdownMenu");
  const serviceWrapper = document.getElementById("serviceDropdownWrapper");
  const serviceChevron = document.getElementById("serviceDropdownChevron");

  const closeDesktopDropdown = () => {
    if (!serviceMenu || !serviceBtn) return;
    serviceBtn.setAttribute("aria-expanded", "false");
    serviceMenu.classList.add("invisible", "opacity-0", "translate-y-2");
    serviceMenu.classList.remove("visible", "opacity-100", "translate-y-0");
    if (serviceChevron) serviceChevron.classList.remove("rotate-180");
  };

  if (serviceBtn && serviceMenu) {
    serviceBtn.addEventListener("click", (e) => {
      e.stopPropagation();
      const isOpen = serviceBtn.getAttribute("aria-expanded") === "true";
      if (isOpen) {
        closeDesktopDropdown();
      } else {
        serviceBtn.setAttribute("aria-expanded", "true");
        serviceMenu.classList.remove("invisible", "opacity-0", "translate-y-2");
        serviceMenu.classList.add("visible", "opacity-100", "translate-y-0");
        if (serviceChevron) serviceChevron.classList.add("rotate-180");
      }
    });
    document.addEventListener("click", (e) => {
      if (serviceWrapper && !serviceWrapper.contains(e.target)) closeDesktopDropdown();
    });
    document.querySelectorAll(".service-dropdown-item").forEach(item => {
      item.addEventListener("click", closeDesktopDropdown);
    });
  }

  const mobileServiceBtn = document.getElementById("mobileServiceBtn");
  const mobileServiceSubmenu = document.getElementById("mobileServiceSubmenu");
  const mobileServiceChevron = document.getElementById("mobileServiceChevron");
  if (mobileServiceBtn && mobileServiceSubmenu) {
    mobileServiceBtn.addEventListener("click", () => {
      const expanded = mobileServiceBtn.getAttribute("aria-expanded") === "true";
      mobileServiceBtn.setAttribute("aria-expanded", String(!expanded));
      mobileServiceSubmenu.classList.toggle("hidden");
      if (mobileServiceChevron) mobileServiceChevron.classList.toggle("rotate-180");
    });
  }

  document.querySelectorAll(".mobile-nav-link").forEach(link => {
    link.addEventListener("click", () => {
      if (mobileMenu) mobileMenu.classList.add("hidden");
    });
  });

  const backToTopBtn = document.getElementById("backToTopBtn");
  if (backToTopBtn) {
    backToTopBtn.addEventListener("click", (e) => {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }
}

function applyLanguage(lang) {
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en;
  document.documentElement.lang = (lang === "hi" || lang === "ta") ? lang : "en";
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const key = el.getAttribute("data-i18n");
    if (dict[key]) el.innerHTML = dict[key];
  });
}

function initLanguageSwitcher() {
  const switcher = document.getElementById("langSwitcher");
  if (!switcher) return;
  const saved = localStorage.getItem("m4m_lang");
  if (saved && TRANSLATIONS[saved]) {
    switcher.value = saved;
    applyLanguage(saved);
  }
  switcher.addEventListener("change", (e) => {
    localStorage.setItem("m4m_lang", e.target.value);
    applyLanguage(e.target.value);
  });
}

function resolvePortfolioImg(src) {
  if (!src) return "";
  if (/^(https?:)?\/\//i.test(src) || src.startsWith("data:")) return src;
  return `${getAssetPrefix()}${encodeURI(src)}`;
}

function renderClientRows() {
  const rowIds = ["clientRow1", "clientRow2", "clientRow3"];
  const logos = M4M_CONFIG.clientLogos || [];
  if (!logos.length) return;

  rowIds.forEach((id, idx) => {
    const rowEl = document.getElementById(id);
    if (!rowEl) return;
    const rowLogos = logos.filter((_, i) => i % rowIds.length === idx);
    const items = rowLogos.length ? rowLogos : logos;
    const doubled = [...items, ...items];
    rowEl.innerHTML = doubled.map(src => `
      <div class="px-5 py-3 rounded-xl bg-white border-2 gold-border flex items-center justify-center w-44 sm:w-52 h-20 sm:h-24 shrink-0 shadow-md">
        <img src="${resolvePortfolioImg(src)}" alt="Client Brand Logo" loading="lazy" decoding="async" class="max-h-full max-w-full object-contain" />
      </div>
    `).join("");
  });
}

function initStatCounters() {
  const targetSection = document.getElementById("statsCounterGrid");
  if (!targetSection) return;
  const counters = document.querySelectorAll(".stat-counter");
  let animated = false;

  const animateAll = () => {
    if (animated) return;
    animated = true;
    counters.forEach(counter => {
      const target = parseInt(counter.getAttribute("data-target"), 10);
      const suffix = counter.getAttribute("data-suffix") || "";
      const duration = 2000;
      const startTime = performance.now();

      function updateCount(now) {
        const elapsed = now - startTime;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        counter.textContent = Math.floor(eased * target) + suffix;
        if (progress < 1) requestAnimationFrame(updateCount);
        else counter.textContent = target + suffix;
      }
      requestAnimationFrame(updateCount);
    });
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateAll();
        observer.disconnect();
      }
    });
  }, { threshold: 0.3 });

  observer.observe(targetSection);
}

function renderSixRowGallery() {
  const container = document.getElementById("sixRowMarqueeContainer");
  if (!container) return;
  container.innerHTML = M4M_CONFIG.sixRowImages.map((rowImgs, rowIndex) => {
    const directionClass = rowIndex % 2 === 0 ? "marquee-ltr-slow" : "marquee-rtl-slow";
    const doubled = [...rowImgs, ...rowImgs];
    const cards = doubled.map(src => `
      <div class="clean-img-card w-64 sm:w-72 h-44 sm:h-48 rounded-xl overflow-hidden border gold-border bg-zinc-900 shrink-0">
        <img src="${resolvePortfolioImg(src)}" alt="Media 4 Masscomm Work Showcase" loading="lazy" decoding="async" class="w-full h-full object-cover" />
      </div>
    `).join("");
    return `<div class="marquee-wrapper"><div class="marquee-track ${directionClass}">${cards}</div></div>`;
  }).join("");
}

function ensureInstagramEmbedScript() {
  if (window.instgrm && window.instgrm.Embeds) {
    window.instgrm.Embeds.process();
    return;
  }
  if (!document.getElementById("ig-embed-sdk")) {
    const s = document.createElement("script");
    s.id = "ig-embed-sdk";
    s.async = true;
    s.src = "https://www.instagram.com/embed.js";
    s.onload = () => {
      if (window.instgrm && window.instgrm.Embeds) {
        window.instgrm.Embeds.process();
      }
    };
    document.body.appendChild(s);
  }
}

function buildInstagramEmbedHtml(rawItem) {
  if (rawItem && typeof rawItem === "object" && rawItem.embedCode) return rawItem.embedCode;
  let url = String(rawItem || "").trim().replace(/^http:\/\//i, "https://");
  if (!url) return "";
  if (!url.endsWith("/")) url += "/";
  const permalink = `${url}?utm_source=ig_embed&amp;utm_campaign=loading`;
  return `<blockquote class="instagram-media" data-instgrm-captioned data-instgrm-permalink="${permalink}" data-instgrm-version="14" style="background:#0a0a0c; border:0; border-radius:12px; margin:0 auto; max-width:540px; min-width:280px; padding:0; width:100%;"><div style="padding:20px; text-align:center;"><a href="${permalink}" target="_blank" rel="noopener noreferrer" style="color:#cfb27a; font-family:sans-serif; font-size:13px; text-decoration:none; font-weight:600;">View Reel on Instagram ↗</a></div></blockquote>`;
}

function renderReelPreviews() {
  const grid = document.getElementById("reelPreviewGrid");
  if (!grid) return;

  grid.innerHTML = M4M_CONFIG.workReels.map(item => `
      <div class="bg-zinc-900/85 border gold-border rounded-2xl p-3 flex flex-col justify-between gold-glow">
        <div class="instagram-embed-wrap bg-black border border-zinc-800">
          ${buildInstagramEmbedHtml(item)}
        </div>
      </div>
    `).join("");

  if ("IntersectionObserver" in window) {
    const igObserver = new IntersectionObserver((entries, obs) => {
      if (entries.some(e => e.isIntersecting)) {
        obs.disconnect();
        ensureInstagramEmbedScript();
      }
    }, { rootMargin: "350px 0px" });
    igObserver.observe(grid);
  } else {
    ensureInstagramEmbedScript();
  }
}

function render3DVsActual() {
  const grid = document.getElementById("renderVsActualGrid");
  if (!grid) return;
  grid.innerHTML = M4M_CONFIG.renderVsActual.map(pair => `
    <div class="bg-zinc-900/60 border gold-border rounded-2xl p-3 grid grid-cols-2 gap-3 gold-glow">
      <div class="clean-img-card aspect-[4/3] rounded-xl overflow-hidden bg-black">
        <img src="${resolvePortfolioImg(pair.renderImg)}" alt="3D Render" loading="lazy" decoding="async" class="w-full h-full object-cover" />
      </div>
      <div class="clean-img-card aspect-[4/3] rounded-xl overflow-hidden bg-black">
        <img src="${resolvePortfolioImg(pair.actualImg)}" alt="Actual Execution" loading="lazy" decoding="async" class="w-full h-full object-cover" />
      </div>
    </div>
  `).join("");
}

function renderRemainingGallery() {
  const grid = document.getElementById("remainingGalleryGrid");
  if (!grid) return;
  grid.innerHTML = M4M_CONFIG.remainingImages.map(src => `
    <div class="clean-img-card aspect-[4/3] rounded-xl overflow-hidden border gold-border bg-zinc-900">
      <img src="${resolvePortfolioImg(src)}" alt="Project Gallery" loading="lazy" decoding="async" class="w-full h-full object-cover" />
    </div>
  `).join("");
}

function renderAvatar(member, sizeClass = "w-20 h-20") {
  if (member.photo) {
    return `<img src="${resolvePortfolioImg(member.photo)}" alt="${member.name}" loading="lazy" decoding="async" class="${sizeClass} rounded-xl object-cover object-top border gold-border shrink-0" />`;
  }
  return `
    <div class="${sizeClass} rounded-xl border-2 border-amber-400/60 bg-gradient-to-br from-amber-500/20 via-zinc-900 to-black flex items-center justify-center shrink-0 shadow-inner">
      <span class="font-display font-bold text-xl sm:text-2xl gold-gradient-text tracking-wider">${member.initials}</span>
    </div>
  `;
}

function renderTeamSections() {
  const img1 = document.getElementById("teamImg1");
  const img2 = document.getElementById("teamImg2");
  if (img1) img1.src = resolvePortfolioImg(M4M_CONFIG.teamImages.director1);
  if (img2) img2.src = resolvePortfolioImg(M4M_CONFIG.teamImages.director2);

  const directorsGrid = document.getElementById("directorsGrid");
  const headsGrid = document.getElementById("headsGrid");
  const operationsGrid = document.getElementById("operationsGrid");

  if (directorsGrid) {
    directorsGrid.innerHTML = M4M_CONFIG.teamData.directors.map(m => `
      <div class="team-card bg-zinc-900/70 border gold-border rounded-2xl p-7 gold-glow">
        <div class="flex items-center gap-5 mb-4">
          ${renderAvatar(m, "w-24 h-24")}
          <div>
            <h3 class="font-display text-xl font-bold text-white">${m.name}</h3>
            <p data-i18n="${m.roleKey}" class="text-amber-400 text-sm font-medium mt-1">${m.roleDefault}</p>
            <p data-i18n="${m.expKey}" class="text-zinc-400 text-xs mt-1">${m.expDefault}</p>
          </div>
        </div>
        <p data-i18n="${m.bioKey}" class="text-zinc-400 text-sm leading-relaxed">${m.bioDefault}</p>
      </div>
    `).join("");
  }

  if (headsGrid) {
    headsGrid.innerHTML = M4M_CONFIG.teamData.heads.map(m => `
      <div class="team-card bg-zinc-900/75 border gold-border rounded-2xl p-6 flex flex-col justify-between gold-glow">
        <div>
          <div class="flex items-center gap-4 mb-5">
            ${renderAvatar(m, "w-16 h-16")}
            <div class="min-w-0">
              <h3 class="font-display text-lg font-bold text-white leading-snug">${m.name}</h3>
              <p data-i18n="${m.roleKey}" class="text-amber-400 text-sm font-semibold mt-0.5">${m.roleDefault}</p>
            </div>
          </div>
          <p data-i18n="${m.bioKey}" class="text-zinc-400 text-sm leading-relaxed mb-5">${m.bioDefault}</p>
        </div>
        <div class="pt-4 border-t border-zinc-800/90">
          <span data-i18n="${m.deptKey}" class="inline-block text-[11px] uppercase tracking-widest text-amber-300/90 font-medium">${m.deptDefault}</span>
        </div>
      </div>
    `).join("");
  }

  if (operationsGrid) {
    operationsGrid.innerHTML = M4M_CONFIG.teamData.operations.map(m => `
      <div class="team-card bg-zinc-900/70 border gold-border rounded-2xl p-7 flex flex-col justify-between gold-glow">
        <div>
          <div class="flex items-center gap-4 mb-4">
            ${renderAvatar(m, "w-16 h-16")}
            <div>
              <h3 class="font-display text-lg sm:text-xl font-bold text-white leading-snug">${m.name}</h3>
              <p data-i18n="${m.roleKey}" class="text-amber-400 text-sm font-semibold mt-0.5">${m.roleDefault}</p>
            </div>
          </div>
          <p data-i18n="${m.bioKey}" class="text-zinc-400 text-sm leading-relaxed mb-5">${m.bioDefault}</p>
        </div>
        <div class="pt-4 border-t border-zinc-800/90">
          <span data-i18n="${m.deptKey}" class="inline-block text-[11px] uppercase tracking-widest text-amber-300/90 font-medium">${m.deptDefault}</span>
        </div>
      </div>
    `).join("");
  }
}

function renderTestimonials() {
  const track = document.getElementById("testimonialMarqueeTrack");
  if (!track) return;
  const doubled = [...M4M_CONFIG.testimonials, ...M4M_CONFIG.testimonials];
  track.innerHTML = doubled.map(t => `
      <div class="w-[330px] sm:w-[390px] shrink-0 bg-zinc-900/75 border gold-border rounded-2xl p-7 flex flex-col justify-between gold-glow">
        <div>
          <div class="text-amber-400 text-lg mb-3">★★★★★</div>
          <p class="text-zinc-300 text-sm leading-relaxed mb-6">"${t.quote}"</p>
        </div>
        <div class="flex items-center gap-3.5 pt-4 border-t border-zinc-800/90">
          <img src="${t.photo}" alt="${t.name}" loading="lazy"
            class="w-12 h-12 rounded-full object-cover border gold-border shrink-0" />
          <div class="min-w-0">
            <div class="font-display text-sm font-bold text-white truncate">${t.name}</div>
            <div class="text-xs text-amber-300 font-medium truncate">${t.designation}</div>
            <div class="text-[11px] uppercase tracking-wider text-zinc-400 truncate">${t.company}</div>
          </div>
        </div>
      </div>
    `).join("");
}

function initTeamFilters() {
  const buttons = document.querySelectorAll(".team-filter-btn");
  if (!buttons.length) return;
  const sections = document.querySelectorAll("section[data-tier]");

  buttons.forEach(btn => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");
      buttons.forEach(b => {
        b.className = "team-filter-btn px-6 py-2.5 rounded-full border gold-border text-amber-300 font-semibold text-xs sm:text-sm tracking-wide hover:bg-amber-400/10 transition";
      });
      btn.className = "team-filter-btn px-6 py-2.5 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-xs sm:text-sm tracking-wide transition";

      sections.forEach(sec => {
        if (filter === "all" || sec.getAttribute("data-tier") === filter) {
          sec.classList.remove("hidden");
          sec.classList.add("is-visible");
        } else {
          sec.classList.add("hidden");
        }
      });
    });
  });
}

/* ==================== SHARED CRM STORE & CHATBOT SYNC BRIDGE ==================== */
const M4M_CRM_LEADS_KEY = "m4m_crm_leads_v1";
const M4M_CHAT_SESSIONS_KEY = "m4m_chat_sessions_v1";
const M4M_CHAT_MESSAGES_KEY = "m4m_chat_messages_v1";
const M4M_SUPPORT_STATUS_KEY = "m4m_support_status_v1";
const M4M_VISITOR_CHAT_ID_KEY = "m4m_visitor_chat_id_v1";
const M4M_VISITOR_CHAT_TOKEN_KEY = "m4m_visitor_chat_token_v1";
const M4M_CHATBOT_CONFIG_KEY = "m4m_chatbot_config_v1";
const M4M_CHATBOT_QA_KEY = "m4m_chatbot_qa_v1";
const M4M_CHATBOT_QA_INIT_KEY = "m4m_chatbot_qa_init_v1";
const M4M_CHATBOT_QA_SCHEMA_VER_KEY = "m4m_chatbot_qa_ver_v1";
const M4M_CHATBOT_QA_SCHEMA_VER = "v3";
const M4M_CHATBOT_ARTICLES_KEY = "m4m_chatbot_articles_v1";
const M4M_SUPPORT_MACROS_KEY = "m4m_support_macros_v1";

const M4M_DEFAULT_PREBUILT_QA = [
  {
    id: "qa-pre-event-types",
    question: "What types of events do you manage?",
    keywords: "types of event, event types, types of events, event categories, kind of events, what events, about event, about events, event management, event ke bare",
    category: "Event",
    answerEn: "Media 4 Masscomm executes 6 major categories of turnkey events pan-India:\n• **Corporate Events:** Conferences, leadership summits, town halls, annual days & award nights.\n• **Real Estate Launches:** Property launches, bhumi pujan, allotment days & channel partner meets.\n• **Product Launches & Roadshows:** Interactive demo zones, press previews & dealer meets.\n• **Exhibitions & Trade Shows:** Custom 3D stalls, country/developer pavilions & modular booths.\n• **Site & Outdoor Branding:** Project hoardings, entrance arches, unipoles, pylons & sales galleries.\n• **RWA & BTL Activations:** Society carnivals, festive melas, mall kiosks & engagement activations.\n\nWhich type of event are you planning?",
    answerHi: "Media 4 Masscomm pan-India 6 major categories ke turnkey events execute karti hai:\n• **Corporate Events:** Conferences, town halls, annual days, dealer meets & award nights.\n• **Real Estate Launches:** Property launch events, bhumi pujan, allotment days & broker meets.\n• **Product Launches & Roadshows:** Live demo zones aur multi-city roadshows.\n• **Exhibitions & Trade Shows:** Custom 3D exhibition stalls aur pavilions.\n• **Site & Outdoor Branding:** Hoardings, arches, unipoles, signage aur sales galleries.\n• **RWA & BTL Activations:** Society carnivals, festive melas aur mall activations.\n\nAap inmein se kis type ka event plan kar rahe hain?",
    link: "service.html"
  },
  {
    id: "qa-pre-corporate-event",
    question: "Can you tell me about corporate event management?",
    keywords: "corporate event, corporate events, conference, summit, town hall, offsite, annual day, gala, dealer meet",
    category: "Corporate Events",
    answerEn: "Our **Corporate Event** division handles turnkey end-to-end production so your team has zero multi-vendor stress:\n• **Concept & 3D Designing:** Stage, welcome arches, photo-op zones & registration counters visualized in 3D before build.\n• **AV & Technical Production:** P2.6/P3 LED walls, line-array sound, wireless mics, DMX lighting & show-calling.\n• **Hospitality & Logistics:** Delegate badges, VIP lounges, emcees, artists, gifting & security.\n• **Scale:** Delivered across Gurugram (Sohna Road, Cyber City, Golf Course Rd), Delhi NCR, and 15+ Indian cities.\n\nShare your expected guest count and target date if you'd like an itemized proposal!",
    answerHi: "Humara **Corporate Event** division complete turnkey execution karta hai taaki aapko alag-alag vendors handle na karne padein:\n• **3D Concept & Design:** Stage, welcome arch, photo booth aur registration desk ka 3D render pehle tayyar hota hai.\n• **AV & Production:** P2.6/P3 LED screens, concert sound, mics, stage lighting aur technical show-calling.\n• **Guest & Hospitality:** Delegate badging, VIP lounge, anchor/emcee, gifting aur on-site manpower.\n\nAgar aap guest count aur date share karein toh main aapko estimated plan aur quote arrange karwa sakta hoon!",
    link: "service.html"
  },
  {
    id: "qa-pre-designing",
    question: "Tell me about 3D designing, stall design, and creative visualization",
    keywords: "designing, design, 3d design, 3d render, creative, concept, visualization, graphics, layout, blueprint, architecture",
    category: "Designing & 3D",
    answerEn: "Designing is at the core of our workflow — led by Creative Head **Anuj Vishwakarma** & team:\n• **Photorealistic 3D Renders First:** Before cutting a single board, we design full 3D visuals of your stage, exhibition booth, entry gate, or site branding matched to exact venue measurements.\n• **Graphic & Structural Drawings:** Print-ready Flex/Vinyl/Sunboard artwork, backlit 3D acrylic signage, truss load plans & branding zones.\n• **3D Render vs Actual Accuracy:** Our in-house fabrication team delivers the exact look approved in the 3D render — you can compare real side-by-side results on our portfolio page.",
    answerHi: "Creative Designing hamare har project ka base hai — jise hamare Creative Head **Anuj Vishwakarma** ki team lead karti hai:\n• **Photorealistic 3D Renders Pehle:** Production shuru hone se pehle aapko stage, stall, gate ya site branding ka exact 3D design dikhaya jata hai.\n• **Print & Structural Drawings:** Signage, backlit acrylic boards, fascia aur truss layouts exact site measurements par bante hain.\n• **Render vs Actual Guarantee:** Jo 3D render aap approve karte hain, hamari team on-site bilkul wahi final finish deliver karti hai.",
    link: "work.html"
  },
  {
    id: "qa-pre-real-estate",
    question: "Do you organize real estate project launches and channel partner meets?",
    keywords: "real estate, property launch, builder, developer, channel partner, broker meet, bhumi pujan, possession, godrej, emaar, sobha",
    category: "Real Estate",
    answerEn: "Yes — Real Estate marketing & turnkey execution is our flagship niche! Having partnered with developers like **Godrej Properties, Emaar, Sobha, DLF** and more, we handle:\n• **Project Launch Galas & Channel Partner Meets** (broker registration, AV reveal moments, experience zones)\n• **Bhumi Pujan, Possession Handovers & Allotment Days**\n• **Experience Centers & Sample Flat Branding** alongside developer roadshows and RWA feeders.",
    answerHi: "Haan bilkul — Real Estate launches hamari specialty hai! Humne **Godrej Properties, Emaar, Sobha, DLF** jaise top developers ke saath execute kiya hai:\n• **Property Launch Events & Channel Partner Meets**\n• **Bhumi Pujan, Allotment Days & Possession Celebrations**\n• **Sales Gallery / Experience Center Branding** aur society roadshows.",
    link: "work.html"
  },
  {
    id: "qa-pre-exhibition",
    question: "Tell me about exhibition stall design and fabrication",
    keywords: "exhibition, stall, booth, pavilion, expo, fabrication, octanorm, wooden stall, trade show",
    category: "Exhibition",
    answerEn: "We design, fabricate, install, and dismantle custom **Exhibition Stalls & Pavilions** across India (Pragati Maidan/Bharat Mandapam, Yashobhoomi, India Expo Mart, Jio World Centre & more):\n• Custom wooden/glass/metallic booths, double-decker structures & modular Octanorm setups.\n• Integrated LED walls, backlit product displays, VIP meeting lounges & storage rooms.\n• End-to-end 3D design + pre-fabrication check + overnight on-site handover.",
    answerHi: "Hum Bharat Mandapam, Yashobhoomi, India Expo Mart aur pan-India trade shows ke liye **Custom Exhibition Stalls & Pavilions** design aur fabricate karte hain:\n• Wooden, modular, glass aur hybrid custom booths with LED screens & VIP lounges.\n• Pehele 3D stall design approval, phir workshop pre-fabrication aur time par on-site handover.",
    link: "service.html"
  },
  {
    id: "qa-pre-site-branding",
    question: "What is included in real estate site branding?",
    keywords: "site branding, hoarding, gantry, entrance arch, pylon, signage, boundary wall, sample flat branding",
    category: "Site Branding",
    answerEn: "Our **Site Branding** turnkey service transforms project boundaries and sales offices into high-impact landmarks:\n• Wind-resistant MS-frame perimeter hoardings & backlit box signage\n• Grand project entrance arches, directional totems, flags & safety signage\n• Experience center / sales gallery interior wall graphics, 3D backlit logos & scale-model plinths.",
    answerHi: "**Site Branding** mein hum real estate sites aur sales offices ki complete branding karte hain:\n• Heavy-duty MS structure project hoardings & glow-sign boards\n• Entrance arches, directional pylons, flags aur construction safety branding\n• Sales gallery ke andar wall graphics, 3D lit logos aur display branding.",
    link: "service.html"
  },
  {
    id: "qa-pre-outdoor",
    question: "Tell me about outdoor branding and OOH advertising",
    keywords: "outdoor, outdoor branding, ooh, billboard, unipole, pole kiosk, gantry, transit branding",
    category: "Outdoor Branding",
    answerEn: "Our **Outdoor / OOH Branding** team plans and executes high-visibility campaigns across Gurugram, Sohna Road, Golf Course Extension Road, NH-48, and Delhi NCR:\n• Highways hoardings, unipoles, overhead gantries & street pole kiosks\n• High-durability star-flex printing, overnight mounting, electrical illumination & maintenance audits.",
    answerHi: "Humari **Outdoor / OOH Branding** team Sohna Road, Golf Course Extn., NH-48 aur Delhi NCR mein high-visibility media execute karti hai:\n• Hoardings, unipoles, road gantries aur pole kiosks\n• Weather-proof printing, lighting setup aur regular maintenance checks.",
    link: "service.html"
  },
  {
    id: "qa-pre-rwa",
    question: "What RWA activities and BTL activations do you organize?",
    keywords: "rwa, society, residential, carnival, mela, btl, activation, roadshow, mall activation, canopy",
    category: "RWA Activities",
    answerEn: "We execute engaging hyper-local **RWA & BTL Activations** inside premium gated societies and malls:\n• Weekend residential carnivals, festive melas (Diwali, Holi, New Year, Republic Day)\n• Branded canopies, product sampling kiosks, kids zones, lucky draws & live lead capture.",
    answerHi: "Hum premium residential societies aur malls mein **RWA Activities & BTL Campaigns** execute karte hain:\n• Society carnivals, festive melas, wellness mornings aur sports engagements\n• Custom promo stalls, kids fun zones, live host engagement aur verified lead generation.",
    link: "service.html"
  },
  {
    id: "qa-pre-budget",
    question: "What is the cost or budget required for an event or stall?",
    keywords: "cost, price, pricing, budget, quote, quotation, charges, rate, estimate, fee, kharcha, paisa, kitna",
    category: "Pricing",
    answerEn: "Since every mandate is custom-engineered, exact pricing depends on **scale, venue/city, 3D fabrication complexity, AV/LED wall size, and print area**:\n• Small BTL / RWA activations or modular stalls require modest budgets, while custom wooden exhibition pavilions, full corporate conferences, or luxury property launches are quoted item-by-item in a transparent BOQ.\n• Share your **service type, approximate size/guest count, and city** right here or call **+91 98715 09943** for a fast itemized estimate!",
    answerHi: "Har event ya branding project ka budget uske **size, city, 3D fabrication design aur AV/LED setup** par depend karta hai.\n• Hum har client ko transparent, item-wise BOQ quotation dete hain (zero hidden charges).\n• Agar aap apni **requirement, city aur approximate guest count ya stall size** batayein, toh hum jald se jald exact estimate bhej sakte hain!",
    link: "contact.html"
  },
  {
    id: "qa-pre-timeline",
    question: "How early should we book and what is the production timeline?",
    keywords: "timeline, lead time, how many days, advance, urgent, booking, duration, kitne din, kab",
    category: "Planning",
    answerEn: "Recommended timelines for seamless quality:\n• **RWA Activations / Site Signage:** 5–10 days\n• **Custom Exhibition Stalls / Mid-size Corporate Events:** 10–21 days\n• **Large Property Launches & Multi-City Conferences:** 3–6 weeks\nNeed an urgent turnaround in Delhi NCR? Our Sector 48 Gurugram studio & production unit also supports fast-track execution — call **+91 98715 09943**.",
    answerHi: "Behtar finishing aur zero stress execution ke liye recommended lead time:\n• **RWA Activity / Site Signage:** 5–10 din\n• **Custom Exhibition Stall / Corporate Event:** 10–21 din\n• **Bade Property Launch / Multi-City Events:** 3–6 hafte\nAgar aapka requirement urgent hai toh **+91 98715 09943** par call karein — Gurugram mein hamari in-house setup fast turnaround support karti hai.",
    link: "contact.html"
  },
  {
    id: "qa-pre-av",
    question: "Do you provide stage, LED walls, sound, and lighting?",
    keywords: "av, audio visual, led wall, sound, speaker, mic, lighting, truss, stage, fabrication",
    category: "Production & AV",
    answerEn: "Yes, we provide complete technical **Stage, AV & Lighting** production:\n• High-refresh **P2.6 / P3.9 indoor & outdoor LED walls**, seamless switchers & backup laptops\n• Concert line-array audio, lapel/handheld mics & stage monitors\n• Box trussing, DMX sharpies, warm washes & stage masking synchronized with live show-calling.",
    answerHi: "Haan! Hum complete technical **Stage, LED Wall, Sound aur Lighting** setup provide karte hain:\n• P2.6 / P3.9 LED walls, backup switchers aur visual playback\n• Line-array sound, wireless mics aur DJ/sound console\n• Truss rigging, DMX lighting aur full stage fabrication.",
    link: "service.html"
  },
  {
    id: "qa-pre-vendors",
    question: "How do you manage vendors and on-site execution?",
    keywords: "vendor, vendors, management, execution, operations, single window, show caller, manpower",
    category: "Operations",
    answerEn: "Under Operation Head **Sanjay Singh** and our Senior Operations Managers, you work with **one single-window agency** instead of 8 different contractors. We lock a technical venue recce, structural safety check, minute-by-minute Run-of-Show (ROS), and dedicated on-site production leads through final dismantle.",
    answerHi: "Hamare Operation Head **Sanjay Singh** aur Operations team ke under aapko 10 alag vendors se deal nahi karna padta. Hum venue recce, structural safety, Run-of-Show timeline aur on-site show management single-window se handle karte hain.",
    link: "team.html"
  }
];

const M4M_DEFAULT_SUPPORT_MACROS = [
  { id: "mac-greet", label: "Greeting", text: "Hello! Thanks for connecting with Media 4 Masscomm Pvt. Ltd. How can we assist you with your event or branding requirement today?" },
  { id: "mac-brief", label: "Ask Date & City", text: "Could you share your expected event date, city/venue, and approximate guest count or stall size so we can prepare a tailored proposal?" },
  { id: "mac-3d", label: "3D Design Note", text: "We provide detailed 3D visualization renders before production begins so you can preview the exact stage, stall, or branding layout." },
  { id: "mac-office", label: "Office & Phone", text: "You can also reach our Sector 48 Sohna Road, Gurugram team directly at +91 98715 09943 or media4masscomm2023@gmail.com." },
  { id: "mac-thanks", label: "Callback Confirmed", text: "Thank you! Your inquiry is logged with our senior production team and we will follow up with an estimate shortly." }
];

const M4M_DEFAULT_CHATBOT_CONFIG = {
  botName: "Anuj",
  botRole: "Event & Branding Specialist",
  avatarPath: "img/chatbots.webp",
  welcomeEn: "Hello! Welcome to Media 4 Masscomm Pvt. Ltd. I'm Anuj, your Event & Branding Specialist. Feel free to ask me any question about events, designing, exhibitions, branding, or budgets — or share your full name to start a quick consultation.",
  welcomeHi: "Namaste! Media 4 Masscomm Pvt. Ltd. mein aapka swagat hai. Main Anuj hoon, aapka Event & Branding Specialist. Aap events, 3D designing, exhibition, branding ya budget se juda koi bhi sawaal poochh sakte hain, ya quick quote ke liye apna poora naam batayein.",
  readBlogs: true,
  autoHinglish: true
};

window.M4MCrmBridge = (() => {
  const bc = typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("m4m_crm_sync") : null;

  function readJson(key, fallback) {
    try {
      const raw = localStorage.getItem(key);
      if (!raw) return fallback;
      const parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (_) {
      return fallback;
    }
  }

  function writeJson(key, val) {
    try {
      localStorage.setItem(key, JSON.stringify(val));
    } catch (_) {}
  }

  function broadcast(type, payload = {}) {
    if (bc) {
      try {
        bc.postMessage({ type, ...payload, ts: Date.now() });
      } catch (_) {}
    }
  }

  function getPublicSupabaseConfig() {
    if (M4M_CONFIG.supabasePublic && M4M_CONFIG.supabasePublic.url && M4M_CONFIG.supabasePublic.anonKey) {
      return {
        url: String(M4M_CONFIG.supabasePublic.url).trim().replace(/\/+$/, ""),
        anonKey: String(M4M_CONFIG.supabasePublic.anonKey).trim()
      };
    }
    const adminCfg = readJson("m4m_supabase_public_cfg_v1", null);
    if (adminCfg && adminCfg.url && adminCfg.anonKey) {
      return {
        url: String(adminCfg.url).trim().replace(/\/+$/, ""),
        anonKey: String(adminCfg.anonKey).trim()
      };
    }
    return null;
  }

  async function sbRest(pathAndQuery, { method = "GET", body = null, sessionToken = "", prefer = "" } = {}) {
    const cfg = getPublicSupabaseConfig();
    if (!cfg) return null;
    const headers = {
      apikey: cfg.anonKey,
      Authorization: `Bearer ${cfg.anonKey}`,
      "Content-Type": "application/json"
    };
    if (sessionToken) headers["x-m4m-session"] = sessionToken;
    if (prefer) headers["Prefer"] = prefer;

    try {
      const res = await fetch(`${cfg.url}/rest/v1/${pathAndQuery}`, {
        method,
        headers,
        body: body ? JSON.stringify(body) : undefined
      });
      if (!res.ok) return null;
      const text = await res.text();
      return text ? JSON.parse(text) : true;
    } catch (_) {
      return null;
    }
  }

  function getLeads() {
    const arr = readJson(M4M_CRM_LEADS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveLeads(list) {
    writeJson(M4M_CRM_LEADS_KEY, list || []);
    broadcast("leads_updated");
  }

  async function recordLead(leadInput) {
    const nowIso = new Date().toISOString();
    const lead = {
      id: leadInput.id || `lead-${Date.now()}-${Math.random().toString(36).slice(2, 6)}`,
      source: leadInput.source || "ChatBOT",
      status: leadInput.status || "New",
      name: String(leadInput.name || "").trim(),
      phone: String(leadInput.phone || "").trim(),
      email: String(leadInput.email || "").trim(),
      company: String(leadInput.company || "").trim(),
      service: String(leadInput.service || "").trim(),
      city: String(leadInput.city || "").trim(),
      details: String(leadInput.details || "").trim(),
      notes: String(leadInput.notes || "").trim(),
      chatSessionId: String(leadInput.chatSessionId || "").trim(),
      createdAt: leadInput.createdAt || nowIso,
      updatedAt: nowIso
    };
    const existing = getLeads().filter(l => l.id !== lead.id);
    saveLeads([lead, ...existing]);

    await sbRest("crm_leads", {
      method: "POST",
      prefer: "return=minimal",
      body: {
        id: lead.id,
        source: lead.source,
        status: lead.status,
        name: lead.name,
        phone: lead.phone,
        email: lead.email,
        company: lead.company,
        service: lead.service,
        city: lead.city,
        details: lead.details,
        notes: lead.notes,
        chat_session_id: lead.chatSessionId
      }
    });
    return lead;
  }

  function getChatSessions() {
    const arr = readJson(M4M_CHAT_SESSIONS_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveChatSessions(list) {
    writeJson(M4M_CHAT_SESSIONS_KEY, list || []);
    broadcast("chat_updated");
  }

  function getAllMessagesMap() {
    const obj = readJson(M4M_CHAT_MESSAGES_KEY, {});
    return obj && typeof obj === "object" ? obj : {};
  }

  function getChatMessages(sessionId) {
    const map = getAllMessagesMap();
    return Array.isArray(map[sessionId]) ? map[sessionId] : [];
  }

  function saveChatMessages(sessionId, msgs) {
    const map = getAllMessagesMap();
    map[sessionId] = msgs || [];
    writeJson(M4M_CHAT_MESSAGES_KEY, map);
    broadcast("chat_updated", { sessionId });
  }

  function getSupportStatusLocal() {
    return readJson(M4M_SUPPORT_STATUS_KEY, { is_online: false, agent_name: "M4M Support Team" });
  }

  function setSupportStatusLocal(status) {
    writeJson(M4M_SUPPORT_STATUS_KEY, {
      is_online: Boolean(status.is_online),
      agent_name: status.agent_name || "M4M Support Team",
      updated_at: new Date().toISOString()
    });
    broadcast("support_status");
  }

  async function fetchSupportStatusLive() {
    const remote = await sbRest("support_status?id=eq.global&select=*");
    if (Array.isArray(remote) && remote[0]) {
      setSupportStatusLocal(remote[0]);
      return remote[0];
    }
    return getSupportStatusLocal();
  }

  function getChatbotConfig() {
    const saved = readJson(M4M_CHATBOT_CONFIG_KEY, {});
    return { ...M4M_DEFAULT_CHATBOT_CONFIG, ...(saved && typeof saved === "object" ? saved : {}) };
  }

  function saveChatbotConfig(cfg) {
    const next = { ...M4M_DEFAULT_CHATBOT_CONFIG, ...(cfg || {}) };
    writeJson(M4M_CHATBOT_CONFIG_KEY, next);
    broadcast("chatbot_knowledge");
    return next;
  }

  function getChatbotQa() {
    try {
      const initialized = localStorage.getItem(M4M_CHATBOT_QA_INIT_KEY);
      const schemaVer = localStorage.getItem(M4M_CHATBOT_QA_SCHEMA_VER_KEY);
      const saved = readJson(M4M_CHATBOT_QA_KEY, null);
      if (Array.isArray(saved) && (saved.length > 0 || initialized === "1")) {
        if (schemaVer !== M4M_CHATBOT_QA_SCHEMA_VER) {
          // Refresh built-in qa-pre-* presets while preserving any admin-added custom Q&As
          const customOnly = saved.filter(q => q && !String(q.id || "").startsWith("qa-pre-"));
          const merged = [...customOnly, ...M4M_DEFAULT_PREBUILT_QA];
          writeJson(M4M_CHATBOT_QA_KEY, merged);
          localStorage.setItem(M4M_CHATBOT_QA_SCHEMA_VER_KEY, M4M_CHATBOT_QA_SCHEMA_VER);
          return merged;
        }
        return saved;
      }
      // First-time seed with pre-built Q&A replies so CRM & Anuj work out-of-the-box
      writeJson(M4M_CHATBOT_QA_KEY, M4M_DEFAULT_PREBUILT_QA);
      localStorage.setItem(M4M_CHATBOT_QA_INIT_KEY, "1");
      localStorage.setItem(M4M_CHATBOT_QA_SCHEMA_VER_KEY, M4M_CHATBOT_QA_SCHEMA_VER);
      return [...M4M_DEFAULT_PREBUILT_QA];
    } catch (_) {
      return [...M4M_DEFAULT_PREBUILT_QA];
    }
  }

  function saveChatbotQa(list) {
    const clean = Array.isArray(list) ? list : [];
    writeJson(M4M_CHATBOT_QA_KEY, clean);
    try { localStorage.setItem(M4M_CHATBOT_QA_INIT_KEY, "1"); } catch (_) {}
    broadcast("chatbot_knowledge");
    return clean;
  }

  function resetChatbotQaDefaults() {
    writeJson(M4M_CHATBOT_QA_KEY, M4M_DEFAULT_PREBUILT_QA);
    try { localStorage.setItem(M4M_CHATBOT_QA_INIT_KEY, "1"); } catch (_) {}
    broadcast("chatbot_knowledge");
    return [...M4M_DEFAULT_PREBUILT_QA];
  }

  function getSupportMacros() {
    const saved = readJson(M4M_SUPPORT_MACROS_KEY, null);
    if (Array.isArray(saved) && saved.length) return saved;
    writeJson(M4M_SUPPORT_MACROS_KEY, M4M_DEFAULT_SUPPORT_MACROS);
    return [...M4M_DEFAULT_SUPPORT_MACROS];
  }

  function saveSupportMacros(list) {
    const clean = Array.isArray(list) ? list : [];
    writeJson(M4M_SUPPORT_MACROS_KEY, clean);
    broadcast("chatbot_knowledge");
    return clean;
  }

  function getChatbotArticles() {
    const arr = readJson(M4M_CHATBOT_ARTICLES_KEY, []);
    return Array.isArray(arr) ? arr : [];
  }

  function saveChatbotArticles(list) {
    const clean = Array.isArray(list) ? list : [];
    writeJson(M4M_CHATBOT_ARTICLES_KEY, clean);
    broadcast("chatbot_knowledge");
    return clean;
  }

  async function fetchChatbotKnowledgeLive() {
    const rows = await sbRest("chatbot_knowledge?select=key,payload");
    if (!Array.isArray(rows) || !rows.length) return null;
    rows.forEach(r => {
      if (r.key === "config" && r.payload && typeof r.payload === "object") {
        writeJson(M4M_CHATBOT_CONFIG_KEY, { ...M4M_DEFAULT_CHATBOT_CONFIG, ...r.payload });
      } else if (r.key === "qa" && Array.isArray(r.payload)) {
        writeJson(M4M_CHATBOT_QA_KEY, r.payload);
        try { localStorage.setItem(M4M_CHATBOT_QA_INIT_KEY, "1"); } catch (_) {}
      } else if (r.key === "articles" && Array.isArray(r.payload)) {
        writeJson(M4M_CHATBOT_ARTICLES_KEY, r.payload);
      } else if (r.key === "macros" && Array.isArray(r.payload)) {
        writeJson(M4M_SUPPORT_MACROS_KEY, r.payload);
      }
    });
    return {
      config: getChatbotConfig(),
      qa: getChatbotQa(),
      articles: getChatbotArticles(),
      macros: getSupportMacros()
    };
  }

  function subscribe(handler) {
    if (bc) {
      bc.addEventListener("message", (e) => handler(e.data || {}));
    }
    window.addEventListener("storage", (e) => {
      if ([
        M4M_CRM_LEADS_KEY,
        M4M_CHAT_SESSIONS_KEY,
        M4M_CHAT_MESSAGES_KEY,
        M4M_SUPPORT_STATUS_KEY,
        M4M_CHATBOT_CONFIG_KEY,
        M4M_CHATBOT_QA_KEY,
        M4M_CHATBOT_ARTICLES_KEY,
        M4M_SUPPORT_MACROS_KEY
      ].includes(e.key)) {
        handler({ type: "storage", key: e.key });
      }
    });
  }

  return {
    getPublicSupabaseConfig,
    sbRest,
    getLeads,
    saveLeads,
    recordLead,
    getChatSessions,
    saveChatSessions,
    getChatMessages,
    saveChatMessages,
    getSupportStatusLocal,
    setSupportStatusLocal,
    fetchSupportStatusLive,
    getChatbotConfig,
    saveChatbotConfig,
    getChatbotQa,
    saveChatbotQa,
    resetChatbotQaDefaults,
    getSupportMacros,
    saveSupportMacros,
    getChatbotArticles,
    saveChatbotArticles,
    fetchChatbotKnowledgeLive,
    subscribe
  };
})();

/* ==================== ANUJ AI KNOWLEDGE & BLOG-READING ENGINE ==================== */
window.M4MChatbotEngine = (() => {
  let blogLoadPromise = null;
  let kbLoadPromise = null;
  let cachedBotKnowledge = null;

  const STOPWORDS = new Set([
    "a", "about", "an", "and", "are", "as", "at", "be", "by", "can", "could", "did", "do", "does",
    "for", "from", "give", "have", "he", "help", "her", "his", "how", "i", "in", "is", "it",
    "know", "me", "more", "my", "need", "of", "on", "or", "our", "please", "she", "tell", "that",
    "the", "their", "this", "to", "us", "want", "we", "what", "when", "where", "which", "who",
    "why", "will", "with", "would", "you", "your",
    "aur", "batao", "bataye", "bataiye", "bare", "baare", "bhai", "chahiye", "hai", "hain", "ho",
    "hum", "hume", "iske", "ka", "kaise", "kar", "kare", "karein", "karna", "karo", "ke", "ki",
    "ko", "kuch", "kya", "mein", "mai", "mujhe", "mjhe", "nahi", "par", "pe", "se", "sir", "toh",
    "uska", "uske", "unka", "unke", "ya", "yahan", "janna", "jaanna", "jaankari", "jankari"
  ]);

  const HINGLISH_MARKERS = /\b(namaste|namaskar|kaise|kaisa|kaisi|haal|kya|kyu|kyon|kyunki|kaun|kon|kab|kahan|kaha|kitna|kitne|kitni|krna|karna|karein|karo|karu|karun|kisse|kis|karwaye|karwana|karwa|karne|chahiye|chahie|batao|bataye|bataiye|btaye|btaiye|samjhao|samjha|janna|jaanna|jaankari|jankari|samajh|mujhe|mjhe|mera|meri|mere|hamara|hamari|aap|aapka|aapki|tum|tu|hum|bhai|yaar|haan|han|nahi|nhi|hoga|hogi|honge|mein|mai|bare|baare|wala|wali|wale|kharcha|lagta|lagti|lagte|paisa|paise|rupay|kaam|shukriya|dhanyavaad|accha|achha|theek|thik|sab|koi|kuch|yahan|wahan|idhar|udhar|sirf|jaldi|zaroor|madad|puchna|poochhna|milega|milta|chalte|chahte|dikhao|bhejo|bhej|badhiya|unke|unka|uska|uske|baat)\b/i;
  const HINGLISH_PHRASES = /\b(ke\s+bare\s+me|kya\s+hai|kitna\s+kharcha|kaise\s+kare|bata\s+do|bata\s+dijiye|karna\s+hai|chahiye\s+tha|se\s+baat|ke\s+liye|kya\s+haal|kaise\s+ho|kaun\s+hai|kon\s+hai|kya\s+karte)\b/i;
  const DEVANAGARI_RE = /[\u0900-\u097F]/;
  const OFF_TOPIC_RE = /\b(weather|forecast|temperature|cricket|ipl|football|movie|film|song|recipe|cook|biryani|python|javascript|java|c\+\+|html|css|sql|bitcoin|crypto|stock\s*market|politics|election|horoscope|astrology|homework|algebra|calculus|joke|shayari|poem)\b/i;

  const SYNONYMS = [
    [["kharcha", "paisa", "paise", "rate", "charges", "rupay", "kitna", "budget", "pricing", "cost", "fee", "quote", "quotation"], ["cost", "budget", "pricing", "quote", "estimate"]],
    [["kaise", "tarika", "steps", "checklist", "process", "plan", "planning", "guide"], ["plan", "steps", "guide", "checklist", "process"]],
    [["event", "events", "function"], ["event", "events"]],
    [["corporate", "conference", "seminar", "summit", "gala", "annual", "dealer", "channel"], ["corporate", "conference", "planning"]],
    [["exhibition", "stall", "booth", "expo", "pavilion", "fabrication", "truss", "stand"], ["exhibition", "stall", "booth", "fabrication"]],
    [["site", "branding", "hoarding", "signage", "board", "gantry", "arch", "acrylic", "facade", "totem", "totems"], ["site", "branding", "hoarding", "signage", "totems"]],
    [["outdoor", "ooh", "unipole", "billboard", "kiosk", "banner", "pole", "transit"], ["outdoor", "hoarding", "signage", "ooh"]],
    [["rwa", "society", "apartment", "flat", "carnival", "mela", "btl", "mall", "roadshow", "activation"], ["rwa", "activation", "btl", "society", "roadshow"]],
    [["real", "estate", "property", "builder", "developer", "project", "rera", "tower", "possession", "godrej", "emaar", "sobha", "dlf"], ["real", "estate", "property", "launch", "developer"]],
    [["gurugram", "gurgaon", "ncr", "delhi", "noida", "faridabad", "sohna", "vipul"], ["gurugram", "gurgaon", "ncr", "sohna"]],
    [["address", "location", "office", "where", "kahan", "kaha", "map", "sector"], ["office", "address", "location", "gurugram", "sector"]],
    [["contact", "phone", "call", "number", "whatsapp", "email", "mail"], ["contact", "phone", "email", "call"]],
    [["team", "founder", "ceo", "director", "sunil", "shubham", "archana", "anuj", "sachin", "sanjay", "abhishek", "shikha", "harsh", "manager", "head"], ["team", "director", "manager", "operations"]],
    [["designing", "design", "3d", "render", "creative", "concept", "graphics", "mockup"], ["design", "3d", "render", "creative"]],
    [["tool", "tools", "ai", "software", "vendor", "vendors", "av", "led", "sound", "light"], ["tools", "vendor", "av", "led"]]
  ];

  function buildFallbackKnowledgeFromConfig() {
    const td = (typeof M4M_CONFIG !== "undefined" && M4M_CONFIG.teamData) ? M4M_CONFIG.teamData : {};
    const flatten = [];
    (td.directors || []).forEach(m => flatten.push({
      name: m.name, tier: "Directors", role: m.roleDefault, department: m.expDefault, bio: m.bioDefault
    }));
    (td.heads || []).forEach(m => flatten.push({
      name: m.name, tier: "Department Heads", role: m.roleDefault, department: m.deptDefault, bio: m.bioDefault
    }));
    (td.operations || []).forEach(m => flatten.push({
      name: m.name, tier: "Operations Management Team", role: m.roleDefault, department: m.deptDefault, bio: m.bioDefault
    }));
    return {
      company: {
        name: "Media 4 Masscomm Pvt. Ltd.",
        legalName: "Media 4 Masscomm Private Limited",
        shortName: "M4M",
        website: "https://mrbanarasi.github.io/Media4Masscomm/",
        headquarters: "Vipul Business Park, Unit 101 & 1103, Sohna - Gurgaon Rd, opposite Raheja Mall, Central Park II, Sector 48, Gurugram, Haryana 122018",
        phone: "+91 98715 09943",
        email: "media4masscomm2023@gmail.com",
        scale: "400+ events executed across 15+ cities"
      },
      team: flatten,
      blogIndex: []
    };
  }

  function ensureBotKnowledgeLoaded() {
    if (cachedBotKnowledge) return Promise.resolve(cachedBotKnowledge);
    if (kbLoadPromise) return kbLoadPromise;
    kbLoadPromise = (async () => {
      const fallback = buildFallbackKnowledgeFromConfig();
      if (typeof fetch === "function") {
        try {
          const prefix = typeof getAssetPrefix === "function" ? getAssetPrefix() : "asset/";
          const res = await fetch(`${prefix}js/bot-knowledge.json`, { cache: "no-cache" });
          if (res && res.ok) {
            const json = await res.json();
            if (json && typeof json === "object") {
              cachedBotKnowledge = {
                ...fallback,
                ...json,
                team: Array.isArray(json.team) && json.team.length ? json.team : fallback.team,
                blogIndex: Array.isArray(json.blogIndex) ? json.blogIndex : []
              };
              return cachedBotKnowledge;
            }
          }
        } catch (_) {}
      }
      cachedBotKnowledge = fallback;
      return cachedBotKnowledge;
    })();
    return kbLoadPromise;
  }

  function normalizeUserQuery(text) {
    return String(text || "")
      .trim()
      .replace(/\btell\s+be\b/gi, "tell me")
      .replace(/\byou\s+geuse\b/gi, "you guys")
      .replace(/\bartical(s)?\b/gi, "article$1")
      .replace(/\bexibition(s)?\b/gi, "exhibition$1")
      .replace(/\bdesgin(ing)?\b/gi, "design$1")
      .replace(/\bdesiging\b/gi, "designing")
      .replace(/\bbuget\b/gi, "budget")
      .replace(/\bcorporte\b/gi, "corporate")
      .replace(/\bevnt(s)?\b/gi, "event$1");
  }

  function detectLanguage(text, prevLang = "en", autoHinglish = true) {
    if (!autoHinglish) return "en";
    const raw = String(text || "").trim();
    if (!raw) return prevLang || "en";
    if (DEVANAGARI_RE.test(raw) || HINGLISH_MARKERS.test(raw) || HINGLISH_PHRASES.test(raw)) {
      return "hi";
    }
    const words = raw.toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);
    if (words.length <= 2 && /^(hi|hy|hlo|hey|ok|okay|yes|no|more|next|thanks|tnx|hello|ji|hn|hmm)$/i.test(words[0] || "")) {
      return prevLang || "en";
    }
    return "en";
  }

  function tokenize(text) {
    return String(text || "")
      .toLowerCase()
      .replace(/[^a-z0-9\u0900-\u097F\s]/g, " ")
      .split(/\s+/)
      .filter(w => w.length > 1 && !STOPWORDS.has(w));
  }

  function expandTokens(text) {
    const base = tokenize(text);
    const expanded = new Set(base);
    base.forEach(tok => {
      SYNONYMS.forEach(([triggers, adds]) => {
        if (triggers.includes(tok)) adds.forEach(a => expanded.add(a));
      });
    });
    return [...expanded];
  }

  function ensureBlogsLoaded() {
    if (Array.isArray(window.M4M_DEFAULT_BLOGS) && window.M4M_DEFAULT_BLOGS.length) {
      return Promise.resolve(window.M4M_DEFAULT_BLOGS);
    }
    if (blogLoadPromise) return blogLoadPromise;
    blogLoadPromise = new Promise((resolve) => {
      const prefix = typeof getAssetPrefix === "function" ? getAssetPrefix() : "asset/";
      const script = document.createElement("script");
      script.src = `${prefix}js/blog-data.js`;
      script.async = true;
      script.onload = () => resolve(Array.isArray(window.M4M_DEFAULT_BLOGS) ? window.M4M_DEFAULT_BLOGS : []);
      script.onerror = () => resolve([]);
      document.head.appendChild(script);
    });
    return blogLoadPromise;
  }

  function resolveHref(relFromAssetRoot) {
    const clean = String(relFromAssetRoot || "").trim();
    if (!clean) return "#";
    if (/^https?:\/\//i.test(clean)) return clean;
    const prefix = typeof getAssetPrefix === "function" ? getAssetPrefix() : "asset/";
    if (clean === "index.html" || clean === "../index.html") {
      if (prefix === "") return "../index.html";
      if (prefix === "../../") return "../../../index.html";
      return "index.html";
    }
    const stripped = clean.replace(/^(\.\.\/)+/, "").replace(/^asset\//, "");
    return `${prefix}${stripped}`;
  }

  function cleanMarkdownText(md) {
    return String(md || "")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/^[#>]+\s*/gm, "")
      .replace(/[*_`]/g, "")
      .replace(/\s+\n/g, "\n")
      .replace(/\n{3,}/g, "\n\n")
      .trim();
  }

  function isBoilerplateLine(text) {
    return /Strong outcomes rarely happen by accident|Across 650\+ enterprise deliverables delivered|Connecting Strategy to Turnkey Delivery|eliminates coordination friction|Browse more guides inside our Event|Related Reading from Team M4M|A 30-minute physical recce saves 10 hours/i.test(text);
  }

  function stripSectionHeadingPrefix(block) {
    const lines = String(block || "").split("\n").map(l => l.trim()).filter(Boolean);
    if (lines.length > 1 && (/^(?:#{1,4}\s*|\d+\.\s+)/.test(lines[0]) || (lines[0].length < 70 && !/[.!?]$/.test(lines[0])))) {
      return lines.slice(1).join(" ");
    }
    return lines.join(" ").replace(/^\s*\d+\.\s+[^.:]+[.:]?\s+/, "");
  }

  function extractDirectAnswerFromContent(content, queryTokens, maxChars = 270) {
    const raw = String(content || "").trim();
    if (!raw) return "";

    // 1. Check FAQ pairs inside article first (most direct question-answer structure!)
    const faqSectionMatch = raw.match(/##\s+FAQ[\s\S]*$/i);
    if (faqSectionMatch) {
      const faqPairs = faqSectionMatch[0].split(/###\s+/).slice(1);
      let bestFaq = null;
      let bestFaqScore = 0;
      faqPairs.forEach(pair => {
        const low = pair.toLowerCase();
        let sc = 0;
        queryTokens.forEach(t => { if (low.includes(t)) sc += 4; });
        if (sc > bestFaqScore) {
          bestFaqScore = sc;
          bestFaq = pair;
        }
      });
      if (bestFaq && bestFaqScore >= 8) {
        const lines = bestFaq.split("\n").map(l => l.trim()).filter(Boolean);
        const answerBody = cleanMarkdownText(lines.slice(1).join(" "));
        if (answerBody.length > 30) {
          if (answerBody.length <= maxChars) return answerBody;
          const sliced = answerBody.slice(0, maxChars);
          const lastDot = sliced.lastIndexOf(". ");
          return lastDot > 90 ? sliced.slice(0, lastDot + 1) : sliced.replace(/\s+\S*$/, "") + "...";
        }
      }
    }

    // 2. Score practical blocks (strip raw numbered headings so we never dump "3. Experience Center...")
    const blocks = raw
      .split(/\n{2,}/)
      .map(b => b.trim())
      .filter(b => b && !b.startsWith("| ---") && !isBoilerplateLine(b));

    let bestBlock = "";
    let bestScore = -1;
    blocks.forEach(b => {
      if (/^#{1,3}\s+(Related Reading|4\.\s+Connecting Strategy|FAQ)/i.test(b)) return;
      const bodyOnly = stripSectionHeadingPrefix(b);
      if (bodyOnly.length < 45) return;
      const lower = bodyOnly.toLowerCase();
      let score = 0;
      queryTokens.forEach(t => { if (lower.includes(t)) score += 3.5; });
      if (/^- |\*\*/m.test(b)) score += 1.5;
      if (score > bestScore) {
        bestScore = score;
        bestBlock = bodyOnly;
      }
    });

    const chosen = cleanMarkdownText(bestBlock || stripSectionHeadingPrefix(blocks[0] || ""));
    if (chosen.length <= maxChars) return chosen;
    const sliced = chosen.slice(0, maxChars);
    const lastDot = sliced.lastIndexOf(". ");
    return lastDot > 90 ? sliced.slice(0, lastDot + 1) : sliced.replace(/\s+\S*$/, "") + "...";
  }

  function collectPreviousTopicTokens(previousMessages, visitorProfile) {
    const tokens = [];
    const recent = (Array.isArray(previousMessages) ? previousMessages : []).slice(-8);
    recent.forEach(m => {
      if (m && m.sender === "visitor" && m.message) {
        tokenize(normalizeUserQuery(m.message)).forEach(t => tokens.push(t));
      }
    });
    if (visitorProfile && visitorProfile.Service) {
      tokenize(visitorProfile.Service).forEach(t => tokens.push(t));
    }
    return [...new Set(tokens)];
  }

  function findTeamMemberReply(lowerText, kb, previousMessages, lang) {
    const members = Array.isArray(kb && kb.team) ? kb.team : [];
    if (!members.length) return null;

    const scoreMember = (m, queryStr) => {
      const cleanName = m.name.toLowerCase().replace(/^mr\.\s+/i, "").trim();
      const parts = cleanName.split(/\s+/).filter(p => p.length > 2);
      const roleLow = `${m.role || ""} ${m.department || ""} ${m.bio || ""}`.toLowerCase();
      let sc = 0;
      if (queryStr.includes(cleanName)) sc += 30;
      parts.forEach(part => {
        if (part === "singh") return; // Shared surname alone shouldn't disambiguate
        if (new RegExp(`\\b${part}\\b`, "i").test(queryStr)) {
          // Guard against "anuj" greeting/bot-name collisions unless Anuj Vishwakarma / Creative Head is meant
          if (part === "anuj" && !/\b(vishwakarma|creative\s*head|head|designer|studio|anuj\s+sir)\b/i.test(queryStr)) {
            return;
          }
          sc += 18;
        }
      });
      // Match specific role / domain responsibilities grounded in bot-knowledge.json
      const roleTriggers = [
        [/\b(rwa\s+activation\s+schedules?|live\s+show\s+logistics|hospitality\s+execution|events?\s*&?\s*client\s+coordination)\b/i, "Shikha Sharma"],
        [/\b(grand\s+allotment|multi-vendor\s+exhibition|senior\s+operations?\s+lead|sr\.?\s*operation\s*manager)\b/i, "Abhishek Singh Rawat"],
        [/\b(architectural\s+led\s+signage|outdoor\s+totems|site\s+branding\s*&?\s*fabrication|production\s+quality\s+checks)\b/i, "Harsh Singh"]
      ];
      roleTriggers.forEach(([re, targetName]) => {
        if (re.test(queryStr) && m.name === targetName) sc += 20;
      });
      return sc;
    };

    let bestMember = null;
    let bestScore = 0;
    members.forEach(m => {
      const sc = scoreMember(m, lowerText);
      if (sc > bestScore) {
        bestScore = sc;
        bestMember = m;
      }
    });

    // Follow-up pronoun continuity across last 6-8 messages (e.g. "what does she handle?" after Shikha)
    if (!bestMember && /\b(she|he|her|his|their|unka|unke|uska|uske|role|department|handle|manage|kya\s+karte)\b/i.test(lowerText)) {
      const recent = (Array.isArray(previousMessages) ? previousMessages : []).slice(-8).reverse();
      for (const msg of recent) {
        const txt = String((msg && msg.message) || "").toLowerCase();
        for (const m of members) {
          if (scoreMember(m, txt) >= 15) {
            bestMember = m;
            bestScore = 16;
            break;
          }
        }
        if (bestMember) break;
      }
    }

    if (bestMember && bestScore >= 15) {
      const teamLink = resolveHref("team.html");
      const reply = lang === "hi"
        ? `**${bestMember.name}** Media 4 Masscomm Pvt. Ltd. mein **${bestMember.role}** (${bestMember.department}) hain.\n\n• **Responsibilities:** ${bestMember.bio}\n\n👥 [Poori Leadership & Operations Team Dekhein](${teamLink})`
        : `**${bestMember.name}** serves as **${bestMember.role}** (${bestMember.department}) at Media 4 Masscomm Pvt. Ltd.\n\n• **Focus & Responsibilities:** ${bestMember.bio}\n\n👥 [Meet Our Full Team](${teamLink})`;
      return { reply, lang, sourceType: "team_grounding", sourceTitle: bestMember.name };
    }

    // Follow-up Team Routing based on last 2-4 conversation turns ("which person", "who should I contact", "kisse baat karun")
    if (/\b(which\s+person|who\s+should\s+i\s+(contact|talk|speak|reach|connect|ask)|whom\s+(should|to)\s+(contact|talk)|who\s+(handles?|manages?|is\s+the\s+contact|looks\s+after)|contact\s+person|kis\s*se\s*(baat|contact|poochh)|kisse\s*(baat|contact|poochh)|kis\s*ko\s*(contact|call)|kaun\s*(handle|dekhta|dekhega|manage))\b/i.test(lowerText)) {
      const recentTurns = (Array.isArray(previousMessages) ? previousMessages : []).slice(-4).map(m => ((m && m.message) || "").toLowerCase()).reverse();
      const orderedTurns = [lowerText, ...recentTurns];
      const byName = (fullName) => members.find(m => m.name === fullName);
      const shikha = byName("Shikha Sharma");
      const abhishek = byName("Abhishek Singh Rawat");
      const harsh = byName("Harsh Singh");

      const siteRe = /\b(flex|vinyl|sunboard|site\s*branding|fabrication|led\s*signage|signage|hoarding|hoardings|outdoor|unipole|totem|totems|gantry|arch|branding)\b/i;
      const flagshipRe = /\b(flagship|grand\s+allotment|multi-vendor|exhibition|stall|booth|pavilion|corporate\s+event|conference|summit)\b/i;
      const eventRwaRe = /\b(event|events|logistics|rwa|activation|carnival|mela|client\s+coordination|hospitality)\b/i;

      let matchedDomain = "";
      let matchedTurnText = "";
      for (const turnTxt of orderedTurns) {
        if (siteRe.test(turnTxt)) { matchedDomain = "site"; matchedTurnText = turnTxt; break; }
        if (flagshipRe.test(turnTxt)) { matchedDomain = "flagship"; matchedTurnText = turnTxt; break; }
        if (eventRwaRe.test(turnTxt)) { matchedDomain = "event"; matchedTurnText = turnTxt; break; }
      }

      if (matchedDomain === "site" && harsh) {
        const reply = lang === "hi"
          ? `Site branding, fabrication, LED signage ya outdoor hoardings ke liye aap **${harsh.name}** (*${harsh.role} — ${harsh.department}*) se connect karein: ${harsh.bio}\n\nSeedhe connect karne ke liye neeche **Talk to Live Support** par click karein.`
          : `For site branding, fabrication, LED signage, or outdoor hoardings, contact **${harsh.name}** (*${harsh.role} — ${harsh.department}*): ${harsh.bio}\n\nClick **Talk to Live Support** below to connect directly with our team.`;
        return { reply, lang, sourceType: "team_routing", sourceTitle: harsh.name };
      }

      if ((matchedDomain === "event" || matchedDomain === "flagship") && (shikha || abhishek)) {
        const primary = matchedDomain === "flagship" && !/\b(rwa|logistics|hospitality|coordination)\b/i.test(matchedTurnText) ? abhishek : shikha;
        const secondary = primary === shikha ? abhishek : shikha;
        const reply = lang === "hi"
          ? `Events, logistics, RWA activations ya client coordination ke liye **${primary.name}** (*${primary.role} — ${primary.department}*) ya **${secondary.name}** (*${secondary.role} — ${secondary.department}*) best point of contact hain.\n\nAbhi connect karne ke liye **Talk to Live Support** par click karein.`
          : `For events, logistics, RWA activations, or client coordination, you should reach out to **${primary.name}** (*${primary.role} — ${primary.department}*) or **${secondary.name}** (*${secondary.role} — ${secondary.department}*).\n\nClick **Talk to Live Support** below to connect right away.`;
        return { reply, lang, sourceType: "team_routing", sourceTitle: `${primary.name} / ${secondary.name}` };
      }

      if (shikha && abhishek && harsh) {
        const reply = lang === "hi"
          ? `Events & RWA coordination ke liye **${shikha.name}** ya **${abhishek.name}** (*Senior Operations*), aur site branding/hoardings/LED fabrication ke liye **${harsh.name}** ko contact karein.\n\nTurant madad ke liye **Talk to Live Support** par click karein.`
          : `Reach **${shikha.name}** or **${abhishek.name}** for events, RWA activations & coordination, or **${harsh.name}** for site branding, fabrication, LED signage & hoardings.\n\nClick **Talk to Live Support** below to get connected.`;
        return { reply, lang, sourceType: "team_routing", sourceTitle: "Operations Managers Routing" };
      }
    }

    // Whole team / Operations Managers overview query
    if (/\b(operations?\s+management|operation\s+managers?|operations?\s+team|team\s+members|leadership\s+team|our\s+team|team\s+list)\b/i.test(lowerText)) {
      const opsList = members
        .filter(m => /operation/i.test(`${m.tier} ${m.role}`))
        .map(m => `• **${m.name}** — *${m.role}* (${m.department}): ${m.bio}`)
        .join("\n");
      const headsList = members
        .filter(m => m.tier === "Directors" || m.tier === "Department Heads")
        .map(m => `• **${m.name}** — *${m.role}*`)
        .join("\n");
      const teamLink = resolveHref("team.html");
      const reply = lang === "hi"
        ? `**Media 4 Masscomm Pvt. Ltd. Leadership & Operations Team:**\n${headsList}\n\n**Operations Management Team:**\n${opsList}\n\n👥 [Full Team Profile Dekhein](${teamLink})`
        : `Here is our grounded **Leadership & Operations Management Team** at Media 4 Masscomm Pvt. Ltd.:\n${headsList}\n\n**Operations Management Team:**\n${opsList}\n\n👥 [View Full Team Directory](${teamLink})`;
      return { reply, lang, sourceType: "team_grounding", sourceTitle: "Operations & Leadership Team" };
    }

    // Unlisted person check: Never invent names or roles!
    const personMatch = lowerText.match(/(?:who\s+is|do\s+you\s+know(?:\s+about)?|about|know)\s+([a-z]{3,}(?:\s+[a-z]{2,})?)|^([a-z]{3,}(?:\s+[a-z]{2,})?)\s+(?:kaun|kon)\s+(?:hai|hain)/i);
    const queriedSubject = ((personMatch && (personMatch[1] || personMatch[2])) || "").trim();
    const nonPersonWords = /\b(event|events|corporate|exhibition|stall|design|designing|site|branding|outdoor|rwa|company|media|masscomm|m4m|gurugram|gurgaon|office|team|price|cost|blog|article|services?|vendor|allotment|grand)\b/i;
    if (queriedSubject && !nonPersonWords.test(queriedSubject) && !/anuj/i.test(queriedSubject)) {
      const contactLink = resolveHref("contact.html");
      const reply = lang === "hi"
        ? `Mere paas maujooda Media 4 Masscomm Pvt. Ltd. team directory mein **${queriedSubject}** ke baare mein koi record available nahi hai. Main galat jaankari guess nahi karunga — aap **Talk to Live Support** par click karein ya **+91 98715 09943** par call karke team se confirm kar sakte hain.\n\n👥 [Official Team Directory](${resolveHref("team.html")}) • 📞 [Contact Us](${contactLink})`
        : `I don't have any record for **${queriedSubject}** in Media 4 Masscomm Pvt. Ltd.'s available team directory, and I don't want to guess or invent details. Please click **Talk to Live Support** or reach our Gurugram desk at **+91 98715 09943** for confirmation.\n\n👥 [Official Team Directory](${resolveHref("team.html")}) • 📞 [Contact Us](${contactLink})`;
      return { reply, lang, sourceType: "missing_fact_guard", sourceTitle: "Unlisted Person Guard" };
    }

    return null;
  }

  function collectPreviouslySuggestedSlugs(previousMessages) {
    const slugs = new Set();
    (Array.isArray(previousMessages) ? previousMessages : []).forEach(m => {
      if (m && m.sender === "bot" && m.message) {
        const matches = m.message.match(/blog\/([a-z0-9-]+)\//gi) || [];
        matches.forEach(x => slugs.add(x.replace(/^blog\/|\/$/gi, "")));
      }
    });
    return slugs;
  }

  function scoreRecord(tokens, titleText, metaText, bodyText) {
    if (!tokens.length) return 0;
    const tLow = String(titleText || "").toLowerCase();
    const mLow = String(metaText || "").toLowerCase();
    const bLow = String(bodyText || "").toLowerCase();
    let score = 0;
    tokens.forEach(tok => {
      if (tLow.includes(tok)) score += 6;
      if (mLow.includes(tok)) score += 4;
      if (bLow.includes(tok)) score += 1.5;
    });
    return score;
  }

  function detectSmallTalkIntent(trimmedLower, botName, userName, lang, previousMessages, visitorProfile) {
    // 1. How are you / well-being / casual check-in
    if (/^(how\s+(are|r)\s+(you|u)(\s+doing|\s+today)?|how'?s\s+(it\s+going|everything|life)|what'?s\s+up|wassup|sup|all\s+good|kaise\s+(ho|hain|h|hen)|kaisa\s+hai|kya\s+haal(\s+hai|\s+chal)?|sab\s+(theek|thik|badhiya)|or\s+batao|aur\s+batao)[?!.\s]*$/i.test(trimmedLower)) {
      const reply = lang === "hi"
        ? `Main bilkul badhiya hoon${userName}, poochhne ke liye shukriya! 😊 Aap kaise hain? Batayein aaj main aapki kis event, designing, exhibition, ya branding requirement mein madad kar sakta hoon?`
        : `I'm doing great${userName}, thank you for asking! 😊 How are you doing today? Feel free to ask me anything about events, 3D designing, exhibitions, branding, or pricing!`;
      return { reply, lang, sourceType: "smalltalk", sourceTitle: "How Are You" };
    }

    // 2. Who are you / Bot identity
    if (/^(who\s+are\s+you|what\s+is\s+your\s+name|your\s+name|tell\s+me\s+about\s+yourself|are\s+you\s+(a\s+bot|human|ai)|aap\s+kaun(\s+ho|\s+hain)?|tum\s+kaun(\s+ho)?|tera\s+naam(\s+kya\s+hai)?)[?!.\s]*$/i.test(trimmedLower)) {
      const reply = lang === "hi"
        ? `Main **${botName}** hoon — **Media 4 Masscomm Pvt. Ltd.** (Sector 48, Gurugram) ka AI Event & Branding Assistant! Main aapko events, 3D designing, exhibition stalls, budgets aur live consultation mein help karta hoon, aur zaroorat padne par humari live team se connect bhi karwa sakta hoon.`
        : `I'm **${botName}**, the Event & Branding Assistant at **Media 4 Masscomm Pvt. Ltd.** (Gurugram). I help answer questions about corporate & real estate events, 3D designing, exhibition stalls, branding, budgets, and can connect you directly with our team!`;
      return { reply, lang, sourceType: "smalltalk", sourceTitle: "Bot Identity" };
    }

    // 3. What can you do / Help
    if (/^(help|what\s+can\s+you\s+do|how\s+can\s+you\s+help(\s+me)?|what\s+do\s+you\s+know|kya\s+kar\s+sakte\s+ho|madad(\s+karo|\s+chahiye)?)[?!.\s]*$/i.test(trimmedLower)) {
      const reply = lang === "hi"
        ? `Main aapki in cheezon mein madad kar sakta hoon:\n• **Event Types & Planning:** Corporate events, property launches, dealer meets aur RWA carnivals.\n• **3D Designing & Exhibitions:** Custom stalls, stages aur branding concepts.\n• **Cost & Timelines:** Estimated budget range aur lead time.\n• **Quick Quote / Live Team Connect:** Aapki details Sector 48 Gurugram team tak pahunchana.\n\nBas apna sawaal poochhein!`
        : `Here is how I can help you right now:\n• **Event Types & Planning:** Corporate summits, real estate launches, exhibitions & RWA carnivals.\n• **3D Designing & Fabrication:** Stage concepts, custom booths, hoardings & signage.\n• **Budgets & Timelines:** Production guidance and turnkey quotations.\n• **Live Team Connect:** Book a call or chat live with our Gurugram team.\n\nGo ahead and ask me any question!`;
      return { reply, lang, sourceType: "smalltalk", sourceTitle: "Capabilities & Help" };
    }

    // 4. Plain greetings
    if (/^(hi|hy|hlo|hello|hey|namaste|namaskar|good\s+morning|good\s+afternoon|good\s+evening|hi\s+anuj|hello\s+anuj|hy\s+anuj)[!,.\s]*$/i.test(trimmedLower)) {
      const reply = lang === "hi"
        ? `Hello${userName}! Main ${botName} hoon 😊. Aap event types, corporate events, 3D designing, exhibition stalls, pricing ya Media 4 Masscomm ke baare mein kuch bhi poochh sakte hain!`
        : `Hello${userName}! I'm ${botName} 😊. How can I assist you today? Ask me anything about corporate events, real estate launches, 3D designing, exhibition stalls, branding, or pricing!`;
      return { reply, lang, sourceType: "greeting", sourceTitle: "Greeting" };
    }

    // 5. Thanks / Bye / Acknowledgement
    if (/^(thanks|thank\s+you|tnx|shukriya|dhanyavaad|thx|ok|okay|theek\s+hai|thik\s+hai|great|awesome|cool|nice|got\s+it|alright|bye|goodbye|see\s+you|good\s+night)[!,.\s]*$/i.test(trimmedLower)) {
      const isBye = /\b(bye|goodbye|see you|good night)\b/i.test(trimmedLower);
      const reply = isBye
        ? (lang === "hi"
          ? `Goodbye${userName}! 😊 Jab bhi kisi event ya branding project ke liye madad chahiye ho, hum yahan hain. Have a wonderful day!`
          : `Goodbye${userName}! 😊 Reach out anytime on **+91 98715 09943** or right here whenever you're planning your next project!`)
        : (lang === "hi"
          ? `Bilkul${userName}! Aapka swagat hai 🙏. Koi aur sawaal ho (jaise **types of events, 3D designing, budget ya timelines**) toh zaroor poochhein!`
          : `You're welcome${userName}! 🙏 Let me know if you'd like to ask anything else about **events, 3D designing, exhibitions, or pricing**, or request a quick quote.`);
      return { reply, lang, sourceType: "courtesy", sourceTitle: isBye ? "Goodbye" : "Thanks" };
    }

    return null;
  }

  function detectDirectIntent(lower, lang) {
    // A. Event categories / "how many types of event" (English & Hinglish)
    if (/\b(event|events)\b/i.test(lower) && /\b(type|types|kind|kinds|category|categories|kitne|kaun\s*kaun|tarah|hote)\b/i.test(lower)) {
      const srvLink = resolveHref("service.html");
      const reply = lang === "hi"
        ? `Media 4 Masscomm Pvt. Ltd. mainly 5 event & branding categories execute karti hai:\n• **Corporate Events:** Conferences, town halls, annual days & dealer meets\n• **Real Estate Launches:** Property launches, bhumi pujan & allotment days\n• **Exhibitions:** Custom 3D stalls, pavilions & trade show booths\n• **Site & Outdoor Branding:** Flex, vinyl, hoardings, unipoles & LED signage\n• **RWA & BTL Activities:** Society carnivals, festive melas & roadshows\n\n🔗 [All Services](${srvLink})`
        : `Media 4 Masscomm Pvt. Ltd. executes 5 core event & branding categories pan-India:\n• **Corporate Events:** Conferences, town halls, annual days & dealer meets\n• **Real Estate Launches:** Property launches, bhumi pujan & allotment days\n• **Exhibitions:** Custom 3D stalls, pavilions & trade show booths\n• **Site & Outdoor Branding:** Flex, vinyl, hoardings, unipoles & LED signage\n• **RWA & BTL Activities:** Society carnivals, festive melas & roadshows\n\n🔗 [Explore Services](${srvLink})`;
      return { reply, lang, sourceType: "direct_categories", sourceTitle: "Event & Service Categories" };
    }

    // B. Capability / Yes-No questions ("can you do flex branding?", "do you do vinyl/hoarding?")
    const isYesNoCap = /\b(can\s+(you|u)|do\s+(you|u)|are\s+(you|u)|does\s+m4m|will\s+(you|u)|kya\s+aap|karte\s+ho|kar\s+sakte|hota\s+hai|milta\s+hai|available\s+hai)\b/i.test(lower);
    if (isYesNoCap) {
      if (/\b(flex|vinyl|sunboard|hoarding|signage|unipole|billboard|kiosk|totem|gantry|arch|backlit|acrylic|ooh|site\s*branding|outdoor|branding|banner)\b/i.test(lower)) {
        const reply = lang === "hi"
          ? `**Haan, bilkul!** Hum turnkey **flex, vinyl, sunboard, hoarding, MS-frame signage aur outdoor/site branding** karte hain.\n• Artwork layout, weather-proof printing, backlighting aur overnight site installation sab ek hi team handle karti hai (Delhi NCR & pan-India).`
          : `**Yes, we do!** We handle complete turnkey **flex, vinyl, sunboard, hoarding, backlit signage, and site/outdoor branding**.\n• From artwork adaptation and durable printing to MS framing and overnight installation across Delhi NCR & pan-India.`;
        return { reply, lang, sourceType: "direct_capability", sourceTitle: "Branding & Print Capability" };
      }
      if (/\b(exhibition|stall|booth|pavilion|octanorm|expo|fabrication)\b/i.test(lower)) {
        const reply = lang === "hi"
          ? `**Haan!** Hum custom **3D exhibition stalls, modular Octanorm booths aur pavilions** design aur fabricate karte hain.\n• Workshop pre-fabrication se lekar LED integration aur on-site handover tak end-to-end execution milti hai.`
          : `**Yes, we do!** We design and fabricate custom **3D wooden, modular Octanorm, and hybrid exhibition stalls & pavilions** pan-India.\n• Includes 3D renders, workshop build, integrated AV/LED walls, and on-time venue handover.`;
        return { reply, lang, sourceType: "direct_capability", sourceTitle: "Exhibition Capability" };
      }
      if (/\b(rwa|society|carnival|mela|btl|roadshow|mall|canopy|activation)\b/i.test(lower)) {
        const reply = lang === "hi"
          ? `**Haan!** Hum residential societies aur malls mein **RWA carnivals, festive melas, BTL roadshows aur brand activations** organize karte hain.`
          : `**Yes, we do!** We execute **RWA society carnivals, festive melas, BTL roadshows, and mall activations** with turnkey permissions, kiosks, and engagement teams.`;
        return { reply, lang, sourceType: "direct_capability", sourceTitle: "RWA & BTL Capability" };
      }
      if (/\b(3d|design|designing|render|stage|led|av|sound|lighting|corporate|event|launch|allotment)\b/i.test(lower)) {
        const reply = lang === "hi"
          ? `**Haan!** Hum **corporate events, property launches, 3D designing, stage fabrication, P2.6/P3 LED walls aur AV lighting** turnkey basis par manage karte hain.`
          : `**Yes, we do!** We deliver turnkey **corporate events, property launches, 3D stage/stall designing, P2.6 LED walls, sound, and show lighting** across India.`;
        return { reply, lang, sourceType: "direct_capability", sourceTitle: "Event & 3D AV Capability" };
      }
      if (/\b(wedding|shadi|shaadi|catering|food|visiting\s*card|website|software|app\s*dev|mehendi|makeup|ticket|flight)\b/i.test(lower)) {
        const reply = lang === "hi"
          ? `**Nahi**, yeh hamari core service mein nahi aata. Media 4 Masscomm sirf **Corporate/Real Estate Events, Exhibitions, Flex/Site/Outdoor Branding aur RWA Activations** par kaam karti hai.\n• Koi special commercial requirement ho toh **Talk to Live Support** par poochh sakte hain.`
          : `**No, that isn't part of our core services.** Media 4 Masscomm focuses specifically on **B2B & Real Estate Events, Exhibitions, Flex/Site/Outdoor Branding, and RWA Activations**.\n• Click **Talk to Live Support** if you'd like to check a custom commercial mandate.`;
        return { reply, lang, sourceType: "direct_capability", sourceTitle: "Unsupported Capability Boundary" };
      }
    }

    return null;
  }

  async function generateReply(userText, options = {}) {
    const bridge = window.M4MCrmBridge;
    const cfg = bridge ? bridge.getChatbotConfig() : { botName: "Anuj", readBlogs: true, autoHinglish: true };
    const previousMessages = (Array.isArray(options.previousMessages) ? options.previousMessages : []).slice(-8);
    const visitorProfile = options.visitorProfile || {};
    const prevLang = options.prevLang || "en";

    const kb = await ensureBotKnowledgeLoaded();
    const normalizedText = normalizeUserQuery(userText);
    const lang = detectLanguage(normalizedText, prevLang, cfg.autoHinglish !== false);
    const botName = cfg.botName || "Anuj";
    const userName = visitorProfile.Name ? ` ${visitorProfile.Name}` : "";
    const lower = normalizedText.toLowerCase();

    // 1. Natural Conversational Intents FIRST
    const smallTalk = detectSmallTalkIntent(lower, botName, userName, lang, previousMessages, visitorProfile);
    if (smallTalk) return smallTalk;

    // 1B. Event-Only Scope Guard
    const hasM4mSignal = /\b(event|exhibition|stall|branding|flex|vinyl|hoarding|outdoor|rwa|design|corporate|launch|allotment|site|gurugram|team|media\s*4|m4m|shikha|abhishek|harsh)\b/i.test(lower);
    if (OFF_TOPIC_RE.test(lower) && !hasM4mSignal) {
      const reply = lang === "hi"
        ? `Main sirf **Media 4 Masscomm Pvt. Ltd.** ke events, real estate launches, 3D designing, exhibition stalls, site/outdoor branding, RWA activations aur team se jude sawaalon mein madad karta hoon.`
        : `I focus strictly on **Media 4 Masscomm Pvt. Ltd.** — events, real estate launches, 3D designing, exhibition stalls, site/outdoor branding, RWA activations, and our team.`;
      return { reply, lang, sourceType: "scope_guard", sourceTitle: "Event-Only Domain Guard" };
    }

    // 1C. Grounded Team Lookup FIRST
    const teamMatch = findTeamMemberReply(lower, kb, previousMessages, lang);
    if (teamMatch) return teamMatch;

    // 1D. Direct Capability (Yes/No) & Event Categories Intents BEFORE Q&A/Blogs
    const directIntent = detectDirectIntent(lower, lang);
    if (directIntent) return directIntent;

    // Build search tokens cleanly (ONLY blend prior turns when visitor explicitly asks a follow-up)
    const directTokens = expandTokens(normalizedText);
    const isFollowUp = directTokens.length === 0 || /^(more|details|aur batao|tell me more|explain|example|continue|price\??|cost\??|kharcha\??)$/i.test(lower);
    const prevTokens = collectPreviousTopicTokens(previousMessages, visitorProfile);
    const searchTokens = isFollowUp ? [...new Set([...directTokens, ...prevTokens])] : directTokens;
    const usedSlugs = collectPreviouslySuggestedSlugs(previousMessages);

    // 2. Search Pre-Built & CRM-Trained Custom Q&A (checks phrase triggers + real query-word coverage)
    const baseTokens = tokenize(normalizedText);
    const customQa = bridge ? bridge.getChatbotQa() : [];
    let bestQa = null;
    let bestQaScore = 0;
    let bestQaQualified = false;
    customQa.forEach(item => {
      const qHay = `${item.question || ""} ${item.keywords || ""} ${item.category || ""}`.toLowerCase();
      let score = scoreRecord(searchTokens, item.question, item.keywords || item.category, `${item.answerEn || ""} ${item.answerHi || ""}`);
      const qText = String(item.question || "").toLowerCase();
      let phraseHit = false;
      if (qText && lower.length > 3 && (qText.includes(lower) || lower.includes(qText))) {
        score += 14;
        phraseHit = true;
      }

      const kwList = String(item.keywords || "")
        .toLowerCase()
        .split(",")
        .map(k => k.trim())
        .filter(Boolean);
      kwList.forEach(kw => {
        if (kw.length > 2 && (kw.includes(" ") || kw === lower) && lower.includes(kw)) {
          score += 14;
          phraseHit = true;
        }
      });

      const matchedBase = baseTokens.filter(t => qHay.includes(t) || qHay.includes(t.replace(/s$/, ""))).length;
      const coverage = baseTokens.length ? (matchedBase / baseTokens.length) : 0;
      const qualified = phraseHit || coverage >= 0.55 || isFollowUp;

      if (qualified && score > bestQaScore) {
        bestQaScore = score;
        bestQa = item;
        bestQaQualified = true;
      }
    });

    if (bestQa && bestQaQualified && bestQaScore >= 10) {
      let body = (lang === "hi" && bestQa.answerHi) ? bestQa.answerHi : (bestQa.answerEn || bestQa.answerHi || "");
      if (bestQa.link) {
        const href = resolveHref(bestQa.link);
        body += lang === "hi" ? `\n\n🔗 [Zyada Details Dekhein](${href})` : `\n\n🔗 [View Details](${href})`;
      }
      return { reply: body, lang, sourceType: "crm_qa", sourceTitle: bestQa.question };
    }

    // 3. Direct company specifics (office, contact, leadership, portfolio)
    if (/\b(address|location|office|kahan|kaha|map|direction|sector\s*48|vipul)\b/i.test(lower)) {
      const reply = lang === "hi"
        ? `Hamara Head Office **Vipul Business Park, Unit 101 & 1103, Sector 48, Sohna Road, Gurugram, Haryana 122018** (Raheja Mall ke opposite) mein hai.\n📞 Phone / WhatsApp: **+91 98715 09943**\n📧 Email: **media4masscomm2023@gmail.com**\n\n📍 [Contact & Map Page](${resolveHref("contact.html")})`
        : `Our headquarters is at **Vipul Business Park, Unit 101 & 1103, Sector 48, Sohna Road, Gurugram, Haryana 122018** (opposite Raheja Mall).\n📞 Phone / WhatsApp: **+91 98715 09943**\n📧 Email: **media4masscomm2023@gmail.com**\n\n📍 [Contact & Directions](${resolveHref("contact.html")})`;
      return { reply, lang, sourceType: "company_info", sourceTitle: "Office Location & Contact" };
    }

    if (/\b(phone|number|call|whatsapp|email|mail|contact)\b/i.test(lower) && directTokens.length <= 5) {
      const reply = lang === "hi"
        ? `Aap hamari team se seedhe connect kar sakte hain:\n📞 **+91 98715 09943**\n📧 **media4masscomm2023@gmail.com**\n\n🔗 [Contact Page](${resolveHref("contact.html")})`
        : `You can reach Media 4 Masscomm directly via:\n📞 **+91 98715 09943**\n📧 **media4masscomm2023@gmail.com**\n\n🔗 [Open Contact Page](${resolveHref("contact.html")})`;
      return { reply, lang, sourceType: "company_info", sourceTitle: "Contact Details" };
    }

    if (/\b(team|founder|owner|ceo|director)\b/i.test(lower)) {
      const members = Array.isArray(kb && kb.team) ? kb.team : [];
      const summaryLines = members.map(m => `• **${m.name}** — ${m.role} (${m.department})`).join("\n");
      const reply = lang === "hi"
        ? `Media 4 Masscomm Pvt. Ltd. ki team:\n${summaryLines}\n\n👥 [Poori Team Directory Dekhein](${resolveHref("team.html")})`
        : `Here is the **Media 4 Masscomm Pvt. Ltd.** team:\n${summaryLines}\n\n👥 [Meet Our Full Team](${resolveHref("team.html")})`;
      return { reply, lang, sourceType: "team_grounding", sourceTitle: "Full Team Overview" };
    }

    if (/\b(client|clients|portfolio|projects|previous\s+work|godrej|emaar|sobha|dlf)\b/i.test(lower)) {
      const reply = lang === "hi"
        ? `Humne **400+ events aur brand activations**, **15+ cities** mein execute kiye hain — jinmein **Godrej Properties, Emaar, Sobha, DLF** jaise leading brands shamil hain.\n\n🖼️ [Our Work & 3D Render vs Actual](${resolveHref("work.html")})`
        : `We have executed **400+ events & brand activations across 15+ cities** for leading developers and enterprises including **Godrej Properties, Emaar, Sobha, DLF**, and more.\n\n🖼️ [Explore Our Work](${resolveHref("work.html")})`;
      return { reply, lang, sourceType: "company_info", sourceTitle: "Client Portfolio" };
    }

    // 4. Search CRM-Trained Custom Articles (admin-trained priority boost)
    const customArticles = bridge ? bridge.getChatbotArticles() : [];
    let bestArticle = null;
    let bestArticleScore = 0;
    customArticles.forEach(art => {
      const directArtScore = scoreRecord(directTokens, art.title, `${art.category || ""} ${art.keywords || ""}`, art.content || "");
      const expandedArtScore = scoreRecord(searchTokens, art.title, `${art.category || ""} ${art.keywords || ""}`, art.content || "");
      const sc = Math.max(directArtScore * 1.6, expandedArtScore * 1.35);
      if (sc > bestArticleScore) {
        bestArticleScore = sc;
        bestArticle = art;
      }
    });

    // 5. Search Published Website Blogs (uses bot-knowledge.json blogIndex + full blog-data.js)
    let bestBlog = null;
    let bestBlogScore = 0;
    if (cfg.readBlogs !== false && searchTokens.length > 0) {
      await ensureBlogsLoaded();
      let blogs = [];
      try {
        const savedPosts = localStorage.getItem(M4M_BLOG_STORAGE_KEY);
        if (savedPosts) blogs = JSON.parse(savedPosts);
      } catch (_) {}
      if (!Array.isArray(blogs) || !blogs.length) {
        blogs = Array.isArray(window.M4M_DEFAULT_BLOGS) ? window.M4M_DEFAULT_BLOGS : [];
      }
      // Fallback to lightweight bot-knowledge.json blogIndex if blog-data.js unavailable
      if (!blogs.length && Array.isArray(kb && kb.blogIndex) && kb.blogIndex.length) {
        blogs = kb.blogIndex.map(b => ({ ...b, status: "published", content: b.excerpt || "" }));
      }

      const scoredBlogs = blogs
        .filter(b => b && b.status !== "draft")
        .map(b => {
          let sc = scoreRecord(
            searchTokens,
            b.title,
            `${b.category || ""} ${b.focusKeyword || ""} ${b.secondaryKeywords || ""}`,
            `${b.excerpt || ""} ${b.content || ""}`
          );
          if (usedSlugs.has(b.slug)) sc = sc * 0.45;
          const titleKeyLow = `${b.title || ""} ${b.focusKeyword || ""}`.toLowerCase();
          const topicTokenMatch = baseTokens.some(t => titleKeyLow.includes(t));
          return { post: b, score: sc, topicTokenMatch };
        })
        .sort((a, b) => b.score - a.score);

      // Strict blog match gate: avoid dumping unrelated blog paragraphs
      if (scoredBlogs[0] && scoredBlogs[0].score >= 12 && scoredBlogs[0].topicTokenMatch) {
        bestBlog = scoredBlogs[0].post;
        bestBlogScore = scoredBlogs[0].score;
      }
    }

    if (bestArticle && bestArticleScore >= 8 && bestArticleScore >= bestBlogScore) {
      const answerText = extractDirectAnswerFromContent(bestArticle.content, searchTokens, 270);
      const linkPart = bestArticle.url ? `\n\n🔗 [Reference: ${bestArticle.title}](${resolveHref(bestArticle.url)})` : "";
      const prefix = lang === "hi" ? `Is baare mein zaroori points:\n\n` : "";
      return { reply: `${prefix}${answerText}${linkPart}`, lang, sourceType: "crm_article", sourceTitle: bestArticle.title };
    }

    if (bestBlog) {
      const blogHref = resolveHref(`blog/${bestBlog.slug}/`);
      const answerText = extractDirectAnswerFromContent(bestBlog.content || bestBlog.excerpt, searchTokens, 260);
      const titleLow = `${bestBlog.title || ""} ${bestBlog.focusKeyword || ""}`.toLowerCase();
      const matchedInTitle = baseTokens.filter(t => titleLow.includes(t)).length;
      const attachLink = matchedInTitle >= 1 && bestBlogScore >= 13;
      const readMoreLine = attachLink
        ? (lang === "hi" ? `\n\n📖 Related read: [${bestBlog.title}](${blogHref})` : `\n\n📖 Related read: [${bestBlog.title}](${blogHref})`)
        : "";
      return {
        reply: `${answerText}${readMoreLine}`,
        lang,
        sourceType: "blog",
        sourceTitle: bestBlog.title,
        sourceUrl: attachLink ? blogHref : ""
      };
    }

    // 6. Clean Short Fallback (1-2 concise lines + Talk to Live Support CTA)
    const reply = lang === "hi"
      ? `Is sawaal ki exact detail abhi mere paas available nahi hai${userName}.\nKripya neeche **Talk to Live Support** par click karein ya **+91 98715 09943** par team se seedhe baat karein.`
      : `I don't have that exact detail right now${userName}, so I wouldn't want to guess.\nPlease click **Talk to Live Support** below or call **+91 98715 09943** to connect directly with our team.`;
    return { reply, lang, sourceType: "missing_fact_guard", sourceTitle: "Short Fallback & Live Support CTA" };
  }

  return {
    detectLanguage,
    generateReply,
    ensureBlogsLoaded,
    ensureBotKnowledgeLoaded,
    resolveHref
  };
})();

function bindInquiryForm(formEl, submitBtnEl, bannerEl, { loadingText, defaultText, successMessage, sourceLabel = "Contact", onSuccess } = {}) {
  if (!formEl) return;
  const scriptURL = M4M_CONFIG.googleScriptUrl;

  formEl.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(formEl);
    const snapshot = Object.fromEntries(fd.entries());

    // Skip completely empty / blank form submissions
    const hasNonEmptyField = Object.entries(snapshot).some(
      ([k, v]) => k !== "sheetName" && String(v || "").trim().length > 0
    );
    if (!hasNonEmptyField) return;

    if (submitBtnEl) {
      submitBtnEl.disabled = true;
      submitBtnEl.innerText = loadingText || "Sending...";
    }

    fetch(scriptURL, { method: "POST", body: fd })
      .then(() => {
        if (window.M4MCrmBridge) {
          const isCareer = sourceLabel === "Career" || snapshot.sheetName === "Career";
          window.M4MCrmBridge.recordLead({
            source: isCareer ? "Career" : "Contact",
            status: "New",
            name: snapshot.Name || snapshot["Full Name"] || "",
            phone: snapshot.Phone || snapshot["Phone Number"] || "",
            email: snapshot.Email || "",
            company: snapshot.Company || "",
            service: snapshot.Service || snapshot.Position || "",
            city: snapshot.City || "",
            details: snapshot.Details || snapshot.Notes || (snapshot["Portfolio Link"] ? `Portfolio: ${snapshot["Portfolio Link"]}` : "")
          });
        }
        if (bannerEl) bannerEl.classList.remove("hidden");
        alert(successMessage || "Thank you! Media 4 Masscomm team will contact you shortly.");
        formEl.reset();
        if (typeof onSuccess === "function") onSuccess();
      })
      .catch(() => {
        alert("Error! Please try again.");
      })
      .finally(() => {
        if (submitBtnEl) {
          submitBtnEl.disabled = false;
          submitBtnEl.innerText = defaultText || "Send Inquiry";
        }
      });
  });
}

function initForms() {
  const contactForm = document.getElementById("contactForm");
  if (contactForm) {
    bindInquiryForm(
      contactForm,
      document.getElementById("submitBtn"),
      document.getElementById("contactSuccessBanner"),
      {
        loadingText: "Sending...",
        defaultText: "Send Inquiry",
        successMessage: "Thank you! Media 4 Masscomm team will contact you shortly."
      }
    );
  }

  const careerForm = document.getElementById("careerForm");
  if (careerForm) {
    bindInquiryForm(
      careerForm,
      document.getElementById("careerSubmitBtn"),
      document.getElementById("careerSuccessBanner"),
      {
        loadingText: "Submitting...",
        defaultText: "Apply Now",
        sourceLabel: "Career",
        successMessage: "Application submitted! Our HR team will review your profile."
      }
    );
  }

  const roleSelect = document.getElementById("roleSelect");
  const applySection = document.getElementById("apply-form");
  document.querySelectorAll(".apply-role-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      const role = btn.getAttribute("data-role");
      if (roleSelect && role) roleSelect.value = role;
      if (applySection) applySection.scrollIntoView({ behavior: "smooth" });
    });
  });
}

function initContactPopup() {
  const page = getCurrentPageName();

  // Contact, Career, Workbench, and CRM pages should not be interrupted by the inquiry modal
  if (page === "contact.html" || page === "career.html" || page === "workbench.html" || page === "crm.html" || document.getElementById("inquiryPopupModal")) return;

  const modal = document.createElement("div");
  modal.id = "inquiryPopupModal";
  modal.className = "fixed inset-0 z-[100] hidden items-center justify-center p-4 bg-black/80 backdrop-blur-sm";
  modal.setAttribute("role", "dialog");
  modal.setAttribute("aria-modal", "true");
  modal.setAttribute("aria-labelledby", "popupContactHeading");
  modal.innerHTML = `
      <div class="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto bg-zinc-950 border gold-border rounded-2xl p-6 sm:p-8 gold-glow shadow-2xl">
        <button type="button" id="closeInquiryPopupBtn" aria-label="Close popup"
          class="absolute top-4 right-4 w-9 h-9 rounded-full border gold-border text-amber-300 hover:bg-amber-400 hover:text-black transition flex items-center justify-center text-lg font-bold">
          ✕
        </button>

        <h2 id="popupContactHeading" data-i18n="contact_heading" class="font-display text-2xl sm:text-3xl font-bold gold-gradient-text mb-2 pr-10">
          Contact Us
        </h2>
        <p data-i18n="contact_form_sub" class="text-zinc-400 text-sm mb-6">
          Fill in your requirement below and our business team will connect with you shortly.
        </p>

        <div id="popupContactSuccessBanner"
          class="hidden mb-5 p-4 rounded-xl bg-emerald-500/15 border border-emerald-400/50 text-emerald-300 text-sm">
          Thank you! Your inquiry has been received. Our Media 4 Masscomm team will contact you shortly.
        </div>

        <form id="popupContactForm" class="space-y-4">
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="text" name="Name" required placeholder="Your Name"
              class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400" />
            <input type="text" name="Company" placeholder="Company / Brand Name"
              class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input type="email" name="Email" required placeholder="Work Email"
              class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400" />
            <input type="tel" name="Phone" required placeholder="Phone / WhatsApp Number"
              class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400" />
          </div>

          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <select name="Service"
              class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-zinc-300 focus:outline-none focus:border-amber-400">
              <option value="Event">Event</option>
              <option value="Exhibition">Exhibition</option>
              <option value="Site Branding">Site Branding</option>
              <option value="Out Door Branding">Out Door Branding</option>
              <option value="RWA Activities">RWA Activities</option>
            </select>
            <input type="text" name="City" placeholder="Target City / Venue"
              class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400" />
          </div>

          <textarea name="Details" rows="4" required placeholder="Project Details, Expected Dates & Approximate Scale"
            class="w-full bg-black/70 border gold-border rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-amber-400"></textarea>

          <button type="submit" id="popupSubmitBtn" data-i18n="btn_send"
            class="w-full py-3.5 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-sm hover:brightness-110 transition">
            Send Inquiry
          </button>
        </form>
      </div>
    `;
  document.body.appendChild(modal);

  const closeBtn = document.getElementById("closeInquiryPopupBtn");
  const popupForm = document.getElementById("popupContactForm");
  const popupSubmitBtn = document.getElementById("popupSubmitBtn");
  const popupBanner = document.getElementById("popupContactSuccessBanner");

  let reopenTimer = null;
  let submitted = false;

  const scheduleNextPopup = (delayMs) => {
    clearTimeout(reopenTimer);
    if (submitted) return;
    reopenTimer = setTimeout(openPopup, delayMs);
  };

  const openPopup = () => {
    if (submitted) return;
    const chatBox = document.getElementById("m4mChatBox");
    if (chatBox && chatBox.classList.contains("m4m-chat-open")) {
      scheduleNextPopup(30000);
      return;
    }
    clearTimeout(reopenTimer);
    modal.classList.remove("hidden");
    modal.classList.add("flex");
  };

  const closePopup = () => {
    modal.classList.add("hidden");
    modal.classList.remove("flex");
    scheduleNextPopup(30000);
  };

  if (closeBtn) closeBtn.addEventListener("click", closePopup);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePopup();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && !modal.classList.contains("hidden")) {
      closePopup();
    }
  });

  bindInquiryForm(popupForm, popupSubmitBtn, popupBanner, {
    loadingText: "Sending...",
    defaultText: "Send Inquiry",
    successMessage: "Thank you! Media 4 Masscomm team will contact you shortly.",
    onSuccess: () => {
      submitted = true;
      clearTimeout(reopenTimer);
      closePopup();
    }
  });

  // Show first popup at 10 seconds, then every 30 seconds after each close
  scheduleNextPopup(10000);
}

/* ==================== BLOG & WRITER WORKBENCH ==================== */
const M4M_BLOG_STORAGE_KEY = "m4m_blog_posts_v1";
const M4M_BLOG_REDIRECTS_KEY = "m4m_blog_redirects_v1";
const M4M_WB_SESSION_KEY = "m4m_wb_auth_session";
const M4M_WB_USER = "admin";
// SHA-256 of default passcode ("M4M@2026") — UI gate only on static hosting
const M4M_WB_PASS_HASH = "7e35612b9753131b771d054becdd8f5b82c886878dff56e059f926ca57d6416e";

function escapeHtml(str) {
  return String(str || "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function getAllBlogPosts() {
  let posts = null;
  try {
    const saved = localStorage.getItem(M4M_BLOG_STORAGE_KEY);
    if (saved) {
      const parsed = JSON.parse(saved);
      if (Array.isArray(parsed)) posts = parsed;
    }
  } catch (_) {}

  if (!posts) {
    posts = Array.isArray(window.M4M_DEFAULT_BLOGS) ? [...window.M4M_DEFAULT_BLOGS] : [];
  }

  const normalize = window.M4MBlogEngine ? window.M4MBlogEngine.normalizePost : (p) => p;
  return posts
    .map(normalize)
    .sort((a, b) => String(b.date || "").localeCompare(String(a.date || "")));
}

function getPublishedBlogs() {
  return getAllBlogPosts().filter(p => p.status !== "draft");
}

function saveBlogsToStorage(posts) {
  localStorage.setItem(M4M_BLOG_STORAGE_KEY, JSON.stringify(posts));
}

function getBlogRedirects() {
  try {
    const raw = localStorage.getItem(M4M_BLOG_REDIRECTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch (_) {
    return [];
  }
}

function saveBlogRedirects(redirects) {
  localStorage.setItem(M4M_BLOG_REDIRECTS_KEY, JSON.stringify(redirects || []));
}

function openBlogReaderModal(rawPost) {
  if (!rawPost) return;
  const normalize = window.M4MBlogEngine ? window.M4MBlogEngine.normalizePost : (p) => p;
  const post = normalize(rawPost);
  let modal = document.getElementById("blogArticleModal");
  if (!modal) {
    modal = document.createElement("div");
    modal.id = "blogArticleModal";
    modal.className = "fixed inset-0 z-[110] hidden items-center justify-center p-4 bg-black/85 backdrop-blur-sm";
    modal.setAttribute("role", "dialog");
    modal.setAttribute("aria-modal", "true");
    document.body.appendChild(modal);

    modal.addEventListener("click", (e) => {
      if (e.target === modal) closeBlogReaderModal();
    });
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape" && !modal.classList.contains("hidden")) closeBlogReaderModal();
    });
  }

  const coverSrc = resolvePortfolioImg(post.coverImage || "img/portfolio/main/256.jpg");
  const bodyHtml = window.M4MBlogEngine
    ? window.M4MBlogEngine.renderMarkdown(post.content, { imagePrefix: getAssetPrefix() })
    : `<p class="text-zinc-300">${escapeHtml(post.content)}</p>`;

  modal.innerHTML = `
    <div class="relative w-full max-w-3xl max-h-[90vh] overflow-y-auto bg-zinc-950 border gold-border rounded-2xl gold-glow shadow-2xl">
      <button type="button" id="closeBlogReaderBtn" aria-label="Close preview"
        class="sticky top-4 float-right mr-4 mt-4 z-10 w-9 h-9 rounded-full bg-black/80 border gold-border text-amber-300 hover:bg-amber-400 hover:text-black transition flex items-center justify-center text-lg font-bold">
        ✕
      </button>
      <div class="h-56 sm:h-72 w-full overflow-hidden bg-zinc-900">
        <img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(post.coverAlt)}" class="w-full h-full object-cover" />
      </div>
      <div class="p-6 sm:p-8">
        <div class="flex flex-wrap items-center gap-3 text-xs mb-3">
          <span class="px-3 py-1 rounded-full bg-amber-400/15 border gold-border text-amber-300 font-semibold">${escapeHtml(post.category)}</span>
          <span class="px-2.5 py-0.5 rounded-full border border-zinc-700 text-zinc-300 uppercase text-[10px]">${escapeHtml(post.status)}</span>
          <span class="text-zinc-400">${escapeHtml(post.date)}</span>
          <span class="text-zinc-500">• ${escapeHtml(post.readTime)}</span>
          <span class="text-zinc-400">• By ${escapeHtml(post.author)}</span>
        </div>
        <h2 class="font-display text-2xl sm:text-3xl font-bold gold-gradient-text mb-4 leading-snug">
          ${escapeHtml(post.title)}
        </h2>
        <p class="text-zinc-400 text-sm italic border-l-2 border-amber-400 pl-4 mb-6">
          ${escapeHtml(post.excerpt)}
        </p>
        <div class="max-w-none">
          ${bodyHtml}
        </div>
      </div>
    </div>
  `;

  modal.classList.remove("hidden");
  modal.classList.add("flex");
  const closeBtn = document.getElementById("closeBlogReaderBtn");
  if (closeBtn) closeBtn.addEventListener("click", closeBlogReaderModal);
}

function closeBlogReaderModal() {
  const modal = document.getElementById("blogArticleModal");
  if (!modal) return;
  modal.classList.add("hidden");
  modal.classList.remove("flex");
}

function buildBlogCardHtml(post) {
  const coverSrc = resolvePortfolioImg(post.coverImage || "img/portfolio/main/256.jpg");
  const postHref = resolveBlogHref(post.slug);
  return `
    <article class="bg-zinc-900/75 border gold-border rounded-2xl overflow-hidden flex flex-col justify-between hover:border-amber-400 transition gold-glow">
      <div>
        <a href="${escapeHtml(postHref)}" class="block aspect-[16/10] w-full overflow-hidden bg-black border-b gold-border">
          <img src="${escapeHtml(coverSrc)}" alt="${escapeHtml(post.coverAlt || post.title)}" loading="lazy" decoding="async"
            class="w-full h-full object-cover hover:scale-105 transition duration-500" />
        </a>
        <div class="p-6">
          <div class="flex flex-wrap items-center justify-between gap-2 text-[11px] mb-3">
            <span class="px-3 py-1 rounded-full bg-amber-400/10 border gold-border text-amber-300 font-semibold">
              ${escapeHtml(post.category || "Insights")}
            </span>
            <time datetime="${escapeHtml(post.date || "")}" class="text-zinc-400">${escapeHtml(post.date || "")}</time>
          </div>
          <h3 class="font-display text-lg sm:text-xl font-bold text-white leading-snug mb-2.5 line-clamp-2">
            <a href="${escapeHtml(postHref)}" class="hover:text-amber-300 transition">${escapeHtml(post.title)}</a>
          </h3>
          <p class="text-zinc-400 text-sm leading-relaxed line-clamp-3">
            ${escapeHtml(post.excerpt)}
          </p>
        </div>
      </div>
      <div class="px-6 pb-6 pt-2 flex items-center justify-between border-t border-zinc-800/80 mt-2">
        <span class="text-xs text-zinc-500">${escapeHtml(post.readTime || "4 min read")}</span>
        <a href="${escapeHtml(postHref)}"
          class="text-xs font-semibold text-amber-300 hover:text-amber-200 underline underline-offset-4">
          Read Article →
        </a>
      </div>
    </article>
  `;
}

function renderRecentBlogs() {
  const grid = document.getElementById("recentBlogsGrid");
  if (!grid) return;
  const latestThree = getPublishedBlogs().slice(0, 3);
  grid.innerHTML = latestThree.map(post => buildBlogCardHtml(post)).join("");
}

function initBlogPage() {
  const grid = document.getElementById("blogPostsGrid");
  if (!grid) return;

  const emptyEl = document.getElementById("blogEmptyState");
  const searchEl = document.getElementById("blogSearchInput");
  const catButtons = document.querySelectorAll(".blog-cat-btn");

  let activeCategory = "all";
  let query = "";

  const renderFiltered = () => {
    const allPosts = getPublishedBlogs();
    const filtered = allPosts.filter(p => {
      const catMatch = activeCategory === "all" || (p.category || "") === activeCategory;
      const q = query.trim().toLowerCase();
      const textMatch = !q ||
        (p.title || "").toLowerCase().includes(q) ||
        (p.excerpt || "").toLowerCase().includes(q) ||
        (p.category || "").toLowerCase().includes(q) ||
        (p.focusKeyword || "").toLowerCase().includes(q) ||
        (p.content || "").toLowerCase().includes(q);
      return catMatch && textMatch;
    });

    if (!filtered.length) {
      grid.innerHTML = "";
      if (emptyEl) emptyEl.classList.remove("hidden");
      return;
    }

    if (emptyEl) emptyEl.classList.add("hidden");
    grid.innerHTML = filtered.map(post => buildBlogCardHtml(post)).join("");
  };

  catButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      activeCategory = btn.getAttribute("data-category") || "all";
      catButtons.forEach(b => {
        b.className = "blog-cat-btn px-5 py-2 rounded-full border gold-border text-amber-300 font-semibold text-xs tracking-wide hover:bg-amber-400/10 transition";
      });
      btn.className = "blog-cat-btn px-5 py-2 rounded-full bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-semibold text-xs tracking-wide transition";
      renderFiltered();
    });
  });

  if (searchEl) {
    searchEl.addEventListener("input", () => {
      query = searchEl.value || "";
      renderFiltered();
    });
  }

  renderFiltered();
}

async function sha256Hex(text) {
  if (window.crypto && window.crypto.subtle) {
    const data = new TextEncoder().encode(text);
    const hashBuffer = await window.crypto.subtle.digest("SHA-256", data);
    return Array.from(new Uint8Array(hashBuffer)).map(b => b.toString(16).padStart(2, "0")).join("");
  }
  const K = [
    0x428a2f98,0x71374491,0xb5c0fbcf,0xe9b5dba5,0x3956c25b,0x59f111f1,0x923f82a4,0xab1c5ed5,
    0xd807aa98,0x12835b01,0x243185be,0x550c7dc3,0x72be5d74,0x80deb1fe,0x9bdc06a7,0xc19bf174,
    0xe49b69c1,0xefbe4786,0x0fc19dc6,0x240ca1cc,0x2de92c6f,0x4a7484aa,0x5cb0a9dc,0x76f988da,
    0x983e5152,0xa831c66d,0xb00327c8,0xbf597fc7,0xc6e00bf3,0xd5a79147,0x06ca6351,0x14292967,
    0x27b70a85,0x2e1b2138,0x4d2c6dfc,0x53380d13,0x650a7354,0x766a0abb,0x81c2c92e,0x92722c85,
    0xa2bfe8a1,0xa81a664b,0xc24b8b70,0xc76c51a3,0xd192e819,0xd6990624,0xf40e3585,0x106aa070,
    0x19a4c116,0x1e376c08,0x2748774c,0x34b0bcb5,0x391c0cb3,0x4ed8aa4a,0x5b9cca4f,0x682e6ff3,
    0x748f82ee,0x78a5636f,0x84c87814,0x8cc70208,0x90befffa,0xa4506ceb,0xbef9a3f7,0xc67178f2
  ];
  const bytes = Array.from(new TextEncoder().encode(text));
  const bitLen = bytes.length * 8;
  bytes.push(0x80);
  while ((bytes.length % 64) !== 56) bytes.push(0);
  for (let i = 7; i >= 0; i--) bytes.push((bitLen / Math.pow(2, i * 8)) & 0xff);
  const H = [0x6a09e667,0xbb67ae85,0x3c6ef372,0xa54ff53a,0x510e527f,0x9b05688c,0x1f83d9ab,0x5be0cd19];
  const rotr = (n, x) => (x >>> n) | (x << (32 - n));
  for (let i = 0; i < bytes.length; i += 64) {
    const W = new Array(64);
    for (let t = 0; t < 16; t++) {
      W[t] = (bytes[i + t * 4] << 24) | (bytes[i + t * 4 + 1] << 16) | (bytes[i + t * 4 + 2] << 8) | bytes[i + t * 4 + 3];
    }
    for (let t = 16; t < 64; t++) {
      const s0 = rotr(7, W[t - 15]) ^ rotr(18, W[t - 15]) ^ (W[t - 15] >>> 3);
      const s1 = rotr(17, W[t - 2]) ^ rotr(19, W[t - 2]) ^ (W[t - 2] >>> 10);
      W[t] = (W[t - 16] + s0 + W[t - 7] + s1) | 0;
    }
    let [a, b, c, d, e, f, g, h] = H;
    for (let t = 0; t < 64; t++) {
      const S1 = rotr(6, e) ^ rotr(11, e) ^ rotr(25, e);
      const ch = (e & f) ^ ((~e) & g);
      const temp1 = (h + S1 + ch + K[t] + W[t]) | 0;
      const S0 = rotr(2, a) ^ rotr(13, a) ^ rotr(22, a);
      const maj = (a & b) ^ (a & c) ^ (b & c);
      const temp2 = (S0 + maj) | 0;
      h = g; g = f; f = e; e = (d + temp1) | 0; d = c; c = b; b = a; a = (temp1 + temp2) | 0;
    }
    H[0] = (H[0] + a) | 0; H[1] = (H[1] + b) | 0; H[2] = (H[2] + c) | 0; H[3] = (H[3] + d) | 0;
    H[4] = (H[4] + e) | 0; H[5] = (H[5] + f) | 0; H[6] = (H[6] + g) | 0; H[7] = (H[7] + h) | 0;
  }
  return H.map(x => (x >>> 0).toString(16).padStart(8, "0")).join("");
}

function initBlogWorkbench() {
  const loginSection = document.getElementById("workbenchLoginSection");
  const dashboard = document.getElementById("workbenchDashboard");
  if (!loginSection || !dashboard) return;

  const engine = window.M4MBlogEngine;
  if (!engine) return;

  const loginForm = document.getElementById("wbLoginForm");
  const userInput = document.getElementById("wbUsername");
  const passInput = document.getElementById("wbPassword");
  const togglePassBtn = document.getElementById("wbTogglePassBtn");
  const loginError = document.getElementById("wbLoginError");
  const activeUserLabel = document.getElementById("wbActiveUser");
  const logoutBtn = document.getElementById("wbLogoutBtn");

  const postForm = document.getElementById("wbPostForm");
  const editIdEl = document.getElementById("wbEditId");
  const origSlugEl = document.getElementById("wbOriginalSlug");
  const formHeading = document.getElementById("wbFormHeading");
  const saveBtn = document.getElementById("wbSavePostBtn");
  const saveDraftBtn = document.getElementById("wbSaveDraftBtn");
  const actionBanner = document.getElementById("wbActionBanner");

  const titleEl = document.getElementById("wbTitle");
  const slugEl = document.getElementById("wbSlug");
  const slugStatusEl = document.getElementById("wbSlugStatus");
  const urlPreviewEl = document.getElementById("wbUrlPreview");
  const catEl = document.getElementById("wbCategory");
  const statusEl = document.getElementById("wbStatus");
  const authorEl = document.getElementById("wbAuthor");
  const dateEl = document.getElementById("wbDate");
  const updatedDateEl = document.getElementById("wbUpdatedDate");
  const readTimeEl = document.getElementById("wbReadTime");
  const coverEl = document.getElementById("wbCover");
  const coverAltEl = document.getElementById("wbCoverAlt");
  const coverPresetEl = document.getElementById("wbCoverPreset");
  const coverUploadEl = document.getElementById("wbCoverUpload");
  const excerptEl = document.getElementById("wbExcerpt");

  const seoTitleEl = document.getElementById("wbSeoTitle");
  const seoTitleCountEl = document.getElementById("wbSeoTitleCount");
  const seoDescEl = document.getElementById("wbSeoDesc");
  const seoDescCountEl = document.getElementById("wbSeoDescCount");
  const autoSeoBtn = document.getElementById("wbAutoSeoBtn");
  const focusKwEl = document.getElementById("wbFocusKeyword");
  const secondaryKwEl = document.getElementById("wbSecondaryKeywords");
  const canonicalEl = document.getElementById("wbCanonicalUrl");
  const robotsEl = document.getElementById("wbRobots");
  const ogTitleEl = document.getElementById("wbOgTitle");
  const ogDescEl = document.getElementById("wbOgDesc");
  const ogImgEl = document.getElementById("wbOgImage");

  const contentEl = document.getElementById("wbContent");
  const toggleSplitBtn = document.getElementById("wbToggleSplitPreviewBtn");
  const splitBox = document.getElementById("wbSplitPreviewBox");
  const splitContent = document.getElementById("wbSplitPreviewContent");

  const pkgSummaryEl = document.getElementById("wbPackageSummary");
  const postListEl = document.getElementById("wbPostList");
  const postCountEl = document.getElementById("wbPostCount");
  const filterBtns = document.querySelectorAll(".wb-filter-btn");

  const ghRepoEl = document.getElementById("wbGhRepo");
  const ghBranchEl = document.getElementById("wbGhBranch");
  const ghTokenEl = document.getElementById("wbGhToken");
  const ghPushBtn = document.getElementById("wbPushGithubBtn");
  const ghStatusEl = document.getElementById("wbGhStatus");

  const sbAdapter = root && root.M4MSupabaseAdapter ? root.M4MSupabaseAdapter : window.M4MSupabaseAdapter;
  const sbUrlEl = document.getElementById("wbSbUrl");
  const sbAnonEl = document.getElementById("wbSbAnonKey");
  const sbSaveBtn = document.getElementById("wbSbSaveBtn");
  const sbClearBtn = document.getElementById("wbSbClearBtn");
  const sbStatusEl = document.getElementById("wbSbStatus");
  const authNoticeEl = document.getElementById("wbAuthNoticeBox");
  const userLabelEl = document.getElementById("wbUsernameLabel");
  const sbActionsBox = document.getElementById("wbSupabaseActionsBox");
  const sbSeedBtn = document.getElementById("wbSeedSupabaseBtn");
  const sbTriggerBtn = document.getElementById("wbTriggerEdgeBtn");
  const sbEdgeStatusEl = document.getElementById("wbEdgeStatus");

  const isSupabaseMode = () => Boolean(sbAdapter && sbAdapter.isConfigured());
  let supabaseAuthed = false;

  const refreshAuthModeUi = () => {
    const active = isSupabaseMode();
    if (sbAdapter && sbAdapter.getConfig()) {
      const cfg = sbAdapter.getConfig();
      if (sbUrlEl) sbUrlEl.value = cfg.url || "";
      if (sbAnonEl) sbAnonEl.value = cfg.anonKey || "";
    }
    if (userLabelEl) userLabelEl.textContent = active ? "Admin Email" : "Username";
    if (userInput) userInput.placeholder = active ? "editor@company.com" : "Enter username";
    if (authNoticeEl) {
      authNoticeEl.innerHTML = active
        ? "<strong>Supabase Auth Active:</strong> Sign in with your Supabase editor email &amp; password (JWT + Postgres RLS enabled)."
        : "<strong>Static Mode Notice:</strong> Without Supabase connected, login provides client-side UI gating only (not server-side security). Connect Supabase below for real JWT Auth, Postgres drafts &amp; Storage.";
    }
    if (sbActionsBox) sbActionsBox.classList.toggle("hidden", !(active && supabaseAuthed));
  };

  let slugManuallyEdited = false;
  let canonicalManuallyEdited = false;
  let activeListFilter = "all";

  const todayIso = () => new Date().toISOString().slice(0, 10);

  const showBanner = (msg, isError = false) => {
    if (!actionBanner) return;
    actionBanner.textContent = msg;
    actionBanner.className = isError
      ? "p-3.5 rounded-xl bg-red-500/15 border border-red-400/40 text-red-300 text-xs"
      : "p-3.5 rounded-xl bg-emerald-500/15 border border-emerald-400/40 text-emerald-300 text-xs";
    actionBanner.classList.remove("hidden");
    setTimeout(() => actionBanner.classList.add("hidden"), 6000);
  };

  const updateCharCounter = (inputEl, countEl, minRec, maxRec) => {
    if (!inputEl || !countEl) return;
    const len = (inputEl.value || "").trim().length;
    countEl.textContent = `${len} / ${maxRec} chars`;
    if (len === 0) {
      countEl.className = "text-[11px] font-medium text-zinc-400";
    } else if (len >= minRec && len <= maxRec) {
      countEl.className = "text-[11px] font-semibold text-emerald-400";
    } else if (len > maxRec) {
      countEl.className = "text-[11px] font-semibold text-red-400";
    } else {
      countEl.className = "text-[11px] font-semibold text-amber-300";
    }
  };

  const checkSlugAvailability = () => {
    if (!slugEl || !slugStatusEl) return true;
    const clean = engine.slugify(slugEl.value);
    const currentId = editIdEl ? editIdEl.value.trim() : "";
    const duplicate = getAllBlogPosts().some(p => p.slug === clean && p.id !== currentId);

    if (urlPreviewEl) urlPreviewEl.textContent = clean ? engine.getBlogUrl(clean) : `${engine.SITE_BASE_URL}/asset/blog/`;
    if (canonicalEl && !canonicalManuallyEdited && clean) {
      canonicalEl.value = engine.getBlogUrl(clean);
    }

    if (!clean) {
      slugStatusEl.textContent = "Required";
      slugStatusEl.className = "text-[11px] font-semibold text-zinc-500";
      return false;
    }
    if (duplicate) {
      slugStatusEl.textContent = "Duplicate slug! Change URL";
      slugStatusEl.className = "text-[11px] font-semibold text-red-400";
      return false;
    }
    slugStatusEl.textContent = "Unique URL ready";
    slugStatusEl.className = "text-[11px] font-semibold text-emerald-400";
    return true;
  };

  const updatePackageSummary = () => {
    const posts = getAllBlogPosts();
    const redirects = getBlogRedirects();
    const files = engine.buildPublishPackageFiles(posts, redirects);
    const htmlCount = files.filter(f => f.path.endsWith("/index.html")).length;
    if (pkgSummaryEl) {
      pkgSummaryEl.textContent = `${htmlCount} HTML page${htmlCount === 1 ? "" : "s"} + sitemap + data (${files.length} files)`;
    }
  };

  const renderSplitPreview = () => {
    if (!splitBox || !splitContent || splitBox.classList.contains("hidden")) return;
    splitContent.innerHTML = engine.renderMarkdown(contentEl ? contentEl.value : "", { imagePrefix: getAssetPrefix() });
  };

  const resetEditor = () => {
    slugManuallyEdited = false;
    canonicalManuallyEdited = false;
    if (editIdEl) editIdEl.value = "";
    if (origSlugEl) origSlugEl.value = "";
    if (postForm) postForm.reset();
    if (statusEl) statusEl.value = "published";
    if (dateEl) dateEl.value = todayIso();
    if (updatedDateEl) updatedDateEl.value = todayIso();
    if (authorEl) authorEl.value = "Anuj Vishwakarma";
    if (readTimeEl) readTimeEl.value = "4 min read";
    if (coverEl) coverEl.value = "img/portfolio/main/256.jpg";
    if (robotsEl) robotsEl.value = "index, follow, max-image-preview:large";
    if (formHeading) formHeading.textContent = "Write New Blog Post";
    if (saveBtn) saveBtn.textContent = "Publish Blog & Generate HTML";
    updateCharCounter(seoTitleEl, seoTitleCountEl, 40, 60);
    updateCharCounter(seoDescEl, seoDescCountEl, 110, 160);
    checkSlugAvailability();
    renderSplitPreview();
  };

  const collectFormRecord = (forcedStatus) => {
    const slug = engine.slugify(slugEl.value || titleEl.value) || `post-${Date.now()}`;
    const title = titleEl.value.trim();
    const excerpt = excerptEl.value.trim();
    const seoTitle = (seoTitleEl.value || `${title} | Media 4 Masscomm Pvt. Ltd.`).trim();
    const seoDescription = (seoDescEl.value || excerpt).trim();
    const coverImage = (coverEl.value || "img/portfolio/main/256.jpg").trim();
    const existingId = editIdEl.value.trim();

    return engine.normalizePost({
      id: existingId || slug,
      slug,
      status: forcedStatus || (statusEl ? statusEl.value : "published"),
      title,
      category: catEl.value,
      author: authorEl.value.trim() || "Media 4 Masscomm Editorial",
      date: dateEl.value || todayIso(),
      updatedDate: updatedDateEl.value || todayIso(),
      readTime: readTimeEl.value.trim() || "4 min read",
      coverImage,
      coverAlt: (coverAltEl.value || title).trim(),
      excerpt,
      content: contentEl.value.trim(),
      seoTitle,
      seoDescription,
      focusKeyword: focusKwEl.value.trim(),
      secondaryKeywords: secondaryKwEl.value.trim(),
      canonicalUrl: (canonicalEl.value || engine.getBlogUrl(slug)).trim(),
      ogTitle: (ogTitleEl.value || seoTitle).trim(),
      ogDescription: (ogDescEl.value || seoDescription).trim(),
      ogImage: (ogImgEl.value || coverImage).trim(),
      robots: robotsEl ? robotsEl.value : "index, follow, max-image-preview:large"
    });
  };

  const renderWorkbenchList = () => {
    const allPosts = getAllBlogPosts();
    const filtered = allPosts.filter(p => activeListFilter === "all" || p.status === activeListFilter);
    if (postCountEl) postCountEl.textContent = String(allPosts.length);
    updatePackageSummary();
    if (!postListEl) return;

    if (!filtered.length) {
      postListEl.innerHTML = `<div class="text-xs text-zinc-500 py-6 text-center">No posts in this view.</div>`;
      return;
    }

    postListEl.innerHTML = filtered.map(p => {
      const isPub = p.status === "published";
      const badgeCls = isPub
        ? "bg-emerald-500/15 border-emerald-400/40 text-emerald-300"
        : "bg-zinc-800 border-zinc-700 text-zinc-300";
      const robotsNote = /noindex/i.test(p.robots) ? ' • <span class="text-amber-300">NOINDEX</span>' : "";
      const liveHref = resolveBlogHref(p.slug);
      return `
        <div class="bg-black/60 border border-zinc-800 rounded-xl p-3.5 flex flex-col gap-2">
          <div class="flex items-start justify-between gap-2">
            <div class="min-w-0">
              <div class="flex flex-wrap items-center gap-2 text-[10px] mb-1">
                <span class="px-2 py-0.5 rounded-full border ${badgeCls} uppercase font-semibold">${escapeHtml(p.status)}</span>
                <span class="text-amber-300 font-semibold">${escapeHtml(p.category)}</span>
                <span class="text-zinc-500">${escapeHtml(p.date)}${robotsNote}</span>
              </div>
              <h4 class="text-sm font-bold text-white truncate">${escapeHtml(p.title)}</h4>
              <div class="text-[11px] text-zinc-500 truncate">/asset/blog/${escapeHtml(p.slug)}/</div>
            </div>
          </div>
          <div class="flex flex-wrap gap-2 pt-1">
            <button type="button" data-wb-preview="${escapeHtml(p.id)}"
              class="px-2.5 py-1 rounded-lg border border-zinc-700 text-[11px] text-zinc-300 hover:border-amber-400 hover:text-amber-300 transition">Preview</button>
            ${isPub ? `<a href="${escapeHtml(liveHref)}" target="_blank" class="px-2.5 py-1 rounded-lg border border-zinc-700 text-[11px] text-emerald-300 hover:border-emerald-400 transition">Page ↗</a>` : ""}
            <button type="button" data-wb-edit="${escapeHtml(p.id)}"
              class="px-2.5 py-1 rounded-lg border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black transition">Edit</button>
            <button type="button" data-wb-toggle="${escapeHtml(p.id)}"
              class="px-2.5 py-1 rounded-lg border border-zinc-700 text-[11px] text-zinc-300 hover:border-amber-400 transition">${isPub ? "Unpublish" : "Publish"}</button>
            <button type="button" data-wb-delete="${escapeHtml(p.id)}"
              class="px-2.5 py-1 rounded-lg border border-red-400/40 text-[11px] text-red-300 hover:bg-red-500/20 transition">Delete</button>
          </div>
        </div>
      `;
    }).join("");

    postListEl.querySelectorAll("[data-wb-preview]").forEach(btn => {
      btn.addEventListener("click", () => {
        const post = getAllBlogPosts().find(x => x.id === btn.getAttribute("data-wb-preview"));
        if (post) openBlogReaderModal(post);
      });
    });

    postListEl.querySelectorAll("[data-wb-edit]").forEach(btn => {
      btn.addEventListener("click", () => {
        const post = getAllBlogPosts().find(x => x.id === btn.getAttribute("data-wb-edit"));
        if (!post) return;
        slugManuallyEdited = true;
        canonicalManuallyEdited = Boolean(post.canonicalUrl && post.canonicalUrl !== engine.getBlogUrl(post.slug));

        editIdEl.value = post.id;
        origSlugEl.value = post.slug || "";
        titleEl.value = post.title || "";
        slugEl.value = post.slug || "";
        catEl.value = post.category || "Real Estate Events";
        statusEl.value = post.status || "published";
        authorEl.value = post.author || "Anuj Vishwakarma";
        dateEl.value = post.date || todayIso();
        updatedDateEl.value = todayIso();
        readTimeEl.value = post.readTime || "4 min read";
        coverEl.value = post.coverImage || "";
        coverAltEl.value = post.coverAlt || post.title || "";
        excerptEl.value = post.excerpt || "";
        seoTitleEl.value = post.seoTitle || "";
        seoDescEl.value = post.seoDescription || "";
        focusKwEl.value = post.focusKeyword || "";
        secondaryKwEl.value = post.secondaryKeywords || "";
        canonicalEl.value = post.canonicalUrl || engine.getBlogUrl(post.slug);
        robotsEl.value = post.robots || "index, follow, max-image-preview:large";
        ogTitleEl.value = post.ogTitle || "";
        ogDescEl.value = post.ogDescription || "";
        ogImgEl.value = post.ogImage || "";
        contentEl.value = post.content || "";

        if (formHeading) formHeading.textContent = "Edit Blog Post";
        if (saveBtn) saveBtn.textContent = "Update Blog & Regenerate HTML";
        updateCharCounter(seoTitleEl, seoTitleCountEl, 40, 60);
        updateCharCounter(seoDescEl, seoDescCountEl, 110, 160);
        checkSlugAvailability();
        renderSplitPreview();
        titleEl.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    });

    postListEl.querySelectorAll("[data-wb-toggle]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-wb-toggle");
        let changed = null;
        const all = getAllBlogPosts().map(p => {
          if (p.id !== id) return p;
          const nextStatus = p.status === "published" ? "draft" : "published";
          changed = { ...p, status: nextStatus, updatedDate: todayIso() };
          return changed;
        });
        if (isSupabaseMode() && supabaseAuthed && changed) {
          try {
            await sbAdapter.upsertPost(changed, null);
          } catch (err) {
            showBanner(`Supabase error: ${err.message}`, true);
            return;
          }
        }
        saveBlogsToStorage(all);
        renderWorkbenchList();
        showBanner("Post status updated! Rebuild / Export ZIP or Trigger GitHub Actions to update live pages.");
      });
    });

    postListEl.querySelectorAll("[data-wb-delete]").forEach(btn => {
      btn.addEventListener("click", async () => {
        const id = btn.getAttribute("data-wb-delete");
        const target = getAllBlogPosts().find(x => x.id === id);
        if (!target) return;
        const msg = target.status === "published"
          ? `Delete published blog "${target.title}"? Its HTML page & sitemap entry will also be removed on the next GitHub push / ZIP export.`
          : `Delete draft "${target.title}"?`;
        if (!confirm(msg)) return;
        if (isSupabaseMode() && supabaseAuthed) {
          try {
            await sbAdapter.deletePost(id);
          } catch (err) {
            showBanner(`Supabase delete failed: ${err.message}`, true);
            return;
          }
        }
        const remaining = getAllBlogPosts().filter(x => x.id !== id);
        saveBlogsToStorage(remaining);
        if (editIdEl && editIdEl.value === id) resetEditor();
        renderWorkbenchList();
        showBanner("Blog post deleted.");
      });
    });
  };

  const syncFromSupabaseIfAuthed = async () => {
    if (!(isSupabaseMode() && supabaseAuthed)) return;
    try {
      const cloud = await sbAdapter.fetchAll();
      if (Array.isArray(cloud.posts)) {
        saveBlogsToStorage(cloud.posts);
      }
      if (cloud.redirects) {
        saveBlogRedirects(cloud.redirects);
      }
    } catch (err) {
      showBanner(`Supabase fetch note: ${err.message}`, true);
    }
  };

  const unlockDashboard = async (username) => {
    loginSection.classList.add("hidden");
    dashboard.classList.remove("hidden");
    if (activeUserLabel) activeUserLabel.textContent = username || "Admin";
    refreshAuthModeUi();
    await syncFromSupabaseIfAuthed();
    resetEditor();
    renderWorkbenchList();
  };

  const lockDashboard = async () => {
    sessionStorage.removeItem(M4M_WB_SESSION_KEY);
    if (supabaseAuthed && sbAdapter) {
      try { await sbAdapter.signOut(); } catch (_) {}
    }
    supabaseAuthed = false;
    if (ghTokenEl) ghTokenEl.value = "";
    dashboard.classList.add("hidden");
    loginSection.classList.remove("hidden");
    refreshAuthModeUi();
  };

  refreshAuthModeUi();

  if (isSupabaseMode()) {
    sbAdapter.getSession().then(sess => {
      if (sess && sess.user) {
        supabaseAuthed = true;
        unlockDashboard(sess.user.email || "Editor");
      }
    });
  } else if (sessionStorage.getItem(M4M_WB_SESSION_KEY) === M4M_WB_PASS_HASH) {
    unlockDashboard(M4M_WB_USER);
  }

  if (sbSaveBtn) {
    sbSaveBtn.addEventListener("click", () => {
      try {
        sbAdapter.saveConfig(sbUrlEl ? sbUrlEl.value : "", sbAnonEl ? sbAnonEl.value : "");
        if (sbStatusEl) {
          sbStatusEl.classList.remove("hidden");
          sbStatusEl.textContent = "Supabase connected! Sign in above with your Supabase admin email.";
        }
        refreshAuthModeUi();
      } catch (err) {
        if (sbStatusEl) {
          sbStatusEl.classList.remove("hidden");
          sbStatusEl.textContent = err.message;
        }
      }
    });
  }

  if (sbClearBtn) {
    sbClearBtn.addEventListener("click", () => {
      if (sbAdapter) sbAdapter.clearConfig();
      if (sbUrlEl) sbUrlEl.value = "";
      if (sbAnonEl) sbAnonEl.value = "";
      if (sbStatusEl) {
        sbStatusEl.classList.remove("hidden");
        sbStatusEl.textContent = "Disconnected Supabase; switched to Static/Local mode.";
      }
      refreshAuthModeUi();
    });
  }

  if (togglePassBtn && passInput) {
    togglePassBtn.addEventListener("click", () => {
      const hidden = passInput.type === "password";
      passInput.type = hidden ? "text" : "password";
      togglePassBtn.textContent = hidden ? "Hide" : "Show";
    });
  }

  if (loginForm) {
    loginForm.addEventListener("submit", async (e) => {
      e.preventDefault();
      const rawUser = (userInput ? userInput.value : "").trim();
      const p = passInput ? passInput.value : "";

      if (isSupabaseMode()) {
        try {
          const sess = await sbAdapter.signIn(rawUser, p);
          if (loginError) loginError.classList.add("hidden");
          supabaseAuthed = true;
          await unlockDashboard((sess && sess.user && sess.user.email) || rawUser);
        } catch (err) {
          if (loginError) {
            loginError.textContent = err.message || "Supabase login failed.";
            loginError.classList.remove("hidden");
          }
        }
        return;
      }

      const u = rawUser.toLowerCase();
      const hash = await sha256Hex(p);
      if (u === M4M_WB_USER && hash === M4M_WB_PASS_HASH) {
        if (loginError) loginError.classList.add("hidden");
        sessionStorage.setItem(M4M_WB_SESSION_KEY, hash);
        await unlockDashboard(u);
      } else if (loginError) {
        loginError.textContent = "Invalid username or password. Please try again.";
        loginError.classList.remove("hidden");
      }
    });
  }

  if (logoutBtn) logoutBtn.addEventListener("click", lockDashboard);

  if (titleEl) {
    titleEl.addEventListener("input", () => {
      if (!slugManuallyEdited && slugEl) {
        slugEl.value = engine.slugify(titleEl.value);
      }
      if (coverAltEl && !coverAltEl.value.trim()) {
        coverAltEl.placeholder = `${titleEl.value.trim()} — Media 4 Masscomm`;
      }
      checkSlugAvailability();
    });
  }

  if (slugEl) {
    slugEl.addEventListener("input", () => {
      slugManuallyEdited = true;
      checkSlugAvailability();
    });
    slugEl.addEventListener("blur", () => {
      slugEl.value = engine.slugify(slugEl.value);
      checkSlugAvailability();
    });
  }

  if (canonicalEl) {
    canonicalEl.addEventListener("input", () => {
      canonicalManuallyEdited = Boolean(canonicalEl.value.trim());
    });
  }

  if (seoTitleEl) {
    seoTitleEl.addEventListener("input", () => updateCharCounter(seoTitleEl, seoTitleCountEl, 40, 60));
  }
  if (seoDescEl) {
    seoDescEl.addEventListener("input", () => updateCharCounter(seoDescEl, seoDescCountEl, 110, 160));
  }

  if (autoSeoBtn) {
    autoSeoBtn.addEventListener("click", () => {
      const t = (titleEl.value || "").trim();
      const ex = (excerptEl.value || "").trim();
      if (t) {
        const suffix = " | M4M";
        seoTitleEl.value = (t.length + suffix.length <= 60) ? `${t}${suffix}` : t.slice(0, 60).trim();
      }
      if (ex) {
        seoDescEl.value = ex.length <= 158 ? ex : `${ex.slice(0, 155).trim()}...`;
      }
      if (coverAltEl && !coverAltEl.value.trim() && t) {
        coverAltEl.value = `${t} — Media 4 Masscomm Pvt. Ltd.`;
      }
      updateCharCounter(seoTitleEl, seoTitleCountEl, 40, 60);
      updateCharCounter(seoDescEl, seoDescCountEl, 110, 160);
      checkSlugAvailability();
    });
  }

  document.querySelectorAll(".wb-md-btn").forEach(btn => {
    btn.addEventListener("click", () => {
      if (!contentEl) return;
      const snippet = (btn.getAttribute("data-md-snippet") || "").replace(/\\n/g, "\n");
      const start = contentEl.selectionStart || 0;
      const end = contentEl.selectionEnd || 0;
      const before = contentEl.value.slice(0, start);
      const after = contentEl.value.slice(end);
      contentEl.value = `${before}${snippet}${after}`;
      contentEl.focus();
      contentEl.selectionStart = contentEl.selectionEnd = start + snippet.length;
      renderSplitPreview();
    });
  });

  if (contentEl) {
    contentEl.addEventListener("input", renderSplitPreview);
  }

  if (toggleSplitBtn && splitBox) {
    toggleSplitBtn.addEventListener("click", () => {
      splitBox.classList.toggle("hidden");
      renderSplitPreview();
    });
  }

  if (coverPresetEl && coverEl) {
    coverPresetEl.addEventListener("change", () => {
      if (coverPresetEl.value) coverEl.value = coverPresetEl.value;
    });
  }

  if (coverUploadEl && coverEl) {
    coverUploadEl.addEventListener("change", () => {
      const file = coverUploadEl.files && coverUploadEl.files[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        const img = new Image();
        img.onload = () => {
          const maxW = 900;
          const scale = Math.min(1, maxW / img.width);
          const canvas = document.createElement("canvas");
          canvas.width = Math.round(img.width * scale);
          canvas.height = Math.round(img.height * scale);
          const ctx = canvas.getContext("2d");
          ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

          if (isSupabaseMode() && supabaseAuthed && canvas.toBlob) {
            canvas.toBlob(async (blob) => {
              if (!blob) return;
              try {
                showBanner("Uploading optimized WebP cover to Supabase Storage...");
                const cdnUrl = await sbAdapter.uploadImage(blob, file.name.replace(/\.[^.]+$/, ".webp"));
                coverEl.value = cdnUrl;
                showBanner("Uploaded image to Supabase Storage!");
              } catch (err) {
                coverEl.value = canvas.toDataURL("image/webp", 0.82);
                showBanner(`Supabase storage fallback to local Data URL: ${err.message}`, true);
              }
            }, "image/webp", 0.82);
          } else {
            coverEl.value = canvas.toDataURL("image/webp", 0.82);
          }
        };
        img.src = reader.result;
      };
      reader.readAsDataURL(file);
    });
  }

  filterBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      activeListFilter = btn.getAttribute("data-wb-filter") || "all";
      filterBtns.forEach(b => {
        b.className = "wb-filter-btn px-3 py-1 rounded-full border gold-border text-amber-300";
      });
      btn.className = "wb-filter-btn px-3 py-1 rounded-full bg-amber-400 text-black font-semibold";
      renderWorkbenchList();
    });
  });

  const resetFormBtn = document.getElementById("wbResetFormBtn");
  if (resetFormBtn) resetFormBtn.addEventListener("click", resetEditor);

  const livePreviewBtn = document.getElementById("wbLivePreviewBtn");
  if (livePreviewBtn) {
    livePreviewBtn.addEventListener("click", () => {
      openBlogReaderModal(collectFormRecord(statusEl ? statusEl.value : "draft"));
    });
  }

  const persistForm = async (forcedStatus) => {
    if (!checkSlugAvailability()) {
      showBanner("Duplicate or empty URL slug! Please enter a unique slug before saving.", true);
      if (slugEl) slugEl.focus();
      return;
    }

    const posts = getAllBlogPosts();
    const existingId = editIdEl.value.trim();
    const oldSlug = origSlugEl ? origSlugEl.value.trim() : "";
    const record = collectFormRecord(forcedStatus);

    let redirectObj = null;
    if (existingId && oldSlug && oldSlug !== record.slug && record.status === "published") {
      redirectObj = { fromSlug: oldSlug, toSlug: record.slug };
    }

    if (isSupabaseMode() && supabaseAuthed) {
      try {
        await sbAdapter.upsertPost(record, redirectObj);
      } catch (err) {
        showBanner(`Supabase save failed: ${err.message}`, true);
        return;
      }
    }

    let updated;
    if (existingId) {
      updated = posts.map(p => (p.id === existingId ? record : p));
      if (redirectObj) {
        const redirects = getBlogRedirects().filter(r => r.fromSlug !== oldSlug);
        redirects.push(redirectObj);
        saveBlogRedirects(redirects);
      }
      showBanner(`Updated "${record.title}" (${record.status}).`);
    } else {
      updated = [record, ...posts];
      showBanner(
        record.status === "draft"
          ? `Saved draft "${record.title}" (excluded from public site & sitemap).`
          : `Published "${record.title}"! Rebuild via GitHub Actions or Download ZIP to deploy.`
      );
    }

    saveBlogsToStorage(updated);
    resetEditor();
    renderWorkbenchList();
  };

  if (sbSeedBtn) {
    sbSeedBtn.addEventListener("click", async () => {
      if (!(isSupabaseMode() && supabaseAuthed)) return;
      try {
        const seedList = (Array.isArray(window.M4M_DEFAULT_BLOGS) ? window.M4M_DEFAULT_BLOGS : []).map(engine.normalizePost);
        await sbAdapter.seedPosts(seedList);
        await syncFromSupabaseIfAuthed();
        renderWorkbenchList();
        showBanner(`Seeded ${seedList.length} default blog posts into Supabase!`);
      } catch (err) {
        showBanner(`Seed error: ${err.message}`, true);
      }
    });
  }

  if (sbTriggerBtn) {
    sbTriggerBtn.addEventListener("click", async () => {
      if (!(isSupabaseMode() && supabaseAuthed)) return;
      if (sbEdgeStatusEl) {
        sbEdgeStatusEl.classList.remove("hidden");
        sbEdgeStatusEl.textContent = "Calling Supabase Edge Function to trigger GitHub Actions...";
      }
      sbTriggerBtn.disabled = true;
      try {
        const res = await sbAdapter.triggerRebuild();
        if (sbEdgeStatusEl) sbEdgeStatusEl.textContent = (res && res.message) || "Rebuild dispatched! Site will update in ~45 seconds.";
        showBanner("GitHub Actions static rebuild triggered cleanly!");
      } catch (err) {
        if (sbEdgeStatusEl) sbEdgeStatusEl.textContent = `Error: ${err.message}`;
        showBanner(`Rebuild trigger failed: ${err.message}`, true);
      } finally {
        sbTriggerBtn.disabled = false;
      }
    });
  }

  if (saveDraftBtn) {
    saveDraftBtn.addEventListener("click", () => {
      if (!titleEl.value.trim()) {
        showBanner("Please enter at least a Blog Title before saving a draft.", true);
        titleEl.focus();
        return;
      }
      persistForm("draft");
    });
  }

  if (postForm) {
    postForm.addEventListener("submit", (e) => {
      e.preventDefault();
      persistForm(statusEl ? statusEl.value : "published");
    });
  }

  // Option A: Download full static deployment ZIP package
  const downloadZipBtn = document.getElementById("wbDownloadZipBtn");
  if (downloadZipBtn) {
    downloadZipBtn.addEventListener("click", () => {
      const files = engine.buildPublishPackageFiles(getAllBlogPosts(), getBlogRedirects());
      const zipBytes = engine.buildZipBytes(files);
      const blob = new Blob([zipBytes], { type: "application/zip" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `media4masscomm-blog-package-${todayIso()}.zip`;
      a.click();
      URL.revokeObjectURL(a.href);
      showBanner(`Downloaded ZIP package with ${files.length} files (static HTML pages, blog-data.js, sitemap.xml, robots.txt).`);
    });
  }

  const downloadBtn = document.getElementById("wbDownloadDataBtn");
  if (downloadBtn) {
    downloadBtn.addEventListener("click", () => {
      const code = engine.generateBlogDataJs(getAllBlogPosts());
      const blob = new Blob([code], { type: "application/javascript;charset=utf-8" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = "blog-data.js";
      a.click();
      URL.revokeObjectURL(a.href);
    });
  }

  const copyBtn = document.getElementById("wbCopyDataBtn");
  if (copyBtn) {
    copyBtn.addEventListener("click", async () => {
      const code = engine.generateBlogDataJs(getAllBlogPosts());
      try {
        await navigator.clipboard.writeText(code);
        showBanner("Updated blog-data.js copied to clipboard!");
      } catch (_) {
        alert("Copy failed—please use Download ZIP or Download blog-data.js instead.");
      }
    });
  }

  // Option B: Direct Push via GitHub Git Trees API (ephemeral PAT in RAM only — NEVER stored!)
  if (ghPushBtn) {
    ghPushBtn.addEventListener("click", async () => {
      const repo = (ghRepoEl ? ghRepoEl.value : "mrbanarasi/Media4Masscomm").trim();
      const branch = (ghBranchEl ? ghBranchEl.value : "main").trim() || "main";
      const token = (ghTokenEl ? ghTokenEl.value : "").trim();
      if (!token) {
        alert("Please paste your GitHub Personal Access Token (never saved anywhere) to push directly.");
        return;
      }

      const setProgress = (msg) => {
        if (!ghStatusEl) return;
        ghStatusEl.classList.remove("hidden");
        ghStatusEl.textContent = msg;
      };

      const ghFetch = async (url, options = {}) => {
        const res = await fetch(url, {
          ...options,
          headers: {
            Authorization: `Bearer ${token}`,
            Accept: "application/vnd.github+json",
            ...(options.headers || {})
          }
        });
        const remaining = res.headers.get("X-RateLimit-Remaining");
        if (res.status === 403 && remaining === "0") {
          throw new Error("GitHub API rate limit exceeded. Wait and retry, or use Option A (.zip export).");
        }
        if (!res.ok) {
          let detail = `${res.status} ${res.statusText}`;
          try {
            const errJson = await res.json();
            if (errJson && errJson.message) detail = `${res.status}: ${errJson.message}`;
          } catch (_) {}
          throw new Error(detail);
        }
        return res.json();
      };

      ghPushBtn.disabled = true;
      setProgress("1/5 Connecting to GitHub branch...");

      try {
        const baseApi = `https://api.github.com/repos/${repo}`;
        const refData = await ghFetch(`${baseApi}/git/ref/heads/${encodeURIComponent(branch)}`);
        const baseCommitSha = refData.object.sha;

        const commitData = await ghFetch(`${baseApi}/git/commits/${baseCommitSha}`);
        const baseTreeSha = commitData.tree.sha;

        setProgress("2/5 Checking existing blog files...");
        const treeData = await ghFetch(`${baseApi}/git/trees/${baseTreeSha}?recursive=1`);

        const pkgFiles = engine.buildPublishPackageFiles(getAllBlogPosts(), getBlogRedirects());
        const newPathsSet = new Set(pkgFiles.map(f => f.path));

        // Remove stale generated blog HTML files that were deleted or unpublished
        const deletions = (treeData.tree || [])
          .filter(item => /^asset\/blog\/[^/]+\/index\.html$/i.test(item.path) && !newPathsSet.has(item.path))
          .map(item => ({ path: item.path, mode: "100644", type: "blob", sha: null }));

        const newTreeEntries = [];
        for (let i = 0; i < pkgFiles.length; i++) {
          const file = pkgFiles[i];
          setProgress(`3/5 Uploading blobs (${i + 1}/${pkgFiles.length}): ${file.path}`);
          const blobRes = await ghFetch(`${baseApi}/git/blobs`, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ content: file.content, encoding: "utf-8" })
          });
          newTreeEntries.push({
            path: file.path,
            mode: "100644",
            type: "blob",
            sha: blobRes.sha
          });
        }

        setProgress("4/5 Creating Git tree & commit...");
        const newTree = await ghFetch(`${baseApi}/git/trees`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            base_tree: baseTreeSha,
            tree: [...newTreeEntries, ...deletions]
          })
        });

        const newCommit = await ghFetch(`${baseApi}/git/commits`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            message: `Publish blog updates (${pkgFiles.length} files) via M4M Workbench`,
            tree: newTree.sha,
            parents: [baseCommitSha]
          })
        });

        setProgress("5/5 Updating branch reference...");
        const updatedRef = await ghFetch(`${baseApi}/git/refs/heads/${encodeURIComponent(branch)}`, {
          method: "PATCH",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ sha: newCommit.sha, force: false })
        });

        setProgress(`Success! Confirmed commit ${updatedRef.object.sha.slice(0, 7)} on ${branch}. GitHub Pages will deploy shortly.`);
        showBanner("GitHub commit confirmed! Public site & sitemap will update in ~30–60s.");
      } catch (err) {
        setProgress(`Failed: ${err.message}`);
        showBanner(`GitHub publish failed: ${err.message}`, true);
      } finally {
        ghPushBtn.disabled = false;
      }
    });
  }

  const resetDefaultsBtn = document.getElementById("wbResetDefaultsBtn");
  if (resetDefaultsBtn) {
    resetDefaultsBtn.addEventListener("click", () => {
      if (!confirm("Reset browser blog edits and redirects back to repo defaults?")) return;
      localStorage.removeItem(M4M_BLOG_STORAGE_KEY);
      localStorage.removeItem(M4M_BLOG_REDIRECTS_KEY);
      resetEditor();
      renderWorkbenchList();
      showBanner("Reset to default published blog posts.");
    });
  }
}

function initScrollFade() {
  const sections = [...document.querySelectorAll("main > section")].filter(
    sec => !sec.querySelector("#remainingGalleryGrid, #renderVsActualGrid, article")
  );
  const cards = document.querySelectorAll(
    "main .grid > div, #directorsGrid > div, #headsGrid > div, #operationsGrid > div, #reelPreviewGrid > div, #renderVsActualGrid > div, #remainingGalleryGrid > div, #recentBlogsGrid > article, #blogPostsGrid > article"
  );

  const targets = [...sections, ...cards];
  if (!targets.length) return;

  targets.forEach((el, idx) => {
    el.classList.add("scroll-fade");
    if (el.tagName !== "SECTION") {
      el.style.transitionDelay = `${(idx % 4) * 60}ms`;
    }
  });

  const revealVisibleElements = () => {
    const vh = window.innerHeight || document.documentElement.clientHeight;
    targets.forEach(el => {
      if (el.classList.contains("is-visible")) return;
      const rect = el.getBoundingClientRect();
      // Reveal if in viewport or already scrolled past (handles fast scrolls & anchor links)
      if (rect.top <= vh + 40) {
        el.classList.add("is-visible");
      }
    });
  };

  // Ensure hero / first visible section shows smoothly immediately on page load
  if (sections[0]) {
    requestAnimationFrame(() => sections[0].classList.add("is-visible"));
  }
  requestAnimationFrame(revealVisibleElements);

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver((entries, obs) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          obs.unobserve(entry.target);
        }
      });
    }, { threshold: 0, rootMargin: "40px 0px 40px 0px" });

    targets.forEach(el => observer.observe(el));
  } else {
    targets.forEach(el => el.classList.add("is-visible"));
  }

  window.addEventListener("scroll", revealVisibleElements, { passive: true });
}

document.addEventListener("DOMContentLoaded", async () => {
  await loadPartials();
  highlightActiveNav();
  initNavigationMenus();

  renderClientRows();
  initStatCounters();
  renderSixRowGallery();
  renderReelPreviews();
  render3DVsActual();
  renderRemainingGallery();
  renderRecentBlogs();
  initBlogPage();
  initBlogWorkbench();
  renderTeamSections();
  renderTestimonials();
  initTeamFilters();
  initForms();
  initContactPopup();

  // Apply language after dynamic sections & partials are mounted
  initLanguageSwitcher();

  // Mount conversational Chatbot & live support bridge on public pages
  initChatbotWidget();

  // Initialize scroll fade-in observer after dynamic cards are rendered
  initScrollFade();
});

/* ==================== ADVANCED CONVERSATIONAL CHATBOT + LIVE SUPPORT ==================== */
function initChatbotWidget() {
  const page = getCurrentPageName();
  if (page === "workbench.html" || page === "crm.html" || document.getElementById("m4mChatToggle")) return;

  const bridge = window.M4MCrmBridge;
  const aiEngine = window.M4MChatbotEngine;
  if (!bridge || !aiEngine) return;

  const getAvatarSrc = () => {
    const cfg = bridge.getChatbotConfig();
    const raw = String(cfg.avatarPath || "img/chatbots.webp").trim().replace(/^(\.\.\/)+/, "").replace(/^asset\//, "");
    return `${getAssetPrefix()}${raw}`;
  };

  const STEPS = [
    {
      key: "Name",
      placeholderEn: "Type your name or ask any question...",
      placeholderHi: "Apna naam likhein ya koi sawaal poochhein...",
      questionEn: () => bridge.getChatbotConfig().welcomeEn,
      questionHi: () => bridge.getChatbotConfig().welcomeHi,
      chipsEn: ["About Our Services", "Event Planning Guide"],
      chipsHi: ["Services ke baare me", "Event Planning Guide"]
    },
    {
      key: "Phone",
      placeholderEn: "Phone / WhatsApp number (10+ digits)...",
      placeholderHi: "Phone ya WhatsApp number (10+ digits)...",
      questionEn: (ans) => `Great, ${ans.Name}! 👋 Please share your phone or WhatsApp number so our team can connect with you:`,
      questionHi: (ans) => `Bahut badhiya, ${ans.Name}! 👋 Hamari team aapse connect kar sake, iske liye apna phone ya WhatsApp number share karein:`,
      validateEn: (val) => val.replace(/\D/g, "").length >= 10 ? null : "Please enter a valid phone or WhatsApp number with at least 10 digits (or ask me a question directly!).",
      validateHi: (val) => val.replace(/\D/g, "").length >= 10 ? null : "Kripya kam se kam 10 digits ka valid phone ya WhatsApp number dalein (ya seedhe apna sawaal poochhein!).",
      chipsEn: [],
      chipsHi: []
    },
    {
      key: "Service",
      placeholderEn: "Select or type a service...",
      placeholderHi: "Service select karein ya type karein...",
      questionEn: (ans) => `Thank you, ${ans.Name}! Which Media 4 Masscomm service are you looking for? Choose below or type your requirement:`,
      questionHi: (ans) => `Shukriya ${ans.Name}! Aapko Media 4 Masscomm ki kaunsi service chahiye? Neeche choose karein ya likhein:`,
      chipsEn: ["Event", "Exhibition", "Site Branding", "Out Door Branding", "RWA Activities"],
      chipsHi: ["Event", "Exhibition", "Site Branding", "Out Door Branding", "RWA Activities"]
    },
    {
      key: "Company",
      placeholderEn: "Company or brand name...",
      placeholderHi: "Company ya brand ka naam...",
      questionEn: (ans) => `Awesome! We execute turnkey ${ans.Service} end-to-end. What is your company or brand name?`,
      questionHi: (ans) => `Badhiya! Hum turnkey ${ans.Service} end-to-end execute karte hain. Aapki company ya brand ka naam kya hai?`,
      chipsEn: [],
      chipsHi: []
    },
    {
      key: "Email",
      placeholderEn: "Work email ID (e.g. name@company.com)...",
      placeholderHi: "Email ID (jaise name@company.com)...",
      questionEn: () => "What is your email address? We can share 3D renders and customized proposals there:",
      questionHi: () => "Aapka email ID kya hai? Is par hum 3D concepts aur proposal bhej sakte hain:",
      validateEn: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? null : "Please enter a valid email address (for example: name@company.com).",
      validateHi: (val) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(val) ? null : "Kripya ek valid email ID dalein (jaise name@company.com).",
      chipsEn: [],
      chipsHi: []
    },
    {
      key: "City",
      placeholderEn: "Enter city (e.g. Gurugram, Delhi NCR)...",
      placeholderHi: "City likhein (jaise Gurugram, Delhi NCR)...",
      questionEn: (ans) => `Final step! In which city are you planning this ${ans.Service} project?`,
      questionHi: (ans) => `Last step! Yeh ${ans.Service} project aap kis city mein plan kar rahe hain?`,
      chipsEn: ["Gurugram", "Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Other City"],
      chipsHi: ["Gurugram", "Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Other City"]
    }
  ];

  const getOrCreateSessionIds = () => {
    let sid = localStorage.getItem(M4M_VISITOR_CHAT_ID_KEY);
    let tok = localStorage.getItem(M4M_VISITOR_CHAT_TOKEN_KEY);
    if (!sid) {
      sid = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
      localStorage.setItem(M4M_VISITOR_CHAT_ID_KEY, sid);
    }
    if (!tok) {
      tok = (crypto && crypto.randomUUID) ? crypto.randomUUID() : `tok-${Date.now()}-${Math.random().toString(36).slice(2, 12)}`;
      localStorage.setItem(M4M_VISITOR_CHAT_TOKEN_KEY, tok);
    }
    return { sessionId: sid, sessionToken: tok };
  };

  let { sessionId, sessionToken } = getOrCreateSessionIds();

  const STATE_KEY = "m4m_chatbot_flow_v1";
  const loadFlowState = () => {
    try {
      const raw = localStorage.getItem(STATE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && parsed.sessionId === sessionId) {
          return { lang: "en", sessionStatus: "active", aiPausedForHuman: false, ...parsed };
        }
      }
    } catch (_) {}
    return { sessionId, stepIndex: 0, completed: false, lang: "en", sessionStatus: "active", aiPausedForHuman: false, answers: { sheetName: "ChatBOT" } };
  };
  let flow = loadFlowState();
  const saveFlowState = () => {
    try { localStorage.setItem(STATE_KEY, JSON.stringify(flow)); } catch (_) {}
  };

  const botCfg = bridge.getChatbotConfig();
  const avatarUrl = getAvatarSrc();

  // Mount DOM Widget
  const toggleBtn = document.createElement("button");
  toggleBtn.id = "m4mChatToggle";
  toggleBtn.type = "button";
  toggleBtn.className = "m4m-chat-toggle";
  toggleBtn.setAttribute("aria-label", `Chat with ${botCfg.botName || "Anuj"}`);
  toggleBtn.innerHTML = `<img id="m4mToggleAvatar" src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(botCfg.botName || "Anuj")}" class="m4m-chat-toggle-avatar" /><span id="m4mChatOnlineDot" class="m4m-chat-dot hidden"></span><span id="m4mToggleLabel">Chat with ${escapeHtml(botCfg.botName || "Anuj")}</span>`;

  const chatBox = document.createElement("div");
  chatBox.id = "m4mChatBox";
  chatBox.className = "m4m-chat-box";
  chatBox.setAttribute("role", "dialog");
  chatBox.setAttribute("aria-label", `${botCfg.botName || "Anuj"} — Media 4 Masscomm Assistant`);
  chatBox.innerHTML = `
    <div class="px-4 py-3 bg-zinc-900 border-b gold-border flex items-center justify-between gap-2">
      <div class="flex items-center gap-2.5 min-w-0">
        <img id="m4mHeaderAvatar" src="${escapeHtml(avatarUrl)}" alt="${escapeHtml(botCfg.botName || "Anuj")}" class="w-11 h-11 rounded-full object-contain shrink-0 bg-transparent" />
        <div class="min-w-0">
          <div id="m4mHeaderBotName" class="font-display text-sm font-bold text-amber-300 truncate">${escapeHtml(botCfg.botName || "Anuj")}</div>
          <div id="m4mChatPresenceText" class="text-[11px] text-zinc-400 truncate">${escapeHtml(botCfg.botRole || "Event & Branding Specialist")}</div>
        </div>
      </div>
      <div class="flex items-center gap-1.5 shrink-0">
        <button type="button" id="m4mChatResetBtn" title="Start New Chat" class="px-2.5 py-1 rounded-lg border gold-border text-[11px] text-amber-300 hover:bg-amber-400 hover:text-black transition">New ↺</button>
        <button type="button" id="m4mChatCloseBtn" aria-label="Close chat" class="w-7 h-7 rounded-lg border gold-border text-amber-300 hover:bg-amber-400 hover:text-black transition font-bold text-xs flex items-center justify-center">✕</button>
      </div>
    </div>
    <div id="m4mChatMessages" class="m4m-chat-messages"></div>
    <div id="m4mChatChips" class="px-3 pb-2 flex flex-wrap gap-1.5"></div>
    <form id="m4mChatForm" class="p-2.5 border-t gold-border bg-black/80 flex items-center gap-2">
      <input type="text" id="m4mChatInput" autocomplete="off" placeholder="Ask anything or type your reply..." required
        class="flex-1 bg-zinc-900 border gold-border rounded-xl px-3.5 py-2 text-xs sm:text-sm text-white placeholder-zinc-500 focus:outline-none focus:border-amber-400" />
      <button type="submit" id="m4mChatSendBtn"
        class="px-4 py-2 rounded-xl bg-gradient-to-r from-amber-300 via-amber-400 to-amber-600 text-black font-bold text-xs hover:brightness-110 transition shrink-0">
        Send
      </button>
    </form>
  `;

  document.body.appendChild(toggleBtn);
  document.body.appendChild(chatBox);

  const messagesEl = document.getElementById("m4mChatMessages");
  const chipsEl = document.getElementById("m4mChatChips");
  const chatForm = document.getElementById("m4mChatForm");
  const userInput = document.getElementById("m4mChatInput");
  const presenceText = document.getElementById("m4mChatPresenceText");
  const onlineDot = document.getElementById("m4mChatOnlineDot");
  const headerBotName = document.getElementById("m4mHeaderBotName");
  const toggleLabel = document.getElementById("m4mToggleLabel");
  const toggleAvatar = document.getElementById("m4mToggleAvatar");
  const headerAvatar = document.getElementById("m4mHeaderAvatar");
  const closeBtn = document.getElementById("m4mChatCloseBtn");
  const resetBtn = document.getElementById("m4mChatResetBtn");

  let typingEl = null;
  let submitting = false;
  let pollTimer = null;

  const formatClock = (iso) => {
    try {
      return new Date(iso || Date.now()).toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" });
    } catch (_) {
      return "";
    }
  };

  const formatChatRichHtml = (rawText) => {
    let html = escapeHtml(rawText || "");
    // Safe markdown links: [label](url)
    html = html.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_, label, url) => {
      const cleanUrl = url.replace(/&amp;/g, "&").trim();
      if (!/^(https?:\/\/|\/|[a-z0-9._/-]+(?:#[a-z0-9_-]+)?)$/i.test(cleanUrl)) {
        return label;
      }
      const isExt = /^https?:\/\//i.test(cleanUrl);
      return `<a href="${cleanUrl}"${isExt ? ' target="_blank" rel="noopener"' : ""}>${label}</a>`;
    });
    html = html.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
    html = html.replace(/\n/g, "<br>");
    return html;
  };

  const syncProfileUi = () => {
    const cfg = bridge.getChatbotConfig();
    const imgSrc = getAvatarSrc();
    if (headerBotName) headerBotName.textContent = cfg.botName || "Anuj";
    if (toggleLabel) toggleLabel.textContent = `Chat with ${cfg.botName || "Anuj"}`;
    if (toggleAvatar) toggleAvatar.src = imgSrc;
    if (headerAvatar) headerAvatar.src = imgSrc;
  };

  const syncSessionToStores = async (statusOverride) => {
    const nowIso = new Date().toISOString();
    const msgs = bridge.getChatMessages(sessionId);
    const last = msgs.length ? msgs[msgs.length - 1] : null;
    const ans = flow.answers || {};
    const sessions = bridge.getChatSessions();
    const prev = sessions.find(s => s.id === sessionId);
    const effectiveStatus = statusOverride || (prev && prev.status) || flow.sessionStatus || "active";
    flow.sessionStatus = effectiveStatus;
    saveFlowState();

    const record = {
      id: sessionId,
      sessionToken,
      visitorName: ans.Name || (prev && prev.visitorName) || "Website Visitor",
      visitorPhone: ans.Phone || (prev && prev.visitorPhone) || "",
      visitorEmail: ans.Email || (prev && prev.visitorEmail) || "",
      visitorCompany: ans.Company || (prev && prev.visitorCompany) || "",
      visitorCity: ans.City || (prev && prev.visitorCity) || "",
      service: ans.Service || (prev && prev.service) || "",
      status: effectiveStatus,
      unreadAdmin: last && last.sender === "visitor" ? ((prev && prev.unreadAdmin) || 0) + 1 : 0,
      lastMessage: last ? last.message : "",
      lastMessageAt: last ? last.createdAt : nowIso,
      createdAt: (prev && prev.createdAt) || nowIso
    };

    const nextList = [record, ...sessions.filter(s => s.id !== sessionId)];
    bridge.saveChatSessions(nextList);

    await bridge.sbRest("chat_sessions", {
      method: "POST",
      sessionToken,
      prefer: "resolution=merge-duplicates,return=minimal",
      body: {
        id: record.id,
        session_token: sessionToken,
        visitor_name: record.visitorName,
        visitor_phone: record.visitorPhone,
        visitor_email: record.visitorEmail,
        visitor_company: record.visitorCompany,
        visitor_city: record.visitorCity,
        service: record.service,
        status: record.status,
        unread_admin: record.unreadAdmin,
        last_message: record.lastMessage,
        last_message_at: record.lastMessageAt,
        updated_at: nowIso
      }
    });
  };

  const appendMessage = async (text, sender, senderName = "") => {
    const cfg = bridge.getChatbotConfig();
    const msg = {
      id: `msg-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
      sessionId,
      sender,
      senderName: senderName || (sender === "support" ? "Support Team" : sender === "visitor" ? (flow.answers.Name || "Visitor") : (cfg.botName || "Anuj")),
      message: text,
      createdAt: new Date().toISOString()
    };
    const existing = bridge.getChatMessages(sessionId);
    bridge.saveChatMessages(sessionId, [...existing, msg]);
    renderMessages();

    if (sender === "visitor" || sender === "bot") {
      await syncSessionToStores();
      await bridge.sbRest("chat_messages", {
        method: "POST",
        sessionToken,
        prefer: "return=minimal",
        body: {
          id: msg.id,
          session_id: sessionId,
          sender: msg.sender,
          sender_name: msg.senderName,
          message: msg.message,
          created_at: msg.createdAt
        }
      });
    }
    return msg;
  };

  const renderMessages = () => {
    const msgs = bridge.getChatMessages(sessionId);
    const imgSrc = getAvatarSrc();
    const cfg = bridge.getChatbotConfig();
    const botLabelName = cfg.botName || "Anuj";

    messagesEl.innerHTML = msgs.map(m => {
      if (m.sender === "visitor") {
        return `<div class="m4m-msg-row m4m-msg-row-user"><div class="m4m-msg m4m-msg-user"><div>${escapeHtml(m.message)}</div><span class="m4m-msg-meta">${escapeHtml(formatClock(m.createdAt))}</span></div></div>`;
      }
      const cls = m.sender === "support" ? "m4m-msg m4m-msg-support" : "m4m-msg m4m-msg-bot";
      const label = m.sender === "support"
        ? `${escapeHtml(m.senderName || "Support Team")} • `
        : `${escapeHtml(botLabelName)} • `;
      const formatted = formatChatRichHtml(m.message);
      return `<div class="m4m-msg-row m4m-msg-row-bot"><img src="${escapeHtml(imgSrc)}" alt="${escapeHtml(botLabelName)}" class="m4m-msg-avatar" /><div class="${cls}"><div>${formatted}</div><span class="m4m-msg-meta">${label}${escapeHtml(formatClock(m.createdAt))}</span></div></div>`;
    }).join("");
    if (typingEl && typingEl.parentNode === messagesEl) messagesEl.appendChild(typingEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;
  };

  const showTyping = (ms = 380) => new Promise(resolve => {
    const imgSrc = getAvatarSrc();
    if (!typingEl) {
      typingEl = document.createElement("div");
      typingEl.className = "m4m-msg-row m4m-msg-row-bot";
      typingEl.innerHTML = `<img src="${escapeHtml(imgSrc)}" alt="Anuj" class="m4m-msg-avatar" /><div class="m4m-msg m4m-msg-bot m4m-typing"><span></span><span></span><span></span></div>`;
    }
    messagesEl.appendChild(typingEl);
    messagesEl.scrollTop = messagesEl.scrollHeight;
    setTimeout(() => {
      if (typingEl && typingEl.parentNode) typingEl.parentNode.removeChild(typingEl);
      resolve();
    }, ms);
  });

  const refreshPresenceUi = async () => {
    syncProfileUi();
    const cfg = bridge.getChatbotConfig();
    const status = await bridge.fetchSupportStatusLive();
    const online = Boolean(status && status.is_online);
    if (onlineDot) onlineDot.classList.toggle("hidden", !online);
    if (presenceText) {
      presenceText.innerHTML = online
        ? `<span class="text-emerald-400 font-semibold">● Online</span> • ${escapeHtml(cfg.botRole || "Event & Branding Specialist")}`
        : `${escapeHtml(cfg.botRole || "Event & Branding Specialist")} • Always Available`;
    }
    return online;
  };

  const getLang = () => flow.lang === "hi" ? "hi" : "en";

  const renderChips = () => {
    chipsEl.innerHTML = "";
    const status = bridge.getSupportStatusLocal();
    const lang = getLang();
    let chipsList = [];

    if (!flow.completed && flow.stepIndex < STEPS.length) {
      const step = STEPS[flow.stepIndex];
      chipsList = [...((lang === "hi" ? step.chipsHi : step.chipsEn) || step.chipsEn || [])];
      if (flow.stepIndex === 0 && status && status.is_online) {
        chipsList.push(lang === "hi" ? "Talk to Live Support 🟢" : "Talk to Live Support 🟢");
      }
    } else {
      chipsList = [
        flow.aiPausedForHuman ? `Ask ${bridge.getChatbotConfig().botName || "Anuj"} AI` : "Talk to Live Support 💬",
        "Event Planning Guide",
        "Explore Services",
        "New Chat ↺"
      ];
    }

    chipsList.forEach(label => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "px-3 py-1.5 rounded-full border gold-border bg-zinc-900 text-amber-300 text-xs font-medium hover:bg-amber-400 hover:text-black transition";
      btn.textContent = label;
      btn.addEventListener("click", () => {
        if (label === "New Chat ↺") {
          startNewConversation();
          return;
        }
        if (label === "Explore Services") {
          window.location.href = `${getAssetPrefix()}service.html`;
          return;
        }
        if (label.startsWith("Ask ")) {
          flow.aiPausedForHuman = false;
          saveFlowState();
          renderChips();
          appendMessage(lang === "hi" ? "Anuj AI assistant wapas active hai! Apna sawaal poochhein." : "Anuj AI assistant is back! Go ahead and ask your question.", "bot");
          return;
        }
        if (label === "Talk to Live Support 🟢" || label === "Talk to Live Support 💬") {
          requestLiveSupportHandoff();
          return;
        }
        handleUserInputText(label);
      });
      chipsEl.appendChild(btn);
    });
  };

  const askCurrentStep = async () => {
    if (flow.stepIndex >= STEPS.length) return;
    const step = STEPS[flow.stepIndex];
    const lang = getLang();
    userInput.placeholder = (lang === "hi" ? step.placeholderHi : step.placeholderEn) || "Ask anything or type your reply...";
    await showTyping(300);
    const qText = (lang === "hi" && step.questionHi) ? step.questionHi(flow.answers) : step.questionEn(flow.answers);
    await appendMessage(qText, "bot");
    renderChips();
  };

  const requestLiveSupportHandoff = async () => {
    const lang = getLang();
    const askText = lang === "hi" ? "Mujhe live support team se baat karni hai." : "I'd like to speak with the live support team.";
    await appendMessage(askText, "visitor");
    await syncSessionToStores("waiting_support");
    await showTyping(280);
    const sup = bridge.getSupportStatusLocal();
    const reply = sup && sup.is_online
      ? (lang === "hi"
        ? `Aapki request priority par live support queue mein bhej di gayi hai! **${sup.agent_name || "Hamari support team"}** yahin chat par join karegi. Tab tak aap mujhse bhi koi sawaal poochh sakte hain.`
        : `Your chat has been prioritized for **${sup.agent_name || "our live support team"}**! They can reply right here anytime. Meanwhile, feel free to ask me any question too.`)
      : (lang === "hi"
        ? "Hamari live team abhi offline hai, lekin maine aapka message CRM queue mein save kar diya hai. Aap apna number share kar sakte hain ya mujhse koi bhi sawaal poochh sakte hain!"
        : "Our human support team is currently offline, so I've logged your request for priority callback. Meanwhile, you can share your phone number or ask me anything right here!");
    await appendMessage(reply, "bot");
    renderChips();
  };

  const looksLikeQuestionOrSmallTalk = (value, stepKey) => {
    const lower = String(value || "").trim().toLowerCase();
    if (!lower) return false;
    if (lower.includes("?")) return true;
    if (/^(hi|hy|hlo|hello|hey|namaste|namaskar|sup|wassup|can\s+you|do\s+you|are\s+you|good morning|good afternoon|good evening|thanks|thank you|shukriya|bye|goodbye|how r u|how are u|kaise ho|kya haal)\b/i.test(lower)) return true;
    if (/\b(what|how|why|when|where|which|who|whom|tell|explain|know|cost|price|pricing|budget|guide|blog|article|services|about|work|portfolio|team|client|clients|office|address|details|info|designing|design|corporate|exhibition|flex|vinyl|hoarding|types|event|events|shikha|abhishek|harsh|sunil|shubham|archana|sachin|sanjay|kya|kaise|kaun|kon|kisse|kitna|kitne|batao|bataye|bataiye|janna|jaanna|jaankari|jankari|kharcha|bare|baare|samjhao|chahiye|baat)\b/i.test(lower)) {
      if (stepKey === "Service" && lower.split(/\s+/).length <= 3) return false;
      return true;
    }
    if ((stepKey === "Name" || stepKey === "City") && lower.split(/\s+/).length >= 5) return true;
    return false;
  };

  const answerVisitorQuery = async (text) => {
    const msgs = bridge.getChatMessages(sessionId);
    const res = await aiEngine.generateReply(text, {
      previousMessages: msgs.slice(0, -1).slice(-8),
      visitorProfile: flow.answers,
      prevLang: flow.lang
    });
    if (res && res.lang) {
      flow.lang = res.lang;
      saveFlowState();
    }
    await showTyping(420);
    await appendMessage(res.reply, "bot");
    return res;
  };

  const submitToGoogleSheetAndCrm = async () => {
    submitting = true;
    userInput.disabled = true;
    chipsEl.innerHTML = "";
    const lang = getLang();

    const now = new Date();
    const dateStr = now.toLocaleDateString("en-GB");
    const timeStr = now.toLocaleTimeString("en-IN", { hour: "2-digit", minute: "2-digit", hour12: true });

    // Strict Google Sheet schema ONLY: no chat transcripts, URLs, session IDs, or debug metadata
    const payloadObj = {
      sheetName: "ChatBOT",
      Date: dateStr,
      Time: timeStr,
      Name: String(flow.answers.Name || "").trim(),
      Phone: String(flow.answers.Phone || "").trim(),
      Service: String(flow.answers.Service || "").trim(),
      Company: String(flow.answers.Company || "").trim(),
      Email: String(flow.answers.Email || "").trim(),
      City: String(flow.answers.City || "").trim()
    };

    if (!payloadObj.Name || !payloadObj.Phone) {
      submitting = false;
      userInput.disabled = false;
      return;
    }

    await showTyping(340);
    await appendMessage(
      lang === "hi"
        ? `Dhanyavaad ${flow.answers.Name}! Main aapki ${flow.answers.Service} details save kar raha hoon...`
        : `Thank you, ${flow.answers.Name}! Saving your ${flow.answers.Service} inquiry now...`,
      "bot"
    );

    const formBody = new URLSearchParams();
    Object.entries(payloadObj).forEach(([k, v]) => formBody.append(k, v));

    try {
      await fetch(M4M_CONFIG.googleScriptUrl, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded;charset=UTF-8" },
        body: formBody.toString()
      });
    } catch (_) {}

    await bridge.recordLead({
      source: "ChatBOT",
      status: "New",
      name: payloadObj.Name,
      phone: payloadObj.Phone,
      email: payloadObj.Email,
      company: payloadObj.Company,
      service: payloadObj.Service,
      city: payloadObj.City,
      details: `ChatBOT Inquiry from ${payloadObj.City || "Website"}`,
      chatSessionId: sessionId
    });

    flow.completed = true;
    saveFlowState();
    await syncSessionToStores("active");

    const sup = bridge.getSupportStatusLocal();
    const doneMsg = lang === "hi"
      ? (sup && sup.is_online
        ? `✅ Aapki enquiry submit ho gayi hai, ${flow.answers.Name}! Support team online hai — aur aap yahin mujhse events, budgets, ya kisi bhi blog topic par sawaal poochhna jaari rakh sakte hain.`
        : `✅ Aapki enquiry submit ho gayi hai, ${flow.answers.Name}! Hamari Sector 48 Gurugram team jald hi ${flow.answers.Phone} par aapse contact karegi.\n\nTab tak aap mujhse **events, exhibition, site branding, pricing, ya hamare 100+ blogs** ke baare mein koi bhi sawaal yahin poochh sakte hain!`)
      : (sup && sup.is_online
        ? `✅ Your inquiry has been submitted, ${flow.answers.Name}! Our support team is online, and you can also continue asking me anything about **events, exhibitions, branding, or our blog guides** right here.`
        : `✅ Your inquiry has been submitted, ${flow.answers.Name}! Our Sector 48 Gurugram team will reach out to you on ${flow.answers.Phone} shortly.\n\nIn the meantime, feel free to ask me any question about **events, exhibitions, site branding, RWA activations, or our 100+ blogs** right here!`);

    await appendMessage(doneMsg, "bot");
    userInput.disabled = false;
    userInput.placeholder = lang === "hi" ? "Koi bhi sawaal poochhein ya message likhein..." : "Ask any question or send a message...";
    submitting = false;
    renderChips();
  };

  const handleUserInputText = async (rawValue) => {
    if (submitting) return;
    const value = String(rawValue || "").trim();
    if (!value) return;

    userInput.value = "";

    // Always detect language preference dynamically from user input
    const cfg = bridge.getChatbotConfig();
    flow.lang = aiEngine.detectLanguage(value, flow.lang, cfg.autoHinglish !== false);
    saveFlowState();

    // Post-completion OR free Q&A chat: Anuj ALWAYS answers using blogs, articles, Q&A, and previous messages!
    if (flow.completed || flow.stepIndex >= STEPS.length) {
      await appendMessage(value, "visitor");
      const sup = bridge.getSupportStatusLocal();
      if (flow.aiPausedForHuman && sup && sup.is_online) {
        await syncSessionToStores("live_support");
        return;
      }
      await syncSessionToStores("active");
      await answerVisitorQuery(value);
      renderChips();
      return;
    }

    const step = STEPS[flow.stepIndex];

    // If user asks a real question / greets instead of answering the lead step, answer like a smart assistant!
    if (looksLikeQuestionOrSmallTalk(value, step.key)) {
      await appendMessage(value, "visitor");
      await answerVisitorQuery(value);
      const nudge = flow.lang === "hi"
        ? (step.key === "Name"
          ? "Agar aap quick quote ya consultation chahte hain, toh apna **poora naam** bhi share kar sakte hain (ya koi aur sawaal poochhein)!"
          : `Whenever ready, aap apna **${step.key}** share karein taaki hum aapki consultation continue kar sakein.`)
        : (step.key === "Name"
          ? "Whenever you're ready for a custom quote, just share your **full name** — or ask me another question!"
          : `Whenever you're ready, share your **${step.key}** to continue your quick consultation — or keep asking questions!`);
      await appendMessage(nudge, "bot");
      renderChips();
      return;
    }

    const validator = flow.lang === "hi" && typeof step.validateHi === "function" ? step.validateHi : step.validateEn;
    if (typeof validator === "function") {
      const err = validator(value);
      if (err) {
        await appendMessage(value, "visitor");
        await showTyping(240);
        await appendMessage(err, "bot");
        return;
      }
    }

    flow.answers[step.key] = value;
    await appendMessage(value, "visitor");
    flow.stepIndex++;
    saveFlowState();
    await syncSessionToStores("active");

    if (flow.stepIndex < STEPS.length) {
      await askCurrentStep();
    } else {
      await submitToGoogleSheetAndCrm();
    }
  };

  const startNewConversation = async () => {
    sessionId = `chat-${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
    localStorage.setItem(M4M_VISITOR_CHAT_ID_KEY, sessionId);
    flow = { sessionId, stepIndex: 0, completed: false, lang: "en", sessionStatus: "active", aiPausedForHuman: false, answers: { sheetName: "ChatBOT" } };
    saveFlowState();
    renderMessages();
    renderChips();
    await askCurrentStep();
  };

  const syncRemoteMessages = async () => {
    if (!bridge.getPublicSupabaseConfig()) return;
    const remote = await bridge.sbRest(
      `chat_messages?session_id=eq.${encodeURIComponent(sessionId)}&order=created_at.asc`,
      { sessionToken }
    );
    if (Array.isArray(remote) && remote.length) {
      const normalized = remote.map(r => ({
        id: r.id,
        sessionId: r.session_id,
        sender: r.sender,
        senderName: r.sender_name,
        message: r.message,
        createdAt: r.created_at
      }));
      const cur = bridge.getChatMessages(sessionId);
      if (normalized.length !== cur.length) {
        const latestSupport = [...normalized].reverse().find(m => m.sender === "support");
        if (latestSupport && !cur.some(c => c.id === latestSupport.id)) {
          flow.aiPausedForHuman = true;
          flow.sessionStatus = "live_support";
          saveFlowState();
        }
        bridge.saveChatMessages(sessionId, normalized);
        renderMessages();
        renderChips();
      }
    }
  };

  const startPolling = () => {
    clearInterval(pollTimer);
    pollTimer = setInterval(async () => {
      if (!chatBox.classList.contains("m4m-chat-open")) return;
      await refreshPresenceUi();
      await bridge.fetchChatbotKnowledgeLive();
      await syncRemoteMessages();
    }, 3500);
  };

  toggleBtn.addEventListener("click", async () => {
    const opening = !chatBox.classList.contains("m4m-chat-open");
    chatBox.classList.toggle("m4m-chat-open");
    if (opening) {
      await Promise.all([
        refreshPresenceUi(),
        bridge.fetchChatbotKnowledgeLive(),
        aiEngine.ensureBotKnowledgeLoaded(),
        aiEngine.ensureBlogsLoaded()
      ]);
      renderMessages();
      renderChips();
      if (bridge.getChatMessages(sessionId).length === 0) {
        await askCurrentStep();
      } else {
        await syncRemoteMessages();
      }
      startPolling();
      userInput.focus();
    } else {
      clearInterval(pollTimer);
    }
  });

  if (closeBtn) {
    closeBtn.addEventListener("click", () => {
      chatBox.classList.remove("m4m-chat-open");
      clearInterval(pollTimer);
    });
  }

  if (resetBtn) {
    resetBtn.addEventListener("click", startNewConversation);
  }

  chatForm.addEventListener("submit", (e) => {
    e.preventDefault();
    handleUserInputText(userInput.value);
  });

  // Real-time sync when CRM Support replies or updates Chatbot training
  bridge.subscribe((evt) => {
    if (evt && evt.type === "support_status") {
      refreshPresenceUi();
      renderChips();
    }
    if (evt && evt.type === "chatbot_knowledge") {
      syncProfileUi();
      refreshPresenceUi();
    }
    if (!evt || evt.type === "chat_updated" || evt.type === "storage") {
      const latestMsgs = bridge.getChatMessages(sessionId);
      const last = latestMsgs.length ? latestMsgs[latestMsgs.length - 1] : null;
      if (last && last.sender === "support") {
        flow.aiPausedForHuman = true;
        saveFlowState();
        renderChips();
      }
      renderMessages();
    }
  });

  bridge.fetchChatbotKnowledgeLive().then(syncProfileUi);
  refreshPresenceUi();
}

