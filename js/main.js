/**
 * Portfolio Main Controller - Grounded in Kinza Bughio's CV (Downloads/CV/Kinza_Bughio_CV.pdf)
 * Hack The Box Theme styling with Google Material Icons & Real CV details
 */

// ==========================================================================
// 1. WEB AUDIO API SYNTHESIZER
// ==========================================================================
class SoundFX {
    constructor() {
        this.ctx = null;
        this.enabled = localStorage.getItem("htb_sound_enabled") === "true";
        this.updateBtnUI();
    }

    initContext() {
        if (!this.ctx) {
            const AudioCtx = window.AudioContext || window.webkitAudioContext;
            if (AudioCtx) this.ctx = new AudioCtx();
        }
        if (this.ctx && this.ctx.state === "suspended") {
            this.ctx.resume();
        }
    }

    toggle() {
        this.enabled = !this.enabled;
        localStorage.setItem("htb_sound_enabled", this.enabled);
        this.updateBtnUI();
        if (this.enabled) {
            this.initContext();
            this.playClick(600, 0.08);
        }
    }

    updateBtnUI() {
        const btn = document.getElementById("soundToggleBtn");
        if (btn) {
            btn.innerHTML = this.enabled 
                ? '<span class="material-symbols-outlined" style="font-size:1.1rem;color:var(--cyber-cyan);">volume_up</span> SFX: ON <span class="sound-equalizer"><span class="sound-bar"></span><span class="sound-bar"></span><span class="sound-bar"></span><span class="sound-bar"></span></span>' 
                : '<span class="material-symbols-outlined" style="font-size:1.1rem;">volume_off</span> SFX: OFF';
            btn.style.color = this.enabled ? "var(--cyber-cyan)" : "var(--text-muted)";
            btn.style.borderColor = this.enabled ? "var(--cyber-cyan)" : "var(--border-color)";
        }
    }

    playTone(freq, type, duration, gainVal = 0.04) {
        if (!this.enabled) return;
        try {
            this.initContext();
            if (!this.ctx) return;
            const osc = this.ctx.createOscillator();
            const gain = this.ctx.createGain();
            osc.type = type;
            osc.frequency.setValueAtTime(freq, this.ctx.currentTime);
            gain.gain.setValueAtTime(gainVal, this.ctx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, this.ctx.currentTime + duration);
            osc.connect(gain);
            gain.connect(this.ctx.destination);
            osc.start();
            osc.stop(this.ctx.currentTime + duration);
        } catch (e) {
            console.warn("Audio warning:", e);
        }
    }

    playClick(freq = 800, duration = 0.03) {
        this.playTone(freq, "sine", duration, 0.04);
    }

    playKey() {
        this.playTone(320 + Math.random() * 80, "triangle", 0.03, 0.02);
    }

    playSuccess() {
        if (!this.enabled) return;
        [523.25, 659.25, 783.99, 1046.50].forEach((freq, idx) => {
            setTimeout(() => {
                this.playTone(freq, "square", 0.15, 0.03);
            }, idx * 90);
        });
    }
}

// ==========================================================================
// 2. MATRIX CYBER CANVAS
// ==========================================================================
class MatrixCanvas {
    constructor(canvasId) {
        this.canvas = document.getElementById(canvasId);
        if (!this.canvas) return;
        this.ctx = this.canvas.getContext("2d");
        this.characters = "0101010101ABCDEFHIJKLMNOPQRSTUVWXYZ0123456789$#><{}/*&";
        this.fontSize = 14;
        this.columns = 0;
        this.drops = [];
        this.active = true;

        this.init();
        window.addEventListener("resize", () => this.resize());
    }

    init() {
        this.resize();
        this.loop = this.loop.bind(this);
        requestAnimationFrame(this.loop);
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
        this.columns = Math.floor(this.canvas.width / this.fontSize);
        this.drops = [];
        for (let i = 0; i < this.columns; i++) {
            this.drops[i] = Math.floor(Math.random() * -100);
        }
    }

