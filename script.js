/* ============================================
   KALYANA UTSAVAM — Interactions & Animations
   Powered by GSAP & Lenis
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── CUSTOM CURSOR ──────────────────────────────
    const cursor = document.querySelector('.custom-cursor');
    const follower = document.querySelector('.custom-cursor-follower');

    // Update cursor position
    document.addEventListener('mousemove', (e) => {
        gsap.to(cursor, { x: e.clientX, y: e.clientY, duration: 0 });
        gsap.to(follower, { x: e.clientX, y: e.clientY, duration: 0.15 });
    });

    // Hover effect on interactive elements
    const interactives = document.querySelectorAll('a, button, .gallery-item, .service-card, input, select, textarea');
    interactives.forEach(el => {
        el.addEventListener('mouseenter', () => {
            cursor.classList.add('active');
            follower.classList.add('active');
        });
        el.addEventListener('mouseleave', () => {
            cursor.classList.remove('active');
            follower.classList.remove('active');
        });
    });

    // ── SMOOTH SCROLLING (LENIS) ───────────────────
    const lenis = new Lenis({
        duration: 1.2,
        easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
        smoothWheel: true,
        smoothTouch: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    gsap.ticker.add((time) => {
        lenis.raf(time * 1000);
    });
    gsap.ticker.lagSmoothing(0);

    // Anchor links smooth scroll
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                lenis.scrollTo(target, { offset: -80 });
            }
        });
    });

    // ── MENU OVERLAY ANIMATION ─────────────────────
    const menuBtn = document.getElementById('menuBtn');
    const menuClose = document.getElementById('menuClose');
    const menuOverlay = document.getElementById('menuOverlay');
    const menuPreview = document.getElementById('menuPreview');
    const previewImg = document.getElementById('previewImg');
    const menuLinks = document.querySelectorAll('.menu-link');

    // Menu Timeline
    const tlMenu = gsap.timeline({ paused: true });
    tlMenu.set(menuOverlay, { autoAlpha: 0, pointerEvents: 'none' })
        .to(menuOverlay, { autoAlpha: 1, pointerEvents: 'all', duration: 0.5, ease: 'power2.inOut' })
        .fromTo('.menu-link',
            { y: 50, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.6, stagger: 0.1, ease: 'power3.out' },
            "-=0.2"
        )
        .fromTo('.menu-contact-item',
            { y: 20, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.4, stagger: 0.1, ease: 'power2.out' },
            "-=0.4"
        )
        .fromTo('.floral-svg',
            { opacity: 0, scale: 0.9 },
            { opacity: 0.3, scale: 1, duration: 0.8, ease: 'power2.out' },
            "-=0.6"
        );

    const openMenu = () => {
        lenis.stop(); // Stop scrolling when menu is open
        tlMenu.play();
        menuBtn.textContent = '';
    };

    const closeMenu = () => {
        tlMenu.reverse();
        menuBtn.textContent = 'MENU';
        menuPreview.classList.remove('visible');
        setTimeout(() => lenis.start(), 500); // Resume scroll
    };

    menuBtn.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);

    menuOverlay.addEventListener('click', (e) => {
        if (e.target === menuOverlay) closeMenu();
    });

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOverlay.style.pointerEvents === 'all') closeMenu();
    });

    menuLinks.forEach(link => {
        const previewSrc = link.dataset.preview;
        if (!previewSrc) return;

        link.addEventListener('mouseenter', () => {
            previewImg.src = previewSrc;
            menuPreview.classList.add('visible');
        });
        link.addEventListener('mouseleave', () => {
            menuPreview.classList.remove('visible');
        });

        link.addEventListener('click', closeMenu);
    });

    // ── NAV BAR SCROLL ─────────────────────────────
    const nav = document.getElementById('main-nav');
    lenis.on('scroll', (e) => {
        if (e.animatedScroll > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    });

    // ── GSAP HERO ANIMATIONS ────────────────────────
    const tlHero = gsap.timeline();
    // Split text for hero title
    const heroTitle = new SplitType('.hero__title', { types: 'lines, words' });

    tlHero.fromTo('.hero__img--main',
        { y: 100, opacity: 0 },
        { y: 0, opacity: 1, duration: 1.5, ease: 'power4.out' }
    )
        .fromTo('.hero__img--secondary',
            { y: 100, opacity: 0 },
            { y: 0, opacity: 1, duration: 1.5, ease: 'power4.out' },
            "-=1.2"
        )
        .fromTo('.hero__tagline',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1 },
            "-=1"
        )
        .fromTo(heroTitle.words,
            { opacity: 0, y: 30, rotationX: -20 },
            { opacity: 1, y: 0, rotationX: 0, duration: 1, stagger: 0.05, ease: 'power3.out' },
            "-=1"
        )
        .fromTo('.hero__cta',
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1 },
            "-=0.8"
        );

    // Hero parallax using ScrollTrigger
    gsap.to('.hero__img--main', {
        yPercent: 20,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    gsap.to('.hero__img--secondary', {
        yPercent: 15,
        ease: 'none',
        scrollTrigger: {
            trigger: '.hero',
            start: 'top top',
            end: 'bottom top',
            scrub: true
        }
    });

    // ── GSAP SCROLL REVEALS ──────────────────────────

    // Intro Section
    const introHeading = new SplitType('.intro__heading', { types: 'lines' });
    gsap.fromTo(introHeading.lines,
        { opacity: 0, y: 30 },
        {
            opacity: 1, y: 0, duration: 1, stagger: 0.1, ease: 'power3.out',
            scrollTrigger: { trigger: '.intro', start: 'top 80%', once: true }
        }
    );
    gsap.fromTo('.intro__body',
        { opacity: 0, y: 40 },
        {
            opacity: 1, y: 0, duration: 1, ease: 'power3.out',
            scrollTrigger: { trigger: '.intro__heading', start: 'top 80%', once: true }
        }
    );

    // Image tilt and parallax intro
    gsap.to('.intro__img-wrap img', {
        yPercent: 15, scale: 1.05, ease: 'none',
        scrollTrigger: { trigger: '.intro__image-block', start: 'top bottom', end: 'bottom top', scrub: true }
    });

    // Services Cards
    gsap.utils.toArray('.service-card').forEach(card => {
        gsap.fromTo(card,
            { opacity: 0, y: 60 },
            {
                opacity: 1, y: 0, duration: 1.2, ease: 'power3.out',
                scrollTrigger: { trigger: card, start: 'top 85%', once: true }
            }
        );
    });

    // Gallery Items
    gsap.utils.toArray('.gallery-item').forEach((item, i) => {
        gsap.fromTo(item,
            { opacity: 0, y: 40, scale: 0.95 },
            {
                opacity: 1, y: 0, scale: 1, duration: 0.8, delay: (item.classList.contains('gallery-item--tall') ? 0 : 0.1) * (i % 3), ease: 'power2.out',
                scrollTrigger: { trigger: item, start: 'top 90%', once: true }
            }
        );
    });

    // Sub-elements (Contact, etc)
    const fadeUps = document.querySelectorAll('.contact__left, .contact__right, .testimonials__inner, .services__header, .gallery__header');
    fadeUps.forEach(el => {
        gsap.fromTo(el,
            { opacity: 0, y: 40 },
            {
                opacity: 1, y: 0, duration: 1, ease: 'power3.out',
                scrollTrigger: { trigger: el, start: 'top 85%', once: true }
            }
        );
    });

    // ── STATS COUNTER WITH GSAP ────────────────────
    const statsSection = document.querySelector('.stats-section');
    if (statsSection) {
        ScrollTrigger.create({
            trigger: statsSection,
            start: 'top 80%',
            once: true,
            onEnter: () => {
                document.querySelectorAll('.stat-number').forEach(el => {
                    const target = parseInt(el.dataset.target, 10);
                    gsap.to(el, {
                        innerHTML: target,
                        duration: 2.5,
                        snap: { innerHTML: 1 },
                        ease: 'power3.out'
                    });
                });
            }
        });
    }

    // ── TESTIMONIAL SLIDER ─────────────────────────
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    let currentTestimonial = 0;
    let autoSlideInterval;

    if (testimonials.length) {
        const showTestimonial = (index) => {
            gsap.to(testimonials[currentTestimonial], {
                autoAlpha: 0, duration: 0.3, onComplete: () => {
                    testimonials[currentTestimonial].classList.remove('active');
                    dots[currentTestimonial].classList.remove('active');

                    currentTestimonial = index;

                    testimonials[currentTestimonial].classList.add('active');
                    dots[currentTestimonial].classList.add('active');
                    gsap.fromTo(testimonials[currentTestimonial], { autoAlpha: 0, y: 15 }, { autoAlpha: 1, y: 0, duration: 0.5 });
                }
            });
        };

        const nextTestimonial = () => {
            showTestimonial((currentTestimonial + 1) % testimonials.length);
        };

        dots.forEach((dot, i) => {
            dot.addEventListener('click', () => {
                clearInterval(autoSlideInterval);
                if (i !== currentTestimonial) showTestimonial(i);
                autoSlideInterval = setInterval(nextTestimonial, 6000);
            });
        });

        // Initialize display setup
        testimonials.forEach((testi, i) => {
            if (i !== currentTestimonial) {
                gsap.set(testi, { autoAlpha: 0 });
            }
        });

        autoSlideInterval = setInterval(nextTestimonial, 6000);
    }

    // ── CONTACT FORM ───────────────────────────────
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.form-submit');
            submitBtn.disabled = true;
            submitBtn.querySelector('span').textContent = 'Sending...';

            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.querySelector('span').textContent = 'Send Your Vision';

                toast.classList.add('show');
                gsap.fromTo(toast, { y: 20, autoAlpha: 0 }, { y: 0, autoAlpha: 1, duration: 0.4 });

                setTimeout(() => {
                    gsap.to(toast, { y: -20, autoAlpha: 0, duration: 0.4, onComplete: () => toast.classList.remove('show') });
                }, 4000);
            }, 1500);
        });
    }

    // Image Hover Cursor Effect for Gallery
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
            gsap.to(item.querySelector('img'), {
                x: x, y: y, scale: 1.05, duration: 0.5, ease: 'power2.out'
            });
        });
        item.addEventListener('mouseleave', () => {
            gsap.to(item.querySelector('img'), {
                x: 0, y: 0, scale: 1, duration: 0.8, ease: 'power2.out'
            });
        });
    });

    console.log('✅ Kalyana Utsavam — Enhanced with Latest Technologies');
});
