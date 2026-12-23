/**
 * interactions.js — Dynamic & Interactive Enhancements
 * Kinza Bughio // Cybersecurity Analyst Portfolio
 * Features: Scroll-Reveal, Counter, 3D Tilt, Cursor Trail, Scroll-Spy, Glitch, Toast
 */

// ==========================================================================
// 1. SCROLL-REVEAL — sections animate in as you scroll
// ==========================================================================
function initScrollReveal() {
    const revealEls = document.querySelectorAll(
        '.slide-from-left, .slide-from-right, .slide-zoom-in, .scroll-reveal-item, .bento-cube-card, .globe-pillar-item, .stat-box, .experience-card, .skill-category-card, .project-card, .cert-card, .section-header, .contact-card-item, .telemetry-card, .defense-gauge-card, .quick-shell-card, .terminal-window'
    );

    revealEls.forEach((el, i) => {
        const isDirectional = el.classList.contains('scroll-reveal-item') ||
            el.classList.contains('slide-from-left') ||
            el.classList.contains('slide-from-right') ||
            el.classList.contains('slide-zoom-in');
        if (isDirectional) {
            el.style.transitionDelay = `${(i % 4) * 0.06}s`;
        } else {
            el.style.opacity = '0';
            el.style.transform = 'translateY(34px) scale(0.98)';
            el.style.transition = `opacity 0.65s cubic-bezier(0.16,1,0.3,1) ${(i % 5) * 0.07}s, transform 0.65s cubic-bezier(0.16,1,0.3,1) ${(i % 5) * 0.07}s`;
        }
    });

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                if (el.classList.contains('scroll-reveal-item')) {
                    el.classList.add('revealed');
                } else if (el.classList.contains('slide-from-left') || el.classList.contains('slide-from-right') || el.classList.contains('slide-zoom-in')) {
                    el.classList.add('slide-revealed');
                } else {
                    el.style.opacity = '1';
                    el.style.transform = 'translateY(0) scale(1)';
                }
                observer.unobserve(el);
            }
        });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    revealEls.forEach(el => observer.observe(el));
}

// ==========================================================================
// 2. COUNTER ANIMATION — stats count up when visible
// ==========================================================================
function animateCounter(el, from, to, duration, suffix = '') {
    const start = performance.now();
    const update = (now) => {
        const elapsed = now - start;
        const progress = Math.min(elapsed / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = Math.round(from + (to - from) * eased) + suffix;
        if (progress < 1) requestAnimationFrame(update);
    };
    requestAnimationFrame(update);
}

function initCounterAnimation() {
    const statsEls = document.querySelectorAll('.stat-value');
    if (!statsEls.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !entry.target.dataset.counted) {
                entry.target.dataset.counted = 'true';
                const raw = entry.target.textContent.trim();
                const num = parseFloat(raw.replace(/[^0-9.]/g, ''));
                const suffix = raw.replace(/[0-9.]/g, '');
                if (!isNaN(num)) animateCounter(entry.target, 0, num, 1200, suffix);
            }
        });
    }, { threshold: 0.5 });

    statsEls.forEach(el => observer.observe(el));
}

// ==========================================================================
// 3. 3D TILT EFFECT on Skill Cards
// ==========================================================================
function initTiltEffect() {
    const cards = document.querySelectorAll('.skill-category-card, .project-card, .cert-card');

    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const cx = rect.width / 2;
            const cy = rect.height / 2;
            const rotX = ((y - cy) / cy) * -7;
            const rotY = ((x - cx) / cx) * 7;
            card.style.transform = `perspective(800px) rotateX(${rotX}deg) rotateY(${rotY}deg) translateY(-4px) scale(1.02)`;
            card.style.transition = 'transform 0.1s ease';
        });

        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(800px) rotateX(0deg) rotateY(0deg) translateY(0) scale(1)';
            card.style.transition = 'transform 0.45s cubic-bezier(0.16,1,0.3,1)';
        });
    });
}

