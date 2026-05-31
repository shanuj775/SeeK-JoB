/* ==========================================================================
   SeeK-JoB Core JavaScript Logic
   ========================================================================== */

// 1. DUAL-LANGUAGE TRANSLATION DICTIONARY
const TRANSLATIONS = {
    en: {
        // Sidebar & Navigation
        nav_dashboard: "Dashboard",
        nav_advisor: "AI Advisor",
        nav_skills: "Skill Gap Analyzer",
        nav_trends: "Market Trends",
        nav_jobs: "Job Matcher",
        nav_resume: "Resume Scorer",
        nav_database: "Database Logs",
        
        // Page Titles
        title_dashboard: "Career Intelligence Dashboard",
        title_advisor: "Seeker AI Career Advisor",
        title_skills: "Skill Gap & Competency Engine",
        title_trends: "Labor Market Analysis & Trends",
        title_jobs: "AI Job Fit Engine",
        title_resume: "Dynamic Resume Score & Optimizer",
        title_database: "SeeK-JoB Local Database Log Console",

        // Dashboard Metrics & Labels
        dash_welcome: "Welcome to SeeK-JoB",
        dash_intro: "Configure your target career path below. Our real-time analytics engine will map market demand, salary distributions, and current gaps dynamically.",
        dash_select_role: "Target Professional Role",
        dash_name_label: "Your Profile Name",
        dash_health_score: "Career Health Index",
        score_initializing: "CALCULATING",
        metric_market_demand: "Market Hiring Demand",
        metric_avg_salary: "Median Market Salary",
        metric_pending_gaps: "Skill Gaps Unresolved",
        dash_advisor_insights: "Advisor Executive Briefing",
        dash_current_focus: "Immediate Core Focus",
        dash_chat_btn: "Start Career Consultation",

        // Skill Gap Analyzer
        skills_my_skills: "Your Core Competencies",
        skills_my_skills_sub: "Check the skills you currently possess. Unchecked skills are flagged as market gaps, adjusting your profile scores dynamically.",
        skills_gap_radar: "Market Competency Gaps",
        skills_recommended_paths: "Curated Learning Pathways",

        // Labor Market Trends
        trends_salary_dist: "Salary Distribution Curve",
        trends_hiring_growth: "Hiring Demand Index Trends",
        trends_companies: "Market Drivers & Hiring Catalyst Leaders",
        th_company: "Company Name",
        th_openings: "Est. Postings",
        th_growth: "Annual Growth Rate",
        th_top_skill: "Most Requested Skill",

        // Job Matcher
        jobs_match_title: "Curated Job Matches",
        jobs_match_desc: "The matches below are parsed against your active competencies. Gaps are highlighted in red—resolve them to boost match rate and application odds!",
        th_job_role: "Role & Company",
        th_match: "Fit Score",
        th_missing: "Pending Gaps",
        th_salary: "Compensation Range",
        th_action: "Action",
        btn_apply: "Quick Apply",
        applied: "Applied ✅",

        // Resume Optimizer
        res_submit_title: "Optimize Professional Resume",
        res_submit_desc: "Paste your resume details or cover letters. Our engine scans for verbs, quantitative key results, and role-specific keywords.",
        res_btn_score: "Calculate Match Score",
        res_score_title: "Resume Audit Results",
        res_empty_msg: "Please paste your resume bullets and click the audit button above to check keyword strength and recommendations.",
        res_score_excellent: "Elite Resume",
        res_score_good: "Solid Profile",
        res_score_fair: "Moderate Profile",
        res_score_poor: "Needs Upgrades",
        res_tip_verbs: "Add strong action verbs (e.g. Led, Optimized, Built, Automated).",
        res_tip_quant: "Include quantifiable achievements and numbers (e.g. Optimized speed by 40%).",
        res_tip_keywords: "Incorporate primary industry skills matching your target career role.",
        res_check_ok: "Keyword density matches current industry trends.",
        res_check_excellent: "Quantifiable key results are well highlighted.",

        // Database Logs
        db_console_title: "Local Database Memory Logs",
        db_console_desc: "SeeK-JoB includes fully functioning offline states. Below is the real-time serialized JSON memory inside the database storage, rendering dynamically as your profile updates.",
        db_btn_reset: "Reset Core DB",
        db_btn_export: "Backup Schema (JSON)",

        // Chatbot Advisor Context
        adv_name: "Seeker AI Career Coach",
        adv_status: "Active | Context Synced",
        adv_clear: "Clear Session",
        adv_suggestions: "RECOMMENDED QUESTIONS:",
        chat_init_msg: "Hello {name}! I am your Career Intelligence Advisor. I see you want to become a **{role}**. How can I help you level up today? You can ask me about skill gaps, certifications, or salary expectations!",
        chat_q1: "What are my current skill gaps?",
        chat_q2: "How can I negotiate a higher salary?",
        chat_q3: "Which certifications should I prioritize?",
        chat_q4: "Review my job options"
    },
    hi: {
        // Sidebar & Navigation
        nav_dashboard: "डैशबोर्ड",
        nav_advisor: "एआई सलाहकार",
        nav_skills: "कौशल अंतराल",
        nav_trends: "बाजार रुझान",
        nav_jobs: "नौकरी मिलान",
        nav_resume: "बायोडाटा स्कोरर",
        nav_database: "डेटाबेस लॉग्स",
        
        // Page Titles
        title_dashboard: "करियर इंटेलिजेंस डैशबोर्ड",
        title_advisor: "सीकर एआई करियर सलाहकार",
        title_skills: "कौशल अंतराल एवं योग्यता विश्लेषक",
        title_trends: "श्रम बाजार विश्लेषण और रुझान",
        title_jobs: "एआई जॉब फिट इंजन",
        title_resume: "बायोडाटा स्कोरर और अनुकूलक",
        title_database: "सीक-जॉब लोकल डेटाबेस लॉग कंसोल",

        // Dashboard Metrics & Labels
        dash_welcome: "सीक-जॉब (SeeK-JoB) में आपका स्वागत है",
        dash_intro: "नीचे अपना लक्षित करियर पथ चुनें। हमारा रियल-टाइम एनालिटिक्स इंजन बाजार की मांग, वेतन वितरण और कौशल अंतरालों को गतिशील रूप से दिखाएगा।",
        dash_select_role: "लक्षित करियर भूमिका",
        dash_name_label: "आपका प्रोफाइल नाम",
        dash_health_score: "करियर स्वास्थ्य सूचकांक",
        score_initializing: "गणना जारी है",
        metric_market_demand: "बाजार भर्ती मांग",
        metric_avg_salary: "औसत बाजार वेतन",
        metric_pending_gaps: "बाकी बचे कौशल अंतराल",
        dash_advisor_insights: "सलाहकार संक्षिप्त रिपोर्ट",
        dash_current_focus: "तात्कालिक मुख्य फोकस",
        dash_chat_btn: "करियर परामर्श शुरू करें",

        // Skill Gap Analyzer
        skills_my_skills: "आपकी मुख्य योग्यताएं",
        skills_my_skills_sub: "उन कौशलों को चिह्नित करें जो आपके पास हैं। गैर-चिह्नित कौशल बाजार अंतराल माने जाएंगे, जिससे आपके स्कोर को गतिशील रूप से समायोजित किया जाएगा।",
        skills_gap_radar: "मार्केट कम्पीटेंसी अंतराल",
        skills_recommended_paths: "अनुशंसित शिक्षण मार्ग",

        // Labor Market Trends
        trends_salary_dist: "वेतन वितरण वक्र",
        trends_hiring_growth: "हायरिंग वेलोसिटी इंडेक्स रुझान",
        trends_companies: "बाजार चालक और प्रमुख नियोजक",
        th_company: "कंपनी का नाम",
        th_openings: "अनुमानित रिक्तियां",
        th_growth: "वार्षिक वृद्धि दर",
        th_top_skill: "सर्वाधिक मांग वाला कौशल",

        // Job Matcher
        jobs_match_title: "कस्टम नौकरी मिलान",
        jobs_match_desc: "नीचे दी गई नौकरियां आपकी सक्रिय योग्यताओं के आधार पर आंकी गई हैं। कमियों को लाल रंग में दर्शाया गया है—उन्हें पूरा करें ताकि आपका मैच स्कोर बढ़ सके!",
        th_job_role: "भूमिका और कंपनी",
        th_match: "फिट स्कोर",
        th_missing: "शेष अंतराल",
        th_salary: "अनुमानित वेतन सीमा",
        th_action: "कार्रवाई",
        btn_apply: "त्वरित आवेदन",
        applied: "आवेदन पूरा ✅",

        // Resume Optimizer
        res_submit_title: "पेशेवर बायोडाटा अनुकूलित करें",
        res_submit_desc: "अपने बायोडाटा या कार्य अनुभव को यहां पेस्ट करें। हमारा इंजन क्रियाओं, मात्रात्मक परिणामों और प्रासंगिक कीवर्ड की स्वचालित जांच करता है।",
        res_btn_score: "मैच स्कोर की गणना करें",
        res_score_title: "बायोडाटा ऑडिट परिणाम",
        res_empty_msg: "कीवर्ड शक्ति और व्यक्तिगत सिफारिशों की जांच करने के लिए कृपया अपना बायोडाटा पेस्ट करें और ऊपर ऑडिट बटन पर क्लिक करें।",
        res_score_excellent: "उत्कृष्ट बायोडाटा",
        res_score_good: "मजबूत प्रोफाइल",
        res_score_fair: "सामान्य प्रोफाइल",
        res_score_poor: "सुधार की आवश्यकता",
        res_tip_verbs: "मजबूत क्रिया शब्द जोड़ें (जैसे Led, Optimized, Built, Automated)।",
        res_tip_quant: "मात्रात्मक उपलब्धियां और संख्याएं शामिल करें (जैसे गति में 40% सुधार किया)।",
        res_tip_keywords: "अपने लक्षित करियर से मेल खाने वाले प्राथमिक उद्योग कौशल को शामिल करें।",
        res_check_ok: "कीवर्ड घनत्व वर्तमान बाजार के रुझानों से मेल खाता है।",
        res_check_excellent: "मात्रात्मक परिणामों को अच्छी तरह से दर्शाया गया है।",

        // Database Logs
        db_console_title: "लोकल डेटाबेस मेमोरी लॉग्स",
        db_console_desc: "सीक-जॉब में पूर्णतः कार्यशील ऑफलाइन डेटाबेस शामिल है। नीचे डेटाबेस स्टोरेज में रीयल-टाइम सीरियलाइज्ड JSON मेमोरी दिखाई गई है, जो आपके प्रोफाइल परिवर्तन के साथ लाइव अपडेट होती है।",
        db_btn_reset: "डेटाबेस साफ़ करें",
        db_btn_export: "स्कीमा निर्यात करें (JSON)",

        // Chatbot Advisor Context
        adv_name: "सीकर एआई करियर सलाहकार",
        adv_status: "सक्रिय | संदर्भ सिंक किया गया",
        adv_clear: "सत्र रीसेट करें",
        adv_suggestions: "अनुशंसित प्रश्न:",
        chat_init_msg: "नमस्ते {name}! मैं आपका करियर इंटेलिजेंस सलाहकार हूँ। मैं देख सकता हूँ कि आप एक **{role}** बनना चाहते हैं। आज आपके कौशल विकास में मैं किस प्रकार सहायता कर सकता हूँ? आप मुझसे कौशल अंतराल, प्रमाणपत्रों या वेतन अपेक्षाओं के बारे में पूछ सकते हैं!",
        chat_q1: "मेरे वर्तमान कौशल अंतराल क्या हैं?",
        chat_q2: "मैं अधिक वेतन के लिए बातचीत कैसे करूँ?",
        chat_q3: "मुझे किन प्रमाणपत्रों को प्राथमिकता देनी चाहिए?",
        chat_q4: "मेरे नौकरी विकल्पों की समीक्षा करें"
    }
};

