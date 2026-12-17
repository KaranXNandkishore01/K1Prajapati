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

        const STRIP_COUNT = 26;
        const strips = Array.from({ length: STRIP_COUNT }, (_, i) => {
            const depth = 0.45 + (i % 6) * 0.13;
            return {
                x: Math.random() * width,
                y: Math.random() * height,
                length: (110 + (i % 5) * 42) * depth,
                thickness: (3 + (i % 4) * 2.2) * depth,
                angle: -0.58 + ((i % 3) - 1) * 0.06, // Sleek diagonal ribbon strips
                depth,
                speed: (0.28 + (i % 4) * 0.12) * depth,
                phase: Math.random() * Math.PI * 2,
                waveSpeed: 0.01 + Math.random() * 0.012
            };
        });

        const renderFloatBg = () => {
            ctx.clearRect(0, 0, width, height);

            const isLight = document.documentElement.getAttribute('data-theme') === 'light';
            const scrollTop = window.pageYOffset || document.documentElement.scrollTop || 0;
            const maxScroll = Math.max(1, document.documentElement.scrollHeight - height);
            const scrollProgress = Math.min(1, Math.max(0, scrollTop / maxScroll));
            const zoomScale = 1 + scrollProgress * 0.25;

            if (pointer.active) {
                pointer.x += (pointer.tx - pointer.x) * 0.08;
                pointer.y += (pointer.ty - pointer.y) * 0.08;
            }
            scrollVelocity *= 0.9;

            const centerParallaxX = pointer.active ? ((pointer.x / Math.max(1, width)) - 0.5) * 44 : 0;
            const centerParallaxY = pointer.active ? ((pointer.y / Math.max(1, height)) - 0.5) * 44 : 0;

            for (let i = 0; i < strips.length; i++) {
                const s = strips[i];
                s.phase += s.waveSpeed;

                // Continuous diagonal float + scroll velocity impulse
                const dirX = Math.cos(s.angle);
                const dirY = Math.sin(s.angle);
                s.x += dirX * s.speed + Math.sin(s.phase) * 0.25;
                s.y += dirY * s.speed + Math.cos(s.phase * 0.9) * 0.25 - scrollVelocity * 0.24 * s.depth;

                const margin = 260;
                if (s.x < -margin) s.x = width + margin;
                if (s.x > width + margin) s.x = -margin;
                if (s.y < -margin) s.y = height + margin;
                if (s.y > height + margin) s.y = -margin;

                let drawX = width / 2 + (s.x - width / 2) * zoomScale - centerParallaxX * s.depth;
                let drawY = height / 2 + (s.y - height / 2) * zoomScale - centerParallaxY * s.depth;
                let dynamicAngle = s.angle + scrollVelocity * 0.002 * s.depth;
                let proximityBoost = 0;

                if (pointer.active) {
                    const dx = drawX - pointer.x;
                    const dy = drawY - pointer.y;
                    const dist = Math.hypot(dx, dy);
                    const radius = 220;
                    if (dist > 0 && dist < radius) {
                        const t = 1 - dist / radius;
                        proximityBoost = t;
                        const force = t * 34 * s.depth;
                        drawX += (dx / dist) * force;
                        drawY += (dy / dist) * force;
                        dynamicAngle += t * 0.14 * (dx > 0 ? 1 : -1);
                    }
                }

                const len = s.length * zoomScale * (1 + proximityBoost * 0.18);
                const thick = s.thickness * zoomScale * (1 + proximityBoost * 0.25);
                const half = len / 2;

                ctx.save();
                ctx.translate(drawX, drawY);
                ctx.rotate(dynamicAngle);

                const grad = ctx.createLinearGradient(-half, 0, half, 0);
                if (isLight) {
                    const alpha = Math.min(0.42, (0.16 + proximityBoost * 0.22) * s.depth);
                    grad.addColorStop(0, 'rgba(30, 58, 138, 0)');
                    grad.addColorStop(0.5, `rgba(37, 99, 235, ${alpha.toFixed(2)})`);
                    grad.addColorStop(1, 'rgba(30, 58, 138, 0)');
                } else {
                    const alpha = Math.min(0.65, (0.26 + proximityBoost * 0.34) * s.depth);
                    grad.addColorStop(0, 'rgba(59, 130, 246, 0)');
                    grad.addColorStop(0.5, `rgba(96, 165, 250, ${alpha.toFixed(2)})`);
                    grad.addColorStop(1, 'rgba(59, 130, 246, 0)');
                }

                ctx.fillStyle = grad;
                ctx.beginPath();
                if (ctx.roundRect) {
                    ctx.roundRect(-half, -thick / 2, len, thick, thick / 2);
                } else {
                    ctx.rect(-half, -thick / 2, len, thick);
                }
                ctx.fill();
                ctx.restore();
            }

            requestAnimationFrame(renderFloatBg);
        };

        requestAnimationFrame(renderFloatBg);
    }

});
