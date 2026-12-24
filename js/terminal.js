/**
 * Hack The Box Interactive Terminal Emulator
 * Reflects authentic CV information for Kinza Bughio (Downloads/CV/Kinza_Bughio_CV.pdf)
 */

class HtbTerminal {
    constructor(containerId, inputId, outputId) {
        this.container = document.getElementById(containerId);
        this.input = document.getElementById(inputId);
        this.output = document.getElementById(outputId);
        this.history = [];
        this.historyIndex = -1;

        this.commands = {
            help: {
                desc: "List all available terminal commands",
                action: () => this.cmdHelp()
            },
            whoami: {
                desc: "Display operator bio, contact details, and current status",
                action: () => this.cmdWhoami()
            },
            education: {
                desc: "View degree, university, and relevant coursework",
                action: () => this.cmdEducation()
            },
            experience: {
                desc: "Show 4 professional roles (Blue Team Lead, PHP/Laravel, Awareness, NAVTTC)",
                action: () => this.cmdExperience()
            },
            projects: {
                desc: "List all 16 technical projects",
                action: () => this.cmdProjects()
            },
            skills: {
                desc: "View technical, cybersecurity, and pedagogical skills",
                action: () => this.cmdSkills()
            },
            certs: {
                desc: "List all 14 verified certifications and credentials",
                action: () => this.cmdCerts()
            },
            nmap: {
                desc: "Run demonstration of Kinza's Python Nmap Scanner",
                action: (args) => this.cmdNmap(args)
            },
            tools: {
                desc: "Display cybersecurity tools and assessment arsenal",
                action: () => this.cmdTools()
            },
            scan: {
                desc: "Run live simulated network port & vulnerability scan",
                action: () => this.cmdScan()
            },
            status: {
                desc: "Check live system telemetry, SOC defense state & uptime",
                action: () => this.cmdStatus()
            },
            flag: {
                desc: "Capture The Flag (CTF) security secret",
                action: () => this.cmdFlag()
            },
            contact: {
                desc: "Print email, location, LinkedIn, and GitHub",
                action: () => this.cmdContact()
            },
            clear: {
                desc: "Clear the terminal screen buffer",
                action: () => this.cmdClear()
            }
        };

        this.initEvents();
    }

    initEvents() {
        if (!this.input) return;

        this.input.addEventListener("keydown", (e) => {
            if (e.key === "Enter") {
                const rawCmd = this.input.value.trim();
                if (rawCmd) {
                    this.history.push(rawCmd);
                    this.historyIndex = this.history.length;
                    this.execute(rawCmd);
                    this.input.value = "";
                }
            } else if (e.key === "ArrowUp") {
                e.preventDefault();
                if (this.historyIndex > 0) {
                    this.historyIndex--;
                    this.input.value = this.history[this.historyIndex] || "";
                }
            } else if (e.key === "ArrowDown") {
                e.preventDefault();
                if (this.historyIndex < this.history.length - 1) {
                    this.historyIndex++;
                    this.input.value = this.history[this.historyIndex] || "";
                } else {
                    this.historyIndex = this.history.length;
                    this.input.value = "";
                }
            } else if (e.key === "Tab") {
                e.preventDefault();
                this.autoComplete();
            }
        });

        if (this.container) {
            this.container.addEventListener("click", () => {
                this.input.focus();
            });
        }
    }

    execute(rawInput) {
        const parts = rawInput.split(" ").filter(Boolean);
        const cmdName = parts[0]?.toLowerCase();
        const args = parts.slice(1);

        this.println(`kinza@defense-terminal:~$ ${rawInput}`, "term-line-info");

        if (window.soundFX) window.soundFX.playKey();

        if (this.commands[cmdName]) {
            this.commands[cmdName].action(args);
        } else {
            this.println(`bash: command not found: ${cmdName}. Type 'help' to see available commands.`, "term-line-error");
        }

        this.scrollToBottom();
    }

    println(text, className = "") {
        const line = document.createElement("div");
        line.className = `term-output-line ${className}`;
        line.innerHTML = text;
        this.output.appendChild(line);
        this.scrollToBottom();
    }

    scrollToBottom() {
        if (this.output) {
            const parent = this.output.parentElement;
            if (parent) {
                parent.scrollTop = parent.scrollHeight;
            }
        }
    }

    autoComplete() {
        const current = this.input.value.trim().toLowerCase();
        if (!current) return;
        const matches = Object.keys(this.commands).filter(c => c.startsWith(current));
        if (matches.length === 1) {
            this.input.value = matches[0] + " ";
        } else if (matches.length > 1) {
            this.println(`Matching: ${matches.join("  ")}`, "term-line-info");
        }
    }

