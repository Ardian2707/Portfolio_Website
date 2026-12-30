/* ============================================
   PORTFOLIO SCRIPT - Muhammad Desta Vino Ardian
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {
    'use strict';

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ----------------------------------------
       LOADING SCREEN
       ---------------------------------------- */
    const loader = document.getElementById('loader');
    document.body.classList.add('loading');

    const hideLoader = () => {
        if (!loader) return;
        loader.classList.add('hidden');
        document.body.classList.remove('loading');
        setTimeout(() => {
            if (loader.parentNode) loader.parentNode.removeChild(loader);
        }, 600);
    };

    if (prefersReducedMotion) {
        hideLoader();
    } else {
        window.addEventListener('load', () => {
            setTimeout(hideLoader, 600);
        });
        // Fallback in case load event already fired
        setTimeout(hideLoader, 3000);
    }

    /* ----------------------------------------
       CUSTOM CURSOR
       ---------------------------------------- */
    const cursorDot = document.getElementById('cursor-dot');
    const cursorOutline = document.getElementById('cursor-outline');
    const isDesktop = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

    if (isDesktop && !prefersReducedMotion && cursorDot && cursorOutline) {
        let mouseX = 0;
        let mouseY = 0;
        let outlineX = 0;
        let outlineY = 0;

        document.addEventListener('mousemove', (e) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
            cursorDot.style.left = `${mouseX}px`;
            cursorDot.style.top = `${mouseY}px`;
        });

        const animateCursor = () => {
            outlineX += (mouseX - outlineX) * 0.15;
            outlineY += (mouseY - outlineY) * 0.15;
            cursorOutline.style.left = `${outlineX}px`;
            cursorOutline.style.top = `${outlineY}px`;
            requestAnimationFrame(animateCursor);
        };
        animateCursor();

        // Hover effect on interactive elements
        const interactiveSelectors = 'a, button, input, textarea, .project-card, .edu-card, .stat-card, .soft-skill-card, .contact-item';
        document.querySelectorAll(interactiveSelectors).forEach((el) => {
            el.addEventListener('mouseenter', () => cursorOutline.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursorOutline.classList.remove('hover'));
        });
    }

    /* ----------------------------------------
       NAVBAR: STICKY, HAMBURGER, ACTIVE LINK
       ---------------------------------------- */
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll('section[id]');

    // Sticky navbar
    const handleScrollNav = () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleScrollNav, { passive: true });
    handleScrollNav();

    // Hamburger toggle
    if (hamburger && navMenu) {
        hamburger.addEventListener('click', () => {
            hamburger.classList.toggle('active');
            navMenu.classList.toggle('active');
        });

        // Close menu when clicking a link
        navLinks.forEach((link) => {
            link.addEventListener('click', () => {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            });
        });

        // Close menu when clicking outside
        document.addEventListener('click', (e) => {
            if (navMenu.classList.contains('active') &&
                !navMenu.contains(e.target) &&
                !hamburger.contains(e.target)) {
                hamburger.classList.remove('active');
                navMenu.classList.remove('active');
            }
        });
    }

    // Active navigation based on section
    const updateActiveNav = () => {
        const scrollPos = window.scrollY + 120;
        let currentSection = 'home';

        sections.forEach((section) => {
            if (scrollPos >= section.offsetTop) {
                currentSection = section.id;
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    };
    window.addEventListener('scroll', updateActiveNav, { passive: true });
    updateActiveNav();

    /* ----------------------------------------
       SMOOTH SCROLLING
       ---------------------------------------- */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (!target) return;

            e.preventDefault();
            const offsetTop = target.offsetTop - 70;
            window.scrollTo({
                top: offsetTop,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    });

    /* ----------------------------------------
       TYPING TEXT ANIMATION
       ---------------------------------------- */
    const typingEl = document.getElementById('typing-text');
    if (typingEl) {
        const roles = [
            'Web Developer',
            'Network Enthusiast',
            'Fiber Optic Technician',
            'Frontend Developer'
        ];

        if (prefersReducedMotion) {
            typingEl.textContent = roles[0];
        } else {
            let roleIndex = 0;
            let charIndex = 0;
            let isDeleting = false;
            let typingTimeout;

            const type = () => {
                const currentRole = roles[roleIndex];

                if (isDeleting) {
                    charIndex--;
                    typingEl.textContent = currentRole.substring(0, charIndex);
                } else {
                    charIndex++;
                    typingEl.textContent = currentRole.substring(0, charIndex);
                }

                let speed = isDeleting ? 40 : 90;

                if (!isDeleting && charIndex === currentRole.length) {
                    speed = 1800; // pause at full word
                    isDeleting = true;
                } else if (isDeleting && charIndex === 0) {
                    isDeleting = false;
                    roleIndex = (roleIndex + 1) % roles.length;
                    speed = 400;
                }

                typingTimeout = setTimeout(type, speed);
            };

            // start typing after loader hides
            setTimeout(type, 1200);
        }
    }

    /* ----------------------------------------
       SCROLL REVEAL (Intersection Observer)
       ---------------------------------------- */
    const revealElements = document.querySelectorAll('.reveal');

    if ('IntersectionObserver' in window && !prefersReducedMotion) {
        const revealObserver = new IntersectionObserver(
            (entries) => {
                entries.forEach((entry) => {
                    if (entry.isIntersecting) {
                        entry.target.classList.add('active');
                        revealObserver.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.15,
                rootMargin: '0px 0px -50px 0px'
            }
        );

        revealElements.forEach((el) => revealObserver.observe(el));
    } else {
        // fallback: show everything
        revealElements.forEach((el) => el.classList.add('active'));
    }

    /* ----------------------------------------
       SKILL BAR ANIMATION
       ---------------------------------------- */
    const skillBars = document.querySelectorAll('.skill-progress');

    const animateSkillBars = () => {
        skillBars.forEach((bar) => {
            const parent = bar.closest('.skill-item, .lang-item');
            if (!parent) return;
            const rect = parent.getBoundingClientRect();
            if (rect.top < window.innerHeight - 80 && !bar.dataset.animated) {
                const width = bar.dataset.width || '0';
                bar.style.width = `${width}%`;
                bar.dataset.animated = 'true';
            }
        });
    };

    if (prefersReducedMotion) {
        skillBars.forEach((bar) => {
            bar.style.width = `${bar.dataset.width || 0}%`;
        });
    } else {
        window.addEventListener('scroll', animateSkillBars, { passive: true });
        animateSkillBars();
    }

    /* ----------------------------------------
       BACK TO TOP
       ---------------------------------------- */
    const backToTop = document.getElementById('back-to-top');

    const handleBackToTop = () => {
        if (window.scrollY > 500) {
            backToTop.classList.add('visible');
        } else {
            backToTop.classList.remove('visible');
        }
    };
    window.addEventListener('scroll', handleBackToTop, { passive: true });
    handleBackToTop();

    if (backToTop) {
        backToTop.addEventListener('click', () => {
            window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion ? 'auto' : 'smooth'
            });
        });
    }

    /* ----------------------------------------
       PARALLAX EFFECT (light)
       ---------------------------------------- */
    if (!prefersReducedMotion) {
        const heroImage = document.querySelector('.image-wrapper');
        const heroSection = document.getElementById('home');

        if (heroImage && heroSection) {
            let ticking = false;
            const parallax = () => {
                const scrollY = window.scrollY;
                if (scrollY < window.innerHeight) {
                    heroImage.style.transform = `translateY(${scrollY * 0.08}px)`;
                }
                ticking = false;
            };

            window.addEventListener('scroll', () => {
                if (!ticking) {
                    requestAnimationFrame(parallax);
                    ticking = true;
                }
            }, { passive: true });
        }
    }

    /* ----------------------------------------
       CONTACT FORM
       ---------------------------------------- */
    const contactForm = document.getElementById('contact-form');
    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();

            const name = contactForm.querySelector('#name')?.value.trim();
            const email = contactForm.querySelector('#email')?.value.trim();
            const message = contactForm.querySelector('#message')?.value.trim();

            if (!name || !email || !message) {
                alert('Mohon lengkapi semua field yang diperlukan.');
                return;
            }

            // Simulasi pengiriman (karena tidak ada backend)
            const submitBtn = contactForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            submitBtn.textContent = 'Mengirim...';
            submitBtn.disabled = true;

            setTimeout(() => {
                alert(`Terima kasih, ${name}! Pesan Anda telah terkirim (simulasi). Saya akan segera menghubungi Anda melalui email.`);
                contactForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
            }, 1200);
        });
    }

    /* ----------------------------------------
       CURRENT YEAR IN FOOTER
       ---------------------------------------- */
    const yearEl = document.getElementById('current-year');
    if (yearEl) {
        yearEl.textContent = new Date().getFullYear();
    }

    /* ----------------------------------------
       HANDLE RESIZE (close mobile menu)
       ---------------------------------------- */
    window.addEventListener('resize', () => {
        if (window.innerWidth > 768 && navMenu && hamburger) {
            navMenu.classList.remove('active');
            hamburger.classList.remove('active');
        }
    });

});