// 2. DETAILED MOCK CAREER TRACK DATABASE
const CAREER_DATABASE = {
    "software-engineer": {
        title_en: "Software Engineer",
        title_hi: "सॉफ्टवेयर इंजीनियर",
        demand_en: "Critical (9.4/10)",
        demand_hi: "महत्वपूर्ण (9.4/10)",
        medianSalary: "₹14.5L",
        milestone_en: "Master Advanced System Design",
        milestone_hi: "उन्नत सिस्टम डिज़ाइन मास्टर करें",
        milestone_desc_en: "Acquire knowledge in distributed systems, load balancing, and microservices databases.",
        milestone_desc_hi: "वितरित सिस्टम, लोड बैलेंसिंग और माइक्रोसर्विसेज डेटाबेस में ज्ञान प्राप्त करें।",
        skills: [
            { id: "js", name: "JavaScript / ES6+", weight: 20 },
            { id: "react", name: "React / Next.js", weight: 25 },
            { id: "node", name: "Node.js & Express", weight: 20 },
            { id: "sql", name: "Relational DBs (SQL)", weight: 15 },
            { id: "docker", name: "Docker & Kubernetes", weight: 20 }
        ],
        salaryData: [600000, 950000, 1450000, 2200000, 3200000],
        salaryLabels: ["Entry (0-2y)", "Junior (2-4y)", "Mid-Senior (4-8y)", "Lead/Arch (8-12y)", "VP/Director (12y+)"],
        salaryLabelsHi: ["शुरुआती", "कनिष्ठ", "मध्य-वरिष्ठ", "प्रधान / वास्तुकार", "निदेशक"],
        hiringVelocity: [78, 81, 84, 88, 92, 95],
        companies: [
            { name: "TechMahindra Nexus", openings: "140+", growth: "+14%", topSkill: "Next.js" },
            { name: "Infosys CloudLabs", openings: "310+", growth: "+8%", topSkill: "Docker" },
            { name: "Jio Platforms", openings: "250+", growth: "+22%", topSkill: "Node.js" },
            { name: "HCL Digital", openings: "95+", growth: "+5%", topSkill: "SQL" }
        ],
        training: [
            { title_en: "Architecting Microservices on AWS", title_hi: "AWS पर माइक्रोसर्विसेज आर्किटेक्चर", provider: "Udemy", cost: "₹499", duration: "18 Hours" },
            { title_en: "Advanced Full-Stack Engineering Bootcamp", title_hi: "उन्नत फुल-स्टैक इंजीनियरिंग बूटकैंप", provider: "Coursera", cost: "Free / ₹2999 cert", duration: "6 Weeks" }
        ],
        jobs: [
            { id: "se-1", title: "Senior Full Stack Architect", company: "Jio Platforms", skills: ["js", "react", "node", "docker"], salary: "₹24L - ₹32L", match: 0 },
            { id: "se-2", title: "Backend Systems Dev", company: "TechMahindra Nexus", skills: ["js", "node", "sql"], salary: "₹12L - ₹16L", match: 0 },
            { id: "se-3", title: "Frontend Lead Designer", company: "Infosys CloudLabs", skills: ["js", "react"], salary: "₹10L - ₹15L", match: 0 },
            { id: "se-4", title: "Cloud Ops Engineer", company: "HCL Digital", skills: ["sql", "docker"], salary: "₹9L - ₹13L", match: 0 }
        ]
    },
    "data-scientist": {
        title_en: "AI Data Scientist",
        title_hi: "एआई डेटा साइंटिस्ट",
        demand_en: "Extreme (9.8/10)",
        demand_hi: "अत्यधिक (9.8/10)",
        medianSalary: "₹18.0L",
        milestone_en: "Implement Custom LLM Finetuning",
        milestone_hi: "कस्टम एलएलएम फाइन-ट्यूनिंग लागू करें",
        milestone_desc_en: "Train and evaluate models using HuggingFace, PyTorch, and customized LoRA matrices.",
        milestone_desc_hi: "हगिंगफेस, PyTorch और लोरा मैट्रिसेस का उपयोग करके मॉडल प्रशिक्षित करें।",
        skills: [
            { id: "python", name: "Python & Pandas", weight: 20 },
            { id: "ml", name: "Machine Learning (Scikit)", weight: 25 },
            { id: "pytorch", name: "Deep Learning (PyTorch)", weight: 20 },
            { id: "bigdata", name: "Big Data (Spark/SQL)", weight: 15 },
            { id: "llm", name: "Generative AI & LLMs", weight: 20 }
        ],
        salaryData: [750000, 1200000, 1800000, 2800000, 4200000],
        salaryLabels: ["Entry (0-2y)", "Junior (2-4y)", "Mid-Senior (4-8y)", "Lead/Arch (8-12y)", "VP/Director (12y+)"],
        salaryLabelsHi: ["शुरुआती", "कनिष्ठ", "मध्य-वरिष्ठ", "प्रधान / वास्तुकार", "निदेशक"],
        hiringVelocity: [65, 70, 78, 85, 93, 98],
        companies: [
            { name: "TCS AI Labs", openings: "190+", growth: "+31%", topSkill: "PyTorch" },
            { name: "Wipro GenAI Solutions", openings: "120+", growth: "+45%", topSkill: "LLMs" },
            { name: "Airtel X-Labs", openings: "80+", growth: "+18%", topSkill: "Python" },
            { name: "Microsoft India Research", openings: "40+", growth: "+12%", topSkill: "ML" }
        ],
        training: [
            { title_en: "Deep Learning Specialization", title_hi: "डीप लर्निंग स्पेशलाइजेशन", provider: "DeepLearning.AI", cost: "₹3500/mo", duration: "3 Months" },
            { title_en: "Generative AI Foundations", title_hi: "जेनरेटिव एआई फाउंडेशन", provider: "Google Cloud", cost: "Free", duration: "12 Hours" }
        ],
        jobs: [
            { id: "ds-1", title: "Generative AI Engineer", company: "Wipro GenAI Solutions", skills: ["python", "pytorch", "llm"], salary: "₹28L - ₹38L", match: 0 },
            { id: "ds-2", title: "Machine Learning Analyst", company: "TCS AI Labs", skills: ["python", "ml", "bigdata"], salary: "₹14L - ₹20L", match: 0 },
            { id: "ds-3", title: "Core Data Scientist", company: "Airtel X-Labs", skills: ["python", "ml", "pytorch"], salary: "₹16L - ₹24L", match: 0 },
            { id: "ds-4", title: "Big Data & AI Architect", company: "Microsoft India Research", skills: ["pytorch", "bigdata", "llm"], salary: "₹35L - ₹50L", match: 0 }
        ]
    },
    "product-manager": {
        title_en: "Product Lead",
        title_hi: "उत्पाद प्रबंधक",
        demand_en: "High (8.7/10)",
        demand_hi: "उच्च (8.7/10)",
        medianSalary: "₹19.5L",
        milestone_en: "Launch Data-Driven Growth Experiments",
        milestone_hi: "डेटा-संचालित विकास प्रयोग शुरू करें",
        milestone_desc_en: "Implement A/B testing methodologies and customer segmentation strategies to drive 2x retention.",
        milestone_desc_hi: "रिटेंशन बढ़ाने के लिए ए/बी परीक्षण और ग्राहक विभाजन रणनीतियों को लागू करें।",
        skills: [
            { id: "roadmap", name: "Roadmapping & Strategy", weight: 20 },
            { id: "agile", name: "Agile Development & Scrum", weight: 20 },
            { id: "ux_pm", name: "UX Fundamentals for PMs", weight: 20 },
            { id: "analytics", name: "Analytics & SQL Metrics", weight: 20 },
            { id: "growth", name: "Product Growth & A/B Tests", weight: 20 }
        ],
        salaryData: [900000, 1400000, 1950000, 3000000, 4800000],
        salaryLabels: ["Entry (0-2y)", "Junior (2-4y)", "Mid-Senior (4-8y)", "Lead/Arch (8-12y)", "VP/Director (12y+)"],
        salaryLabelsHi: ["शुरुआती", "कनिष्ठ", "मध्य-वरिष्ठ", "प्रधान / वास्तुकार", "निदेशक"],
        hiringVelocity: [70, 72, 75, 78, 83, 87],
        companies: [
            { name: "Flipkart Tech", openings: "65+", growth: "+12%", topSkill: "Analytics" },
            { name: "Paytm Innovations", openings: "45+", growth: "+6%", topSkill: "Agile" },
            { name: "MakeMyTrip Labs", openings: "30+", growth: "+15%", topSkill: "Roadmapping" },
            { name: "Razorpay Product", openings: "50+", growth: "+20%", topSkill: "Growth" }
        ],
        training: [
            { title_en: "Brand Product Management Certification", title_hi: "उत्पाद प्रबंधन प्रमाणन", provider: "ProductSchool", cost: "₹38000", duration: "8 Weeks" },
            { title_en: "Metrics & Data for Product Managers", title_hi: "उत्पाद प्रबंधकों के लिए डेटा और मेट्रिक्स", provider: "Reforge", cost: "₹18000/yr", duration: "4 Weeks" }
        ],
        jobs: [
            { id: "pm-1", title: "Principal Product Manager - Growth", company: "Razorpay Product", skills: ["roadmap", "analytics", "growth"], salary: "₹28L - ₹40L", match: 0 },
            { id: "pm-2", title: "Senior Agile Product Owner", company: "Paytm Innovations", skills: ["agile", "ux_pm", "analytics"], salary: "₹16L - ₹22L", match: 0 },
            { id: "pm-3", title: "Product Manager (0 to 1)", company: "Flipkart Tech", skills: ["roadmap", "agile", "ux_pm"], salary: "₹15L - ₹20L", match: 0 },
            { id: "pm-4", title: "Lead Growth Consultant", company: "MakeMyTrip Labs", skills: ["roadmap", "analytics", "growth"], salary: "₹22L - ₹30L", match: 0 }
        ]
    },
    "ux-designer": {
        title_en: "UX/UI Designer",
        title_hi: "यूएक्स डिजाइनर",
        demand_en: "Steady (8.2/10)",
        demand_hi: "स्थिर (8.2/10)",
        medianSalary: "₹11.0L",
        milestone_en: "Create a Design System from Scratch",
        milestone_hi: "स्क्रैच से डिज़ाइन सिस्टम बनाएं",
        milestone_desc_en: "Construct consistent variables, component structures, dynamic responsiveness, and interactive variants.",
        milestone_desc_hi: "संगत चर, घटक संरचनाएं और उत्तरदायी इंटरैक्टिव वेरिएंट का निर्माण करें।",
        skills: [
            { id: "figma", name: "Figma Master Advanced", weight: 25 },
            { id: "research", name: "User Research & Persona", weight: 20 },
            { id: "wireframe", name: "Wireframing & Prototyping", weight: 20 },
            { id: "designsys", name: "Design Systems & Token", weight: 20 },
            { id: "usability", name: "Usability Testing & Logs", weight: 15 }
        ],
        salaryData: [500000, 800000, 1100000, 1600000, 2400000],
        salaryLabels: ["Entry (0-2y)", "Junior (2-4y)", "Mid-Senior (4-8y)", "Lead/Arch (8-12y)", "VP/Director (12y+)"],
        salaryLabelsHi: ["शुरुआती", "कनिष्ठ", "मध्य-वरिष्ठ", "प्रधान / वास्तुकार", "निदेशक"],
        hiringVelocity: [74, 76, 75, 78, 80, 82],
        companies: [
            { name: "Myntra Studio", openings: "80+", growth: "+16%", topSkill: "Figma" },
            { name: "Zomato Experience", openings: "55+", growth: "+24%", topSkill: "Research" },
            { name: "Cognizant Interactive", openings: "110+", growth: "+7%", topSkill: "Design Systems" },
            { name: "LTIMindtree Studio", openings: "60+", growth: "+10%", topSkill: "Wireframing" }
        ],
        training: [
            { title_en: "Google UX Design Professional Certificate", title_hi: "गूगल यूएक्स डिज़ाइन प्रमाणन", provider: "Coursera", cost: "Free / ₹1200 mo", duration: "4 Months" },
            { title_en: "Complete Figma Design System Course", title_hi: "फिगमा डिज़ाइन सिस्टम संपूर्ण कोर्स", provider: "Interaction Design Fdn", cost: "₹7500", duration: "3 Weeks" }
        ],
        jobs: [
            { id: "ux-1", title: "Lead UX Design Architect", company: "Zomato Experience", skills: ["figma", "research", "designsys"], salary: "₹18L - ₹26L", match: 0 },
            { id: "ux-2", title: "Senior Figma Designer", company: "Myntra Studio", skills: ["figma", "wireframe", "designsys"], salary: "₹12L - ₹18L", match: 0 },
            { id: "ux-3", title: "User Researcher & Analyst", company: "Cognizant Interactive", skills: ["research", "usability"], salary: "₹8L - ₹12L", match: 0 },
            { id: "ux-4", title: "Product UI/UX Engineer", company: "LTIMindtree Studio", skills: ["figma", "wireframe", "usability"], salary: "₹9L - ₹14L", match: 0 }
        ]
    }
};