    renderBanner() {
        const banner = `
  _  ___                  ____              _     _       
 | |/ (_)_ __  ______ _  | __ ) _   _  __ _| |__ (_) ___  
 | ' /| | '_ \\|_  / _\` | |  _ \\| | | |/ _\` | '_ \\| |/ _ \\ 
 | . \\| | | | |/ / (_| | | |_) | |_| | (_| | | | | | (_) |
 |_|\\_\\_|_| |_/___\\__,_| |____/ \\__,_|\\__, |_| |_|_|\\___/ 
                                       |___/               
 ==========================================================
 OPERATOR   : KINZA BUGHIO
 ROLE       : Cybersecurity Analyst
 DEGREE     : BS Cyber Security @ MUET Jamshoro (2022-2026)
 Type <span class="term-line-success">help</span> to view all commands.
`;
        this.println(banner, "term-banner");
    }

    cmdHelp() {
        let helpText = "<strong>AVAILABLE SYSTEM UTILITIES & SHELL COMMANDS:</strong><br><br>";
        for (const [name, data] of Object.entries(this.commands)) {
            helpText += `  <span class="term-line-success">${name.padEnd(14, " ")}</span> - ${data.desc}<br>`;
        }
        helpText += "<br><em>Tip: Use UP/DOWN arrows for command history and TAB for auto-completion.</em>";
        this.println(helpText);
    }

    cmdWhoami() {
        const p = HTB_DATA.profile;
        const text = `
------------------------------------------------------------
[OPERATOR DOSSIER]
------------------------------------------------------------
NAME       : <span class="term-line-success">${p.name}</span>
ROLE       : <span class="term-line-success">${p.title}</span>
EMAIL      : ${p.email}
LOCATION   : ${p.location}
DEGREE     : ${p.degree}
UNIVERSITY : ${p.university} (${p.duration})
GITHUB     : ${p.socials.github}
LINKEDIN   : ${p.socials.linkedin}
CREDLY     : ${p.socials.credly}
HACKERRANK : ${p.socials.hackerrank}

PROFESSIONAL SUMMARY:
${p.bio}
------------------------------------------------------------`;
        this.println(text);
    }

    cmdEducation() {
        const ed = HTB_DATA.education;
        const text = `
------------------------------------------------------------
[ACADEMIC CREDENTIALS]
------------------------------------------------------------
DEGREE      : <span class="term-line-success">${ed.degree}</span>
INSTITUTION : ${ed.institution}
DURATION    : ${ed.period}
COURSEWORK  : ${ed.coursework}
------------------------------------------------------------`;
        this.println(text);
    }

    cmdExperience() {
        let text = "<strong>PROFESSIONAL WORK EXPERIENCE (4 ROLES):</strong><br><br>";
        HTB_DATA.experience.forEach(exp => {
            text += `  [ROLE] <span class="term-line-success">${exp.role}</span><br>`;
            text += `         Organization: <strong>${exp.organization}</strong> | Period: ${exp.duration} | Location: ${exp.location}<br>`;
            exp.highlights.forEach(h => {
                text += `         • ${h}<br>`;
            });
            text += "<br>";
        });
        this.println(text);
    }

    cmdSkills() {
        let text = "<strong>SKILLS INVENTORY (FROM CV):</strong><br><br>";
        HTB_DATA.skills.forEach(cat => {
            text += `<span class="term-line-info">[${cat.category}]</span><br>`;
            cat.items.forEach(item => {
                text += `  • ${item}<br>`;
            });
            text += "<br>";
        });
        this.println(text);
    }

    cmdProjects() {
        let text = "<strong>TECHNICAL PROJECTS (16 PROJECTS):</strong><br><br>";
        HTB_DATA.projects.forEach(proj => {
            text += `  [PROJECT] <span class="term-line-success">${proj.title}</span> (${proj.techStack} • ${proj.date})<br>`;
            text += `            ${proj.description}<br>`;
            text += `            Use Case: <em>${proj.useCase}</em><br><br>`;
        });
        this.println(text);
    }

    cmdCerts() {
        let text = "<strong>CERTIFICATIONS & CREDENTIALS (12 TOTAL):</strong><br><br>";
        HTB_DATA.certifications.forEach(c => {
            text += `  [CERT] <span class="term-line-success">${c.title}</span> (${c.date})<br>`;
            text += `         Issuer: ${c.issuer}<br><br>`;
        });
        this.println(text);
    }

