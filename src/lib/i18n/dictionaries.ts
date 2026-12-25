import type { CompanySettings, Locale } from "@/types/database";
import { pickLocalized } from "@/lib/i18n/utils";

export interface Dictionary {
  nav: {
    home: string;
    about: string;
    services: string;
    projects: string;
    team: string;
    partners: string;
    news: string;
    contact: string;
    getQuote: string;
    adminPortal: string;
    menu: string;
    close: string;
  };
  hero: {
    exploreProjects: string;
    ourServices: string;
    trustItems: {
      title: string;
      subtitle: string;
    }[];
  };
  home: {
    aboutEyebrow: string;
    learnMore: string;
    servicesEyebrow: string;
    servicesHeading: string;
    servicesSubheading: string;
    viewAllServices: string;
    projectsEyebrow: string;
    projectsHeading: string;
    projectsSubheading: string;
    viewAllProjects: string;
    teamEyebrow: string;
    teamHeading: string;
    teamDescription: string;
    meetOurTeam: string;
    partnersEyebrow: string;
    partnersHeading: string;
    partnersDescription: string;
    ourPartners: string;
    whyEyebrow: string;
    whyHeading: string;
    whyItems: {
      title: string;
      description: string;
    }[];
    newsEyebrow: string;
    newsHeading: string;
    viewAllNews: string;
    ctaHeading: string;
    ctaSubtitle: string;
    contactUs: string;
  };
  about: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    whoWeAreEyebrow: string;
    whoWeAreHeading: string;
    historyTitle: string;
    historyBody: string;
    visionTitle: string;
    visionBody: string;
    missionTitle: string;
    missionBody: string;
    valuesTitle: string;
    values: { title: string; description: string }[];
    approachEyebrow: string;
    approachHeading: string;
    approachSteps: { step: string; title: string; description: string }[];
    leadershipTitle: string;
    leadershipSubtitle: string;
  };
  services: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    sectionHeading: string;
    sectionIntro: string;
    readMore: string;
    scopeTitle: string;
    benefitsTitle: string;
    inquireService: string;
    backToServices: string;
  };
  projects: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    searchPlaceholder: string;
    filterAll: string;
    filterCompleted: string;
    filterOngoing: string;
    statusCompleted: string;
    statusOngoing: string;
    demoBadge: string;
    demoNotice: string;
    noResults: string;
    viewDetails: string;
    backToProjects: string;
    locationLabel: string;
    statusLabel: string;
    categoryLabel: string;
    scopeLabel: string;
    relatedServicesLabel: string;
    galleryLabel: string;
    discussProject: string;
  };
  team: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    leadershipHeading: string;
    technicalHeading: string;
    technicalIntro: string;
    placeholderNotice: string;
    departments: Record<string, string>;
  };
  partners: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    collaboratorsHeading: string;
    collaboratorsIntro: string;
    placeholderNotice: string;
    verifiedBadge: string;
    placeholderBadge: string;
    visitWebsite: string;
    opportunitiesHeading: string;
    opportunitiesBody: string;
    partnerWithUs: string;
  };
  news: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    latestHeading: string;
    allCategories: string;
    readArticle: string;
    backToNews: string;
    publishedOn: string;
    demoBadge: string;
    emptyState: string;
  };
  contact: {
    title: string;
    subtitle: string;
    breadcrumb: string;
    infoHeading: string;
    infoIntro: string;
    locationLabel: string;
    phoneLabel: string;
    emailLabel: string;
    hoursLabel: string;
    mapTitle: string;
    formHeading: string;
    nameLabel: string;
    namePlaceholder: string;
    emailFieldLabel: string;
    emailPlaceholder: string;
    phoneFieldLabel: string;
    phonePlaceholder: string;
    subjectLabel: string;
    subjectPlaceholder: string;
    serviceLabel: string;
    serviceDefault: string;
    messageLabel: string;
    messagePlaceholder: string;
    submitButton: string;
    submitting: string;
    successTitle: string;
    successMessage: string;
    errorMessage: string;
    pendingContactNotice: string;
  };
  footer: {
    quickLinks: string;
    company: string;
    contactInfo: string;
    followUs: string;
    rightsReserved: string;
    privacyPolicy: string;
    termsOfService: string;
  };
}