// ==========================================================================
// 4. CURSOR TRAIL — cyber dots follow cursor
// ==========================================================================
function initCursorTrail() {
    // Only on non-touch / desktop
    if (window.matchMedia('(hover: none)').matches) return;

    const TRAIL_COUNT = 10;
    const trail = [];

    for (let i = 0; i < TRAIL_COUNT; i++) {
        const dot = document.createElement('div');
        dot.className = 'cursor-trail-dot';
        dot.style.cssText = `
            position: fixed;
            width: ${6 - i * 0.4}px;
            height: ${6 - i * 0.4}px;
            border-radius: 50%;
            background: rgba(0, 242, 254, ${0.7 - i * 0.06});
            box-shadow: 0 0 ${4 + i}px rgba(0,242,254,0.5);
            pointer-events: none;
            z-index: 9998;
            transform: translate(-50%,-50%);
            transition: opacity 0.3s ease;
        `;
        document.body.appendChild(dot);
        trail.push({ el: dot, x: 0, y: 0 });
    }

    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    let running = true;
    const animate = () => {
        if (!running) return;
        let prevX = mouseX, prevY = mouseY;
        trail.forEach((dot, i) => {
            const speed = 0.35 - i * 0.025;
            dot.x += (prevX - dot.x) * (speed + 0.1);
            dot.y += (prevY - dot.y) * (speed + 0.1);
            dot.el.style.left = dot.x + 'px';
            dot.el.style.top = dot.y + 'px';
            prevX = dot.x;
            prevY = dot.y;
        });
        requestAnimationFrame(animate);
    };
    animate();
}

// ==========================================================================
// 5. SCROLL-SPY — highlight active nav link based on scroll position
// ==========================================================================
function initScrollSpy() {
    const sections = document.querySelectorAll('section[id], header[id]');
    const navLinks = document.querySelectorAll('.nav-link');

    if (!sections.length || !navLinks.length) return;

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => link.classList.remove('active'));
                const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
                if (active) active.classList.add('active');
            }
        });
    }, { threshold: 0.35 });

    sections.forEach(section => observer.observe(section));
}

// ==========================================================================
// 6. GLITCH EFFECT — on the main name in hero
// ==========================================================================
function initGlitchEffect() {
    const name = document.querySelector('.handle-glow');
    if (!name) return;

    name.setAttribute('data-text', name.textContent);
    name.classList.add('glitch-text');

    // Randomly trigger glitch
    const triggerGlitch = () => {
        name.classList.add('glitching');
        setTimeout(() => name.classList.remove('glitching'), 400);
        const next = 4000 + Math.random() * 8000;
        setTimeout(triggerGlitch, next);
    };
    setTimeout(triggerGlitch, 3000);
}

// ==========================================================================
// 7. TOAST NOTIFICATION SYSTEM
// ==========================================================================
function showToast(message, type = 'info', duration = 3200) {
    let container = document.getElementById('toastContainer');
    if (!container) {
        container = document.createElement('div');
        container.id = 'toastContainer';
        container.style.cssText = `
            position: fixed; bottom: 5.5rem; right: 1.5rem;
            display: flex; flex-direction: column; gap: 0.6rem;
            z-index: 9999; pointer-events: none;
        `;
        document.body.appendChild(container);
    }

    const colorMap = {
        info:    { border: '#00F2FE', bg: 'rgba(0,242,254,0.1)',   icon: 'info' },
        success: { border: '#10B981', bg: 'rgba(16,185,129,0.1)',  icon: 'check_circle' },
        warn:    { border: '#F59E0B', bg: 'rgba(245,158,11,0.1)',  icon: 'warning' },
        error:   { border: '#F43F5E', bg: 'rgba(244,63,94,0.1)',   icon: 'error' },
    };
    const c = colorMap[type] || colorMap.info;

    const toast = document.createElement('div');
    toast.style.cssText = `
        display: flex; align-items: center; gap: 0.65rem;
        background: rgba(7,11,20,0.95);
        border: 1px solid ${c.border};
        background-color: ${c.bg};
        backdrop-filter: blur(16px);
        color: #F1F5F9;
        padding: 0.75rem 1.15rem;
        border-radius: 8px;
        font-family: 'JetBrains Mono', monospace;
        font-size: 0.78rem;
        box-shadow: 0 6px 25px rgba(0,0,0,0.7), 0 0 12px ${c.border}44;
        pointer-events: auto;
        opacity: 0;
        transform: translateX(30px);
        transition: all 0.35s cubic-bezier(0.16,1,0.3,1);
        max-width: 320px;
        cursor: pointer;
    `;
    toast.innerHTML = `<span class="material-symbols-outlined" style="font-size:1.1rem;color:${c.border};">${c.icon}</span>${message}`;
    container.appendChild(toast);

    requestAnimationFrame(() => {
        toast.style.opacity = '1';
        toast.style.transform = 'translateX(0)';
    });

    const dismiss = () => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(30px)';
        setTimeout(() => toast.remove(), 350);
    };

    toast.addEventListener('click', dismiss);
    setTimeout(dismiss, duration);
}