// 3. GLOBAL APPLICATION PERSISTED STATE
let dbState = {
    userName: "Shanu Kumar",
    targetRole: "software-engineer",
    acquiredSkills: ["js", "react"], // Defaults
    chatHistory: [],
    resumeText: "",
    resumeScore: 0,
    resumeCritique: [],
    appliedJobs: [],
    activeTheme: "cyber-dark",
    activeLanguage: "en"
};

// Global references for charts
let salaryChartInstance = null;
let hiringChartInstance = null;

// Initialize App on DOM Load
document.addEventListener("DOMContentLoaded", () => {
    loadDatabase();
    bindEvents();
    renderAll();
    
    // Auto-scroll chat to bottom
    const chatConv = document.getElementById("chat-conversation");
    if(chatConv) chatConv.scrollTop = chatConv.scrollHeight;
});

// Load DB State from LocalStorage
function loadDatabase() {
    const localData = localStorage.getItem("seek_job_db");
    if (localData) {
        try {
            dbState = JSON.parse(localData);
        } catch (e) {
            console.error("Failed to parse database state.", e);
        }
    } else {
        // Initial setup for chat history welcome message
        resetChatHistoryToDefault();
    }
    
    // Sync UI controllers to state
    document.body.className = `theme-${dbState.activeTheme} lang-${dbState.activeLanguage}`;
    document.getElementById("input-user-name").value = dbState.userName;
    document.getElementById("select-career").value = dbState.targetRole;
    document.getElementById("resume-text-input").value = dbState.resumeText;
    setTheme(dbState.activeTheme);
}