export const dictionaries: Record<Locale, Dictionary> = {
  en: {
    nav: {
      home: "Home",
      about: "About",
      services: "Services",
      projects: "Projects",
      team: "Team",
      partners: "Partners",
      news: "News",
      contact: "Contact",
      getQuote: "Get a Quote",
      adminPortal: "Admin CMS",
      menu: "Open menu",
      close: "Close menu",
    },
    hero: {
      exploreProjects: "Explore Our Projects",
      ourServices: "Our Services",
      trustItems: [
        { title: "Engineering Consultancy", subtitle: "Technical Advisory & Studies" },
        { title: "Architectural Design", subtitle: "Functional & Modern Spaces" },
        { title: "Structural Engineering", subtitle: "Safe & Resilient Systems" },
        { title: "Construction Supervision", subtitle: "Quality & Site Oversight" },
      ],
    },
    home: {
      aboutEyebrow: "01 / ABOUT KOLASH",
      learnMore: "Learn More",
      servicesEyebrow: "02 / OUR SERVICES",
      servicesHeading: "Expertise Across Engineering Disciplines.",
      servicesSubheading:
        "Integrated consultancy, design, structural analysis, and site supervision tailored to public and private sector projects.",
      viewAllServices: "View All Services",
      projectsEyebrow: "03 / FEATURED PROJECTS",
      projectsHeading: "Projects That Speak for Themselves.",
      projectsSubheading:
        "Illustrative portfolio showcase demonstrating our service scope. Verified Kolash project records are managed directly via our CMS.",
      viewAllProjects: "View All Projects",
      teamEyebrow: "04 / OUR TEAM",
      teamHeading: "Expertise Driven by People.",
      teamDescription:
        "Kolash Construction Group brings together engineering consultants, architects, structural specialists, and site supervisors committed to technical rigor.",
      meetOurTeam: "Meet Our Team",
      partnersEyebrow: "05 / PARTNERS",
      partnersHeading: "Stronger Through Collaboration.",
      partnersDescription:
        "We collaborate transparently with public institutions, private developers, and technical organizations. Verified partner listings are published as agreements are confirmed.",
      ourPartners: "Our Partners",
      whyEyebrow: "WHY KOLASH",
      whyHeading: "Built on Technical Integrity & Local Commitment",
      whyItems: [
        {
          title: "Professional Rigor",
          description: "Methodical engineering analysis aligned with Ethiopian building standards and international best practices.",
        },
        {
          title: "Quality Assurance",
          description: "Structured quality checks across design review, material verification, and on-site execution.",
        },
        {
          title: "Transparent Reporting",
          description: "Clear technical documentation, schedule tracking, and accountable client communication.",
        },
        {
          title: "Debre Birhan Focus",
          description: "Grounded understanding of regional climate, geology, and infrastructure needs in North Shewa and beyond.",
        },
      ],
      newsEyebrow: "06 / NEWS & UPDATES",
      newsHeading: "Latest Updates & Insights",
      viewAllNews: "View All News",
      ctaHeading: "Let's build something meaningful together.",
      ctaSubtitle:
        "Have an engineering consultancy, architectural design, or construction supervision inquiry? Connect with our team in Debre Birhan.",
      contactUs: "Contact Us",
    },
    about: {
      title: "About Us",
      subtitle: "Learn about Kolash Construction Group and our commitment to engineering excellence in Ethiopia.",
      breadcrumb: "Home / About Us",
      whoWeAreEyebrow: "WHO WE ARE",
      whoWeAreHeading: "Engineering Consultancy Based in Debre Birhan, Ethiopia",
      historyTitle: "Our Foundation & Focus",
      historyBody:
        "Kolash Construction Group is an engineering consultancy dedicated to providing dependable engineering advisory, architectural design, structural engineering, and construction supervision services. Our company information and verified project milestones are maintained transparently through our corporate portal as official records are published.",
      visionTitle: "Our Vision",
      visionBody:
        "To be a trusted engineering consultancy recognized across Ethiopia for technical clarity, sustainable design, and enduring structural quality.",
      missionTitle: "Our Mission",
      missionBody:
        "To deliver safe, practical, and cost-conscious engineering and architectural solutions backed by disciplined supervision and client trust.",
      valuesTitle: "Our Core Values",
      values: [
        {
          title: "Quality",
          description: "High technical standards across every drawing, calculation, and field inspection.",
        },
        {
          title: "Integrity",
          description: "Honest engineering advice, transparent reporting, and ethical project stewardship.",
        },
        {
          title: "Innovation",
          description: "Thoughtful adoption of modern design tools and sustainable building methods.",
        },
        {
          title: "Collaboration",
          description: "Working closely with clients, contractors, and public stakeholders for shared success.",
        },
      ],
      approachEyebrow: "OUR APPROACH",
      approachHeading: "How We Deliver Every Engagement",
      approachSteps: [
        {
          step: "01",
          title: "Assess & Plan",
          description: "Site evaluation, feasibility review, and alignment with client objectives and regulatory requirements.",
        },
        {
          step: "02",
          title: "Design & Engineer",
          description: "Coordinated architectural and structural modeling focused on safety, efficiency, and constructability.",
        },
        {
          step: "03",
          title: "Supervise & Verify",
          description: "Active site inspection, material testing coordination, and progress documentation.",
        },
        {
          step: "04",
          title: "Deliver & Handover",
          description: "Final technical review, as-built verification, and dependable closeout support.",
        },
      ],
      leadershipTitle: "Leadership & Technical Governance",
      leadershipSubtitle:
        "Our multidisciplinary consultancy is led by engineering and design professionals. Verified leadership profiles are published on our Team page.",
    },
    services: {
      title: "Our Services",
      subtitle: "Integrated engineering consultancy, architectural design, structural engineering, and construction supervision.",
      breadcrumb: "Home / Services",
      sectionHeading: "Comprehensive Engineering Solutions",
      sectionIntro:
        "Each discipline is structured to support public institutions, commercial developers, and private clients from initial concept through final site handover.",
      readMore: "Explore Service",
      scopeTitle: "Scope of Service",
      benefitsTitle: "Key Client Benefits",
      inquireService: "Request Consultation for This Service",
      backToServices: "All Services",
    },
    projects: {
      title: "Our Projects",
      subtitle: "Explore completed and ongoing engineering works and illustrative portfolio showcases.",
      breadcrumb: "Home / Projects",
      searchPlaceholder: "Search projects by title, category, or location...",
      filterAll: "All",
      filterCompleted: "Completed",
      filterOngoing: "Ongoing",
      statusCompleted: "Completed",
      statusOngoing: "Ongoing",
      demoBadge: "Demo Showcase",
      demoNotice:
        "Note: Entries labeled 'Demo Showcase' are illustrative sample layouts demonstrating our portfolio system. Verified Kolash project records can be published via the Admin CMS.",
      noResults: "No projects match your current search or filter.",
      viewDetails: "View Project Details",
      backToProjects: "Back to Projects",
      locationLabel: "Location",
      statusLabel: "Status",
      categoryLabel: "Category",
      scopeLabel: "Scope of Work",
      relatedServicesLabel: "Related Services",
      galleryLabel: "Project Gallery",
      discussProject: "Inquire About a Similar Project",
    },
    team: {
      title: "Our Team",
      subtitle: "Meet the engineering, architectural, and technical roles behind Kolash Construction Group.",
      breadcrumb: "Home / Team",
      leadershipHeading: "Leadership Roles",
      technicalHeading: "Engineers, Architects & Technical Staff",
      technicalIntro:
        "Our multidisciplinary structure unites civil engineers, architects, structural specialists, and site supervisors.",
      placeholderNotice:
        "Transparency Notice: Verified employee names, portraits, and credentials are published only after official confirmation. Sample role cards below indicate our organizational structure and can be updated from the Admin CMS.",
      departments: {
        all: "All Roles",
        leadership: "Leadership",
        engineering: "Engineering",
        architecture: "Architecture",
        technical: "Technical Supervision",
      },
    },
    partners: {
      title: "Our Partners",
      subtitle: "Building stronger engineering outcomes through verified institutional and industry collaboration.",
      breadcrumb: "Home / Partners",
      collaboratorsHeading: "Collaborators & Strategic Partners",
      collaboratorsIntro:
        "Kolash Construction Group values transparent partnerships with public authorities, contractors, academic institutions, and private developers.",
      placeholderNotice:
        "Transparency Notice: Only confirmed partner organizations are published as verified partners. Neutral placeholder slots remain until official partner approvals are entered in the Admin CMS.",
      verifiedBadge: "Verified Partner",
      placeholderBadge: "Partner Slot (Pending Verification)",
      visitWebsite: "Visit Website",
      opportunitiesHeading: "Collaboration Opportunities",
      opportunitiesBody:
        "We welcome joint ventures, technical consultancy partnerships, and institutional collaborations across Debre Birhan, North Shewa, and Ethiopia.",
      partnerWithUs: "Discuss a Partnership",
    },
    news: {
      title: "News & Updates",
      subtitle: "Company announcements, engineering updates, and insights from Kolash Construction Group.",
      breadcrumb: "Home / News & Updates",
      latestHeading: "Latest Articles & Announcements",
      allCategories: "All",
      readArticle: "Read Article",
      backToNews: "Back to News",
      publishedOn: "Published",
      demoBadge: "Sample Update",
      emptyState: "No news articles found in this category.",
    },
    contact: {
      title: "Contact Us",
      subtitle: "Get in touch with Kolash Construction Group in Debre Birhan, Ethiopia.",
      breadcrumb: "Home / Contact Us",
      infoHeading: "Contact Information",
      infoIntro:
        "Reach out to discuss engineering consultancy, architectural design, structural analysis, or construction supervision.",
      locationLabel: "Location",
      phoneLabel: "Telephone",
      emailLabel: "Email",
      hoursLabel: "Working Hours",
      mapTitle: "Debre Birhan, Ethiopia — Location Map",
      formHeading: "Send Us a Message",
      nameLabel: "Full Name",
      namePlaceholder: "Enter your full name",
      emailFieldLabel: "Email Address",
      emailPlaceholder: "you@example.com",
      phoneFieldLabel: "Telephone",
      phonePlaceholder: "+251 ...",
      subjectLabel: "Subject",
      subjectPlaceholder: "Project consultation or quote inquiry",
      serviceLabel: "Service of Interest",
      serviceDefault: "General Engineering Inquiry",
      messageLabel: "Message",
      messagePlaceholder: "Tell us briefly about your project location, scope, and timeline...",
      submitButton: "Send Message",
      submitting: "Sending Inquiry...",
      successTitle: "Inquiry Received",
      successMessage:
        "Thank you for contacting Kolash Construction Group. Your inquiry has been recorded for review by our team.",
      errorMessage: "Please check the required fields and try again.",
      pendingContactNotice:
        "Official telephone and email fields marked as pending verification can be updated immediately from Website Settings in the Admin Dashboard.",
    },
    footer: {
      quickLinks: "Quick Links",
      company: "Company",
      contactInfo: "Contact Info",
      followUs: "Follow Us",
      rightsReserved: "Kolash Construction Group. All rights reserved.",
      privacyPolicy: "Privacy Policy",
      termsOfService: "Terms of Service",
    },
  },
  am: {
    nav: {
      home: "መነሻ",
      about: "ስለ እኛ",
      services: "አገልግሎቶች",
      projects: "ፕሮጀክቶች",
      team: "ቡድናችን",
      partners: "አጋሮች",
      news: "ዜናዎች",
      contact: "ያግኙን",
      getQuote: "ዋጋ ይጠይቁ",
      adminPortal: "አስተዳደር",
      menu: "ዝርዝር ክፈት",
      close: "ዝርዝር ዝጋ",
    },
    hero: {
      exploreProjects: "ፕሮጀክቶቻችንን ይመልከቱ",
      ourServices: "አገልግሎቶቻችን",
      trustItems: [
        { title: "የምህንድስና ማማከር", subtitle: "ቴክኒካዊ ምክር እና ጥናት" },
        { title: "የአርክቴክቸር ዲዛይን", subtitle: "ዘመናዊ እና ውጤታማ ዲዛይን" },
        { title: "መዋቅራዊ ምህንድስና", subtitle: "አስተማማኝ እና ጠንካራ መዋቅር" },
        { title: "የግንባታ ቁጥጥር", subtitle: "የጥራት እና የሳይት ክትትል" },
      ],
    },
    home: {
      aboutEyebrow: "01 / ስለ ኮላሽ",
      learnMore: "ተጨማሪ ያንብቡ",
      servicesEyebrow: "02 / አገልግሎቶቻችን",
      servicesHeading: "በተለያዩ የምህንድስና ዘርፎች የተደገፈ ብቃት።",
      servicesSubheading:
        "ለመንግስት እና ለግል ፕሮጀክቶች የተቀናጀ የምህንድስና ማማከር፣ ዲዛይን፣ መዋቅራዊ ትንተና እና የግንባታ ቁጥጥር አገልግሎት እንሰጣለን።",
      viewAllServices: "ሁሉንም አገልግሎቶች ይመልከቱ",
      projectsEyebrow: "03 / ተመራጭ ፕሮጀክቶች",
      projectsHeading: "ብቃታችንን የሚያሳዩ ፕሮጀክቶች።",
      projectsSubheading:
        "የአገልግሎት ወሰናችንን የሚያሳዩ የናሙና ፕሮጀክቶች። የተረጋገጡ የኮላሽ ፕሮጀክቶች በቀጥታ በአስተዳደር ሲስተሙ ይተዳደራሉ።",
      viewAllProjects: "ሁሉንም ፕሮጀክቶች ይመልከቱ",
      teamEyebrow: "04 / ቡድናችን",
      teamHeading: "በባለሙያዎች የተገነባ ብቃት።",
      teamDescription:
        "ኮላሽ ኮንስትራክሽን ግሩፕ ለቴክኒካዊ ጥራት የተሰጡ መሐንዲሶችን፣ አርክቴክቶችን፣ መዋቅራዊ ባለሙያዎችን እና የግንባታ ተቆጣጣሪዎችን ያቀፈ ነው።",
      meetOurTeam: "ቡድናችንን ይተዋወቁ",
      partnersEyebrow: "05 / አጋሮች",
      partnersHeading: "በትብብር የሚጠነክር ስኬት።",
      partnersDescription:
        "ከመንግስት ተቋማት፣ ከግል አልሚዎች እና ከቴክኒክ ድርጅቶች ጋር በግልጽነት እንተባበራለን። የተረጋገጡ አጋሮች ስምምነት ሲጸድቅ ይታተማሉ።",
      ourPartners: "አጋሮቻችን",
      whyEyebrow: "ለምን ኮላሽ?",
      whyHeading: "በቴክኒካዊ ታማኝነት እና በአካባቢያዊ ቁርጠኝነት የተገነባ",
      whyItems: [
        {
          title: "ሙያዊ ጥራት",
          description: "ከኢትዮጵያ የግንባታ ደረጃዎች እና ከዓለም አቀፍ መመዘኛዎች ጋር የተጣጣመ የምህንድስና ትንተና።",
        },
        {
          title: "የጥራት ማረጋገጫ",
          description: "በዲዛይን ግምገማ፣ በግብዓት ማረጋገጫ እና በሳይት አፈጻጸም ላይ የተደራጀ የጥራት ቁጥጥር።",
        },
        {
          title: "ግልጽ ሪፖርት",
          description: "ግልጽ ቴክኒካዊ ሰነዶች፣ የጊዜ ሰሌዳ ክትትል እና ተጠያቂነት ያለው የደንበኛ ግንኙነት።",
        },
        {
          title: "የደብረ ብርሃን ትኩረት",
          description: "የሰሜን ሸዋን እና የአካባቢውን የአየር ንብረት፣ የአፈር ሁኔታ እና የመሠረተ ልማት ፍላጎት በጥልቀት መረዳት።",
        },
      ],
      newsEyebrow: "06 / ዜና እና መረጃ",
      newsHeading: "የቅርብ ጊዜ ዜናዎች እና መረጃዎች",
      viewAllNews: "ሁሉንም ዜናዎች ይመልከቱ",
      ctaHeading: "ትርጉም ያለው ግንባታ በጋራ እንገንባ።",
      ctaSubtitle:
        "የምህንድስና ማማከር፣ የአርክቴክቸር ዲዛይን ወይም የግንባታ ቁጥጥር ጥያቄ አለዎት? በደብረ ብርሃን የሚገኘውን ቡድናችንን ያግኙ።",
      contactUs: "ያግኙን",
    },
    about: {
      title: "ስለ እኛ",
      subtitle: "ስለ ኮላሽ ኮንስትራክሽን ግሩፕ እና በኢትዮጵያ ስለምናደርገው የምህንድስና አገልግሎት ይወቁ።",
      breadcrumb: "መነሻ / ስለ እኛ",
      whoWeAreEyebrow: "እኛ ማን ነን",
      whoWeAreHeading: "መቀመጫውን በደብረ ብርሃን፣ ኢትዮጵያ ያደረገ የምህንድስና ማማከር ድርጅት",
      historyTitle: "መሰረታችን እና ትኩረታችን",
      historyBody:
        "ኮላሽ ኮንስትራክሽን ግሩፕ አስተማማኝ የምህንድስና ማማከር፣ የአርክቴክቸር ዲዛይን፣ መዋቅራዊ ምህንድስና እና የግንባታ ቁጥጥር አገልግሎቶችን ለመስጠት የተቋቋመ ድርጅት ነው። የድርጅቱ ኦፊሴላዊ መረጃዎች እና የተረጋገጡ ስኬቶች በአስተዳደር ፖርታሉ በኩል በግልጽ ይዘመናሉ።",
      visionTitle: "ራዕያችን",
      visionBody:
        "በቴክኒካዊ ጥራት፣ በዘላቂ ዲዛይን እና በጠንካራ መዋቅራዊ አስተማማኝነት በመላው ኢትዮጵያ የሚታመን የምህንድስና ማማከር ተቋም መሆን።",
      missionTitle: "ተልዕኳችን",
        missionBody:
        "በጠንካራ ቁጥጥር እና በደንበኛ እምነት የተደገፈ ደህንነቱ የተጠበቀ፣ ተግባራዊ እና ወጪ ቆጣቢ የምህንድስና እና የአርክቴክቸር መፍትሄዎችን ማቅረብ።",
      valuesTitle: "መሰረታዊ እሴቶቻችን",
      values: [
        {
          title: "ጥራት",
          description: "በእያንዳንዱ ዲዛይን፣ ስሌት እና የሳይት ቁጥጥር ላይ ከፍተኛ ቴክኒካዊ ደረጃ መጠበቅ።",
        },
        {
          title: "ታማኝነት",
          description: "ሐቀኛ የምህንድስና ምክር፣ ግልጽ ሪፖርት እና ሥነ-ምግባራዊ የፕሮጀክት አመራር።",
        },
        {
          title: "ፈጠራ",
          description: "ዘመናዊ የዲዛይን ቴክኖሎጂዎችን እና ዘላቂ የግንባታ ዘዴዎችን በአግባቡ መጠቀም።",
        },
        {
          title: "ትብብር",
          description: "ለጋራ ስኬት ከደንበኞች፣ ከሥራ ተቋራጮች እና ከባለድርሻ አካላት ጋር በቅርበት መሥራት።",
        },
      ],
      approachEyebrow: "የአሠራር ዘዴያችን",
      approachHeading: "እያንዳንዱን ፕሮጀክት የምንመራበት ሂደት",
      approachSteps: [
        {
          step: "01",
          title: "ግምገማ እና እቅድ",
          description: "የቦታ ጥናት፣ የአዋጭነት ግምገማ እና ከደንበኛ ፍላጎትና ሕጋዊ መስፈርቶች ጋር ማጣጣም።",
        },
        {
          step: "02",
          title: "ዲዛይን እና ምህንድስና",
          description: "ለደህንነት፣ ለቅልጥፍና እና ለአፈጻጸም የተቀናጀ የአርክቴክቸር እና መዋቅራዊ ዲዛይን።",
        },
        {
          step: "03",
          title: "ቁጥጥር እና ማረጋገጫ",
          description: "ንቁ የሳይት ፍተሻ፣ የግብዓት ምርመራ ክትትል እና የሥራ ሂደት ሰነድ ማዘጋጀት።",
        },
        {
          step: "04",
          title: "ርክክብ እና ድጋፍ",
          description: "የመጨረሻ ቴክኒካዊ ግምገማ፣ የተገነባው ሰነድ ማረጋገጫ እና አስተማማኝ የርክክብ ድጋፍ።",
        },
      ],
      leadershipTitle: "አመራር እና ቴክኒካዊ አስተዳደር",
      leadershipSubtitle:
        "የድርጅታችን ዘርፈ-ብዙ የማማከር ሥራ በምህንድስና እና በዲዛይን ባለሙያዎች ይመራል። የተረጋገጡ የቡድን መረጃዎች በቡድናችን ገጽ ላይ ይቀርባሉ።",
    },
    services: {
      title: "አገልግሎቶቻችን",
      subtitle: "የተቀናጀ የምህንድስና ማማከር፣ የአርክቴክቸር ዲዛይን፣ መዋቅራዊ ምህንድስና እና የግንባታ ቁጥጥር።",
      breadcrumb: "መነሻ / አገልግሎቶች",
      sectionHeading: "ሁሉን አቀፍ የምህንድስና መፍትሄዎች",
      sectionIntro:
        "እያንዳንዱ አገልግሎት የመንግስት ተቋማትን፣ የንግድ አልሚዎችን እና የግል ደንበኞችን ከመነሻ ሀሳብ እስከ መጨረሻ ርክክብ ለመደገፍ የተዘጋጀ ነው።",
      readMore: "አገልግሎቱን ይመልከቱ",
      scopeTitle: "የአገልግሎት ወሰን",
      benefitsTitle: "ለደንበኞች የሚሰጡ ጥቅሞች",
      inquireService: "ለዚህ አገልግሎት የማማከር ጥያቄ ያቅርቡ",
      backToServices: "ሁሉም አገልግሎቶች",
    },
    projects: {
      title: "ፕሮጀክቶቻችን",
      subtitle: "የተጠናቀቁ፣ በሂደት ላይ ያሉ እና የናሙና የምህንድስና ፕሮጀክቶችን ይመልከቱ።",
      breadcrumb: "መነሻ / ፕሮጀክቶች",
      searchPlaceholder: "ፕሮጀክቶችን በርዕስ፣ በዘርፍ ወይም በቦታ ይፈልጉ...",
      filterAll: "ሁሉም",
      filterCompleted: "የተጠናቀቁ",
      filterOngoing: "በሂደት ላይ",
      statusCompleted: "የተጠናቀቀ",
      statusOngoing: "በሂደት ላይ",
      demoBadge: "የናሙና ማሳያ",
      demoNotice:
        "ማሳሰቢያ፡ 'የናሙና ማሳያ' ተብለው የተሰየሙት ፕሮጀክቶች የድርጅቱን የአገልግሎት አቀራረብ ለማሳየት የተዘጋጁ ናቸው። የተረጋገጡ ፕሮጀክቶች በአስተዳደር ሲስተሙ ይጨመራሉ።",
      noResults: "ከፍለጋዎ ወይም ከማጣሪያዎ ጋር የሚዛመድ ፕሮጀክት አልተገኘም።",
      viewDetails: "ዝርዝር ይመልከቱ",
      backToProjects: "ወደ ፕሮጀክቶች ይመለሱ",
      locationLabel: "ቦታ",
      statusLabel: "ሁኔታ",
      categoryLabel: "ዘርፍ",
      scopeLabel: "የሥራ ወሰን",
      relatedServicesLabel: "ተያያዥ አገልግሎቶች",
      galleryLabel: "የፕሮጀክት ፎቶዎች",
      discussProject: "ስለተመሳሳይ ፕሮጀክት ያማክሩ",
    },
    team: {
      title: "ቡድናችን",
      subtitle: "የኮላሽ ኮንስትራክሽን ግሩፕ የምህንድስና፣ የአርክቴክቸር እና የቴክኒክ የሥራ ሚናዎችን ይመልከቱ።",
      breadcrumb: "መነሻ / ቡድናችን",
      leadershipHeading: "የአመራር ሚናዎች",
      technicalHeading: "መሐንዲሶች፣ አርክቴክቶች እና ቴክኒካዊ ባለሙያዎች",
      technicalIntro:
        "የድርጅታችን ቡድን ሲቪል መሐንዲሶችን፣ አርክቴክቶችን፣ መዋቅራዊ ባለሙያዎችን እና የሳይት ተቆጣጣሪዎችን ያጣምራል።",
      placeholderNotice:
        "የግልጽነት ማሳሰቢያ፡ የተረጋገጡ የሰራተኞች ስሞች፣ ፎቶዎች እና የትምህርት ማስረጃዎች የሚታተሙት ኦፊሴላዊ ማረጋገጫ ሲሰጥ ብቻ ነው። ከዚህ በታች ያሉት የናሙና ካርዶች በአስተዳደር ሲስተሙ ሊዘመኑ ይችላሉ።",
      departments: {
        all: "ሁሉም ሚናዎች",
        leadership: "አመራር",
        engineering: "ምህንድስና",
        architecture: "አርክቴክቸር",
        technical: "የሳይት ቁጥጥር",
      },
    },
    partners: {
      title: "አጋሮቻችን",
      subtitle: "በተረጋገጠ ተቋማዊ እና የኢንዱስትሪ ትብብር የተሻለ የምህንድስና ውጤት እንገነባለን።",
      breadcrumb: "መነሻ / አጋሮች",
      collaboratorsHeading: "ተባባሪዎች እና ስትራቴጂካዊ አጋሮች",
      collaboratorsIntro:
        "ኮላሽ ኮንስትራክሽን ግሩፕ ከመንግስት አካላት፣ ከሥራ ተቋራጮች፣ ከትምህርት ተቋማት እና ከግል አልሚዎች ጋር ያለውን ግልጽ አጋርነት ያከብራል።",
      placeholderNotice:
        "የግልጽነት ማሳሰቢያ፡ የተረጋገጡ አጋር ድርጅቶች ብቻ እንደ ኦፊሴላዊ አጋር ይታተማሉ። ኦፊሴላዊ ማረጋገጫ እስኪገባ ድረስ ገለልተኛ የአጋር ቦታዎች ይታያሉ።",
      verifiedBadge: "የተረጋገጠ አጋር",
      placeholderBadge: "የአጋር ቦታ (ማረጋገጫ በመጠባበቅ ላይ)",
      visitWebsite: "ድረ-ገጽ ይጎብኙ",
      opportunitiesHeading: "የትብብር እድሎች",
      opportunitiesBody:
        "በደብረ ብርሃን፣ በሰሜን ሸዋ እና በመላው ኢትዮጵያ ለጋራ ፕሮጀክቶች፣ ለቴክኒክ ማማከር እና ለተቋማዊ ትብብር ክፍት ነን።",
      partnerWithUs: "ስለ አጋርነት ይወያዩ",
    },
    news: {
      title: "ዜና እና መረጃዎች",
      subtitle: "የኮላሽ ኮንስትራክሽን ግሩፕ ማስታወቂያዎች፣ የምህንድስና ዝመናዎች እና መጣጥፎች።",
      breadcrumb: "መነሻ / ዜና እና መረጃ",
      latestHeading: "የቅርብ ጊዜ ዜናዎች እና ማስታወቂያዎች",
      allCategories: "ሁሉም",
      readArticle: "መጣጥፉን ያንብቡ",
      backToNews: "ወደ ዜናዎች ይመለሱ",
      publishedOn: "የታተመበት ቀን",
      demoBadge: "የናሙና መረጃ",
      emptyState: "በዚህ ምድብ ውስጥ ምንም ዜና አልተገኘም።",
    },
    contact: {
      title: "ያግኙን",
      subtitle: "በደብረ ብርሃን፣ ኢትዮጵያ የሚገኘውን ኮላሽ ኮንስትራክሽን ግሩፕን ያግኙ።",
      breadcrumb: "መነሻ / ያግኙን",
      infoHeading: "የመገኛ መረጃ",
      infoIntro:
        "ስለ ምህንድስና ማማከር፣ አርክቴክቸር ዲዛይን፣ መዋቅራዊ ትንተና ወይም የግንባታ ቁጥጥር ለመነጋገር ያግኙን።",
      locationLabel: "አድራሻ",
      phoneLabel: "ስልክ",
      emailLabel: "ኢሜይል",
      hoursLabel: "የሥራ ሰዓት",
      mapTitle: "ደብረ ብርሃን፣ ኢትዮጵያ — የቦታ ካርታ",
      formHeading: "መልዕክት ይላኩልን",
      nameLabel: "ሙሉ ስም",
      namePlaceholder: "ሙሉ ስምዎን ያስገቡ",
      emailFieldLabel: "ኢሜይል",
      emailPlaceholder: "you@example.com",
      phoneFieldLabel: "ስልክ ቁጥር",
      phonePlaceholder: "+251 ...",
      subjectLabel: "ርዕሰ ጉዳይ",
      subjectPlaceholder: "የፕሮጀክት ማማከር ወይም የዋጋ ጥያቄ",
      serviceLabel: "የሚፈለገው አገልግሎት",
      serviceDefault: "አጠቃላይ የምህንድስና ጥያቄ",
      messageLabel: "መልዕክት",
      messagePlaceholder: "ስለ ፕሮጀክቱ ቦታ፣ ወሰን እና የጊዜ ሰሌዳ አጭር መረጃ ይጻፉ...",
      submitButton: "መልዕክት ላክ",
      submitting: "በመላክ ላይ...",
      successTitle: "መልዕክትዎ ደርሷል",
      successMessage:
        "ኮላሽ ኮንስትራክሽን ግሩፕን ስለአገኙ እናመሰግናለን። ጥያቄዎ በቡድናችን እንዲታይ ተመዝግቧል።",
      errorMessage: "እባክዎ አስፈላጊ መረጃዎችን ያረጋግጡና እንደገና ይሞክሩ።",
      pendingContactNotice:
        "ኦፊሴላዊ ስልክ እና ኢሜይል መረጃዎች በአስተዳደር ዳሽቦርዱ የድረ-ገጽ ቅንብሮች ክፍል ውስጥ በቀላሉ ሊዘመኑ ይችላሉ።",
    },
    footer: {
      quickLinks: "ፈጣን ማስፈንጠሪያዎች",
      company: "ድርጅቱ",
      contactInfo: "የመገኛ መረጃ",
      followUs: "ይከተሉን",
      rightsReserved: "ኮላሽ ኮንስትራክሽን ግሩፕ። መብቱ በህግ የተጠበቀ ነው።",
      privacyPolicy: "የግላዊነት ፖሊሲ",
      termsOfService: "የአገልግሎት ውል",
    },
  },
};