// Attach toasts to CTA buttons
function initCTAToasts() {
    document.querySelectorAll('.hero-cta-primary, .hero-cta-secondary').forEach(btn => {
        btn.addEventListener('click', () => {
            if (btn.classList.contains('hero-cta-primary')) {
                showToast('📡 Opening secure contact channel…', 'info');
            } else {
                showToast('📄 Downloading Dossier / CV…', 'success');
            }
        });
    });

    // Quick-cmd buttons
    document.querySelectorAll('.quick-cmd-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            showToast(`⌨ Executing: ${btn.textContent.trim()}`, 'info', 2200);
        });
    });
}

// ==========================================================================
// 8. SECTION HEADING GLITCH-SCAN (one-time on first view)
// ==========================================================================
function initHeadingScan() {
    const headings = document.querySelectorAll('.section-heading');
    const seen = new Set();
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !seen.has(entry.target)) {
                seen.add(entry.target);
                const el = entry.target;
                const original = el.textContent;
                const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789!@#$%';
                let iter = 0;
                const interval = setInterval(() => {
                    el.textContent = original.split('').map((c, i) => {
                        if (c === ' ') return ' ';
                        if (i < iter) return original[i];
                        return chars[Math.floor(Math.random() * chars.length)];
                    }).join('');
                    if (iter >= original.length) {
                        clearInterval(interval);
                        el.textContent = original;
                    }
                    iter += 0.5;
                }, 40);
            }
        });
    }, { threshold: 0.5 });
    headings.forEach(h => observer.observe(h));
}

// ==========================================================================
// 9. PROGRESS BARS ANIMATE ON SCROLL (defense readiness)
// ==========================================================================
function initProgressBars() {
    const fills = document.querySelectorAll('.defense-fill');
    fills.forEach(fill => {
        const target = fill.style.width;
        fill.style.width = '0%';
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => { fill.style.width = target; }, 200);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });
        observer.observe(fill);
    });
}

// ==========================================================================
// 10. SMOOTH MOBILE NAV — close on link click, outside click & toggle icon
// ==========================================================================
function initMobileNavClose() {
    const navLinks = document.getElementById('navLinks');
    const mobileBtn = document.getElementById('mobileMenuBtn');
    if (!navLinks) return;

    const iconSpan = mobileBtn ? mobileBtn.querySelector('.material-symbols-outlined') : null;

    const updateIcon = () => {
        if (!iconSpan) return;
        if (navLinks.classList.contains('mobile-open')) {
            iconSpan.textContent = 'close';
        } else {
            iconSpan.textContent = 'menu';
        }
    };

    if (mobileBtn) {
        mobileBtn.addEventListener('click', () => {
            setTimeout(updateIcon, 10);
        });
    }

    navLinks.querySelectorAll('.nav-link').forEach(link => {
        link.addEventListener('click', () => {
            navLinks.classList.remove('mobile-open');
            updateIcon();
        });
    });

    document.addEventListener('click', (e) => {
        if (navLinks.classList.contains('mobile-open')) {
            if (!navLinks.contains(e.target) && !mobileBtn?.contains(e.target)) {
                navLinks.classList.remove('mobile-open');
                updateIcon();
            }
        }
    });
}

// ==========================================================================
// 11. HACKER TEXT SCRAMBLE / DECRYPT on Hover
// ==========================================================================
function initHackerScramble() {
    const chars = "01010101XYZ_#@!$*&";
    const scrambleEls = document.querySelectorAll("[data-scramble]");

    scrambleEls.forEach(el => {
        const numSpan = el.querySelector(".nav-num");
        const prefix = numSpan ? numSpan.outerHTML : "";
        const originalText = el.textContent.replace(/^\d{2}/, "").trim();
        let interval = null;

        el.addEventListener("mouseenter", () => {
            let iteration = 0;
            clearInterval(interval);

            interval = setInterval(() => {
                const scrambled = originalText.split("").map((char, index) => {
                    if (index < iteration) return originalText[index];
                    if (char === " ") return " ";
                    return chars[Math.floor(Math.random() * chars.length)];
                }).join("");

                el.innerHTML = prefix + scrambled;

                if (iteration >= originalText.length) {
                    clearInterval(interval);
                    el.innerHTML = prefix + originalText;
                }
                iteration += 1 / 2;
            }, 30);
        });

        el.addEventListener("mouseleave", () => {
            clearInterval(interval);
            el.innerHTML = prefix + originalText;
        });
    });
}

