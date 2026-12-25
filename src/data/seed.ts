import type { CmsStore } from "@/types/database";

export const initialSeedStore: CmsStore = {
  settings: {
    id: "default",
    company_name_en: "KOLASH CONSTRUCTION GROUP",
    company_name_am: "ኮላሽ ኮንስትራክሽን ግሩፕ",
    brand_title_en: "KOLASH",
    brand_title_am: "ኮላሽ",
    brand_subtitle_en: "CONSTRUCTION GROUP",
    brand_subtitle_am: "ኮንስትራክሽን ግሩፕ",
    logo_url: null,
    logo_display_mode: "symbol_and_text",
    favicon_url: null,
    slogan_en: "Engineering Excellence. Built on Trust.",
    slogan_am: "የምህንድስና ብቃት። በእምነት የተገነባ።",
    hero_eyebrow_en: "ENGINEERING • DESIGN • CONSULTANCY",
    hero_eyebrow_am: "ምህንድስና • ዲዛይን • ማማከር",
    hero_title_line1_en: "Engineering Excellence.",
    hero_title_line2_en: "Built on Trust.",
    hero_title_line1_am: "የምህንድስና ብቃት።",
    hero_title_line2_am: "በእምነት የተገነባ።",
    hero_description_en:
      "A professional engineering consultancy based in Debre Birhan, Ethiopia, delivering reliable architectural design, structural engineering, and construction supervision solutions.",
    hero_description_am:
      "መቀመጫውን በደብረ ብርሃን፣ ኢትዮጵያ ያደረገ የምህንድስና ማማከር ድርጅት፤ አስተማማኝ የአርክቴክቸር ዲዛይን፣ መዋቅራዊ ምህንድስና እና የግንባታ ቁጥጥር አገልግሎቶችን ያቀርባል።",
    hero_image_url: "/images/hero-building.jpg",
    about_title_en: "A Commitment to Engineering Excellence.",
    about_title_am: "ለምህንድስና ብቃት ያለን ቁርጠኝነት።",
    about_description_en:
      "Kolash Construction Group is an engineering consultancy based in Debre Birhan, Ethiopia, providing disciplined engineering advisory, architectural design, structural analysis, and construction supervision services for public and private clients.",
    about_description_am:
      "ኮላሽ ኮንስትራክሽን ግሩፕ በደብረ ብርሃን፣ ኢትዮጵያ የሚገኝ የምህንድስና ማማከር ድርጅት ሲሆን ለመንግስት እና ለግል ደንበኞች ጥራት ያለው የምህንድስና ምክር፣ የአርክቴክቸር ዲዛይን፣ መዋቅራዊ ትንተና እና የግንባታ ቁጥጥር አገልግሎት ይሰጣል።",
    about_image_url: "/images/debre-birhan-skyline.jpg",
    vision_en:
      "To be a trusted engineering consultancy recognized across Ethiopia for technical clarity, sustainable design, and enduring structural quality.",
    vision_am:
      "በቴክኒካዊ ጥራት፣ በዘላቂ ዲዛይን እና በጠንካራ መዋቅራዊ አስተማማኝነት በመላው ኢትዮጵያ የሚታመን የምህንድስና ማማከር ተቋም መሆን።",
    mission_en:
      "To deliver safe, practical, and cost-conscious engineering and architectural solutions backed by disciplined supervision and client trust.",
    mission_am:
      "በጠንካራ ቁጥጥር እና በደንበኛ እምነት የተደገፈ ደህንነቱ የተጠበቀ፣ ተግባራዊ እና ወጪ ቆጣቢ የምህንድስና እና የአርክቴክቸር መፍትሄዎችን ማቅረብ።",
    cta_heading_en: "Let's build something meaningful together.",
    cta_heading_am: "ትርጉም ያለው ግንባታ በጋራ እንገንባ።",
    cta_subtitle_en:
      "Have an engineering consultancy, architectural design, or construction supervision inquiry? Connect with our team in Debre Birhan.",
    cta_subtitle_am:
      "የምህንድስና ማማከር፣ የአርክቴክቸር ዲዛይን ወይም የግንባታ ቁጥጥር ጥያቄ አለዎት? በደብረ ብርሃን የሚገኘውን ቡድናችንን ያግኙ።",
    cta_button_en: "Contact Us",
    cta_button_am: "ያግኙን",
    footer_rights_en: "All rights reserved.",
    footer_rights_am: "መብቱ በህግ የተጠበቀ ነው።",
    location_en: "Debre Birhan, Ethiopia",
    location_am: "ደብረ ብርሃን፣ ኢትዮጵያ",
    office_address_en: "Debre Birhan, North Shewa, Amhara Region, Ethiopia (Exact street address configurable in Admin Settings)",
    office_address_am: "ደብረ ብርሃን፣ ሰሜን ሸዋ፣ አማራ ክልል፣ ኢትዮጵያ (ትክክለኛ የቢሮ አድራሻ በአስተዳደር ቅንብሮች ይዘመናል)",
    phone: "Pending Official Verification (Update in Admin Settings)",
    email: "Pending Official Verification (Update in Admin Settings)",
    working_hours_en: "Monday – Friday: 8:30 AM – 5:30 PM",
    working_hours_am: "ሰኞ – አርብ፡ 2:30 – 11:30",
    facebook_url: "",
    linkedin_url: "",
    telegram_url: "",
    youtube_url: "",
    map_lat: 9.6795,
    map_lng: 39.5326,
    updated_at: "2026-12-17T00:00:00.000Z",
  },
  services: [
    {
      id: "srv-consultancy",
      slug: "engineering-consultancy",
      icon_name: "ClipboardCheck",
      title_en: "Engineering Consultancy",
      title_am: "የምህንድስና ማማከር",
      short_description_en:
        "Technical advisory, feasibility assessments, contract administration, and project planning for public and private developments.",
      short_description_am:
        "ለመንግስት እና ለግል ልማቶች ቴክኒካዊ ምክር፣ የአዋጭነት ጥናት፣ የውል አስተዳደር እና የፕሮጀክት እቅድ አገልግሎት።",
      full_description_en:
        "Our Engineering Consultancy practice guides clients through early-stage technical evaluation, regulatory compliance, tender documentation, and disciplined project delivery. We align engineering feasibility with realistic budgets and local conditions in Debre Birhan and across Ethiopia.",
      full_description_am:
        "የምህንድስና ማማከር አገልግሎታችን ደንበኞችን በቅድመ-ዝግጅት ቴክኒካዊ ግምገማ፣ በሕጋዊ መስፈርቶች፣ በጨረታ ሰነዶች እና በተደራጀ የፕሮጀክት አፈጻጸም ይመራል።",
      scope_en: [
        "Pre-investment & technical feasibility studies",
        "Concept validation & engineering cost estimation",
        "Tender documentation & bid evaluation support",
        "Contract administration & technical advisory",
      ],
      scope_am: [
        "የቅድመ-ኢንቨስትመንት እና ቴክኒካዊ አዋጭነት ጥናቶች",
        "የዲዛይን ሀሳብ ማረጋገጫ እና የምህንድስና ወጪ ግምት",
        "የጨረታ ሰነድ ዝግጅት እና የጨረታ ግምገማ ድጋፍ",
        "የውል አስተዳደር እና ቴክኒካዊ የማማከር አገልግሎት",
      ],
      benefits_en: [
        "Informed capital allocation before construction begins",
        "Reduced technical and contractual project risk",
        "Clear documentation aligned with Ethiopian standards",
      ],
      benefits_am: [
        "ግንባታ ከመጀመሩ በፊት በመረጃ የተደገፈ ውሳኔ",
        "የቴክኒክ እና የውል ስጋቶችን መቀነስ",
        "ከኢትዮጵያ የግንባታ መስፈርቶች ጋር የተጣጣመ ሰነድ",
      ],
      image_url: "/images/service-consultancy.jpg",
      sort_order: 1,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "srv-architecture",
      slug: "architectural-design",
      icon_name: "Compass",
      title_en: "Architectural Design",
      title_am: "የአርክቴክቸር ዲዛይን",
      short_description_en:
        "Functional, climate-responsive, and contemporary building designs tailored to institutional, commercial, and civic needs.",
      short_description_am:
        "ለተቋማዊ፣ ለንግድ እና ለሕዝብ አገልግሎት የሚውሉ ተግባራዊ፣ ለአየር ንብረት ተስማሚ እና ዘመናዊ የሕንፃ ዲዛይኖች።",
      full_description_en:
        "We design buildings that balance spatial efficiency, daylighting, local material availability, and long-term maintainability. From concept massing to full working drawings, our architectural workflow keeps constructability and human comfort at the center.",
      full_description_am:
        "የቦታ አጠቃቀምን፣ የተፈጥሮ ብርሃንን፣ የአካባቢ ግብዓቶችን እና ዘላቂ የጥገና አመቺነትን ያመጣጠኑ ሕንፃዎችን እንነድፋለን።",
      scope_en: [
        "Site master planning & spatial programming",
        "Concept design & 3D architectural visualization",
        "Full permit & construction working drawings",
        "Interior space planning & specification schedules",
      ],
      scope_am: [
        "የሳይት ማስተር ፕላን እና የቦታ አደረጃጀት",
        "የመነሻ ዲዛይን እና የ3-ዲ ሕንፃ እይታ ዝግጅት",
        "ሙሉ የግንባታ ፈቃድ እና የአፈጻጸም ንድፎች",
        "የውስጥ ክፍል ዲዛይን እና የግብዓት ዝርዝር መግለጫ",
      ],
      benefits_en: [
        "Efficient floor plans that maximize usable space",
        "Climate-appropriate facades suited for highland temperatures",
        "Coordinated drawing sets ready for smooth permitting",
      ],
      benefits_am: [
        "ቦታን በአግባቡ የሚጠቀሙ ውጤታማ የወለል ፕላኖች",
        "ለደጋማ አየር ንብረት ተስማሚ የሆኑ የሕንፃ ገጽታዎች",
        "ለግንባታ ፈቃድ እና አፈጻጸም የተቀናጁ ንድፎች",
      ],
      image_url: "/images/service-architecture.jpg",
      sort_order: 2,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "srv-structural",
      slug: "structural-engineering",
      icon_name: "Building2",
      title_en: "Structural Engineering",
      title_am: "መዋቅራዊ ምህንድስና",
      short_description_en:
        "Safe, economical, and resilient structural analysis and detailing for reinforced concrete, steel, and composite structures.",
      short_description_am:
        "ለኮንክሪት፣ ለብረት እና ለተቀናጁ መዋቅሮች አስተማማኝ፣ ወጪ ቆጣቢ እና ጠንካራ መዋቅራዊ ትንተና እና ዝርዝር ዲዛይን።",
      full_description_en:
        "Structural integrity is non-negotiable. Our structural engineering deliverables cover foundation systems, seismic-conscious framing, reinforced concrete detailing, and structural steel engineering designed to perform reliably over the lifecycle of the structure.",
      full_description_am:
        "መዋቅራዊ ደህንነት የማይደራደር መርሃችን ነው። አገልግሎታችን የመሠረት ሥርዓቶችን፣ የመሬት መንቀጥቀጥ መቋቋምን፣ የኮንክሪት እና የብረት መዋቅር ዝርዝር ንድፎችን ያካትታል።",
      scope_en: [
        "Structural analysis & seismic load modeling",
        "Foundation engineering based on geotechnical data",
        "Reinforced concrete & structural steel detailing",
        "Structural condition assessment & retrofitting review",
      ],
      scope_am: [
        "መዋቅራዊ ትንተና እና የመሬት መንቀጥቀጥ ጫና ስሌት",
        "በአፈር ምርመራ ላይ የተመሰረተ የመሠረት ዲዛይን",
        "የተጠናከረ ኮንክሪት እና የብረት መዋቅር ዝርዝር ንድፍ",
        "የነባር መዋቅሮች ሁኔታ ግምገማ እና የማጠናከሪያ ምክር",
      ],
      benefits_en: [
        "Code-compliant structural safety margins",
        "Optimized reinforcement & material quantities",
        "Clear bar-bending schedules and buildable details",
      ],
      benefits_am: [
        "ከደረጃዎች ጋር የተጣጣመ መዋቅራዊ ደህንነት",
        "የተመጣጠነ የብረት እና የኮንክሪት ግብዓት አጠቃቀም",
        "ለግንባታ ግልጽ የሆኑ የብረት ዝርዝር ሰንጠረዦች",
      ],
      image_url: "/images/service-structural.jpg",
      sort_order: 3,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "srv-supervision",
      slug: "construction-supervision",
      icon_name: "HardHat",
      title_en: "Construction Supervision",
      title_am: "የግንባታ ቁጥጥር",
      short_description_en:
        "Disciplined site inspection, quality assurance, progress monitoring, and contractor coordination to safeguard project outcomes.",
      short_description_am:
        "የፕሮጀክት ጥራትን ለመጠበቅ የተደራጀ የሳይት ፍተሻ፣ የጥራት ማረጋገጫ፣ የሂደት ክትትል እና የሥራ ተቋራጭ ቅንጅት።",
      full_description_en:
        "Great designs succeed only through faithful execution on site. Our supervision team provides structured field inspections, material testing oversight, payment certificate verification, and regular progress reporting to keep quality, safety, and timelines aligned.",
      full_description_am:
        "ጥሩ ዲዛይን ስኬታማ የሚሆነው በሳይት ላይ በትክክል ሲተገበር ነው። የቁጥጥር ቡድናችን የሳይት ፍተሻ፣ የግብዓት ምርመራ ክትትል፣ የክፍያ ማረጋገጫ እና መደበኛ የሂደት ሪፖርት ያቀርባል።",
      scope_en: [
        "On-site quality control & workmanship verification",
        "Material sampling & laboratory test witnessing",
        "Schedule monitoring & interim payment verification",
        "Site safety compliance & handover inspection",
      ],
      scope_am: [
        "በሳይት ላይ የጥራት ቁጥጥር እና የአሠራር ማረጋገጫ",
        "የግብዓት ናሙና እና የላቦራቶሪ ምርመራ ክትትል",
        "የጊዜ ሰሌዳ ክትትል እና የክፍያ ሰርተፊኬት ማረጋገጫ",
        "የሳይት ደህንነት ክትትል እና የመጨረሻ ርክክብ ፍተሻ",
      ],
      benefits_en: [
        "Early detection of site deviations before costly rework",
        "Verified material quality and concrete strength",
        "Objective progress reporting for project owners",
      ],
      benefits_am: [
        "ስህተቶች ከፍተኛ ወጪ ከማስከተላቸው በፊት መለየት",
        "የተረጋገጠ የግብዓት ጥራት እና የኮንክሪት ጥንካሬ",
        "ለፕሮጀክት ባለቤቶች ግልጽ እና ተጨባጭ የሥራ ሂደት ሪፖርት",
      ],
      image_url: "/images/service-supervision.jpg",
      sort_order: 4,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  projects: [
    {
      id: "prj-1",
      slug: "demo-educational-facility",
      title_en: "Educational Campus Facility (Demo Showcase)",
      title_am: "የትምህርት ተቋም ሕንፃ (የናሙና ማሳያ)",
      category_en: "Institutional Architecture",
      category_am: "ተቋማዊ አርክቴክቸር",
      location_en: "Debre Birhan (Sample)",
      location_am: "ደብረ ብርሃን (ናሙና)",
      status: "completed",
      summary_en:
        "Illustrative 3-story educational facility concept demonstrating daylight-optimized classrooms, structural framing, and supervision workflow.",
      summary_am:
        "የተፈጥሮ ብርሃንን የሚጠቀሙ የመማሪያ ክፍሎችን፣ መዋቅራዊ ዲዛይንን እና የግንባታ ቁጥጥር ሂደትን የሚያሳይ ባለ 3 ፎቅ የትምህርት ተቋም ናሙና።",
      description_en:
        "This demonstration entry illustrates how Kolash Construction Group presents institutional building commissions—covering architectural programming, structural reinforced concrete modeling, and phased site supervision. Replace this sample entry with verified project records in the Admin Dashboard.",
      description_am:
        "ይህ የናሙና መረጃ ኮላሽ ኮንስትራክሽን ግሩፕ የተቋማዊ ሕንፃ ፕሮጀክቶችን እንዴት እንደሚያቀርብ ያሳያል። የተረጋገጡ ፕሮጀክቶች በአስተዳደር ዳሽቦርዱ በቀላሉ ይተካሉ።",
      scope_en: [
        "Architectural concept & working drawings",
        "Reinforced concrete structural analysis",
        "Site quality assurance & supervision workflow",
      ],
      scope_am: [
        "የአርክቴክቸር ዲዛይን እና የአፈጻጸም ንድፎች",
        "የተጠናከረ ኮንክሪት መዋቅራዊ ትንተና",
        "የሳይት ጥራት ማረጋገጫ እና የቁጥጥር ሂደት",
      ],
      related_service_slugs: ["architectural-design", "structural-engineering", "construction-supervision"],
      cover_image_url: "/images/project-educational.jpg",
      images: [
        {
          id: "img-prj-1-a",
          project_id: "prj-1",
          image_url: "/images/project-educational.jpg",
          caption_en: "Illustrative campus exterior visualization",
          caption_am: "የናሙና የትምህርት ሕንፃ ውጫዊ እይታ",
          sort_order: 1,
        },
        {
          id: "img-prj-1-b",
          project_id: "prj-1",
          image_url: "/images/service-architecture.jpg",
          caption_en: "Sample facade articulation study",
          caption_am: "የናሙና የሕንፃ ገጽታ ጥናት",
          sort_order: 2,
        },
      ],
      is_featured: true,
      is_demo: true,
      created_at: "2026-10-01T00:00:00.000Z",
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "prj-2",
      slug: "demo-community-health-center",
      title_en: "Community Health Center (Demo Showcase)",
      title_am: "የማህበረሰብ ጤና ጣቢያ (የናሙና ማሳያ)",
      category_en: "Healthcare Infrastructure",
      category_am: "የጤና መሠረተ ልማት",
      location_en: "North Shewa (Sample)",
      location_am: "ሰሜን ሸዋ (ናሙና)",
      status: "ongoing",
      summary_en:
        "Illustrative healthcare clinic layout highlighting accessible circulation, hygiene-focused finishes, and consultancy oversight.",
      summary_am:
        "ተደራሽ የእንቅስቃሴ መስመሮችን፣ ንጽህናን የሚጠብቁ ዲዛይኖችን እና የምህንድስና ቁጥጥርን የሚያሳይ የጤና ተቋም ናሙና።",
      description_en:
        "Demonstration portfolio record showcasing healthcare facility design standards, utility coordination, and ongoing construction monitoring capabilities. Real client project details can be published anytime through the CMS.",
      description_am:
        "የጤና ተቋም ዲዛይን መስፈርቶችን እና የግንባታ ክትትል ብቃትን የሚያሳይ የናሙና መረጃ። ትክክለኛ የፕሮጀክት መረጃዎች በሲኤምኤስ አማካኝነት ይገባሉ።",
      scope_en: [
        "Healthcare functional zoning & accessibility",
        "Engineering consultancy & tender support",
        "Ongoing construction supervision framework",
      ],
      scope_am: [
        "የጤና ተቋም የውስጥ ክፍሎች አደረጃጀት",
        "የምህንድስና ማማከር እና የጨረታ ድጋፍ",
        "በሂደት ላይ ያለ የግንባታ ቁጥጥር ማዕቀፍ",
      ],
      related_service_slugs: ["engineering-consultancy", "architectural-design", "construction-supervision"],
      cover_image_url: "/images/project-health-center.jpg",
      images: [
        {
          id: "img-prj-2-a",
          project_id: "prj-2",
          image_url: "/images/project-health-center.jpg",
          caption_en: "Illustrative health center entrance elevation",
          caption_am: "የናሙና ጤና ጣቢያ መግቢያ እይታ",
          sort_order: 1,
        },
      ],
      is_featured: true,
      is_demo: true,
      created_at: "2026-10-10T00:00:00.000Z",
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "prj-3",
      slug: "demo-administrative-office-complex",
      title_en: "Administrative Office Complex (Demo Showcase)",
      title_am: "የአስተዳደር ቢሮ ሕንፃ (የናሙና ማሳያ)",
      category_en: "Commercial & Civic",
      category_am: "የንግድ እና የቢሮ ሕንፃ",
      location_en: "Debre Birhan (Sample)",
      location_am: "ደብረ ብርሃን (ናሙና)",
      status: "completed",
      summary_en:
        "Illustrative multi-story administrative building demonstrating integrated architectural, structural, and MEP consultancy coordination.",
      summary_am:
        "የአርክቴክቸር፣ መዋቅራዊ እና የምህንድስና ቅንጅትን የሚያሳይ ባለ ብዙ ፎቅ የቢሮ ሕንፃ ናሙና።",
      description_en:
        "Sample showcase illustrating multi-story office design with natural ventilation, structural frame optimization, and transparent project closeout documentation.",
      description_am:
        "የተፈጥሮ አየር ዝውውርን፣ መዋቅራዊ ጥንካሬን እና የተደራጀ የፕሮጀክት አፈጻጸምን የሚያሳይ ባለ ብዙ ፎቅ የቢሮ ሕንፃ ናሙና።",
      scope_en: [
        "Multi-story structural frame analysis",
        "Architectural facade & workspace design",
        "Quality assurance & inspection checklists",
      ],
      scope_am: [
        "ባለ ብዙ ፎቅ መዋቅራዊ ትንተና",
        "የሕንፃ ገጽታ እና የሥራ ቦታ ዲዛይን",
        "የጥራት ማረጋገጫ እና የፍተሻ ዝርዝር",
      ],
      related_service_slugs: ["architectural-design", "structural-engineering"],
      cover_image_url: "/images/project-admin-office.jpg",
      images: [
        {
          id: "img-prj-3-a",
          project_id: "prj-3",
          image_url: "/images/project-admin-office.jpg",
          caption_en: "Illustrative multi-story office complex",
          caption_am: "የናሙና የቢሮ ሕንፃ እይታ",
          sort_order: 1,
        },
      ],
      is_featured: true,
      is_demo: true,
      created_at: "2026-10-15T00:00:00.000Z",
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "prj-4",
      slug: "demo-regional-bridge-infrastructure",
      title_en: "Regional Bridge & Roadway Study (Demo Showcase)",
      title_am: "የክልል ድልድይ እና መንገድ ጥናት (የናሙና ማሳያ)",
      category_en: "Civil Infrastructure",
      category_am: "ሲቪል መሠረተ ልማት",
      location_en: "Amhara Region (Sample)",
      location_am: "አማራ ክልል (ናሙና)",
      status: "ongoing",
      summary_en:
        "Illustrative civil infrastructure showcase covering drainage design, reinforced concrete bridge abutments, and site monitoring.",
      summary_am:
        "የውሃ ማፋሰሻ ዲዛይን፣ የኮንክሪት ድልድይ መዋቅር እና የሳይት ክትትልን የሚያሳይ የሲቪል መሠረተ ልማት ናሙና።",
      description_en:
        "Illustrative engineering showcase highlighting civil infrastructure consultancy, structural load modeling, and field supervision workflows.",
      description_am:
        "የሲቪል መሠረተ ልማት ማማከር፣ መዋቅራዊ የጫና ስሌት እና የሳይት ቁጥጥር ሂደትን የሚያሳይ የናሙና ማሳያ።",
      scope_en: [
        "Civil feasibility & hydrological coordination",
        "Bridge structural detailing",
        "Construction materials verification",
      ],
      scope_am: [
        "የሲቪል አዋጭነት እና የውሃ ፍሰት ጥናት ቅንጅት",
        "የድልድይ መዋቅራዊ ዝርዝር ዲዛይን",
        "የግንባታ ግብዓቶች ጥራት ማረጋገጫ",
      ],
      related_service_slugs: ["engineering-consultancy", "structural-engineering", "construction-supervision"],
      cover_image_url: "/images/project-bridge-road.jpg",
      images: [
        {
          id: "img-prj-4-a",
          project_id: "prj-4",
          image_url: "/images/project-bridge-road.jpg",
          caption_en: "Illustrative civil bridge infrastructure",
          caption_am: "የናሙና የድልድይ መሠረተ ልማት",
          sort_order: 1,
        },
      ],
      is_featured: false,
      is_demo: true,
      created_at: "2026-10-20T00:00:00.000Z",
      updated_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  employees: [
    {
      id: "emp-1",
      full_name_en: "General Manager (Profile Pending)",
      full_name_am: "ዋና ሥራ አስኪያጅ (መረጃ በመጠባበቅ ላይ)",
      role_title_en: "Managing Director & Principal Consultant",
      role_title_am: "ዋና ዳይሬክተር እና መሪ አማካሪ",
      department: "leadership",
      bio_en:
        "Placeholder role profile. Official name, photograph, and verified engineering credentials will be published once confirmed via the Admin CMS.",
      bio_am:
        "የናሙና የሥራ ሚና መገለጫ። ኦፊሴላዊ ስም፣ ፎቶግራፍ እና የተረጋገጠ የትምህርትና የሥራ ማስረጃ በአስተዳደር ሲስተሙ ሲገባ ይታተማል።",
      photo_url: null,
      sort_order: 1,
      is_published: true,
      is_placeholder: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "emp-2",
      full_name_en: "Technical Director (Profile Pending)",
      full_name_am: "ቴክኒካል ዳይሬክተር (መረጃ በመጠባበቅ ላይ)",
      role_title_en: "Lead Structural & Civil Engineer",
      role_title_am: "መሪ መዋቅራዊ እና ሲቪል መሐንዲስ",
      department: "engineering",
      bio_en:
        "Placeholder role profile representing structural engineering leadership and technical review standards.",
      bio_am:
        "መዋቅራዊ ምህንድስናን እና ቴክኒካዊ ግምገማን የሚወክል የናሙና የሥራ ሚና።",
      photo_url: null,
      sort_order: 2,
      is_published: true,
      is_placeholder: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "emp-3",
      full_name_en: "Lead Architect (Profile Pending)",
      full_name_am: "መሪ አርክቴክት (መረጃ በመጠባበቅ ላይ)",
      role_title_en: "Head of Architectural Design",
      role_title_am: "የአርክቴክቸር ዲዛይን ክፍል ኃላፊ",
      department: "architecture",
      bio_en:
        "Placeholder role profile representing architectural design, spatial planning, and permit drawing coordination.",
      bio_am:
        "የአርክቴክቸር ዲዛይን፣ የቦታ እቅድ እና የግንባታ ፈቃድ ንድፍ ቅንጅትን የሚወክል የናሙና ሚና።",
      photo_url: null,
      sort_order: 3,
      is_published: true,
      is_placeholder: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "emp-4",
      full_name_en: "Supervision Lead (Profile Pending)",
      full_name_am: "የቁጥጥር መሪ (መረጃ በመጠባበቅ ላይ)",
      role_title_en: "Senior Construction Supervision Engineer",
      role_title_am: "ከፍተኛ የግንባታ ቁጥጥር መሐንዲስ",
      department: "technical",
      bio_en:
        "Placeholder role profile representing on-site quality control, testing verification, and project reporting.",
      bio_am:
        "የሳይት ጥራት ቁጥጥርን፣ የግብዓት ምርመራ ማረጋገጫን እና የፕሮጀክት ሪፖርትን የሚወክል የናሙና ሚና።",
      photo_url: null,
      sort_order: 4,
      is_published: true,
      is_placeholder: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  partners: [
    {
      id: "prt-1",
      name_en: "Public Institutions & Municipalities",
      name_am: "የመንግስት ተቋማት እና ማዘጋጃ ቤቶች",
      category_en: "Institutional Collaboration Slot",
      category_am: "የተቋማዊ ትብብር ቦታ",
      description_en:
        "Neutral placeholder slot for verified municipal and public sector engineering partners. Replace with confirmed partner logos and links via Admin CMS.",
      description_am:
        "ለተረጋገጡ የመንግስት እና የማዘጋጃ ቤት የምህንድስና አጋሮች የተዘጋጀ ገለልተኛ ቦታ።",
      logo_url: null,
      website_url: "",
      is_verified: false,
      sort_order: 1,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "prt-2",
      name_en: "Contracting & Construction Partners",
      name_am: "የግንባታ እና የሥራ ተቋራጭ አጋሮች",
      category_en: "Industry Collaboration Slot",
      category_am: "የኢንዱስትሪ ትብብር ቦታ",
      description_en:
        "Neutral placeholder slot for verified construction and contracting collaborators once official partnership agreements are published.",
      description_am:
        "ኦፊሴላዊ የትብብር ስምምነት ሲጸድቅ ለሚታተሙ የግንባታ አጋሮች የተዘጋጀ ገለልተኛ ቦታ።",
      logo_url: null,
      website_url: "",
      is_verified: false,
      sort_order: 2,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "prt-3",
      name_en: "Specialist Technical & Geotechnical Labs",
      name_am: "ልዩ የቴክኒክ እና የአፈር ምርመራ ላቦራቶሪዎች",
      category_en: "Technical Testing Slot",
      category_am: "የቴክኒክ ምርመራ ቦታ",
      description_en:
        "Neutral placeholder slot for accredited material testing and geotechnical partners.",
      description_am:
        "ዕውቅና ላላቸው የግብዓት እና የአፈር ምርመራ አጋሮች የተዘጋጀ ገለልተኛ ቦታ።",
      logo_url: null,
      website_url: "",
      is_verified: false,
      sort_order: 3,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "prt-4",
      name_en: "Private Developers & Investors",
      name_am: "የግል አልሚዎች እና ባለሀብቶች",
      category_en: "Development Partner Slot",
      category_am: "የልማት አጋር ቦታ",
      description_en:
        "Neutral placeholder slot for confirmed commercial and institutional client partnerships.",
      description_am:
        "ለተረጋገጡ የንግድ እና የተቋማዊ ደንበኛ አጋርነቶች የተዘጋጀ ገለልተኛ ቦታ።",
      logo_url: null,
      website_url: "",
      is_verified: false,
      sort_order: 4,
      is_published: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  news: [
    {
      id: "nws-1",
      slug: "kolash-digital-portal-launch",
      title_en: "Kolash Construction Group Launches Bilingual Corporate & CMS Portal",
      title_am: "ኮላሽ ኮንስትራክሽን ግሩፕ የሁለት ቋንቋ የድረ-ገጽ እና የአስተዳደር ፖርታል አስተዋወቀ",
      category_en: "Company Update",
      category_am: "የድርጅት መረጃ",
      excerpt_en:
        "Introducing our English and Amharic engineering consultancy portal built to provide transparent service information and direct inquiry support in Debre Birhan.",
      excerpt_am:
        "በደብረ ብርሃን ግልጽ የአገልግሎት መረጃ እና ቀጥተኛ የደንበኞች ግንኙነት ለመፍጠር የተዘጋጀው የእንግሊዝኛ እና የአማርኛ ድረ-ገጽ ይፋ ሆነ።",
      content_en:
        "Kolash Construction Group has established its bilingual digital platform supporting both English and Amharic visitors.\n\nThrough this portal, public and private sector clients can review our four core consultancy disciplines—Engineering Consultancy, Architectural Design, Structural Engineering, and Construction Supervision—and submit inquiries directly to our team.\n\nAll verified projects, partner records, staff profiles, and news announcements are managed dynamically through our secure administrative dashboard.",
      content_am:
        "ኮላሽ ኮንስትራክሽን ግሩፕ እንግሊዝኛ እና አማርኛ ቋንቋዎችን የሚደግፍ ዘመናዊ ዲጂታል ፖርታል አዘጋጅቷል።\n\nበዚህ ፖርታል አማካኝነት ደንበኞች አራቱን ዋና ዋና የምህንድስና አገልግሎቶቻችንን መመልከት እና በቀጥታ ጥያቄ ማቅረብ ይችላሉ።\n\nየተረጋገጡ ፕሮጀክቶች፣ አጋሮች፣ የቡድን መረጃዎች እና ዜናዎች በአስተዳደር ዳሽቦርዱ አማካኝነት በቀላሉ ይዘመናሉ።",
      cover_image_url: "/images/news-infrastructure.jpg",
      published_at: "2026-12-10",
      is_published: true,
      is_demo: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "nws-2",
      slug: "highland-climate-resilient-architecture",
      title_en: "Designing Durable Public Buildings for Debre Birhan's Highland Climate",
      title_am: "ለደብረ ብርሃን ደጋማ የአየር ንብረት ተስማሚ እና ዘላቂ የሕንፃ ዲዛይን መርሆዎች",
      category_en: "Engineering Insight",
      category_am: "የምህንድስና እይታ",
      excerpt_en:
        "Key architectural and structural considerations for thermal comfort, drainage durability, and long-term material performance in North Shewa.",
      excerpt_am:
        "በሰሜን ሸዋ ለሙቀት ምቾት፣ ለውሃ ማፋሰሻ ጥንካሬ እና ለግብዓቶች ዘላቂነት የሚደረጉ ዋና ዋና የአርክቴክቸር እና መዋቅራዊ ግምቶች።",
      content_en:
        "Highland environments present distinct engineering considerations, including wide diurnal temperature swings and intense seasonal rainfall.\n\nThoughtful orientation, passive solar gain for interior comfort, durable exterior envelope detailing, and properly sized stormwater drainage systems significantly improve building longevity while reducing lifecycle maintenance costs.",
      content_am:
        "ደጋማ አካባቢዎች የቀንና የሌሊት የሙቀት ልዩነትን እና ወቅታዊ ከባድ ዝናብን ጨምሮ ልዩ የምህንድስና ትኩረት ይፈልጋሉ።\n\nትክክለኛ የሕንፃ አቅጣጫ፣ የተፈጥሮ ብርሃን እና ሙቀት አጠቃቀም፣ ጠንካራ የውጭ ግድግዳ ጥበቃ እና በቂ የዝናብ ውሃ ማፋሰሻ ሥርዓት የሕንፃዎችን ዕድሜ ያራዝማሉ።",
      cover_image_url: "/images/debre-birhan-skyline.jpg",
      published_at: "2026-11-28",
      is_published: true,
      is_demo: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "nws-3",
      slug: "importance-of-independent-construction-supervision",
      title_en: "Why Independent Site Supervision Protects Structural Quality & Budgets",
      title_am: "ገለልተኛ የግንባታ ቁጥጥር መዋቅራዊ ጥራትን እና በጀትን እንዴት ይጠብቃል?",
      category_en: "Quality Assurance",
      category_am: "የጥራት ማረጋገጫ",
      excerpt_en:
        "How systematic inspection milestones, rebar verification, and concrete testing prevent costly rework on public and commercial sites.",
      excerpt_am:
        "ስርዓት ያለው የሳይት ፍተሻ፣ የብረት ዝርጋታ ማረጋገጫ እና የኮንክሪት ምርመራ ከፍተኛ የጥገና ወጪን እንዴት እንደሚከላከሉ።",
      content_en:
        "Independent construction supervision bridges the gap between design intent and site execution.\n\nBy verifying reinforcement placement before concrete pours, witnessing laboratory cube strength tests, and tracking interim progress transparently, project owners gain confidence that every stage meets engineering specifications.",
      content_am:
        "ገለልተኛ የግንባታ ቁጥጥር በዲዛይን እና በሳይት አፈጻጸም መካከል ያለውን ክፍተት ይሞላል።\n\nኮንክሪት ከመሞላቱ በፊት የብረት አቀማመጥን በማረጋገጥ፣ የላቦራቶሪ የጥንካሬ ምርመራዎችን በመከታተል እና የሥራ ሂደቱን በግልጽ በመመዝገብ የፕሮጀክት ባለቤቶች የጥራት መረጋገጫ ያገኛሉ።",
      cover_image_url: "/images/about-engineers.jpg",
      published_at: "2026-11-12",
      is_published: true,
      is_demo: true,
      updated_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  inquiries: [
    {
      id: "inq-sample-1",
      full_name: "Sample Inquiry (Demo Record)",
      email: "sample-inquiry@example.invalid",
      phone: "Not provided",
      subject: "Sample Architectural & Structural Consultation",
      service_slug: "engineering-consultancy",
      message:
        "This is a clearly labeled sample inquiry demonstrating the Admin CMS inquiry workflow. Real client submissions from /contact appear here.",
      status: "new",
      notes: "Sample demonstration record.",
      created_at: "2026-12-15T09:30:00.000Z",
      updated_at: "2026-12-15T09:30:00.000Z",
    },
  ],
  media: [
    {
      id: "med-1",
      file_name: "hero-building.jpg",
      url: "/images/hero-building.jpg",
      mime_type: "image/jpeg",
      size_bytes: 245000,
      alt_en: "Modern glass-and-concrete corporate building at dusk",
      alt_am: "ዘመናዊ የመስታወት እና የኮንክሪት ቢሮ ሕንፃ",
      category: "general",
      created_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "med-2",
      file_name: "about-engineers.jpg",
      url: "/images/about-engineers.jpg",
      mime_type: "image/jpeg",
      size_bytes: 210000,
      alt_en: "Civil engineers reviewing blueprints on a construction site",
      alt_am: "በግንባታ ሳይት ላይ ንድፍ የሚመለከቱ ሲቪል መሐንዲሶች",
      category: "services",
      created_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "med-3",
      file_name: "debre-birhan-skyline.jpg",
      url: "/images/debre-birhan-skyline.jpg",
      mime_type: "image/jpeg",
      size_bytes: 230000,
      alt_en: "Ethiopian highland cityscape in daylight",
      alt_am: "የኢትዮጵያ ደጋማ ከተማ እይታ",
      category: "general",
      created_at: "2026-12-17T00:00:00.000Z",
    },
    {
      id: "med-4",
      file_name: "project-educational.jpg",
      url: "/images/project-educational.jpg",
      mime_type: "image/jpeg",
      size_bytes: 198000,
      alt_en: "Illustrative educational campus building",
      alt_am: "የናሙና የትምህርት ተቋም ሕንፃ",
      category: "projects",
      created_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  users: [
    {
      id: "usr-admin-1",
      email: "admin@kolash-dev.local",
      full_name: "System Administrator (Dev Mode)",
      role: "super_admin",
      is_active: true,
      last_sign_in: "2026-12-17T00:00:00.000Z",
      created_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  activities: [
    {
      id: "act-1",
      actor_email: "admin@kolash-dev.local",
      action: "initialized",
      entity_type: "system",
      entity_label: "Kolash CMS Development Showcase Store",
      created_at: "2026-12-17T00:00:00.000Z",
    },
  ],
  translations: [
    {
      key: "brand.slogan",
      section: "Global",
      en: "Engineering Excellence. Built on Trust.",
      am: "የምህንድስና ብቃት። በእምነት የተገነባ።",
    },
    {
      key: "hero.cta_primary",
      section: "Homepage",
      en: "Explore Our Projects",
      am: "ፕሮጀክቶቻችንን ይመልከቱ",
    },
    {
      key: "hero.cta_secondary",
      section: "Homepage",
      en: "Our Services",
      am: "አገልግሎቶቻችን",
    },
    {
      key: "cta.banner_heading",
      section: "Global CTA",
      en: "Let's build something meaningful together.",
      am: "ትርጉም ያለው ግንባታ በጋራ እንገንባ።",
    },
  ],
};
