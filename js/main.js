/* ================================================================
   AzLabs — JavaScript
   Navbar, Scroll Animations, FAQ, Counter, Canvas, Form
   ================================================================ */

document.addEventListener('DOMContentLoaded', () => {
    initNavbar();
    initScrollAnimations();
    initFAQ();
    initCounter();
    initHeroCanvas();
    initForm();
    initSmoothScroll();
    initEcoTabs();
    initSheetTabs();
});

/* ===== NAVBAR ===== */
function initNavbar() {
    const navbar = document.getElementById('navbar');
    const toggle = document.getElementById('navToggle');
    const menu = document.getElementById('navMenu');

    // Scroll effect
    let lastScroll = 0;
    window.addEventListener('scroll', () => {
        const currentScroll = window.scrollY;
        if (currentScroll > 50) {
            navbar.classList.add('navbar--scrolled');
        } else {
            navbar.classList.remove('navbar--scrolled');
        }
        lastScroll = currentScroll;
    }, { passive: true });

    // Mobile toggle
    toggle.addEventListener('click', () => {
        toggle.classList.toggle('active');
        menu.classList.toggle('active');
        document.body.style.overflow = menu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu on link click
    menu.querySelectorAll('.navbar__link').forEach(link => {
        link.addEventListener('click', () => {
            toggle.classList.remove('active');
            menu.classList.remove('active');
            document.body.style.overflow = '';
        });
    });
}

/* ===== SCROLL ANIMATIONS (Intersection Observer) ===== */
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    document.querySelectorAll('[data-aos]').forEach(el => {
        observer.observe(el);
    });
}

/* ===== FAQ ACCORDION ===== */
function initFAQ() {
    document.querySelectorAll('.faq-item__question').forEach(btn => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const isActive = item.classList.contains('active');

            // Close all
            document.querySelectorAll('.faq-item').forEach(i => {
                i.classList.remove('active');
            });

            // Toggle current
            if (!isActive) {
                item.classList.add('active');
            }
        });
    });
}