    loop() {
        if (!this.active) return;
        const themeColors = window.__THEME_MATRIX__ || {
            fade: "rgba(7, 11, 18, 0.16)",
            primary: "rgba(147, 197, 253, 0.72)",
            secondary: "rgba(96, 165, 250, 0.55)"
        };
        this.ctx.fillStyle = themeColors.fade;
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.font = `${this.fontSize}px 'JetBrains Mono', monospace`;

        for (let i = 0; i < this.drops.length; i++) {
            const text = this.characters.charAt(Math.floor(Math.random() * this.characters.length));
            const x = i * this.fontSize;
            const y = this.drops[i] * this.fontSize;

            const rand = Math.random();
            if (rand > 0.95) {
                this.ctx.fillStyle = "#FFFFFF";
            } else if (rand > 0.55) {
                this.ctx.fillStyle = themeColors.primary;
            } else {
                this.ctx.fillStyle = themeColors.secondary;
            }

            this.ctx.fillText(text, x, y);

            if (y > this.canvas.height && Math.random() > 0.985) {
                this.drops[i] = 0;
            }
            this.drops[i]++;
        }

        setTimeout(() => {
            requestAnimationFrame(this.loop);
        }, 40);
    }
}

// ==========================================================================
// 3. TYPEWRITER EFFECT
// ==========================================================================
function initTypewriter() {
    const el = document.getElementById("typewriterText");
    if (!el) return;

    const phrases = [
        "Cybersecurity Analyst & Researcher",
        "Blockchain & Web3 Developer",
        "Technical Instructor & Educator",
        "IT Professional",
        "BS Cyber Security @ MUET Jamshoro (2022–2026)",
        "Ethical Hacking & Penetration Testing",
        "Network Security & Vulnerability Assessment"
    ];

    let phraseIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    let speed = 90;

    function type() {
        const current = phrases[phraseIndex];
        if (isDeleting) {
            el.textContent = current.substring(0, charIndex - 1);
            charIndex--;
            speed = 40;
        } else {
            el.textContent = current.substring(0, charIndex + 1);
            charIndex++;
            speed = 90;
        }

        if (!isDeleting && charIndex === current.length) {
            speed = 2200;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            phraseIndex = (phraseIndex + 1) % phrases.length;
            speed = 400;
        }

        setTimeout(type, speed);
    }

    type();
}

// ==========================================================================
// 4. STATS COUNTER ANIMATION (GOOGLE MATERIAL ICONS)
// ==========================================================================
function renderStats() {
    const container = document.getElementById("statsGrid");
    if (!container) return;

    container.innerHTML = HTB_DATA.stats.map(s => `
        <div class="stat-box">
            <div class="stat-icon">
                <span class="material-symbols-outlined" style="font-size:2rem;color:var(--htb-green);">${s.icon}</span>
            </div>
            <div class="stat-number" data-target="${s.value}">0${s.suffix || ""}</div>
            <div class="stat-label">${s.label}</div>
        </div>
    `).join("");

    const statBoxes = container.querySelectorAll(".stat-number");
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const target = parseInt(el.getAttribute("data-target"), 10);
                const suffix = el.textContent.replace(/[0-9]/g, "");
                let current = 0;
                const step = Math.max(1, Math.floor(target / 25));
                const timer = setInterval(() => {
                    current += step;
                    if (current >= target) {
                        el.textContent = target + suffix;
                        clearInterval(timer);
                    } else {
                        el.textContent = current + suffix;
                    }
                }, 35);
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.3 });

    statBoxes.forEach(box => observer.observe(box));
}

// ==========================================================================
// 5. WORK EXPERIENCE (ALL 4 ROLES)
// ==========================================================================
function renderExperience() {
    const container = document.getElementById("experienceContainer");
    if (!container) return;

    container.innerHTML = HTB_DATA.experience.map((exp, idx) => `
        <div class="experience-card" data-step="0${idx + 1}">
            <div class="exp-header">
                <div>
                    <div style="font-family:var(--font-mono);font-size:0.72rem;color:var(--cyber-cyan);letter-spacing:0.12em;margin-bottom:0.35rem;">
                        [OPERATIONAL DEPLOYMENT 0${idx + 1} // AUTH_VERIFIED]
                    </div>
                    <h3 class="exp-role">${exp.role}</h3>
                    <div class="exp-org">
                        <span style="color:var(--cyber-emerald);font-weight:600;">${exp.organization}</span> • <span style="color:var(--text-muted);">${exp.location}</span>
                    </div>
                </div>
                <span class="exp-date-pill">${exp.duration}</span>
            </div>
            <ul class="exp-bullets">
                ${exp.highlights.map(h => `<li>${h}</li>`).join("")}
            </ul>
        </div>
    `).join("");
}