export function getDictionary(
  locale: Locale,
  settings?: Partial<CompanySettings>
): Dictionary {
  const base = dictionaries[locale] ?? dictionaries.en;
  if (!settings) return base;

  const companyName =
    pickLocalized(
      locale,
      settings.company_name_en || "",
      settings.company_name_am || ""
    ) || (locale === "am" ? "ኮላሽ ኮንስትራክሽን ግሩፕ" : "Kolash Construction Group");

  const brandTitle =
    pickLocalized(
      locale,
      settings.brand_title_en || "",
      settings.brand_title_am || ""
    ) || (locale === "am" ? "ኮላሽ" : "KOLASH");

  const location =
    pickLocalized(
      locale,
      settings.location_en || "",
      settings.location_am || ""
    ) || (locale === "am" ? "ደብረ ብርሃን፣ ኢትዮጵያ" : "Debre Birhan, Ethiopia");

  const cityName = location.split(/[,፣]/)[0]?.trim() || location;

  const vision = pickLocalized(
    locale,
    settings.vision_en || "",
    settings.vision_am || ""
  );
  const mission = pickLocalized(
    locale,
    settings.mission_en || "",
    settings.mission_am || ""
  );
  const ctaHeading = pickLocalized(
    locale,
    settings.cta_heading_en || "",
    settings.cta_heading_am || ""
  );
  const ctaSubtitle = pickLocalized(
    locale,
    settings.cta_subtitle_en || "",
    settings.cta_subtitle_am || ""
  );
  const ctaButton = pickLocalized(
    locale,
    settings.cta_button_en || "",
    settings.cta_button_am || ""
  );
  const footerRights =
    pickLocalized(
      locale,
      settings.footer_rights_en || "",
      settings.footer_rights_am || ""
    ) || (locale === "am" ? "መብቱ በህግ የተጠበቀ ነው።" : "All rights reserved.");

  if (locale === "am") {
    return {
      ...base,
      home: {
        ...base.home,
        aboutEyebrow: `01 / ስለ ${brandTitle}`,
        projectsSubheading: `የአገልግሎት ወሰናችንን የሚያሳዩ የናሙና ፕሮጀክቶች። የተረጋገጡ የ${brandTitle} ፕሮጀክቶች በቀጥታ በአስተዳደር ሲስተሙ ይተዳደራሉ።`,
        teamDescription: `${companyName} ለቴክኒካዊ ጥራት የተሰጡ መሐንዲሶችን፣ አርክቴክቶችን፣ መዋቅራዊ ባለሙያዎችን እና የግንባታ ተቆጣጣሪዎችን ያቀፈ ነው።`,
        whyEyebrow: `ለምን ${brandTitle}?`,
        whyItems: base.home.whyItems.map((item, idx) =>
          idx === 3 ? { ...item, title: `የ${cityName} ትኩረት` } : item
        ),
        ctaHeading: ctaHeading || base.home.ctaHeading,
        ctaSubtitle:
          ctaSubtitle ||
          `የምህንድስና ማማከር፣ የአርክቴክቸር ዲዛይን ወይም የግንባታ ቁጥጥር ጥያቄ አለዎት? በ${cityName} የሚገኘውን ቡድናችንን ያግኙ።`,
        contactUs: ctaButton || base.home.contactUs,
      },
      about: {
        ...base.about,
        subtitle: `ስለ ${companyName} እና በኢትዮጵያ ስለምናደርገው የምህንድስና አገልግሎት ይወቁ።`,
        whoWeAreHeading: `መቀመጫውን በ${location} ያደረገ የምህንድስና ማማከር ድርጅት`,
        historyBody: `${companyName} አስተማማኝ የምህንድስና ማማከር፣ የአርክቴክቸር ዲዛይን፣ መዋቅራዊ ምህንድስና እና የግንባታ ቁጥጥር አገልግሎቶችን ለመስጠት የተቋቋመ ድርጅት ነው። የድርጅቱ ኦፊሴላዊ መረጃዎች እና የተረጋገጡ ስኬቶች በአስተዳደር ፖርታሉ በኩል በግልጽ ይዘመናሉ።`,
        visionBody: vision || base.about.visionBody,
        missionBody: mission || base.about.missionBody,
      },
      team: {
        ...base.team,
        subtitle: `የ${companyName} የምህንድስና፣ የአርክቴክቸር እና የቴክኒክ የሥራ ሚናዎችን ይመልከቱ።`,
      },
      partners: {
        ...base.partners,
        collaboratorsIntro: `${companyName} ከመንግስት አካላት፣ ከሥራ ተቋራጮች፣ ከትምህርት ተቋማት እና ከግል አልሚዎች ጋር ያለውን ግልጽ አጋርነት ያከብራል።`,
        opportunitiesBody: `በ${cityName}፣ በሰሜን ሸዋ እና በመላው ኢትዮጵያ ለጋራ ፕሮጀክቶች፣ ለቴክኒክ ማማከር እና ለተቋማዊ ትብብር ክፍት ነን።`,
      },
      news: {
        ...base.news,
        subtitle: `የ${companyName} ማስታወቂያዎች፣ የምህንድስና ዝመናዎች እና መጣጥፎች።`,
      },
      contact: {
        ...base.contact,
        subtitle: `በ${location} የሚገኘውን ${companyName}ን ያግኙ።`,
        mapTitle: `${location} — የቦታ ካርታ`,
        successMessage: `${companyName}ን ስለአገኙ እናመሰግናለን። ጥያቄዎ በቡድናችን እንዲታይ ተመዝግቧል።`,
      },
      footer: {
        ...base.footer,
        rightsReserved: `${companyName}። ${footerRights}`,
      },
    };
  }

  return {
    ...base,
    home: {
      ...base.home,
      aboutEyebrow: `01 / ABOUT ${brandTitle.toUpperCase()}`,
      projectsSubheading: `Illustrative portfolio showcase demonstrating our service scope. Verified ${brandTitle} project records are managed directly via our CMS.`,
      teamDescription: `${companyName} brings together engineering consultants, architects, structural specialists, and site supervisors committed to technical rigor.`,
      whyEyebrow: `WHY ${brandTitle.toUpperCase()}`,
      whyItems: base.home.whyItems.map((item, idx) =>
        idx === 3 ? { ...item, title: `${cityName} Focus` } : item
      ),
      ctaHeading: ctaHeading || base.home.ctaHeading,
      ctaSubtitle:
        ctaSubtitle ||
        `Have an engineering consultancy, architectural design, or construction supervision inquiry? Connect with our team in ${cityName}.`,
      contactUs: ctaButton || base.home.contactUs,
    },
    about: {
      ...base.about,
      subtitle: `Learn about ${companyName} and our commitment to engineering excellence.`,
      whoWeAreHeading: `Engineering Consultancy Based in ${location}`,
      historyBody: `${companyName} is an engineering consultancy dedicated to providing dependable engineering advisory, architectural design, structural engineering, and construction supervision services. Our company information and verified project milestones are maintained transparently through our corporate portal as official records are published.`,
      visionBody: vision || base.about.visionBody,
      missionBody: mission || base.about.missionBody,
    },
    team: {
      ...base.team,
      subtitle: `Meet the engineering, architectural, and technical roles behind ${companyName}.`,
    },
    partners: {
      ...base.partners,
      collaboratorsIntro: `${companyName} values transparent partnerships with public authorities, contractors, academic institutions, and private developers.`,
      opportunitiesBody: `We welcome joint ventures, technical consultancy partnerships, and institutional collaborations across ${cityName} and beyond.`,
    },
    news: {
      ...base.news,
      subtitle: `Company announcements, engineering updates, and insights from ${companyName}.`,
    },
    contact: {
      ...base.contact,
      subtitle: `Get in touch with ${companyName} in ${location}.`,
      mapTitle: `${location} — Location Map`,
      successMessage: `Thank you for contacting ${companyName}. Your inquiry has been recorded for review by our team.`,
    },
    footer: {
      ...base.footer,
      rightsReserved: `${companyName}. ${footerRights}`,
    },
  };
}