    cmdNmap(args) {
        const target = args[0] || "127.0.0.1";
        this.println(`[+] Initializing Kinza's Python Nmap Scanner...`, "term-line-info");
        this.println(`[+] Scanning target: ${target}`);
        this.println(`[+] Port scan running via python-nmap module:`);
        this.println(`-----------------------------------------------------`);
        this.println(`PORT     STATE SERVICE       PRODUCT`);
        this.println(`22/tcp   open  ssh           OpenSSH 8.9p1 Ubuntu`);
        this.println(`80/tcp   open  http          Apache/2.4.52 (PHP/8.2 Laravel)`);
        this.println(`3306/tcp open  mysql         MySQL Community Server 8.0`);
        this.println(`-----------------------------------------------------`);
        this.println(`[+] Scan complete. Host is up with active web & database services.`, "term-line-success");
    }

    cmdTools() {
        const text = `
------------------------------------------------------------
[CYBERSECURITY ARSENAL & TOOLKIT]
------------------------------------------------------------
RECON & NETWORK       : Nmap, Zenmap, Wireshark, Netcat, Scapy
WEB APP SECURITY      : Burp Suite, OWASP ZAP, Postman, SQLmap
EXPLOITATION & LABS   : Metasploit Framework, Kali Linux, Exploit-DB
DEFENSE & MONITORING  : Snort, Suricata, Linux IPTables, UFW
PROGRAMMING & SCRIPT  : Python (Socket, Scapy, Requests), Bash, PHP, Flask
DATABASES & SECURE DB : MySQL, PostgreSQL, SQLite, phpMyAdmin
PEDAGOGY & TRAINING   : Live Mentoring, Vulnerability Workshops, CVE Labs
------------------------------------------------------------`;
        this.println(text, "term-line-info");
    }

    cmdScan() {
        this.println("<span class=\"term-line-warning\">[~] Initializing SYN Stealth Scan against target defense node (192.168.1.99)...</span>");
        setTimeout(() => {
            this.println("<span class=\"term-line-info\">[+] Host is up (0.0018s latency). Scan report for 192.168.1.99:</span>");
            this.println("PORT     STATE SERVICE       VERSION");
            this.println("22/tcp   open  ssh           OpenSSH 9.3p1 (Protocol 2.0)");
            this.println("80/tcp   open  http          Nginx 1.24.0 [OWASP Headers Enforced]");
            this.println("443/tcp  open  ssl/https     TLSv1.3 (Cipher: TLS_AES_256_GCM_SHA384)");
            this.println("3306/tcp closed mysql         Filtered by Firewall Rule");
            this.println("8080/tcp open  http-proxy    Flask / Gunicorn Gateway");
            this.println("<span class=\"term-line-success\">[✓] Nmap done: 1 IP address (1 host up) scanned in 0.42 seconds. Zero critical CVEs found.</span>");
            if (window.soundFX) window.soundFX.playSuccess();
        }, 300);
    }

    cmdStatus() {
        const text = `
------------------------------------------------------------
[SYSTEM & SOC TELEMETRY]
------------------------------------------------------------
SOC DEFENSE LEVEL : <span class="term-line-success">ALPHA (100% OPERATIONAL)</span>
GATEWAY LATENCY   : 14ms (Direct Node PK-HYD)
ENCRYPTION STATUS : AES-256-GCM / SHA-384
AUTHENTICATED OPER: KINZA BUGHIO (BS CYBER SECURITY MUET)
SECURITY AUDITS   : OWASP Top 10 • Penetration Testing • Network Defense
STATUS CODES      : 200 OK // ZERO COMPROMISES
------------------------------------------------------------`;
        this.println(text);
    }

    cmdFlag() {
        this.println("<span class=\"term-line-flag\">🚩 CTF FLAG CAPTURED: CTF{k1nz4_bugh10_cyb3r_4n4ly5t_2026}</span>");
        this.println("<span class=\"term-line-success\">[+] Security verification clearance granted to operator.</span>");
        if (window.soundFX) window.soundFX.playSuccess();
    }

    cmdContact() {
        const p = HTB_DATA.profile;
        const text = `
------------------------------------------------------------
[DIRECT CONTACT CHANNELS]
------------------------------------------------------------
Email     : <a href="mailto:${p.email}" style="color:var(--htb-green);">${p.email}</a>
Location  : <span style="color:#FFF;">${p.location}</span>
LinkedIn  : <a href="${p.socials.linkedin}" target="_blank" style="color:var(--htb-cyan);">${p.socials.linkedin}</a>
GitHub    : <a href="${p.socials.github}" target="_blank" style="color:var(--htb-cyan);">${p.socials.github}</a>
Languages : English (Full Professional) | Urdu (Fluent)
------------------------------------------------------------`;
        this.println(text);
    }

    cmdClear() {
        this.output.innerHTML = "";
    }
}