// ==========================================================================
// 6. TECHNICAL PROJECTS (ALL 16 PROJECTS)
// ==========================================================================
let currentProjectFilter = "all";
let currentProjectSearch = "";

function renderProjects(filter = currentProjectFilter, search = currentProjectSearch) {
    const grid = document.getElementById("projectsGrid");
    if (!grid) return;

    let items = HTB_DATA.projects;
    if (filter !== "all") {
        const lower = filter.toLowerCase();
        items = items.filter(p => 
            p.category.toLowerCase().includes(lower) || 
            p.techStack.toLowerCase().includes(lower) ||
            p.tags.some(t => t.toLowerCase().includes(lower))
        );
    }

    if (search && search.trim() !== "") {
        const q = search.trim().toLowerCase();
        items = items.filter(p =>
            p.title.toLowerCase().includes(q) ||
            p.description.toLowerCase().includes(q) ||
            p.techStack.toLowerCase().includes(q) ||
            p.category.toLowerCase().includes(q) ||
            p.tags.some(t => t.toLowerCase().includes(q))
        );
    }

    if (items.length === 0) {
        grid.innerHTML = `
            <div style="grid-column:1/-1;text-align:center;padding:3rem 1.5rem;background:var(--bg-card);border:1px dashed var(--border-color);border-radius:16px;">
                <span class="material-symbols-outlined" style="font-size:2.4rem;color:var(--cyber-cyan);margin-bottom:0.5rem;">search_off</span>
                <div style="font-family:var(--font-mono);color:var(--text-primary);font-size:0.95rem;margin-bottom:0.35rem;">No matching projects found</div>
                <div style="color:var(--text-muted);font-size:0.82rem;">Try clearing your search or switching category tabs.</div>
            </div>
        `;
        return;
    }

    const getCatIcon = (cat) => {
        const c = cat.toLowerCase();
        if (c.includes("web3") || c.includes("blockchain")) return "token";
        if (c.includes("ai") || c.includes("vision") || c.includes("data")) return "neurology";
        if (c.includes("forensic")) return "fingerprint";
        if (c.includes("network")) return "lan";
        if (c.includes("web")) return "code";
        return "shield";
    };

    grid.innerHTML = items.map((p, idx) => `
        <div class="project-card project-card-split" data-id="${p.id}">
            <div class="project-visual-col">
                <div class="project-icon-tile">
                    <span class="material-symbols-outlined">${getCatIcon(p.category)}</span>
                </div>
                <span class="project-index-num">#${String(idx + 1).padStart(2, "0")}</span>
                <span class="project-date-mini">${p.date}</span>
            </div>
            <div class="project-body-col">
                <div class="project-card-top">
                    <span class="project-cat-badge">${p.category}</span>
                </div>
                <h3 class="project-title">${p.title}</h3>
                <p class="project-desc">${p.description}</p>

                <div class="project-tags">
                    ${p.tags.slice(0, 4).map(t => `<span class="vector-tag">${t}</span>`).join("")}
                </div>

                <div class="project-footer">
                    <button class="btn-writeup" onclick="openProjectModal('${p.id}')">
                        INSPECT INTEL →
                    </button>
                    ${p.repo ? `<a href="${p.repo}" target="_blank" rel="noopener noreferrer" class="btn-writeup" style="text-decoration:none;border-color:var(--border-light);color:var(--cyber-cyan);">GITHUB ↗</a>` : `<span style="font-family:var(--font-mono);font-size:0.68rem;color:var(--text-muted);">LOCAL / CV</span>`}
                </div>
            </div>
        </div>
    `).join("");
}

function initProjectFilterTabs() {
    const tabs = document.querySelectorAll(".filter-btn");
    tabs.forEach(tab => {
        tab.addEventListener("click", () => {
            tabs.forEach(t => t.classList.remove("active"));
            tab.classList.add("active");
            currentProjectFilter = tab.getAttribute("data-filter");
            if (window.soundFX) window.soundFX.playClick(750);
            renderProjects(currentProjectFilter, currentProjectSearch);
        });
    });

    const searchInput = document.getElementById("projectSearchInput");
    if (searchInput) {
        searchInput.addEventListener("input", (e) => {
            currentProjectSearch = e.target.value;
            renderProjects(currentProjectFilter, currentProjectSearch);
        });
    }
}