/* ===== COUNTER ANIMATION ===== */
function initCounter() {
    const counters = document.querySelectorAll('.stat__number[data-count]');

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounter(entry.target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(el) {
    const target = parseInt(el.getAttribute('data-count'));
    const duration = 2000;
    const startTime = performance.now();

    function update(currentTime) {
        const elapsed = currentTime - startTime;
        const progress = Math.min(elapsed / duration, 1);

        // Ease out cubic
        const eased = 1 - Math.pow(1 - progress, 3);
        const current = Math.round(eased * target);

        el.textContent = current.toLocaleString();

        if (progress < 1) {
            requestAnimationFrame(update);
        }
    }

    requestAnimationFrame(update);
}

/* ===== HERO CANVAS (Particle Grid) ===== */
function initHeroCanvas() {
    const canvas = document.getElementById('heroCanvas');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    let width, height, particles, mouse;

    mouse = { x: -1000, y: -1000 };

    function resize() {
        width = canvas.width = canvas.offsetWidth;
        height = canvas.height = canvas.offsetHeight;
    }

    function createParticles() {
        particles = [];
        const spacing = 40;
        const cols = Math.ceil(width / spacing);
        const rows = Math.ceil(height / spacing);

        for (let i = 0; i < cols; i++) {
            for (let j = 0; j < rows; j++) {
                // Only create ~30% of particles for performance
                if (Math.random() > 0.3) continue;
                particles.push({
                    x: i * spacing + Math.random() * 10,
                    y: j * spacing + Math.random() * 10,
                    baseX: i * spacing,
                    baseY: j * spacing,
                    size: Math.random() * 1.5 + 0.5,
                    speed: Math.random() * 0.02 + 0.005,
                    offset: Math.random() * Math.PI * 2,
                    alpha: Math.random() * 0.3 + 0.1,
                    gold: Math.random() > 0.6 // 40% gold particles
                });
            }
        }
    }

    function draw() {
        ctx.clearRect(0, 0, width, height);

        const time = performance.now() * 0.001;

        particles.forEach(p => {
            // Gentle float
            p.x = p.baseX + Math.sin(time * p.speed + p.offset) * 8;
            p.y = p.baseY + Math.cos(time * p.speed * 0.7 + p.offset) * 6;

            // Mouse interaction
            const dx = mouse.x - p.x;
            const dy = mouse.y - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy);
            const maxDist = 150;

            let alpha = p.alpha;
            if (dist < maxDist) {
                const force = (1 - dist / maxDist) * 0.5;
                alpha = p.alpha + force;
            }

            ctx.beginPath();
            ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
            ctx.fillStyle = p.gold
                ? `rgba(255, 215, 0, ${alpha})`
                : `rgba(108, 99, 255, ${alpha})`;
            ctx.fill();

            // Draw connections to nearby particles
            particles.forEach(p2 => {
                if (p === p2) return;
                const cdx = p.x - p2.x;
                const cdy = p.y - p2.y;
                const cdist = Math.sqrt(cdx * cdx + cdy * cdy);

                if (cdist < 80) {
                    ctx.beginPath();
                    ctx.moveTo(p.x, p.y);
                    ctx.lineTo(p2.x, p2.y);
                    const lc = (p.gold || p2.gold)
                        ? `rgba(255, 215, 0, ${0.04 * (1 - cdist / 80)})`
                        : `rgba(108, 99, 255, ${0.04 * (1 - cdist / 80)})`;
                    ctx.strokeStyle = lc;
                    ctx.lineWidth = 0.5;
                    ctx.stroke();
                }
            });
        });

        requestAnimationFrame(draw);
    }

    // Mouse track
    canvas.addEventListener('mousemove', (e) => {
        const rect = canvas.getBoundingClientRect();
        mouse.x = e.clientX - rect.left;
        mouse.y = e.clientY - rect.top;
    });

    canvas.addEventListener('mouseleave', () => {
        mouse.x = -1000;
        mouse.y = -1000;
    });

    window.addEventListener('resize', () => {
        resize();
        createParticles();
    });

    resize();
    createParticles();
    draw();
}

/* ===== FORM HANDLING ===== */
function initForm() {
    const form = document.getElementById('ctaForm');
    if (!form) return;

    form.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('formName').value;
        const email = document.getElementById('formEmail').value;
        const phone = document.getElementById('formPhone').value;
        const pkg = document.getElementById('formPackage').value;
        const message = document.getElementById('formMessage').value;

        // Show success feedback
        const btn = form.querySelector('button[type="submit"]');
        const originalHTML = btn.innerHTML;
        btn.innerHTML = '<span>✓ Đã gửi thành công!</span>';
        btn.style.background = 'linear-gradient(135deg, #4ADE80 0%, #22D3EE 100%)';
        btn.disabled = true;

        // Reset after 3s
        setTimeout(() => {
            btn.innerHTML = originalHTML;
            btn.style.background = '';
            btn.disabled = false;
            form.reset();
        }, 3000);

        // Log for development — replace with actual form submission
        console.log('Form submitted:', { name, email, phone, pkg, message });
    });
}

/* ===== SMOOTH SCROLL ===== */
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;

            const targetEl = document.querySelector(targetId);
            if (targetEl) {
                e.preventDefault();
                targetEl.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/* ===== ECOSYSTEM TABS ===== */
function initEcoTabs() {
    const tabs = document.querySelectorAll('.eco-tab');
    const panels = document.querySelectorAll('.eco-panel');
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-tab');

            // Switch active tab
            tabs.forEach(t => t.classList.remove('eco-tab--active'));
            tab.classList.add('eco-tab--active');

            // Switch active panel
            panels.forEach(p => p.classList.remove('eco-panel--active'));
            const panel = document.getElementById('panel-' + target);
            if (panel) {
                panel.classList.add('eco-panel--active');
                // Re-trigger AOS on newly visible cards
                panel.querySelectorAll('[data-aos]').forEach(el => {
                    el.classList.add('aos-animate');
                });
            }
        });
    });
}

/* ===== COMMAND CENTER SHEET TABS ===== */
function initSheetTabs() {
    const tabs = document.querySelectorAll('.gsheet__tab');
    const panels = document.querySelectorAll('.gsheet__panel');
    if (!tabs.length) return;

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const target = tab.getAttribute('data-sheet');

            // Switch active tab
            tabs.forEach(t => t.classList.remove('gsheet__tab--active'));
            tab.classList.add('gsheet__tab--active');

            // Switch active panel
            panels.forEach(p => p.classList.remove('gsheet__panel--active'));
            const panel = document.getElementById('sheet-' + target);
            if (panel) panel.classList.add('gsheet__panel--active');
        });
    });
}