// Save DB State to LocalStorage
function saveDatabase() {
    localStorage.setItem("seek_job_db", JSON.stringify(dbState));
    renderDBConsole(); // Instantly update database logs screen
}

// Wipe Database State
function resetDatabaseState() {
    localStorage.removeItem("seek_job_db");
    dbState = {
        userName: "Shanu Kumar",
        targetRole: "software-engineer",
        acquiredSkills: ["js", "react"],
        chatHistory: [],
        resumeText: "",
        resumeScore: 0,
        resumeCritique: [],
        appliedJobs: [],
        activeTheme: "cyber-dark",
        activeLanguage: "en"
    };
    resetChatHistoryToDefault();
    saveDatabase();
    
    // Reload fields
    document.getElementById("input-user-name").value = dbState.userName;
    document.getElementById("select-career").value = dbState.targetRole;
    document.getElementById("resume-text-input").value = dbState.resumeText;
    
    // Hide resume analysis outcomes
    document.getElementById("resume-critique-results").style.display = "none";
    document.getElementById("resume-critique-empty").style.display = "block";
    
    setTheme(dbState.activeTheme);
    setLanguage(dbState.activeLanguage);
    renderAll();
    
    alert(dbState.activeLanguage === 'en' ? "Database has been completely reset!" : "डेटाबेस पूरी तरह से रीसेट हो गया है!");
}

// Reset Chat History to default greeting
function resetChatHistoryToDefault() {
    const roleTitleObj = CAREER_DATABASE[dbState.targetRole];
    const roleTitle = dbState.activeLanguage === 'en' ? roleTitleObj.title_en : roleTitleObj.title_hi;
    let initialGreeting = TRANSLATIONS[dbState.activeLanguage].chat_init_msg
        .replace("{name}", dbState.userName)
        .replace("{role}", roleTitle);
    
    dbState.chatHistory = [
        { sender: "bot", text: initialGreeting, time: new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'}) }
    ];
}

// Backup local database schema to file
function exportDatabaseState() {
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(dbState, null, 4));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", `seek_job_db_export_${dbState.userName.replace(/\s+/g, '_')}.json`);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();
}

// Theme Setting Manager
function setTheme(theme) {
    dbState.activeTheme = theme;
    document.body.className = document.body.className.replace(/theme-[a-z\-]+/g, `theme-${theme}`);
    
    // Handle theme switcher highlight
    document.querySelectorAll(".theme-pill").forEach(p => p.classList.remove("active"));
    if (theme === 'cyber-dark') document.getElementById("theme-cyber").classList.add("active");
    if (theme === 'oled-black') document.getElementById("theme-oled").classList.add("active");
    if (theme === 'black-white') document.getElementById("theme-bw").classList.add("active");
    if (theme === 'arctic-light') document.getElementById("theme-arctic").classList.add("active");
    
    saveDatabase();
    
    // Redraw charts using new theme color contexts
    renderCharts();
}

// Language Setting Manager
function setLanguage(lang) {
    dbState.activeLanguage = lang;
    document.body.className = document.body.className.replace(/lang-[a-z]+/g, `lang-${lang}`);
    
    document.querySelectorAll(".lang-btn").forEach(b => b.classList.remove("active"));
    document.getElementById(`lang-${lang}`).classList.add("active");
    
    saveDatabase();
    
    // Re-translate all UI components
    updateUILanguage();
    renderAll();
}

// Multi-language DOM updating engine
function updateUILanguage() {
    const dict = TRANSLATIONS[dbState.activeLanguage];
    document.querySelectorAll("[data-i18n]").forEach(element => {
        const key = element.getAttribute("data-i18n");
        if (dict[key]) {
            element.innerHTML = dict[key];
        }
    });
    
    // Handle document title
    const activeSection = document.querySelector(".nav-item.active").getAttribute("data-section");
    document.getElementById("page-title").innerText = dict[`title_${activeSection}`];
}

// Handle sidebar section tab switching
function bindEvents() {
    document.querySelectorAll(".nav-item").forEach(button => {
        button.addEventListener("click", () => {
            const section = button.getAttribute("data-section");
            switchSection(section);
        });
    });
}

function switchSection(sectionId) {
    document.querySelectorAll(".nav-item").forEach(nav => nav.classList.remove("active"));
    document.querySelector(`[data-section="${sectionId}"]`).classList.add("active");
    
    document.querySelectorAll(".content-section").forEach(sec => sec.classList.remove("active"));
    document.getElementById(`section-${sectionId}`).classList.add("active");
    
    // Update Page Header Title
    const dict = TRANSLATIONS[dbState.activeLanguage];
    document.getElementById("page-title").innerText = dict[`title_${sectionId}`];
    
    if (sectionId === 'trends') {
        // Yield to render chart contexts properly
        setTimeout(renderCharts, 50);
    }
}

// Update settings from inputs
function updateProfileName(name) {
    dbState.userName = name ? name : "Seeker";
    const nameDisp = document.getElementById("user-name-display");
    if (nameDisp) nameDisp.innerText = dbState.userName;
    
    // Set initials in avatar
    const initials = dbState.userName.split(" ").map(n => n[0]).join("").slice(0,2).toUpperCase();
    const avatarDisp = document.getElementById("user-avatar");
    if (avatarDisp) avatarDisp.innerText = initials ? initials : "SK";
    
    saveDatabase();
}