function openProjectModal(id) {
    const p = HTB_DATA.projects.find(item => item.id === id);
    if (!p) return;

    const modalBackdrop = document.getElementById("htbModalBackdrop");
    const modalContent = document.getElementById("htbModalContent");
    if (!modalBackdrop || !modalContent) return;

    if (window.soundFX) window.soundFX.playClick(900);

    modalContent.innerHTML = `
        <div class="modal-header">
            <div>
                <h3 class="modal-title">${p.title}</h3>
                <span class="difficulty-pill diff-easy" style="font-size:0.7rem;">${p.category}</span>
                <span style="font-family:var(--font-mono);font-size:0.75rem;color:var(--text-muted);margin-left:0.5rem;">${p.date}</span>
            </div>
            <button class="modal-close-btn" onclick="closeModal()" title="Close"><span class="material-symbols-outlined" style="font-size:1.1rem;">close</span></button>
        </div>
        <div class="modal-body">
            <h4>TECHNICAL OVERVIEW</h4>
            <p>${p.description}</p>

            <h4>TECH STACK & TOOLS</h4>
            <div class="machine-vectors" style="margin-top:0.5rem;">
                ${p.tags.map(t => `<span class="vector-tag" style="color:var(--htb-green);">${t}</span>`).join("")}
            </div>

            <h4>ACADEMIC & DEMO USE CASE</h4>
            <p style="background:rgba(159, 239, 0, 0.08);border:1px solid rgba(159, 239, 0, 0.2);padding:0.75rem;border-radius:4px;font-family:var(--font-mono);font-size:0.85rem;color:var(--htb-green);">
                ${p.useCase}
            </p>

            <h4>CODE REPOSITORY</h4>
            <p style="font-size:0.85rem;">
                View source implementation on GitHub: 
                <a href="${p.repo || HTB_DATA.profile.socials.github}" target="_blank" rel="noopener noreferrer" style="color:var(--htb-cyan);text-decoration:underline;word-break:break-all;">
                    ${p.repo || HTB_DATA.profile.socials.github}
                </a>
            </p>
        </div>
        <div class="modal-footer">
            <button class="htb-btn htb-btn-secondary" onclick="closeModal()">CLOSE INTEL</button>
        </div>
    `;

    modalBackdrop.classList.add("active");
}

function closeModal() {
    const modalBackdrop = document.getElementById("htbModalBackdrop");
    if (modalBackdrop) modalBackdrop.classList.remove("active");
}

// ==========================================================================
// 7. SKILLS INVENTORY (GOOGLE MATERIAL ICONS)
// ==========================================================================
function renderSkills() {
    const container = document.getElementById("skillsContainer");
    if (!container) return;

    container.innerHTML = HTB_DATA.skills.map(cat => `
        <div class="skill-category-card">
            <div class="skill-cat-header">
                <span class="material-symbols-outlined" style="font-size:1.75rem;color:var(--htb-green);">${cat.icon}</span>
                <h3 class="skill-cat-title">${cat.category}</h3>
            </div>
            <div class="skill-chips-grid">
                ${cat.items.map(item => `
                    <div class="skill-chip">
                        <span class="skill-chip-dot"></span>
                        <span>${item}</span>
                    </div>
                `).join("")}
            </div>
        </div>
    `).join("");
}

// ==========================================================================
// 8. CERTIFICATIONS (ALL 12 FROM CV)
// ==========================================================================
function renderCertifications() {
    const container = document.getElementById("certsGrid");
    if (!container) return;

    container.innerHTML = HTB_DATA.certifications.map(c => `
        <div class="cert-card">
            <div>
                <div class="cert-badge-top" style="color:#FFFFFF;font-size:1.1rem;display:flex;align-items:flex-start;gap:0.55rem;">
                    <span class="material-symbols-outlined" style="font-size:1.35rem;color:var(--cyber-cyan);flex-shrink:0;">verified</span>
                    <span>${c.title}</span>
                </div>
                <div class="cert-issuer">
                    <span style="color:var(--text-muted);">Issuing Authority:</span> 
                    <strong style="color:var(--cyber-emerald);">${c.issuer}</strong>
                </div>
            </div>
            <div class="cert-footer">
                <span class="cert-id" style="color:var(--cyber-cyan);font-weight:700;display:inline-flex;align-items:center;gap:0.35rem;">
                    <span style="width:6px;height:6px;border-radius:50%;background:var(--cyber-cyan);box-shadow:0 0 6px var(--cyber-cyan);"></span>
                    VERIFIED CREDENTIAL
                </span>
                <span class="cert-status" style="color:var(--text-muted);">${c.date}</span>
            </div>
        </div>
    `).join("");
}