// ==========================================================================
// 12. LIVE PING SIMULATOR (Sub-header Telemetry Ticker)
// ==========================================================================
// ==========================================================================
// 12. NAVBAR SCROLL CLASS — add .scrolled when user scrolls past 10px
// ==========================================================================
function initNavbarScroll() {
    const nav = document.getElementById('mainNav');
    if (!nav) return;
    window.addEventListener('scroll', () => {
        if (window.scrollY > 10) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    }, { passive: true });
}

// ==========================================================================
// 13. LOCKED HEX ICE THEME
// ==========================================================================
function initThemeSwitcher() {
    document.documentElement.setAttribute('data-theme', 'hex-ice');
    window.__THEME_MATRIX__ = {
        fade: 'rgba(7, 11, 18, 0.16)',
        primary: 'rgba(147, 197, 253, 0.72)',
        secondary: 'rgba(96, 165, 250, 0.55)'
    };
}

function initInteractive3DCube() {
    const card = document.getElementById('bentoCubeCard');
    const cube = document.getElementById('interactive3DCube');
    if (!card || !cube) return;

    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        cube.style.animation = 'none';
        cube.style.transform = `rotateX(${-y * 65 - 15}deg) rotateY(${x * 95}deg)`;
    });

    card.addEventListener('mouseleave', () => {
        cube.style.animation = 'spin3DCube 14s linear infinite';
        cube.style.transform = '';
    });
}

function initInteractive3DGlobe() {
    const canvas = document.getElementById('interactiveGlobeCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    const cx = w / 2;
    const cy = h / 2;
    const radius = 84;

    // Generate Fibonacci sphere points
    const points = [];
    const numPoints = 180;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < numPoints; i++) {
        const y = 1 - (i / (numPoints - 1)) * 2;
        const r = Math.sqrt(1 - y * y);
        const theta = goldenAngle * i;
        points.push({
            x: Math.cos(theta) * r,
            y: y,
            z: Math.sin(theta) * r
        });
    }

    let angleY = 0;
    let angleX = 0.25;
    let targetSpeed = 0.006;

    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        const mx = (e.clientX - rect.left) / rect.width - 0.5;
        const my = (e.clientY - rect.top) / rect.height - 0.5;
        targetSpeed = 0.008 + mx * 0.03;
        angleX = 0.25 + my * 0.6;
    });

    canvas.addEventListener('mouseleave', () => {
        targetSpeed = 0.006;
        angleX = 0.25;
    });

    function drawGlobe() {
        ctx.clearRect(0, 0, w, h);
        const accent = getComputedStyle(document.documentElement).getPropertyValue('--cyber-cyan').trim() || '#93C5FD';

        // Outer ambient sphere glow
        const grad = ctx.createRadialGradient(cx - 20, cy - 20, 12, cx, cy, radius + 18);
        grad.addColorStop(0, 'rgba(255, 255, 255, 0.08)');
        grad.addColorStop(0.7, 'rgba(147, 197, 253, 0.06)');
        grad.addColorStop(1, 'transparent');
        ctx.fillStyle = grad;
        ctx.beginPath();
        ctx.arc(cx, cy, radius + 16, 0, Math.PI * 2);
        ctx.fill();

        // Orbital ring
        ctx.save();
        ctx.translate(cx, cy);
        ctx.rotate(-0.35);
        ctx.scale(1, 0.32);
        ctx.beginPath();
        ctx.arc(0, 0, radius + 28, 0, Math.PI * 2);
        ctx.strokeStyle = accent;
        ctx.globalAlpha = 0.38;
        ctx.lineWidth = 1.4;
        ctx.stroke();
        ctx.restore();

        // Rotate & project sphere points
        const cosY = Math.cos(angleY);
        const sinY = Math.sin(angleY);
        const cosX = Math.cos(angleX);
        const sinX = Math.sin(angleX);

        for (let i = 0; i < points.length; i++) {
            const p = points[i];
            const x1 = p.x * cosY - p.z * sinY;
            const z1 = p.z * cosY + p.x * sinY;
            const y2 = p.y * cosX - z1 * sinX;
            const z2 = z1 * cosX + p.y * sinX;

            const depth = (z2 + 1) / 2;
            const px = cx + x1 * radius;
            const py = cy + y2 * radius;

            ctx.beginPath();
            ctx.arc(px, py, 1.1 + depth * 1.6, 0, Math.PI * 2);
            ctx.fillStyle = depth > 0.72 ? '#FFFFFF' : accent;
            ctx.globalAlpha = 0.18 + depth * 0.78;
            ctx.fill();
        }
        ctx.globalAlpha = 1;

        angleY += targetSpeed;
        requestAnimationFrame(drawGlobe);
    }

    drawGlobe();
}