// Target career change handler
function changeTargetRole(roleId) {
    dbState.targetRole = roleId;
    
    // Update mini-role text under avatar
    const roleTitleObj = CAREER_DATABASE[roleId];
    const roleTitle = dbState.activeLanguage === 'en' ? roleTitleObj.title_en : roleTitleObj.title_hi;
    const roleDisp = document.getElementById("user-role-display");
    if (roleDisp) roleDisp.innerText = roleTitle;
    
    // Select default skills for new role automatically to represent starting path
    const targetSkills = roleTitleObj.skills;
    dbState.acquiredSkills = [targetSkills[0].id, targetSkills[1].id]; // Auto-unlock first 2
    
    // Reset chatbot introduction based on new role context
    resetChatHistoryToDefault();
    
    saveDatabase();
    renderAll();
}

// 4. RENDERING & DATA COMPILATION ENGINE
function renderAll() {
    updateUILanguage();
    
    const roleData = CAREER_DATABASE[dbState.targetRole];
    const isEn = dbState.activeLanguage === 'en';
    
    // A. CALCULATE CAREER INDEX SCORE
    // Index combines: 
    // 1. Acquired target skills ratio (60%)
    // 2. Resume matching score (40%)
    const maxSkillsWeight = roleData.skills.reduce((acc, s) => acc + s.weight, 0);
    const acquiredSkillsWeight = roleData.skills
        .filter(s => dbState.acquiredSkills.includes(s.id))
        .reduce((acc, s) => acc + s.weight, 0);
    
    const skillsScore = maxSkillsWeight > 0 ? (acquiredSkillsWeight / maxSkillsWeight) * 100 : 0;
    const resumeScore = dbState.resumeScore;
    
    const totalHealthIndex = Math.round((skillsScore * 0.6) + (resumeScore * 0.4));
    
    // Update Score display
    document.getElementById("dashboard-score-val").innerText = `${totalHealthIndex}%`;
    
    // Adjust radial gauge offset
    const strokeDashOffsetVal = 440 - (440 * totalHealthIndex) / 100;
    document.getElementById("score-gauge-fill").style.strokeDashoffset = strokeDashOffsetVal;
    
    // Visual text badge
    let ratingStr = "";
    if (totalHealthIndex >= 85) ratingStr = isEn ? "EXCELLENT" : "उत्कृष्ट";
    else if (totalHealthIndex >= 60) ratingStr = isEn ? "COMPETITIVE" : "प्रतिस्पर्धी";
    else if (totalHealthIndex >= 30) ratingStr = isEn ? "NEEDS UPGRADES" : "सुधार योग्य";
    else ratingStr = isEn ? "CRITICAL GAP" : "गंभीर कमी";
    document.getElementById("dashboard-score-rating").innerText = ratingStr;
    
    // B. METRIC BLOCKS
    document.getElementById("metric-demand").innerText = isEn ? roleData.demand_en : roleData.demand_hi;
    document.getElementById("metric-salary").innerText = roleData.medianSalary;
    
    const gapCount = roleData.skills.length - dbState.acquiredSkills.length;
    document.getElementById("metric-gaps").innerText = isEn ? `${gapCount} Gaps` : `${gapCount} अंतराल`;
    
    // C. BRIEFING EXECUTIVE ADVICE
    let briefingText = "";
    if (isEn) {
        briefingText = `Your Career Index stands at **${totalHealthIndex}%**. You possess **${dbState.acquiredSkills.length} out of ${roleData.skills.length}** essential competencies required by recruiters in the **${roleData.title_en}** space. ` +
            `Our labor market crawlers indicate hiring velocity for this track is currently **${roleData.demand_en}**. `;
        
        if (gapCount > 0) {
            const nextSkill = roleData.skills.find(s => !dbState.acquiredSkills.includes(s.id));
            briefingText += `To maximize negotiation odds, prioritize acquiring **${nextSkill.name}** and complete an automated audit in our Resume Optimizer module to highlight your skills.`;
        } else {
            briefingText += `Outstanding profile! You have achieved 100% skill mastery. Leverage our Job Matcher engine to explore premium openings.`;
        }
    } else {
        briefingText = `आपका करियर सूचकांक **${totalHealthIndex}%** है। आपके पास **${roleData.title_hi}** क्षेत्र में नियोक्ताओं द्वारा आवश्यक **${roleData.skills.length} में से ${dbState.acquiredSkills.length}** कौशल मौजूद हैं। ` +
            `बाजार डेटा के अनुसार, इस करियर के लिए भर्ती दर **${roleData.demand_hi}** है। `;
        
        if (gapCount > 0) {
            const nextSkill = roleData.skills.find(s => !dbState.acquiredSkills.includes(s.id));
            briefingText += `वेतन बातचीत को बढ़ाने के लिए, **${nextSkill.name}** कौशल अर्जित करने को प्राथमिकता दें और अपने बायोडाटा स्कोर को बढ़ाने के लिए रिज़्यूमे अनुकूलक का उपयोग करें।`;
        } else {
            briefingText += `शानदार प्रोफाइल! आपने 100% कौशल हासिल कर लिया है। प्रीमियम नौकरी खोजने के लिए नौकरी मिलान इंजन का उपयोग करें।`;
        }
    }
    document.getElementById("dashboard-advisor-summary").innerHTML = briefingText;

    // D. DASHBOARD FOCUS TIMELINE
    const milestoneWrap = document.getElementById("dash-focus-milestone");
    milestoneWrap.innerHTML = "";
    
    const timelineStep = document.createElement("div");
    timelineStep.className = "timeline-step active";
    
    const nextUnacquired = roleData.skills.find(s => !dbState.acquiredSkills.includes(s.id));
    const titleVal = nextUnacquired 
        ? (isEn ? `Acquire ${nextUnacquired.name}` : `${nextUnacquired.name} सीखें`)
        : (isEn ? roleData.milestone_en : roleData.milestone_hi);
        
    const descVal = nextUnacquired
        ? (isEn ? `This skill holds a ${nextUnacquired.weight}% structural importance in market recruitment standards.` : `यह कौशल भर्ती मानकों में ${nextUnacquired.weight}% महत्व रखता है।`)
        : (isEn ? roleData.milestone_desc_en : roleData.milestone_desc_hi);
        
    timelineStep.innerHTML = `
        <div class="timeline-step-header">
            <span class="timeline-step-title">${titleVal}</span>
            <span class="timeline-step-meta">${isEn ? "Target Phase" : "लक्ष्य चरण"}</span>
        </div>
        <p class="timeline-step-desc">${descVal}</p>
    `;
    milestoneWrap.appendChild(timelineStep);

    // E. SKILL ANALYSIS PANELS
    const skillsGrid = document.getElementById("skills-checkbox-grid");
    skillsGrid.innerHTML = "";
    
    roleData.skills.forEach(skill => {
        const isChecked = dbState.acquiredSkills.includes(skill.id);
        const wrapper = document.createElement("label");
        wrapper.style.display = "flex";
        wrapper.style.alignItems = "center";
        wrapper.style.gap = "0.75rem";
        wrapper.style.cursor = "pointer";
        wrapper.style.padding = "0.6rem 0.85rem";
        wrapper.style.backgroundColor = "var(--bg-primary)";
        wrapper.style.border = "1px solid var(--border-color)";
        wrapper.style.borderRadius = "8px";
        
        wrapper.innerHTML = `
            <input type="checkbox" style="width: 18px; height: 18px; accent-color: var(--accent-color);" 
                   value="${skill.id}" ${isChecked ? 'checked' : ''} 
                   onchange="toggleSkill(this.value, this.checked)">
            <span style="font-size:0.9rem; font-weight:500;">${skill.name}</span>
        `;
        skillsGrid.appendChild(wrapper);
    });

    // Skill status meters
    const progressList = document.getElementById("skills-progress-bars");
    progressList.innerHTML = "";
    
    roleData.skills.forEach(skill => {
        const isAcquired = dbState.acquiredSkills.includes(skill.id);
        const meter = document.createElement("div");
        meter.className = "skill-item";
        
        meter.innerHTML = `
            <div class="skill-header">
                <span class="skill-name">
                    ${skill.name} 
                    <span class="skill-tag-badge ${isAcquired ? 'tag-acquired' : 'tag-gap'}">
                        ${isAcquired ? (isEn ? 'Acquired' : 'अर्जित') : (isEn ? 'Pending Gap' : 'कमी')}
                    </span>
                </span>
                <span class="skill-percentage">${skill.weight}% Weight</span>
            </div>
            <div class="skill-meter-bg">
                <div class="skill-meter-fill" style="width: ${isAcquired ? '100%' : '15%'}"></div>
            </div>
        `;
        progressList.appendChild(meter);
    });

    // Learning paths
    const trainingContainer = document.getElementById("skills-recommended-training");
    trainingContainer.innerHTML = "";
    
    roleData.training.forEach(course => {
        const titleText = isEn ? course.title_en : course.title_hi;
        const card = document.createElement("div");
        card.className = "learning-card";
        
        card.innerHTML = `
            <div class="learning-icon"><i class="fa-solid fa-graduation-cap"></i></div>
            <div class="learning-info">
                <h4>${titleText}</h4>
                <p>${course.provider} • <strong>${course.cost}</strong> • ${course.duration}</p>
                <button class="btn-mini-action" onclick="simulateUnlockGoal('${course.provider}', '${titleText}')">
                    <i class="fa-solid fa-circle-arrow-right"></i> <span>${isEn ? 'Enroll / View' : 'प्रवेश करें'}</span>
                </button>
            </div>
        `;
        trainingContainer.appendChild(card);
    });

    // F. JOB MATCHING ENGINE
    const jobContainer = document.getElementById("job-matching-rows");
    jobContainer.innerHTML = "";
    
    roleData.jobs.forEach(job => {
        // Calculate match percentage based on matched skills
        const totalJobSkills = job.skills.length;
        const matchedJobSkills = job.skills.filter(sk => dbState.acquiredSkills.includes(sk));
        const matchPercentage = Math.round((matchedJobSkills.length / totalJobSkills) * 100);
        
        const missingSkills = job.skills.filter(sk => !dbState.acquiredSkills.includes(sk));
        
        let missingBadgesHTML = "";
        if (missingSkills.length === 0) {
            missingBadgesHTML = isEn 
                ? `<span style="color:#10B981; font-weight:600; font-size:0.8rem;">Ready to Apply ✅</span>` 
                : `<span style="color:#10B981; font-weight:600; font-size:0.8rem;">आवेदन के लिए तैयार ✅</span>`;
        } else {
            missingSkills.forEach(sk => {
                const skillObj = roleData.skills.find(s => s.id === sk);
                const skillName = skillObj ? skillObj.name.split("/")[0].trim() : sk;
                missingBadgesHTML += `<span class="missing-badge">${skillName}</span>`;
            });
        }
        
        const badgeColorClass = matchPercentage >= 75 ? "match-high" : "match-mid";
        const isApplied = dbState.appliedJobs.includes(job.id);
        const actionBtnHTML = isApplied 
            ? `<button class="btn-mini-action" style="background:#1F2937; color:#A3A3A3; box-shadow:none; cursor:default;">${TRANSLATIONS[dbState.activeLanguage].applied}</button>` 
            : `<button class="btn-mini-action" onclick="simulateJobApply('${job.id}', '${job.title}', '${job.company}')">${TRANSLATIONS[dbState.activeLanguage].btn_apply}</button>`;

        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td>
                <div class="job-role-cell">
                    <span class="job-title">${job.title}</span>
                    <span class="job-company">${job.company}</span>
                </div>
            </td>
            <td>
                <span class="match-percentage-badge ${badgeColorClass}">${matchPercentage}% Fit</span>
            </td>
            <td>
                <div class="missing-skills-wrap">${missingBadgesHTML}</div>
            </td>
            <td><strong>${job.salary}</strong></td>
            <td>${actionBtnHTML}</td>
        `;
        jobContainer.appendChild(tr);
    });

    // G. MARKET COMPANIES TABLE
    const companyContainer = document.getElementById("market-companies-tbody");
    companyContainer.innerHTML = "";
    
    roleData.companies.forEach(company => {
        const tr = document.createElement("tr");
        tr.innerHTML = `
            <td><strong>${company.name}</strong></td>
            <td>${company.openings}</td>
            <td style="color:#10B981; font-weight:600;">${company.growth}</td>
            <td><span class="missing-badge" style="background:var(--accent-gradient-glow); color:var(--accent-color); border-color:var(--border-glow);">${company.topSkill}</span></td>
        `;
        companyContainer.appendChild(tr);
    });

    // H. CHAT HISTORY RENDER
    renderChatHistory();
    
    // I. QUICK ADV CHAT PROMPT PILLS
    const promptContainer = document.getElementById("advisor-prompt-pills");
    promptContainer.innerHTML = "";
    
    const prompts = [
        TRANSLATIONS[dbState.activeLanguage].chat_q1,
        TRANSLATIONS[dbState.activeLanguage].chat_q2,
        TRANSLATIONS[dbState.activeLanguage].chat_q3,
        TRANSLATIONS[dbState.activeLanguage].chat_q4
    ];
    
    prompts.forEach(p => {
        const button = document.createElement("button");
        button.className = "btn-prompt";
        button.innerText = p;
        button.onclick = () => {
            document.getElementById("chat-input-field").value = p;
            sendChatMessage();
        };
        promptContainer.appendChild(button);
    });

    // J. METADATA DATABASE JSON CONSOLE
    renderDBConsole();
}

// Toggle checkboxes inside Skill gap
function toggleSkill(skillId, checked) {
    if (checked) {
        if (!dbState.acquiredSkills.includes(skillId)) {
            dbState.acquiredSkills.push(skillId);
        }
    } else {
        dbState.acquiredSkills = dbState.acquiredSkills.filter(id => id !== skillId);
    }
    saveDatabase();
    renderAll();
}

// Quick apply simulation
function simulateJobApply(jobId, jobTitle, company) {
    if(!dbState.appliedJobs.includes(jobId)) {
        dbState.appliedJobs.push(jobId);
    }
    saveDatabase();
    renderAll();
    
    // Success notification
    const msg = dbState.activeLanguage === 'en' 
        ? `Application sent successfully to ${company} for the position of ${jobTitle}!` 
        : `${company} में ${jobTitle} पद के लिए आपका आवेदन सफलतापूर्वक भेज दिया गया है!`;
        
    alert(msg);
}

// Dynamic enroll simulation
function simulateUnlockGoal(provider, title) {
    const msg = dbState.activeLanguage === 'en'
        ? `Navigating to ${provider} to enroll in "${title}". Perfect step towards resolving your skill gap!`
        : `"${title}" में प्रवेश करने के लिए ${provider} पर रीडायरेक्ट किया जा रहा है। अपने कौशल अंतराल को भरने के लिए बेहतरीन कदम!`;
        
    alert(msg);
}

// 5. CHART.JS VISUAL DATA TRACKER
function renderCharts() {
    const canvasSalary = document.getElementById("chart-salary-trend");
    const canvasHiring = document.getElementById("chart-hiring-velocity");
    
    if(!canvasSalary || !canvasHiring) return; // Verify section is active
    
    const roleData = CAREER_DATABASE[dbState.targetRole];
    const isEn = dbState.activeLanguage === 'en';
    
    // Gather theme colors dynamically from system elements
    const styleRef = getComputedStyle(document.body);
    const accentColor = styleRef.getPropertyValue("--accent-color").trim() || "#00F2FE";
    const accentSecondary = styleRef.getPropertyValue("--accent-secondary").trim() || "#7F00FF";
    const textPrimary = styleRef.getPropertyValue("--text-primary").trim() || "#F3F4F6";
    const borderVal = styleRef.getPropertyValue("--border-color").trim() || "rgba(255,255,255,0.08)";
    const bgCard = styleRef.getPropertyValue("--bg-card").trim() || "#141B2D";

    // Rebuild Salary Curve
    if (salaryChartInstance) {
        salaryChartInstance.destroy();
    }
    
    const labels = isEn ? roleData.salaryLabels : roleData.salaryLabelsHi;
    
    salaryChartInstance = new Chart(canvasSalary, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [{
                label: isEn ? 'Annual Median CTC (INR)' : 'वार्षिक औसत वेतन (INR)',
                data: roleData.salaryData,
                backgroundColor: accentColor + 'cc',
                borderColor: accentColor,
                borderWidth: 2,
                borderRadius: 8,
                hoverBackgroundColor: accentSecondary + 'dd'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textPrimary, font: { family: isEn ? 'Outfit' : 'Poppins' } }
                }
            },
            scales: {
                x: {
                    grid: { color: borderVal },
                    ticks: { color: textPrimary, font: { family: isEn ? 'Outfit' : 'Poppins' } }
                },
                y: {
                    grid: { color: borderVal },
                    ticks: { 
                        color: textPrimary,
                        callback: function(val) { return '₹' + (val/100000) + 'L'; }
                    }
                }
            }
        }
    });

    // Rebuild Hiring Velocity
    if (hiringChartInstance) {
        hiringChartInstance.destroy();
    }
    
    hiringChartInstance = new Chart(canvasHiring, {
        type: 'line',
        data: {
            labels: ["Dec", "Jan", "Feb", "Mar", "Apr", "May (Projected)"],
            datasets: [{
                label: isEn ? 'Hiring Intensity Index' : 'हायरिंग इंटेंसिटी इंडेक्स',
                data: roleData.hiringVelocity,
                fill: true,
                backgroundColor: 'rgba(0, 242, 254, 0.15)',
                borderColor: accentColor,
                borderWidth: 3,
                tension: 0.4,
                pointBackgroundColor: accentSecondary,
                pointBorderColor: '#FFFFFF',
                pointRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    labels: { color: textPrimary, font: { family: isEn ? 'Outfit' : 'Poppins' } }
                }
            },
            scales: {
                x: {
                    grid: { color: borderVal },
                    ticks: { color: textPrimary, font: { family: isEn ? 'Outfit' : 'Poppins' } }
                },
                y: {
                    grid: { color: borderVal },
                    min: 50,
                    max: 100,
                    ticks: { color: textPrimary }
                }
            }
        }
    });
}

// 6. CHATBOT LIVE DIALOGUE ENGINE
function renderChatHistory() {
    const container = document.getElementById("chat-conversation");
    if(!container) return;
    
    container.innerHTML = "";
    
    dbState.chatHistory.forEach(bubble => {
        const bubbleWrap = document.createElement("div");
        bubbleWrap.className = `chat-bubble ${bubble.sender === 'user' ? 'bubble-user' : 'bubble-bot'}`;
        
        bubbleWrap.innerHTML = `
            <div>${bubble.text}</div>
            <div class="bubble-time">${bubble.time}</div>
        `;
        container.appendChild(bubbleWrap);
    });
    
    // Auto-scroll
    container.scrollTop = container.scrollHeight;
}

function sendChatMessage() {
    const inputField = document.getElementById("chat-input-field");
    const userText = inputField.value.trim();
    if (!userText) return;
    
    const isEn = dbState.activeLanguage === 'en';
    const currentTime = new Date().toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
    
    // Append User Bubble
    dbState.chatHistory.push({
        sender: "user",
        text: userText,
        time: currentTime
    });
    
    // Clear Input
    inputField.value = "";
    renderChatHistory();
    saveDatabase();
    
    // Generate simulated intelligent bot response
    setTimeout(() => {
        const botResponse = generateAIResponse(userText);
        dbState.chatHistory.push({
            sender: "bot",
            text: botResponse,
            time: currentTime
        });
        renderChatHistory();
        saveDatabase();
    }, 600);
}

function clearChatHistory() {
    resetChatHistoryToDefault();
    saveDatabase();
    renderChatHistory();
}

// Advisor automated prompt evaluation engine
function generateAIResponse(promptText) {
    const cleanPrompt = promptText.toLowerCase().trim();
    const roleData = CAREER_DATABASE[dbState.targetRole];
    const isEn = dbState.activeLanguage === 'en';
    
    const unacquired = roleData.skills.filter(s => !dbState.acquiredSkills.includes(s.id));
    
    // 1. QUESTION REGARDING SKILL GAPS
    if (cleanPrompt.includes("skill") || cleanPrompt.includes("gap") || cleanPrompt.includes("कौशल") || cleanPrompt.includes("अंतराल")) {
        if (unacquired.length === 0) {
            return isEn 
                ? "Perfect! You currently hold no outstanding skill gaps. Our database ranks you at 100% competency matches for this target role. Check out active matching jobs!"
                : "अद्भुत! आपके पास वर्तमान में कोई उत्कृष्ट कौशल अंतराल नहीं है। डेटाबेस आपको इस लक्षित भूमिका के लिए 100% योग्य श्रेणी में रखता है। सक्रिय नौकरियां खोजें!";
        } else {
            const gapNames = unacquired.map(s => `**${s.name}**`).join(", ");
            return isEn
                ? `Analyzing your active profile... You currently have **${unacquired.length} pending gaps**: ${gapNames}. Recruiter trends suggest focusing heavily on acquiring these competencies. Check the Skill Gap tab for enroll details!`
                : `आपके प्रोफ़ाइल का विश्लेषण जारी है... आपके पास वर्तमान में **${unacquired.length} कौशल अंतराल** हैं: ${gapNames}। बाजार के रुझान बताते हैं कि इन कौशलों को जल्द से जल्द पूरा करना आवश्यक है। अनुशंसित पाठ्यक्रम अवश्य देखें!`;
        }
    }
    
    // 2. QUESTION REGARDING SALARIES
    if (cleanPrompt.includes("salary") || cleanPrompt.includes("negotiate") || cleanPrompt.includes("वेतन") || cleanPrompt.includes("पैसा")) {
        return isEn
            ? `The median market range for a **${roleData.title_en}** is **${roleData.medianSalary}**. When negotiating:\n1. Highlight the specific skills you possess (you match **${dbState.acquiredSkills.length} out of ${roleData.skills.length}**).\n2. Quantify achievements (like speed or cost reductions).\n3. Request salary reviews based on regular certification updates.`
            : `**${roleData.title_hi}** के लिए औसत बाजार वेतन सीमा **${roleData.medianSalary}** है। बातचीत करते समय:\n1. उन विशिष्ट कौशलों को उजागर करें जो आपके पास हैं (आपके पास **${roleData.skills.length} में से ${dbState.acquiredSkills.length}** कौशल हैं)।\n2. काम की उपलब्धियों और प्रदर्शन सुधार को संख्याओं में दर्शाएं।\n3. नए प्रमाणपत्र पूरे करने पर वेतन वृद्धि की समीक्षा का अनुरोध करें।`;
    }
    
    // 3. QUESTION REGARDING CERTIFICATIONS
    if (cleanPrompt.includes("certif") || cleanPrompt.includes("course") || cleanPrompt.includes("प्रमाण") || cleanPrompt.includes("कोर्स")) {
        const topCourse = roleData.training[0];
        const titleText = isEn ? topCourse.title_en : topCourse.title_hi;
        return isEn
            ? `I highly recommend starting with "**${titleText}**" offered via **${topCourse.provider}** (${topCourse.duration}). Acquiring micro-credentials immediately proves value to scanning recruiters.`
            : `मैं आपको **${topCourse.provider}** द्वारा प्रदान किए जाने वाले "**${titleText}**" (${topCourse.duration}) से शुरुआत करने की सलाह दूंगा। सूक्ष्म-प्रमाणपत्र अर्जित करना नियोक्ताओं को तुरंत आकर्षित करता है।`;
    }
    
    // 4. QUESTION REGARDING JOB REVIEWS
    if (cleanPrompt.includes("job") || cleanPrompt.includes("option") || cleanPrompt.includes("नौकरी") || cleanPrompt.includes("विकल्प")) {
        const bestJob = roleData.jobs[0];
        return isEn
            ? `Our engine found **${roleData.jobs.length} simulated matches** for your track. The top match is **${bestJob.title}** at **${bestJob.company}** offering **${bestJob.salary}**. Go to the Job Matcher tab to apply instantly!`
            : `हमारे इंजन को आपके लिए **${roleData.jobs.length} अनुकूल नौकरियां** मिली हैं। शीर्ष मिलान **${bestJob.company}** में **${bestJob.title}** है, जो **${bestJob.salary}** की पेशकश कर रहा है। त्वरित आवेदन के लिए नौकरी मिलान टैब पर जाएं!`;
    }
    
    // DEFAULT GENERIC SMART RESPONSES
    return isEn
        ? `Understood. SeeK-JoB is continually scanning labor-market pipelines for **${roleData.title_en}**. To optimize your status, keep marking acquired skills and upload your latest experience bullets in our Resume Scorer module. Let me know if you need specific career breakdowns!`
        : `समझ गया। सीक-जॉब **${roleData.title_hi}** के लिए श्रम-बाजार के पाइपलाइनों को लगातार स्कैन कर रहा है। अपनी रैंकिंग बढ़ाने के लिए, नए कौशलों को चिह्नित करना जारी रखें और बायोडाटा स्कोरर का उपयोग करें। यदि आपको किसी विशिष्ट सहायता की आवश्यकता है तो मुझे बताएं!`;
}

// 7. RESUME OPTIMIZATION SCANNER (RULE-BASED NLP SIMULATOR)
function scoreResumeText() {
    const textInput = document.getElementById("resume-text-input").value.trim();
    const isEn = dbState.activeLanguage === 'en';
    
    if(!textInput) {
        alert(isEn ? "Please paste resume text before scoring!" : "कृपया स्कोर करने से पहले बायोडाटा टेक्स्ट पेस्ट करें!");
        return;
    }
    
    // Simulated Parser Rule Check
    let score = 30; // base score
    let bullets = [];
    
    const roleData = CAREER_DATABASE[dbState.targetRole];
    
    // Rule 1: Action Verbs Check
    const actionVerbs = ["led", "created", "optimized", "built", "managed", "designed", "automated", "executed", "developed", "increased", "reduced", "नेतृत्व", "बनाया", "सुधार"];
    const foundVerbs = actionVerbs.filter(v => textInput.toLowerCase().includes(v));
    if (foundVerbs.length >= 3) {
        score += 25;
        bullets.push({ type: "check", text: isEn ? TRANSLATIONS.en.res_check_excellent : TRANSLATIONS.hi.res_check_excellent });
    } else {
        bullets.push({ type: "issue", text: isEn ? TRANSLATIONS.en.res_tip_verbs : TRANSLATIONS.hi.res_tip_verbs });
    }
    
    // Rule 2: Quantitative impact metrics
    const hasNumbers = /\d+%|\d+\s*percent|\d+\s*million|\d+\s*cr|\d+\s*L/i.test(textInput);
    if (hasNumbers) {
        score += 25;
    } else {
        bullets.push({ type: "issue", text: isEn ? TRANSLATIONS.en.res_tip_quant : TRANSLATIONS.hi.res_tip_quant });
    }
    
    // Rule 3: Role-specific keyword matching
    let matchedKeywords = [];
    roleData.skills.forEach(sk => {
        const shortName = sk.name.split("/")[0].trim().toLowerCase();
        if (textInput.toLowerCase().includes(shortName)) {
            matchedKeywords.push(shortName);
        }
    });
    
    const keywordRatio = matchedKeywords.length / roleData.skills.length;
    score += Math.round(keywordRatio * 20); // up to 20 points
    
    if (keywordRatio >= 0.6) {
        bullets.push({ type: "check", text: isEn ? TRANSLATIONS.en.res_check_ok : TRANSLATIONS.hi.res_check_ok });
    } else {
        bullets.push({ type: "issue", text: isEn ? TRANSLATIONS.en.res_tip_keywords : TRANSLATIONS.hi.res_tip_keywords });
    }
    
    // Bounds check
    if (score > 100) score = 100;
    
    // Update local database memory state
    dbState.resumeText = textInput;
    dbState.resumeScore = score;
    dbState.resumeCritique = bullets;
    saveDatabase();
    
    // Render outcomes
    renderResumeResults();
}

function renderResumeResults() {
    const isEn = dbState.activeLanguage === 'en';
    const dict = TRANSLATIONS[dbState.activeLanguage];
    
    document.getElementById("resume-critique-empty").style.display = "none";
    document.getElementById("resume-critique-results").style.display = "block";
    
    // Score visual update
    document.getElementById("resume-score-val").innerText = dbState.resumeScore;
    
    // Calculate SVG circular stroke
    const circle = document.getElementById("resume-score-gauge-fill");
    const offset = 283 - (283 * dbState.resumeScore) / 100;
    circle.style.strokeDashoffset = offset;
    
    // Titles
    let scoreTitle = "";
    let scoreSummary = "";
    
    if (dbState.resumeScore >= 85) {
        scoreTitle = dict.res_score_excellent;
        scoreSummary = isEn ? "Highly optimized keyword metrics!" : "कीवर्ड विवरण अत्यंत मजबूत हैं!";
    } else if (dbState.resumeScore >= 65) {
        scoreTitle = dict.res_score_good;
        scoreSummary = isEn ? "Good foundation. Resolve core action tips." : "अच्छा प्रयास। बाकी बचे सुझावों को पूरा करें।";
    } else if (dbState.resumeScore >= 45) {
        scoreTitle = dict.res_score_fair;
        scoreSummary = isEn ? "Requires critical structural upgrades." : "मूलभूत बदलावों की सख्त आवश्यकता है।";
    } else {
        scoreTitle = dict.res_score_poor;
        scoreSummary = isEn ? "Deficient keyword density. Add skill keywords." : "कीवर्ड घनत्व में अत्यधिक कमी। कौशल शब्द जोड़ें।";
    }
    
    document.getElementById("resume-eval-title").innerText = scoreTitle;
    document.getElementById("resume-eval-summary").innerText = scoreSummary;
    
    // Bullets list
    const bulletsList = document.getElementById("resume-critique-bullets");
    bulletsList.innerHTML = "";
    
    dbState.resumeCritique.forEach(b => {
        const item = document.createElement("div");
        item.className = `critique-item ${b.type}`;
        
        item.innerHTML = `
            <div class="critique-icon">
                <i class="fa-solid ${b.type === 'check' ? 'fa-circle-check' : 'fa-circle-exclamation'}"></i>
            </div>
            <div class="critique-text">${b.text}</div>
        `;
        bulletsList.appendChild(item);
    });
    
    // Force overall Career index recalculations
    renderAll();
}

// 8. METADATA PERSISTENCE DATABASE VISUAL CONSOLE
function renderDBConsole() {
    const consoleContainer = document.getElementById("live-db-console");
    if (!consoleContainer) return;
    
    // Stringify DB State in real-time
    const prettyJSON = JSON.stringify(dbState, null, 4);
    
    // Highlight syntax colors for premium presentation
    let coloredJSON = prettyJSON
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
        
    // Regexp replacement to add beautiful tags
    coloredJSON = coloredJSON.replace(/("(\\u[a-zA-Z0-8]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+\-]?\d+)?)/g, function (match) {
        let cls = 'console-val-num';
        if (/^"/.test(match)) {
            if (/:$/.test(match)) {
                cls = 'console-key';
            } else {
                cls = 'console-val-str';
            }
        } else if (/true|false/.test(match)) {
            cls = 'console-val-bool';
        }
        return '<span class="' + cls + '">' + match + '</span>';
    });
    
    consoleContainer.innerHTML = `<div class="console-line">${coloredJSON}</div>`;
}
