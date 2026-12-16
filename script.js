/**
 * =========================================================================
 * KARAN PRAJAPATI PORTFOLIO INTERACTIVITY SCRIPT
 * High-performance, clean vanilla JS with responsive controls
 * =========================================================================
 */

/**
 * 📊 GOOGLE SHEETS INTEGRATION URL:
 * Paste your Google Apps Script Web App URL between the quotes below:
 * Example: const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbx.../exec";
 */
const GOOGLE_SHEET_URL = "https://script.google.com/macros/s/AKfycbwfWjf_21ikJJPV8Ir6E8fJ2zYumwuEf1eaSlufbgX_PLLhsi3NZMMmEpb6TpLToU_7/exec";

document.addEventListener('DOMContentLoaded', () => {

    /* =========================================================================
       0. DARK / LIGHT THEME SWITCHER (DEFAULT: DARK)
       ========================================================================= */
    const themeToggleBtn = document.getElementById('theme-toggle');
    const syncThemeButton = (theme) => {
        if (!themeToggleBtn) return;
        const icon = themeToggleBtn.querySelector('i');
        const isDark = theme === 'dark';
        if (icon) {
            icon.classList.remove(isDark ? 'fa-moon' : 'fa-sun');
            icon.classList.add(isDark ? 'fa-sun' : 'fa-moon');
        }
        themeToggleBtn.setAttribute('aria-label', isDark ? 'Switch to light mode' : 'Switch to dark mode');
        themeToggleBtn.setAttribute('title', isDark ? 'Switch to light mode' : 'Switch to dark mode');
    };

    const initialTheme = document.documentElement.getAttribute('data-theme') || 'dark';
    syncThemeButton(initialTheme);

    if (themeToggleBtn) {
        themeToggleBtn.addEventListener('click', () => {
            const current = document.documentElement.getAttribute('data-theme') || 'dark';
            const next = current === 'dark' ? 'light' : 'dark';
            document.documentElement.setAttribute('data-theme', next);
            localStorage.setItem('portfolio-theme', next);
            syncThemeButton(next);
        });
    }

    /* =========================================================================
       1. MOBILE NAVIGATION TOGGLE
       ========================================================================= */
    const mobileMenuBtn = document.getElementById('mobile-menu');
    const navContainer = document.querySelector('.nav-container');
    const navLinks = document.querySelectorAll('.nav-item');
    const menuIcon = mobileMenuBtn ? mobileMenuBtn.querySelector('i') : null;

    if (mobileMenuBtn && navContainer && menuIcon) {
        const toggleMenu = () => {
            const isActive = navContainer.classList.toggle('active');
            if (isActive) {
                menuIcon.classList.remove('fa-bars');
                menuIcon.classList.add('fa-times');
                document.body.style.overflow = 'hidden';
            } else {
                menuIcon.classList.remove('fa-times');
                menuIcon.classList.add('fa-bars');
                document.body.style.overflow = '';
            }
        };

        mobileMenuBtn.addEventListener('click', toggleMenu);

        // Close menu when navigation link is clicked
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                if (navContainer.classList.contains('active')) {
                    toggleMenu();
                }
            });
        });

        // Close menu when mobile CTA button is clicked
        const mobileCta = navContainer.querySelector('.nav-cta-btn');
        if (mobileCta) {
            mobileCta.addEventListener('click', () => {
                if (navContainer.classList.contains('active')) {
                    toggleMenu();
                }
            });
        }

        // Auto-close menu if resized to desktop/tablet
        window.addEventListener('resize', () => {
            if (window.innerWidth > 768 && navContainer.classList.contains('active')) {
                toggleMenu();
            }
        });
    }

    /* =========================================================================
       2. DYNAMIC STICKY NAVBAR & BACK-TO-TOP BUTTON
       ========================================================================= */
    const navbar = document.getElementById('navbar');
    const backToTopBtn = document.getElementById('back-to-top-btn');
    let lastScrollTop = 0;
    const scrollThreshold = 40;

    window.addEventListener('scroll', () => {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        // Add solid/shadow class when scrolled away from top
        if (scrollTop > 20) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Show/Hide back-to-top button
        if (backToTopBtn) {
            if (scrollTop > 450) {
                backToTopBtn.classList.add('visible');
            } else {
                backToTopBtn.classList.remove('visible');
            }
        }

        // Hide/Show navbar on downward/upward scroll
        if (Math.abs(lastScrollTop - scrollTop) > scrollThreshold) {
            if (scrollTop > lastScrollTop && scrollTop > 120) {
                // Scrolling down
                navbar.classList.add('hidden');
            } else {
                // Scrolling up
                navbar.classList.remove('hidden');
            }
            lastScrollTop = scrollTop;
        }
    }, { passive: true });

    if (backToTopBtn) {
        backToTopBtn.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* =========================================================================
       3. INTERSECTION OBSERVER FOR SCROLL REVEAL ANIMATIONS
       ========================================================================= */
    const revealElements = document.querySelectorAll('.reveal');

    const revealOptions = {
        root: null,
        rootMargin: '0px 0px -8% 0px',
        threshold: 0.08
    };

    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const el = entry.target;
                const delay = el.getAttribute('data-delay');

                if (delay) {
                    setTimeout(() => {
                        el.classList.add('visible');
                    }, parseInt(delay, 10));
                } else {
                    el.classList.add('visible');
                }

                observer.unobserve(el);
            }
        });
    }, revealOptions);

    revealElements.forEach(el => revealObserver.observe(el));

    /* =========================================================================
       4. ACTIVE NAVIGATION LINK ON SCROLL
       ========================================================================= */
    const sections = document.querySelectorAll('section[id]');

    const navObserverOptions = {
        root: null,
        rootMargin: '-25% 0px -65% 0px',
        threshold: 0
    };

    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const currentId = entry.target.getAttribute('id');
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${currentId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }, navObserverOptions);

    sections.forEach(sec => navObserver.observe(sec));

    /* =========================================================================
       5. SKILLS FILTERING INTERACTION
       ========================================================================= */
    const filterButtons = document.querySelectorAll('.filter-btn');
    const skillCards = document.querySelectorAll('.skill-card');

    if (filterButtons.length && skillCards.length) {
        filterButtons.forEach(btn => {
            btn.addEventListener('click', () => {
                // Update active button
                filterButtons.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-filter');

                skillCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-category');
                    if (filterValue === 'all' || cardCategory === filterValue) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) scale(1)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(15px) scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 250);
                    }
                });

                if (filterValue === 'design') {
                    const designSection = document.getElementById('graphic-design');
                    if (designSection) {
                        designSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
                    }
                }
            });
        });
    }

    /* =========================================================================
       5.1 PROJECTS FILTERING INTERACTION
       ========================================================================= */
    const projectFilterBtns = document.querySelectorAll('.project-filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    if (projectFilterBtns.length && projectCards.length) {
        projectFilterBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                projectFilterBtns.forEach(b => b.classList.remove('active'));
                btn.classList.add('active');

                const filterValue = btn.getAttribute('data-project-filter');

                projectCards.forEach(card => {
                    const cardCategory = card.getAttribute('data-project-category') || '';
                    if (filterValue === 'all' || cardCategory.includes(filterValue)) {
                        card.style.display = 'flex';
                        setTimeout(() => {
                            card.style.opacity = '1';
                            card.style.transform = 'translateY(0) scale(1)';
                        }, 50);
                    } else {
                        card.style.opacity = '0';
                        card.style.transform = 'translateY(15px) scale(0.95)';
                        setTimeout(() => {
                            card.style.display = 'none';
                        }, 250);
                    }
                });
            });
        });
    }

    /* =========================================================================
       6. CERTIFICATIONS CAROUSEL BUTTONS
       ========================================================================= */
    const certScrollContainer = document.getElementById('cert-scroll-container');
    const certPrevBtn = document.getElementById('cert-prev');
    const certNextBtn = document.getElementById('cert-next');

    if (certScrollContainer && certPrevBtn && certNextBtn) {
        const scrollAmount = 340; // width of card + gap

        certNextBtn.addEventListener('click', () => {
            certScrollContainer.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });

        certPrevBtn.addEventListener('click', () => {
            certScrollContainer.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
    }

    /* =========================================================================
       7. ONE-CLICK EMAIL COPY & TOAST NOTIFICATION
       ========================================================================= */
    const copyEmailBtn = document.getElementById('copy-email-btn');
    const toastNotice = document.getElementById('toast-notice');
    const toastMessage = document.getElementById('toast-message');

    const showToast = (message) => {
        if (!toastNotice) return;
        if (toastMessage) toastMessage.textContent = message;
        toastNotice.classList.add('show');
        setTimeout(() => {
            toastNotice.classList.remove('show');
        }, 2800);
    };

    if (copyEmailBtn) {
        copyEmailBtn.addEventListener('click', async () => {
            const email = 'karanpraja6@gmail.com';
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(email);
                } else {
                    const textArea = document.createElement('textarea');
                    textArea.value = email;
                    textArea.style.position = 'fixed';
                    textArea.style.left = '-999999px';
                    document.body.appendChild(textArea);
                    textArea.focus();
                    textArea.select();
                    document.execCommand('copy');
                    textArea.remove();
                }
                showToast('Email address copied to clipboard!');
            } catch (err) {
                showToast('Email: ' + email);
            }
        });
    }

    /* =========================================================================
       8. CONTACT FORM SUBMISSION TO GOOGLE SHEETS & POPUP MODAL
       ========================================================================= */
    const contactForm = document.getElementById('contactForm');
    const popupOverlay = document.getElementById('thank-you-popup');
    const closePopupBtn = document.getElementById('close-popup-btn');
    const submitBtn = document.getElementById('submit-btn');

    if (contactForm && popupOverlay) {
        contactForm.addEventListener('submit', async (e) => {
            e.preventDefault();

            const originalBtnHtml = submitBtn ? submitBtn.innerHTML : 'Transmit Message <i class="fas fa-paper-plane"></i>';

            // Set loading state on button
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.innerHTML = '<i class="fas fa-circle-notch fa-spin"></i> Storing In Sheet...';
            }

            const formData = new FormData(contactForm);
            const formParams = new URLSearchParams(formData);

            // If user has provided their Google Apps Script Web App URL
            if (GOOGLE_SHEET_URL && GOOGLE_SHEET_URL.trim().startsWith('http')) {
                try {
                    await fetch(GOOGLE_SHEET_URL, {
                        method: 'POST',
                        body: formParams,
                        mode: 'no-cors' // Allows sending cross-origin to Google Apps Script without CORS block
                    });

                    // Show confirmation popup
                    popupOverlay.classList.remove('hidden');
                    contactForm.reset();
                    showToast('Inquiry logged into Google Sheet!');
                } catch (error) {
                    console.error('Google Sheet transmission error:', error);
                    // Still show popup to reassure visitor
                    popupOverlay.classList.remove('hidden');
                    contactForm.reset();
                } finally {
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;
                    }
                }
            } else {
                // Default fallback if URL is not yet pasted
                console.info('Tip: Add your Google Apps Script Web App URL in script.js (GOOGLE_SHEET_URL) to save entries to Google Sheets.');

                // Simulate brief network delay for elegant UX
                setTimeout(() => {
                    popupOverlay.classList.remove('hidden');
                    contactForm.reset();
                    if (submitBtn) {
                        submitBtn.disabled = false;
                        submitBtn.innerHTML = originalBtnHtml;
                    }
                }, 400);
            }
        });

        if (closePopupBtn) {
            closePopupBtn.addEventListener('click', () => {
                popupOverlay.classList.add('hidden');
            });
        }

        // Close on backdrop click
        popupOverlay.addEventListener('click', (e) => {
            if (e.target === popupOverlay) {
                popupOverlay.classList.add('hidden');
            }
        });

        // Close on ESC key press
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && !popupOverlay.classList.contains('hidden')) {
                popupOverlay.classList.add('hidden');
            }
        });
    }

    /* =========================================================================
       9. SCROLL-DRIVEN PARALLAX, ZOOM-IN & 3D HOVER TILT EFFECTS
       ========================================================================= */
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const coarsePointer = window.matchMedia('(hover: none), (pointer: coarse)').matches;

    if (!reduceMotion) {
        let scrollTicking = false;
        const heroContent = document.querySelector('.hero-content');
        const heroVisual = document.querySelector('.hero-visual');
        const orbital1 = document.querySelector('.orbital-1');
        const orbital2 = document.querySelector('.orbital-2');
        const floatingCards = document.querySelectorAll('.hero-floating-card');
        const sectionHeaders = document.querySelectorAll('.section-header');
        const titleLines = document.querySelectorAll('.title-line');

        const updateScrollAnimations = () => {
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
            const vh = window.innerHeight || 1;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - vh);
            const progress = Math.min(1, Math.max(0, scrollTop / maxScroll));

            const shiftX = Math.sin(progress * Math.PI * 2) * 28;
            const shiftY = -progress * 45;
            document.documentElement.style.setProperty('--bg-zoom-glow', (1 + progress * 0.7).toFixed(4));
            document.documentElement.style.setProperty('--bg-shift-x', `${shiftX.toFixed(1)}px`);
            document.documentElement.style.setProperty('--bg-shift-y', `${shiftY.toFixed(1)}px`);

            const heroOffset = Math.min(scrollTop, vh * 1.2);
            if (heroContent) {
                heroContent.style.transform = `translate3d(0, ${(heroOffset * 0.12).toFixed(1)}px, 0)`;
            }
            if (heroVisual) {
                heroVisual.style.transform = `translate3d(0, ${(-heroOffset * 0.08).toFixed(1)}px, 0)`;
            }
            if (orbital1) {
                orbital1.style.transform = `rotate(${(scrollTop * 0.18).toFixed(1)}deg) scale(${(1 + progress * 0.08).toFixed(3)})`;
            }
            if (orbital2) {
                orbital2.style.transform = `rotate(${(-scrollTop * 0.12).toFixed(1)}deg)`;
            }
            floatingCards.forEach((fc, idx) => {
                const dir = idx % 2 === 0 ? -1 : 1;
                fc.style.transform = `translate3d(0, ${(heroOffset * 0.09 * dir).toFixed(1)}px, 0)`;
            });

            sectionHeaders.forEach((hdr) => {
                const rect = hdr.getBoundingClientRect();
                const centerOffset = (rect.top + rect.height / 2 - vh / 2) / vh;
                const clamped = Math.max(-1, Math.min(1, centerOffset));
                const ty = clamped * 22;
                const rx = clamped * -8;
                const sc = 1 - Math.abs(clamped) * 0.04;
                hdr.style.transform = `perspective(900px) translate3d(0, ${ty.toFixed(1)}px, 0) rotateX(${rx.toFixed(2)}deg) scale(${sc.toFixed(3)})`;
            });

            titleLines.forEach((line) => {
                const rect = line.getBoundingClientRect();
                const ratio = 1 - Math.min(1, Math.max(0, Math.abs(rect.top - vh * 0.45) / (vh * 0.55)));
                line.style.transform = `scaleX(${(0.6 + ratio * 0.9).toFixed(3)})`;
            });

            scrollTicking = false;
        };

        updateScrollAnimations();
        window.addEventListener('scroll', () => {
            if (!scrollTicking) {
                scrollTicking = true;
                requestAnimationFrame(updateScrollAnimations);
            }
        }, { passive: true });
    }

    if (!reduceMotion && !coarsePointer) {
        const tiltTargets = document.querySelectorAll(
            '.card-modern, .glass-card, .project-card, .cert-card, .skill-card, .exp-item, .metric-item, .hero-image-wrapper'
        );
        tiltTargets.forEach((card) => {
            card.classList.add('tilt-3d');
            card.addEventListener('mousemove', (e) => {
                const rect = card.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width;
                const y = (e.clientY - rect.top) / rect.height;
                const rotateX = (0.5 - y) * 9;
                const rotateY = (x - 0.5) * 11;
                card.style.setProperty('--mx', `${(x * 100).toFixed(1)}%`);
                card.style.setProperty('--my', `${(y * 100).toFixed(1)}%`);
                card.style.transform = `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-5px) translateZ(10px)`;
            });
            card.addEventListener('mouseleave', () => {
                card.style.transform = '';
            });
        });
    }

    /* =========================================================================
       10. INTERACTIVE FLOATING BACKGROUND (REACTS TO SCROLL & MOUSE)
       ========================================================================= */
    const bgCanvas = document.getElementById('bg-float-canvas');
    if (bgCanvas && !reduceMotion) {
        const ctx = bgCanvas.getContext('2d');
        let width = 0;
        let height = 0;
        let dpr = 1;

        const pointer = { x: -9999, y: -9999, tx: -9999, ty: -9999, active: false };
        let lastScrollY = window.pageYOffset || document.documentElement.scrollTop || 0;
        let scrollVelocity = 0;

        const resizeCanvas = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            width = window.innerWidth;
            height = window.innerHeight;
            bgCanvas.width = Math.floor(width * dpr);
            bgCanvas.height = Math.floor(height * dpr);
            bgCanvas.style.width = `${width}px`;
            bgCanvas.style.height = `${height}px`;
            ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
        };
        resizeCanvas();
        window.addEventListener('resize', resizeCanvas);

        window.addEventListener('mousemove', (e) => {
            pointer.tx = e.clientX;
            pointer.ty = e.clientY;
            pointer.active = true;
        }, { passive: true });

        window.addEventListener('mouseleave', () => {
            pointer.active = false;
        });

        window.addEventListener('scroll', () => {
            const currentY = window.pageYOffset || document.documentElement.scrollTop || 0;
            const delta = currentY - lastScrollY;
            scrollVelocity = Math.max(-40, Math.min(40, scrollVelocity + delta * 0.25));
            lastScrollY = currentY;
        }, { passive: true });

        const SHAPE_TYPES = ['hex', 'diamond', 'triangle', 'cross', 'ring'];
        const PARTICLE_COUNT = 38;
        const particles = Array.from({ length: PARTICLE_COUNT }, (_, i) => {
            const depth = 0.4 + (i % 7) * 0.11;
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                size: (6 + (i % 5) * 4.5) * depth,
                shape: SHAPE_TYPES[i % SHAPE_TYPES.length],
                filled: i % 4 === 0,
                depth,
                vx: (Math.random() - 0.5) * 0.35,
                vy: (Math.random() - 0.5) * 0.35,
                angle: Math.random() * Math.PI * 2,
                rotSpeed: (Math.random() - 0.5) * 0.012,
                phase: Math.random() * Math.PI * 2,
                speed: 0.008 + Math.random() * 0.014
            };
        });

        const drawPolygon = (x, y, radius, sides, angle) => {
            ctx.beginPath();
            for (let s = 0; s < sides; s++) {
                const a = angle + (s * Math.PI * 2) / sides;
                const px = x + Math.cos(a) * radius;
                const py = y + Math.sin(a) * radius;
                if (s === 0) ctx.moveTo(px, py);
                else ctx.lineTo(px, py);
            }
            ctx.closePath();
        };

        const renderFloatBg = () => {
            ctx.clearRect(0, 0, width, height);

            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
            const scrollProgress = Math.min(1, Math.max(0, scrollTop / maxScroll));
            const zoomScale = 1 + scrollProgress * 0.24;

            if (pointer.active) {
                pointer.x += (pointer.tx - pointer.x) * 0.08;
                pointer.y += (pointer.ty - pointer.y) * 0.08;
            }
            scrollVelocity *= 0.9;

            const centerParallaxX = pointer.active ? ((pointer.x / Math.max(1, width)) - 0.5) * 36 : 0;
            const centerParallaxY = pointer.active ? ((pointer.y / Math.max(1, height)) - 0.5) * 36 : 0;

            for (let i = 0; i < particles.length; i++) {
                const p = particles[i];
                p.phase += p.speed;
                p.angle += p.rotSpeed + scrollVelocity * 0.0015 * p.depth;

                p.x += p.vx + Math.sin(p.phase) * 0.25;
                p.y += p.vy + Math.cos(p.phase * 0.85) * 0.25 - scrollVelocity * 0.18 * p.depth;

                if (p.x < -60) p.x = width + 60;
                if (p.x > width + 60) p.x = -60;
                if (p.y < -60) p.y = height + 60;
                if (p.y > height + 60) p.y = -60;

                let drawX = width / 2 + (p.x - width / 2) * zoomScale - centerParallaxX * p.depth;
                let drawY = height / 2 + (p.y - height / 2) * zoomScale - centerParallaxY * p.depth;

                if (pointer.active) {
                    const dx = drawX - pointer.x;
                    const dy = drawY - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    const radius = 170;
                    if (dist > 0 && dist < radius) {
                        const force = (1 - dist / radius) * 28 * p.depth;
                        drawX += (dx / dist) * force;
                        drawY += (dy / dist) * force;
                    }
                }

                const drawSize = p.size * zoomScale;
                const alpha = (isLight ? 0.18 : 0.28) * p.depth;
                const strokeColor = isLight
                    ? `rgba(30, 58, 138, ${alpha.toFixed(2)})`
                    : `rgba(147, 197, 253, ${alpha.toFixed(2)})`;
                const fillColor = isLight
                    ? `rgba(37, 99, 235, ${(alpha * 0.45).toFixed(2)})`
                    : `rgba(59, 130, 246, ${(alpha * 0.45).toFixed(2)})`;

                ctx.strokeStyle = strokeColor;
                ctx.fillStyle = fillColor;
                ctx.lineWidth = 1.25;

                if (p.shape === 'hex') {
                    drawPolygon(drawX, drawY, drawSize, 6, p.angle);
                    p.filled ? ctx.fill() : ctx.stroke();
                } else if (p.shape === 'diamond') {
                    drawPolygon(drawX, drawY, drawSize, 4, p.angle + Math.PI / 4);
                    p.filled ? ctx.fill() : ctx.stroke();
                } else if (p.shape === 'triangle') {
                    drawPolygon(drawX, drawY, drawSize, 3, p.angle);
                    p.filled ? ctx.fill() : ctx.stroke();
                } else if (p.shape === 'cross') {
                    const arm = drawSize * 0.72;
                    ctx.save();
                    ctx.translate(drawX, drawY);
                    ctx.rotate(p.angle);
                    ctx.beginPath();
                    ctx.moveTo(-arm, 0);
                    ctx.lineTo(arm, 0);
                    ctx.moveTo(0, -arm);
                    ctx.lineTo(0, arm);
                    ctx.stroke();
                    ctx.restore();
                } else {
                    ctx.beginPath();
                    ctx.arc(drawX, drawY, drawSize * 0.85, 0, Math.PI * 2);
                    ctx.stroke();
                }
            }

            if (pointer.active) {
                ctx.lineWidth = 0.8;
                for (let i = 0; i < particles.length; i++) {
                    const a = particles[i];
                    const ax = width / 2 + (a.x - width / 2) * zoomScale - centerParallaxX * a.depth;
                    const ay = height / 2 + (a.y - height / 2) * zoomScale - centerParallaxY * a.depth;
                    const dMouse = Math.hypot(ax - pointer.x, ay - pointer.y);
                    if (dMouse < 180) {
                        ctx.strokeStyle = isLight
                            ? `rgba(30, 58, 138, ${(0.16 * (1 - dMouse / 180)).toFixed(2)})`
                            : `rgba(147, 197, 253, ${(0.24 * (1 - dMouse / 180)).toFixed(2)})`;
                        ctx.beginPath();
                        ctx.moveTo(ax, ay);
                        ctx.lineTo(pointer.x, pointer.y);
                        ctx.stroke();
                    }
                }
            }

            requestAnimationFrame(renderFloatBg);
        };

        requestAnimationFrame(renderFloatBg);
    }

});
