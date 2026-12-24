/**
 * Portfolio Data Store - Grounded in Kinza Bughio's CV (AS cybersecurity_analyst/Kinza_Bughio.docx)
 * Strictly authentic data - No additional or fabricated information.
 */

const HTB_DATA = {
    profile: {
        name: "Kinza Bughio",
        handle: "kinza099",
        title: "Cybersecurity Analyst, Researcher & Instructor",
        email: "kinzapython@gmail.com",
        location: "Hyderabad, Sindh, Pakistan",
        degree: "Bachelor of Science in Cyber Security",
        university: "Mehran University of Engineering and Technology (MUET), Jamshoro",
        duration: "2022 – 2026",
        coursework: "Network Security, Ethical Hacking, Digital Forensics, Cryptography, Operating Systems, Web Application Security, Database Management",
        bio: "I am a Cybersecurity Analyst & Researcher, Full-Stack & Blockchain Developer, and Technical Educator pursuing a BS in Cyber Security at MUET Jamshoro. Alongside leading Blue Team initiatives at Rynex Security and building secure PHP/Laravel, Python (Flask/Django), and Ethereum Solidity Web3 applications, I teach programming, ICT, and cybersecurity fundamentals to students and academic communities. From penetration testing, digital forensics, and machine learning-based malware detection to full-stack software engineering, I bring together hands-on technical execution, analytical problem-solving, and clear instruction across my work.",
        socials: {
            github: "https://github.com/kinza099",
            linkedin: "https://linkedin.com/in/kinza-bughio-782777279",
            credly: "https://www.credly.com/users/kinza-bughio/badges/credly",
            hackerrank: "https://www.hackerrank.com/profile/kinzapython",
            email: "mailto:kinzapython@gmail.com"
        },
        languages: [
            { name: "English", level: "Full Professional Proficiency" },
            { name: "Urdu", level: "Fluent" }
        ]
    },

    stats: [
        { label: "Technical Projects", value: 16, icon: "terminal", suffix: "" },
        { label: "Certifications", value: 14, icon: "workspace_premium", suffix: "" },
        { label: "Professional Roles", value: 4, icon: "work", suffix: "" },
        { label: "Comprehension Boost", value: 35, icon: "trending_up", suffix: "%" }
    ],

    experience: [
        {
            role: "Blue Team Lead",
            organization: "Rynex Security",
            duration: "07/2026 – 09/2026",
            location: "Remote",
            highlights: [
                "Served as Blue Team Lead during the Cybersecurity Internship & Learning Program, demonstrating team leadership and coordination.",
                "Worked on real-world, simulated security projects designed to build and sharpen practical, industry-relevant defensive skills.",
                "Completed structured, hands-on training covering core cybersecurity operations, threat detection, and defensive security concepts.",
                "Translated theoretical security concepts into applied, project-based Blue Team experience in a guided environment."
            ]
        },
        {
            role: "PHP / Laravel Developer",
            organization: "Icreativez Technologies",
            duration: "08/2024 – 11/2024",
            location: "Hybrid / On-site",
            highlights: [
                "Developed and maintained secure PHP/Laravel web applications with user authentication, session management, and role-based access control (RBAC).",
                "Applied OWASP Top 10 secure coding practices including parameterised queries, input validation, and CSRF protection across 3 client projects.",
                "Practical development experience directly informs teaching of real-world web security and application development concepts."
            ]
        },
        {
            role: "Cybersecurity Awareness Session Facilitator",
            organization: "Independent / Academic Institutions & Colleges",
            duration: "2024 – Present",
            location: "Sindh, Pakistan",
            highlights: [
                "Conducted cybersecurity awareness sessions for students and staff on digital safety, phishing, password hygiene, and online threat prevention.",
                "Simplified complex security concepts including social engineering and malware into practical, relatable examples for non-technical audiences.",
                "Educated participants on safe online practices and basic cyber hygiene using real-world case studies and interactive demonstrations.",
                "Sessions delivered at multiple academic institutions across Sindh, Pakistan."
            ]
        },
        {
            role: "Instructional Support Assistant (Technical Training)",
            organization: "National Vocational and Technical Training Commission (NAVTTC)",
            duration: "2024 – 2025",
            location: "Jamshoro",
            highlights: [
                "Assisted lead instructors in delivering NAVTTC-accredited technical training to cohorts of 20+ students in web development and programming.",
                "Identified and resolved student code errors, logic bugs, and security misconfigurations during hands-on lab sessions.",
                "Introduced learners to secure coding practices including input validation, session management, and protection against SQL injection and XSS attacks.",
                "Supported curriculum delivery in collaboration with MUET Jamshoro and NAVTTC contributing to a nationally recognized technical training programme."
            ]
        }
    ],

    education: {
        degree: "Bachelor of Science in Cyber Security",
        institution: "Mehran University of Engineering and Technology (MUET), Jamshoro",
        period: "2022 – 2026",
        coursework: "Network Security, Ethical Hacking, Digital Forensics, Cryptography, Operating Systems, Web Application Security, Database Management"
    },

    skills: [
        {
            category: "Ethical Hacking & Network Security",
            icon: "security",
            items: [
                "Ethical Hacking",
                "Network Security",
                "Penetration Testing",
                "Digital Forensics",
                "OWASP Top 10",
                "Vulnerability Assessment",
                "Password Security",
                "Nmap",
                "Burp Suite",
                "Wireshark",
                "Metasploit",
                "Kali Linux",
                "Linux (Kali/Ubuntu)"
            ]
        },
        {
            category: "Programming & Secure Development",
            icon: "terminal",
            items: [
                "Python",
                "PHP",
                "Laravel",
                "MySQL",
                "RESTful APIs",
                "OOP (Object-Oriented Programming)",
                "Secure Authentication & Session Mgmt",
                "Windows",
                "VS Code",
                "XAMPP",
                "GitHub"
            ]
        },
        {
            category: "Analytical & Professional Skills",
            icon: "psychology",
            items: [
                "Analytical Thinking",
                "Attention to Detail",
                "Risk Assessment",
                "Technical Communication",
                "Problem-Solving",
                "Report Writing & Documentation",
                "Adaptability",
                "Teamwork",
                "Time Management",
                "Punctuality & Reliability"
            ]
        },
        {
            category: "Training & Security Awareness",
            icon: "school",
            items: [
                "Cybersecurity Awareness Delivery",
                "Technical Tutoring",
                "Hands-on Lab Demonstrations",
                "Live Code Debugging Support",
                "Complex Concept Simplification",
                "35% Comprehension Improvement",
                "90%+ Satisfaction Track Record"
            ]
        }
    ],

    projects: [
        {
            id: "p1",
            title: "A Smart Malware Detection System for Secure Computing (FYP)",
            techStack: "Python · scikit-learn · EMBER v2 · BODMAS · Flask · CLI",
            date: "2025 – 2026",
            category: "Cybersecurity & AI",
            description: "Static Windows PE malware detector trained on 134K+ BODMAS samples (2,381 EMBER v2 features) with a Flask UI and CLI scanner.",
            useCase: "Final Year Project for automated static malware triage.",
            tags: ["Python", "scikit-learn", "EMBER v2", "BODMAS", "Flask", "CLI"]
        },
        {
            id: "p2",
            title: "NoteVault — Decentralized Study Notes & Course Marketplace",
            techStack: "Solidity · Ethereum Sepolia · MetaMask · Ethers.js v6 · PHP 8.4",
            date: "2026",
            category: "Web3 & Blockchain",
            repo: "https://github.com/kinza099/NoteVault-Web3",
            description: "Zero-SQL decentralized marketplace using NoteVaultDecentralized.sol with MetaMask routing, SepoliaETH payouts, and on-chain verified downloads.",
            useCase: "Trustless Web3 marketplace with direct creator payouts.",
            tags: ["Solidity", "Ethereum Sepolia", "MetaMask", "Ethers.js v6", "PHP 8.4"]
        },
        {
            id: "p3",
            title: "BlockVault — Blockchain Digital Evidence Integrity & Verification",
            techStack: "Solidity · Ethereum Sepolia · Flask · SQLite · SHA-256 · ReportLab",
            date: "2026",
            category: "Cybersecurity & Web3",
            repo: "https://github.com/kinza099/BlockVault",
            description: "Digital forensics platform anchoring SHA-256 evidence hashes on Ethereum Sepolia with QR verification and ReportLab PDF reports.",
            useCase: "Immutable blockchain-backed chain-of-custody verification.",
            tags: ["Solidity", "Ethereum Sepolia", "Flask", "SQLite", "SHA-256", "ReportLab"]
        },
        {
            id: "p4",
            title: "SecureShare — Encrypted Secure File Sharing System",
            techStack: "Python · Django · MySQL · AES-256-GCM · Argon2id",
            date: "2026",
            category: "Cybersecurity Tooling",
            repo: "https://github.com/kinza099/SecureShare",
            description: "Security-hardened Django file-sharing app with AES-256-GCM encryption, Argon2id hashing, RBAC, and live notifications.",
            useCase: "Encrypted file exchange with role-based access control.",
            tags: ["Python", "Django", "MySQL", "AES-256-GCM", "Argon2id", "RBAC"]
        },
        {
            id: "p5",
            title: "ForensiX — Digital Forensic Investigation & Case Management",
            techStack: "Python · Flask · SQLite · HTML / CSS / JS",
            date: "2026",
            category: "Cybersecurity & Forensics",
            repo: "https://github.com/kinza099/ForensiX",
            description: "Digital forensic investigation platform for managing cases, importing multi-format evidence, and running structured analysis workflows.",
            useCase: "Centralized forensic case tracking and evidence analysis.",
            tags: ["Python", "Flask", "SQLite", "Digital Forensics", "Case Management"]
        },
        {
            id: "p6",
            title: "Hash-Identifier — Cryptographic Hash Analysis Toolkit",
            techStack: "Python · Flask · Pytest",
            date: "2026",
            category: "Cybersecurity Tooling",
            repo: "https://github.com/kinza099/Hash-Identifier",
            description: "Flask-based cryptographic hash identification toolkit in Python backed by a 47-case automated Pytest suite.",
            useCase: "Identifies MD5, SHA-1, SHA-256, bcrypt, and hash formats.",
            tags: ["Python", "Flask", "Pytest", "Cryptography", "Hash Analysis"]
        },
        {
            id: "p7",
            title: "Network Discovery Tool & KeyScope Monitoring Dashboard",
            techStack: "Python · Flask · Scapy · HTML / CSS / JS",
            date: "2026",
            category: "Cybersecurity & Networking",
            repo: "https://github.com/kinza099/Network-Discovery-Tool",
            description: "Real-time Flask web applications for LAN device/port scanning (Scapy) and endpoint keystroke analytics dashboards.",
            useCase: "Live LAN asset discovery and endpoint telemetry.",
            tags: ["Python", "Flask", "Scapy", "Network Recon", "Analytics"]
        },
        {
            id: "p8",
            title: "SecureArch — Security Architecture & Hardening Platform",
            techStack: "Python · Security Architecture · Threat Modeling",
            date: "2026",
            category: "Cybersecurity Tooling",
            repo: "https://github.com/kinza099/SecureArch-",
            description: "Security architecture analysis and system hardening project focused on defensive design patterns and risk mitigation.",
            useCase: "Evaluates architecture posture and defense-in-depth controls.",
            tags: ["Security Architecture", "Hardening", "Risk Mitigation", "Cybersecurity"]
        },
        {
            id: "p9",
            title: "BigData Text Analytics Platform",
            techStack: "Python · Big Data · NLP · Text Analytics",
            date: "2026",
            category: "AI & Data Analytics",
            repo: "https://github.com/kinza099/BigData-Text-Analytics-Platform",
            description: "Scalable text analytics platform for processing unstructured datasets and extracting structured insights and patterns.",
            useCase: "High-volume text processing and analytical pipelines.",
            tags: ["Python", "Big Data", "Text Analytics", "NLP", "AI"]
        },
        {
            id: "p10",
            title: "Student Management System",
            techStack: "Python (Flask & SQLite)",
            date: "2026",
            category: "Web & Software Development",
            description: "Login-protected Flask & SQLite system with student/course CRUD, attendance tracking, GPA calculation, Chart.js analytics, and CSV export.",
            useCase: "Demonstrates secure database-driven web design.",
            tags: ["Python", "Flask", "SQLAlchemy", "SQLite", "Chart.js", "CRUD"]
        },
        {
            id: "p11",
            title: "SHA-1 Password Cracker",
            techStack: "Python",
            date: "03/2025",
            category: "Cybersecurity Tooling",
            repo: "https://github.com/kinza099/SHA-1-Password-Cracker-using-Python",
            description: "Dictionary-attack tool against SHA-1 hashes demonstrating the real-world risks of weak password hashing.",
            useCase: "Cybersecurity teaching demo on password security.",
            tags: ["Python", "Dictionary Attack", "Password Cracking", "SHA-1"]
        },
        {
            id: "p12",
            title: "Color Detection using AI",
            techStack: "Python & OpenCV",
            date: "03/2025",
            category: "AI & Computer Vision",
            repo: "https://github.com/kinza099/color-detector",
            description: "AI-powered image classification app built with OpenCV and machine learning.",
            useCase: "Applied Python and computer vision teaching demo.",
            tags: ["Python", "OpenCV", "Machine Learning", "Computer Vision"]
        },
        {
            id: "p13",
            title: "Nmap Network Scanner",
            techStack: "Python",
            date: "02/2025",
            category: "Cybersecurity Tooling",
            repo: "https://github.com/kinza099/Nmap_Scanner_using_Python",
            description: "Automated Python network recon tool for host discovery, port enumeration, and service detection.",
            useCase: "Penetration testing lab demo for students.",
            tags: ["Python", "Nmap", "Network Recon", "Port Scanning"]
        },
        {
            id: "p14",
            title: "Banner Grabber",
            techStack: "Python",
            date: "2025",
            category: "Cybersecurity Tooling",
            repo: "https://github.com/kinza099/Banner_Grabber",
            description: "Python socket utility to grab service banners from open ports and identify exposed versions.",
            useCase: "Ethical hacking awareness session demo.",
            tags: ["Python", "Banner Grabbing", "Vulnerability Discovery", "Sockets"]
        },
        {
            id: "p15",
            title: "Jewelry E-commerce Website",
            techStack: "Secure PHP & MySQL",
            date: "11/2024 – 12/2024",
            category: "Web & Software Development",
            repo: "https://github.com/kinza099/php-jewelry-ecommerce",
            description: "Full-stack e-commerce platform with secure login, encrypted sessions, CSRF protection, and admin controls.",
            useCase: "Teaches secure PHP/MySQL web development.",
            tags: ["PHP", "MySQL", "CSRF Protection", "Encrypted Sessions", "E-commerce"]
        },
        {
            id: "p16",
            title: "Blog CMS",
            techStack: "PHP & MySQL",
            date: "08/2024",
            category: "Web & Software Development",
            repo: "https://github.com/kinza099/php-blog-cms",
            description: "Role-based content management system with user authentication and XSS-safe rendering.",
            useCase: "Demonstrates secure MVC architecture.",
            tags: ["PHP", "MySQL", "XSS Prevention", "Authentication", "CMS"]
        }
    ],

    certifications: [
        {
            title: "English Access Microscholarship Program",
            issuer: "U.S. State Department",
            date: "02/2019 – 01/2020",
            color: "#93C5FD"
        },
        {
            title: "Sindh Blockchain Skills Development Initiative (SBSDI)",
            issuer: "Sindh Higher Education Commission (Sindh HEC)",
            date: "Jul 2026 – Nov 2026",
            color: "#60A5FA"
        },
        {
            title: "Google Cybersecurity Professional Certificate",
            issuer: "Coursera verified",
            date: "05/2023",
            color: "#00E5FF"
        },
        {
            title: "Web Development (3-Month Course)",
            issuer: "MUET Jamshoro x NAVTTC",
            date: "02/2024 – 05/2024",
            color: "#9FEF00"
        },
        {
            title: "Software Engineer (Role Certification)",
            issuer: "HackerRank • ID: 15C5E661B41E",
            date: "12/2026",
            color: "#60A5FA"
        },
        {
            title: "Certified Ethical Hacker",
            issuer: "Credly verified badge",
            date: "12/2024",
            color: "#9FEF00"
        },
        {
            title: "Jr Penetration Tester",
            issuer: "TryHackMe (Nmap, Burp Suite, Metasploit)",
            date: "10/2023",
            color: "#FFB800"
        },
        {
            title: "Introduction to Cyber Security Learning Path",
            issuer: "TryHackMe",
            date: "09/2023",
            color: "#00E5FF"
        },
        {
            title: "Pre Security Learning Path",
            issuer: "TryHackMe",
            date: "10/2023",
            color: "#9FEF00"
        },
        {
            title: "Networking Basics",
            issuer: "Credly",
            date: "2024",
            color: "#00E5FF"
        },
        {
            title: "Operating Systems Basics",
            issuer: "Credly",
            date: "12/2024",
            color: "#FFB800"
        },
        {
            title: "Computer Hardware Basics",
            issuer: "Credly",
            date: "2024",
            color: "#9D4EDD"
        },
        {
            title: "Python",
            issuer: "HackerRank",
            date: "2024",
            color: "#9FEF00"
        },
        {
            title: "SQL",
            issuer: "HackerRank",
            date: "2024",
            color: "#FFB800"
        }
    ]
};