// ==========================================================================
// 9. LANGUAGES & CONTACT FORM
// ==========================================================================
function renderLanguages() {
    const container = document.getElementById("languagesList");
    if (!container) return;

    container.innerHTML = HTB_DATA.profile.languages.map(l => `
        <div style="background:rgba(7, 11, 20, 0.8);border:1px solid var(--border-color);padding:0.85rem 1.15rem;border-radius:var(--radius-sm);margin-bottom:0.65rem;display:flex;justify-content:space-between;align-items:center;font-family:var(--font-mono);font-size:0.85rem;">
            <div style="display:flex;align-items:center;gap:0.5rem;">
                <span style="width:7px;height:7px;border-radius:50%;background:var(--cyber-cyan);box-shadow:0 0 6px var(--cyber-cyan);"></span>
                <span style="color:#FFF;font-weight:600;">${l.name}</span>
            </div>
            <span style="color:var(--cyber-emerald);font-size:0.76rem;background:rgba(16, 185, 129, 0.1);padding:0.25rem 0.75rem;border-radius:var(--radius-full);border:1px solid rgba(16, 185, 129, 0.35);font-weight:700;">${l.level}</span>
        </div>
    `).join("");
}

function escapeHtml(str) {
    return String(str)
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;")
        .replace(/'/g, "&#039;");
}

function initContactForm() {
    const form = document.getElementById("contactForm");
    const feedback = document.getElementById("contactFeedback");
    if (!form) return;

    form.addEventListener("submit", async (e) => {
        e.preventDefault();

        const submitBtn = form.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.innerHTML : "TRANSMIT MESSAGE →";

        const nameVal = document.getElementById("contactName")?.value || "";
        const emailVal = document.getElementById("contactEmail")?.value || "";
        const msgVal = document.getElementById("contactMsg")?.value || "";

        if (submitBtn) {
            submitBtn.disabled = true;
            submitBtn.innerHTML = `TRANSMITTING...`;
        }

        if (feedback) {
            feedback.style.display = "none";
        }

        const formData = new FormData(form);

        try {
            const response = await fetch(form.action, {
                method: "POST",
                body: formData,
                headers: {
                    "Accept": "application/json"
                }
            });

            if (response.ok) {
                if (window.soundFX) window.soundFX.playSuccess();
                if (feedback) {
                    feedback.style.display = "block";
                    feedback.innerHTML = `
                        <div class="term-line-success" style="background:#0B0E14;padding:1.25rem;border:1px solid var(--htb-green);border-radius:4px;font-family:var(--font-mono);font-size:0.85rem;line-height:1.6;">
                            <div style="font-weight:700;color:var(--htb-green);margin-bottom:0.5rem;font-size:0.95rem;">[+] TRANSMISSION DISPATCHED TO KINZA BUGHIO!</div>
                            <div>[+] <strong>Sender:</strong> ${escapeHtml(nameVal)} &lt;${escapeHtml(emailVal)}&gt;</div>
                            <div style="margin-top:0.3rem;">[+] <strong>Message:</strong> "${escapeHtml(msgVal)}"</div>
                            <div style="color:var(--text-muted);font-size:0.75rem;margin-top:0.5rem;border-top:1px solid var(--border-color, #1F2E44);padding-top:0.4rem;">[✓] Status: 200 OK • Delivered to kinzapython@gmail.com</div>
                        </div>
                    `;
                }
                form.reset();
            } else {
                const data = await response.json().catch(() => ({}));
                const errMsg = (data && data.errors) ? data.errors.map(err => err.message).join(", ") : "Unable to deliver message at this time.";
                if (feedback) {
                    feedback.style.display = "block";
                    feedback.innerHTML = `
                        <div style="background:#0B0E14;padding:1rem;border:1px solid var(--diff-hard, #FF3E3E);border-radius:4px;font-family:var(--font-mono);font-size:0.85rem;color:var(--diff-hard, #FF3E3E);">
                            [!] Transmission Error: ${escapeHtml(errMsg)}
                        </div>
                    `;
                }
            }
        } catch (err) {
            if (feedback) {
                feedback.style.display = "block";
                feedback.innerHTML = `
                    <div style="background:#0B0E14;padding:1rem;border:1px solid var(--diff-hard, #FF3E3E);border-radius:4px;font-family:var(--font-mono);font-size:0.85rem;color:var(--diff-hard, #FF3E3E);">
                        [!] Network error: Could not reach gateway. Please check your internet connection.
                    </div>
                `;
            }
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.innerHTML = originalBtnText;
            }
        }
    });
}