function initSkillChipsInteractive() {
    document.addEventListener('click', (e) => {
        const chip = e.target.closest('.skill-chip');
        if (!chip) return;
        const wasActive = chip.classList.contains('skill-active');
        document.querySelectorAll('.skill-chip.skill-active').forEach(c => c.classList.remove('skill-active'));
        if (!wasActive) {
            chip.classList.add('skill-active');
            if (window.soundFX) window.soundFX.playClick(820);
        }
    });
}

function initSlideNavRail() {
    const rail = document.getElementById('slideNavRail');
    if (!rail) return;
    const dots = Array.from(rail.querySelectorAll('.slide-dot'));
    const targets = dots.map(d => document.getElementById(d.getAttribute('data-target'))).filter(Boolean);

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            const targetEl = document.getElementById(dot.getAttribute('data-target'));
            if (targetEl) {
                if (window.soundFX) window.soundFX.playClick(780);
                targetEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    const updateActiveDot = () => {
        const scrollMid = window.scrollY + window.innerHeight * 0.35;
        let currentId = targets[0]?.id || 'profile';
        for (const sec of targets) {
            if (sec.offsetTop <= scrollMid) {
                currentId = sec.id;
            }
        }
        dots.forEach(d => {
            d.classList.toggle('active', d.getAttribute('data-target') === currentId);
        });
    };

    window.addEventListener('scroll', updateActiveDot, { passive: true });
    updateActiveDot();
}

function initCardSpotlights() {
    document.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.project-card, .experience-card, .bento-cube-card, .chapter-card, .software-group-card, .access-feature-card');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        card.style.setProperty('--mouse-x', `${e.clientX - rect.left}px`);
        card.style.setProperty('--mouse-y', `${e.clientY - rect.top}px`);
    });
}

function initNeuralMeshOverlay() {
    if (document.getElementById('neuralMeshCanvas')) return;

    const canvas = document.createElement('canvas');
    canvas.id = 'neuralMeshCanvas';
    document.body.prepend(canvas);

    const ctx = canvas.getContext('2d');
    let w = 0, h = 0;
    const isMobile = window.innerWidth < 768;
    const nodeCount = isMobile ? 24 : 52;
    const maxDist = isMobile ? 110 : 145;
    const mouse = { x: -9999, y: -9999 };
    const nodes = [];

    const resize = () => {
        w = canvas.width = window.innerWidth;
        h = canvas.height = window.innerHeight;
    };
    resize();
    window.addEventListener('resize', resize, { passive: true });

    window.addEventListener('mousemove', (e) => {
        mouse.x = e.clientX;
        mouse.y = e.clientY;
    }, { passive: true });

    window.addEventListener('mouseleave', () => {
        mouse.x = -9999;
        mouse.y = -9999;
    });

    for (let i = 0; i < nodeCount; i++) {
        nodes.push({
            x: Math.random() * w,
            y: Math.random() * h,
            vx: (Math.random() - 0.5) * 0.45,
            vy: (Math.random() - 0.5) * 0.45,
            r: 1.2 + Math.random() * 1.4
        });
    }

    function step() {
        ctx.clearRect(0, 0, w, h);

        for (let i = 0; i < nodes.length; i++) {
            const n = nodes[i];
            n.x += n.vx;
            n.y += n.vy;

            if (n.x < 0 || n.x > w) n.vx *= -1;
            if (n.y < 0 || n.y > h) n.vy *= -1;

            // Connect to nearby nodes
            for (let j = i + 1; j < nodes.length; j++) {
                const m = nodes[j];
                const dx = n.x - m.x;
                const dy = n.y - m.y;
                const dist = Math.hypot(dx, dy);
                if (dist < maxDist) {
                    ctx.beginPath();
                    ctx.moveTo(n.x, n.y);
                    ctx.lineTo(m.x, m.y);
                    ctx.strokeStyle = `rgba(147, 197, 253, ${(1 - dist / maxDist) * 0.22})`;
                    ctx.lineWidth = 0.85;
                    ctx.stroke();
                }
            }

            // Connect to mouse cursor
            const mdx = n.x - mouse.x;
            const mdy = n.y - mouse.y;
            const mdist = Math.hypot(mdx, mdy);
            if (mdist < 175) {
                ctx.beginPath();
                ctx.moveTo(n.x, n.y);
                ctx.lineTo(mouse.x, mouse.y);
                ctx.strokeStyle = `rgba(191, 219, 254, ${(1 - mdist / 175) * 0.42})`;
                ctx.lineWidth = 1.1;
                ctx.stroke();
            }

            ctx.beginPath();
            ctx.arc(n.x, n.y, n.r, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(147, 197, 253, 0.55)';
            ctx.fill();
        }

        requestAnimationFrame(step);
    }

    requestAnimationFrame(step);
}

function initMagneticButtons() {
    if (window.innerWidth < 768) return;
    document.querySelectorAll('.htb-btn').forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const dx = (e.clientX - rect.left - rect.width / 2) * 0.18;
            const dy = (e.clientY - rect.top - rect.height / 2) * 0.22;
            btn.style.transform = `translate(${dx}px, ${dy}px)`;
        });
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