// ==========================================================================
// 10. ADVANCED CYBER HUD EFFECTS (SPOTLIGHT, CLOCK, SCROLL PROGRESS)
// ==========================================================================
function initCyberSpotlight() {
    const spotlight = document.getElementById("cyberSpotlight");
    if (!spotlight || window.matchMedia("(pointer: coarse)").matches) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;

    window.addEventListener("mousemove", (e) => {
        targetX = e.clientX;
        targetY = e.clientY;
    });

    function render() {
        currentX += (targetX - currentX) * 0.15;
        currentY += (targetY - currentY) * 0.15;
        spotlight.style.transform = `translate3d(${currentX}px, ${currentY}px, 0)`;
        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
}

function initLiveClock() {
    const clockEl = document.getElementById("liveClock");
    if (!clockEl) return;

    function update() {
        const now = new Date();
        const hours = String(now.getUTCHours()).padStart(2, "0");
        const minutes = String(now.getUTCMinutes()).padStart(2, "0");
        const seconds = String(now.getUTCSeconds()).padStart(2, "0");
        clockEl.textContent = `${hours}:${minutes}:${seconds} UTC`;
    }
    update();
    setInterval(update, 1000);
}

function initScrollProgressAndBackToTop() {
    const progressBar = document.getElementById("scrollProgressBar");
    const backToTopBtn = document.getElementById("backToTopBtn");

    window.addEventListener("scroll", () => {
        const scrollTop = window.scrollY || document.documentElement.scrollTop;
        const scrollHeight = document.documentElement.scrollHeight - document.documentElement.clientHeight;
        const progress = scrollHeight > 0 ? (scrollTop / scrollHeight) * 100 : 0;

        if (progressBar) {
            progressBar.style.width = `${progress}%`;
        }

        if (backToTopBtn) {
            if (scrollTop > 400) {
                backToTopBtn.classList.add("visible");
            } else {
                backToTopBtn.classList.remove("visible");
            }
        }
    }, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener("click", () => {
            window.scrollTo({ top: 0, behavior: "smooth" });
            if (window.soundFX) window.soundFX.playClick(800);
        });
    }
}

// ==========================================================================
// 11. INITIALIZATION
// ==========================================================================
document.addEventListener("DOMContentLoaded", () => {
    window.soundFX = new SoundFX();
    const soundBtn = document.getElementById("soundToggleBtn");
    if (soundBtn) {
        soundBtn.addEventListener("click", () => window.soundFX.toggle());
    }

    document.addEventListener("click", (e) => {
        if (e.target.closest("button") || e.target.closest(".nav-link")) {
            if (window.soundFX) window.soundFX.playClick(650, 0.03);
        }
    });

    window.matrixBg = new MatrixCanvas("matrixCanvas");

    initCyberSpotlight();
    initLiveClock();
    initScrollProgressAndBackToTop();
    initTypewriter();
    renderStats();
    renderExperience();
    renderProjects();
    initProjectFilterTabs();
    renderSkills();
    renderCertifications();
    renderLanguages();
    initContactForm();

    window.terminal = new HtbTerminal("terminalContainer", "terminalInput", "terminalOutput");
    window.terminal.renderBanner();

    document.querySelectorAll(".quick-cmd-btn").forEach(btn => {
        btn.addEventListener("click", () => {
            const cmd = btn.getAttribute("data-cmd");
            if (window.terminal && cmd) {
                window.terminal.execute(cmd);
                const termInput = document.getElementById("terminalInput");
                if (termInput) termInput.focus();
            }
        });
    });

    const mobileBtn = document.getElementById("mobileMenuBtn");
    const navLinks = document.getElementById("navLinks");
    if (mobileBtn && navLinks) {
        mobileBtn.addEventListener("click", () => {
            navLinks.classList.toggle("mobile-open");
        });
    }

    const modalBackdrop = document.getElementById("htbModalBackdrop");
    if (modalBackdrop) {
        modalBackdrop.addEventListener("click", (e) => {
            if (e.target === modalBackdrop) closeModal();
        });
    }
    document.addEventListener("keydown", (e) => {
        if (e.key === "Escape") closeModal();
    });
});