function initClickRipple() {
    document.addEventListener('click', (e) => {
        const ripple = document.createElement('span');
        ripple.className = 'cyber-click-ripple';
        ripple.style.left = `${e.clientX}px`;
        ripple.style.top = `${e.clientY}px`;
        document.body.appendChild(ripple);
        setTimeout(() => ripple.remove(), 680);
    });
}

function initTerminal3DTorus() {
    const canvas = document.getElementById('terminal3DCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width;
    const h = canvas.height;
    let A = 0, B = 0, speedBoost = 1;

    canvas.addEventListener('mousemove', () => { speedBoost = 2.6; });
    canvas.addEventListener('mouseleave', () => { speedBoost = 1; });

    function render() {
        ctx.clearRect(0, 0, w, h);
        const R1 = 16, R2 = 34, K2 = 125, K1 = 105;
        const cosA = Math.cos(A), sinA = Math.sin(A);
        const cosB = Math.cos(B), sinB = Math.sin(B);

        for (let theta = 0; theta < Math.PI * 2; theta += 0.28) {
            const cost = Math.cos(theta), sint = Math.sin(theta);
            for (let phi = 0; phi < Math.PI * 2; phi += 0.16) {
                const cosp = Math.cos(phi), sinp = Math.sin(phi);
                const cx = R2 + R1 * cost;
                const cy = R1 * sint;
                const x = cx * (cosB * cosp + sinA * sinB * sinp) - cy * cosA * sinB;
                const y = cx * (sinB * cosp - sinA * cosB * sinp) + cy * cosA * cosB;
                const z = K2 + cosA * cx * sinp + cy * sinA;
                const ooz = 1 / z;
                const px = w / 2 + K1 * ooz * x;
                const py = h / 2 - K1 * ooz * y;
                const lum = Math.max(0.15, Math.min(0.95, (ooz * 110 - 0.35)));
                ctx.fillStyle = lum > 0.72 ? `rgba(255,255,255,${lum})` : `rgba(147,197,253,${lum})`;
                ctx.fillRect(px, py, 1.8, 1.8);
            }
        }
        A += 0.022 * speedBoost;
        B += 0.015 * speedBoost;
        requestAnimationFrame(render);
    }
    requestAnimationFrame(render);
}

function initContact3DCrystal() {
    const canvas = document.getElementById('contact3DCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2;

    const verts = [
        [0, -46, 0], [36, 0, 0], [0, 0, 36], [-36, 0, 0], [0, 0, -36], [0, 46, 0]
    ];
    const edges = [
        [0,1],[0,2],[0,3],[0,4],
        [5,1],[5,2],[5,3],[5,4],
        [1,2],[2,3],[3,4],[4,1]
    ];
    let rotY = 0, rotX = 0.28, hoverBoost = 1;

    canvas.addEventListener('mousemove', () => { hoverBoost = 2.4; });
    canvas.addEventListener('mouseleave', () => { hoverBoost = 1; });

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const cosY = Math.cos(rotY), sinY = Math.sin(rotY);
        const cosX = Math.cos(rotX), sinX = Math.sin(rotX);

        const proj = verts.map(([vx, vy, vz]) => {
            const x1 = vx * cosY - vz * sinY;
            const z1 = vz * cosY + vx * sinY;
            const y2 = vy * cosX - z1 * sinX;
            const z2 = z1 * cosX + vy * sinX;
            const scale = 150 / (150 + z2);
            return [cx + x1 * scale, cy + y2 * scale, z2];
        });

        edges.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(proj[i][0], proj[i][1]);
            ctx.lineTo(proj[j][0], proj[j][1]);
            ctx.strokeStyle = 'rgba(147, 197, 253, 0.78)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
        });

        proj.forEach(([px, py]) => {
            ctx.beginPath();
            ctx.arc(px, py, 3, 0, Math.PI * 2);
            ctx.fillStyle = '#FFFFFF';
            ctx.fill();
        });

        rotY += 0.02 * hoverBoost;
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
}

function init3DCardTilt() {
    if (window.innerWidth < 768) return;
    document.addEventListener('mousemove', (e) => {
        const card = e.target.closest('.project-card-split, .cert-card, .stat-box');
        if (!card) return;
        const rect = card.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(900px) rotateX(${-y * 6}deg) rotateY(${x * 6}deg) translateY(-5px)`;
    });
    document.addEventListener('mouseout', (e) => {
        const card = e.target.closest('.project-card-split, .cert-card, .stat-box');
        if (card && !card.contains(e.relatedTarget)) {
            card.style.transform = '';
        }
    });
}

function initExp3DHelix() {
    const canvas = document.getElementById('exp3DCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    let phase = 0, boost = 1;

    canvas.addEventListener('mousemove', () => { boost = 2.4; });
    canvas.addEventListener('mouseleave', () => { boost = 1; });

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const cx = w / 2;
        const steps = 16;
        const topY = 18;
        const spanY = h - 36;
        const amp = 32;

        for (let i = 0; i < steps; i++) {
            const t = i / (steps - 1);
            const y = topY + t * spanY;
            const ang = phase + t * Math.PI * 2.4;
            const x1 = cx + Math.sin(ang) * amp;
            const z1 = Math.cos(ang);
            const x2 = cx + Math.sin(ang + Math.PI) * amp;
            const z2 = Math.cos(ang + Math.PI);

            // Base-pair rung
            ctx.beginPath();
            ctx.moveTo(x1, y);
            ctx.lineTo(x2, y);
            ctx.strokeStyle = 'rgba(147, 197, 253, 0.32)';
            ctx.lineWidth = 1.1;
            ctx.stroke();

            // Strand 1 node
            ctx.beginPath();
            ctx.arc(x1, y, 2.2 + (z1 + 1) * 1.1, 0, Math.PI * 2);
            ctx.fillStyle = z1 > 0 ? '#FFFFFF' : 'rgba(147, 197, 253, 0.7)';
            ctx.fill();

            // Strand 2 node
            ctx.beginPath();
            ctx.arc(x2, y, 2.2 + (z2 + 1) * 1.1, 0, Math.PI * 2);
            ctx.fillStyle = z2 > 0 ? 'rgba(96, 165, 250, 0.95)' : 'rgba(96, 165, 250, 0.45)';
            ctx.fill();
        }
        phase += 0.04 * boost;
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
}

function initProject3DSphere() {
    const canvas = document.getElementById('project3DCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2;

    // Nested 3D rotating cube-in-cube wireframe
    const makeCube = (s) => [
        [-s,-s,-s],[s,-s,-s],[s,s,-s],[-s,s,-s],
        [-s,-s,s],[s,-s,s],[s,s,s],[-s,s,s]
    ];
    const outer = makeCube(32);
    const inner = makeCube(16);
    const edges = [[0,1],[1,2],[2,3],[3,0],[4,5],[5,6],[6,7],[7,4],[0,4],[1,5],[2,6],[3,7]];
    let a = 0, b = 0, boost = 1;

    canvas.addEventListener('mousemove', () => { boost = 2.5; });
    canvas.addEventListener('mouseleave', () => { boost = 1; });

    const project = (pts, ax, ay) => {
        const cxA = Math.cos(ax), sxA = Math.sin(ax);
        const cyB = Math.cos(ay), syB = Math.sin(ay);
        return pts.map(([x, y, z]) => {
            const x1 = x * cyB - z * syB;
            const z1 = z * cyB + x * syB;
            const y2 = y * cxA - z1 * sxA;
            const z2 = z1 * cxA + y * sxA;
            const sc = 160 / (160 + z2);
            return [cx + x1 * sc, cy + y2 * sc];
        });
    };

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const pOut = project(outer, a, b);
        const pIn = project(inner, -a * 1.3, -b * 1.3);

        ctx.strokeStyle = 'rgba(147, 197, 253, 0.8)';
        ctx.lineWidth = 1.4;
        edges.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(pOut[i][0], pOut[i][1]);
            ctx.lineTo(pOut[j][0], pOut[j][1]);
            ctx.stroke();
        });

        ctx.strokeStyle = 'rgba(255, 255, 255, 0.85)';
        ctx.lineWidth = 1.2;
        edges.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(pIn[i][0], pIn[i][1]);
            ctx.lineTo(pIn[j][0], pIn[j][1]);
            ctx.stroke();
        });

        // Connect inner to outer vertices subtly
        ctx.strokeStyle = 'rgba(96, 165, 250, 0.25)';
        ctx.lineWidth = 0.9;
        for (let k = 0; k < 8; k++) {
            ctx.beginPath();
            ctx.moveTo(pIn[k][0], pIn[k][1]);
            ctx.lineTo(pOut[k][0], pOut[k][1]);
            ctx.stroke();
        }

        a += 0.016 * boost;
        b += 0.022 * boost;
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
}

function initCert3DPyramid() {
    const canvas = document.getElementById('cert3DCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    const w = canvas.width, h = canvas.height;
    const cx = w / 2, cy = h / 2 + 4;

    const verts = [
        [0, -40, 0],
        [-34, 26, -24],
        [34, 26, -24],
        [34, 26, 24],
        [-34, 26, 24]
    ];
    const edges = [[0,1],[0,2],[0,3],[0,4],[1,2],[2,3],[3,4],[4,1]];
    let ry = 0, rx = 0.24, boost = 1;

    canvas.addEventListener('mousemove', () => { boost = 2.5; });
    canvas.addEventListener('mouseleave', () => { boost = 1; });

    function draw() {
        ctx.clearRect(0, 0, w, h);
        const cosY = Math.cos(ry), sinY = Math.sin(ry);
        const cosX = Math.cos(rx), sinX = Math.sin(rx);

        const proj = verts.map(([x, y, z]) => {
            const x1 = x * cosY - z * sinY;
            const z1 = z * cosY + x * sinY;
            const y2 = y * cosX - z1 * sinX;
            const z2 = z1 * cosX + y * sinX;
            const sc = 160 / (160 + z2);
            return [cx + x1 * sc, cy + y2 * sc];
        });

        edges.forEach(([i, j]) => {
            ctx.beginPath();
            ctx.moveTo(proj[i][0], proj[i][1]);
            ctx.lineTo(proj[j][0], proj[j][1]);
            ctx.strokeStyle = 'rgba(147, 197, 253, 0.82)';
            ctx.lineWidth = 1.6;
            ctx.stroke();
        });

        proj.forEach(([px, py], idx) => {
            ctx.beginPath();
            ctx.arc(px, py, idx === 0 ? 3.8 : 2.6, 0, Math.PI * 2);
            ctx.fillStyle = idx === 0 ? '#FFFFFF' : 'rgba(96, 165, 250, 0.95)';
            ctx.fill();
        });

        ry += 0.024 * boost;
        requestAnimationFrame(draw);
    }
    requestAnimationFrame(draw);
}

// ==========================================================================
// 14. INIT ALL
// ==========================================================================
document.addEventListener('DOMContentLoaded', () => {
    initThemeSwitcher();
    initNeuralMeshOverlay();
    initMagneticButtons();
    initClickRipple();
    initExp3DHelix();
    initProject3DSphere();
    initCert3DPyramid();
    initTerminal3DTorus();
    initContact3DCrystal();
    init3DCardTilt();
    initInteractive3DCube();
    initInteractive3DGlobe();
    initSkillChipsInteractive();
    initCardSpotlights();
    initSlideNavRail();
    initScrollReveal();
    initCounterAnimation();
    initTiltEffect();
    initCursorTrail();
    initScrollSpy();
    initGlitchEffect();
    initCTAToasts();
    initHeadingScan();
    initProgressBars();
    initMobileNavClose();
    initNavbarScroll();
    initHackerScramble();
});
