/* ============================================
   KALYANA UTSAVAM — Interactions & Animations
   ============================================ */

document.addEventListener('DOMContentLoaded', () => {

    // ── MENU OVERLAY ──────────────────────────────
    const menuBtn = document.getElementById('menuBtn');
    const menuClose = document.getElementById('menuClose');
    const menuOverlay = document.getElementById('menuOverlay');
    const menuPreview = document.getElementById('menuPreview');
    const previewImg = document.getElementById('previewImg');
    const menuLinks = document.querySelectorAll('.menu-link');

    const openMenu = () => {
        menuOverlay.classList.add('open');
        document.body.style.overflow = 'hidden';
        menuBtn.textContent = '';
    };

    const closeMenu = () => {
        menuOverlay.classList.remove('open');
        menuPreview.classList.remove('visible');
        document.body.style.overflow = '';
        menuBtn.textContent = 'MENU';
    };

    menuBtn.addEventListener('click', openMenu);
    menuClose.addEventListener('click', closeMenu);

    // Close on overlay background click
    menuOverlay.addEventListener('click', (e) => {
        if (e.target === menuOverlay) closeMenu();
    });

    // Close on Escape key
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && menuOverlay.classList.contains('open')) closeMenu();
    });

    // Menu link hover preview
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
    });

    // Close menu when clicking a link
    menuLinks.forEach(link => {
        link.addEventListener('click', () => {
            closeMenu();
        });
    });

    // ── NAV SCROLL EFFECT ──────────────────────────
    const nav = document.getElementById('main-nav');
    const handleNavScroll = () => {
        if (window.scrollY > 80) {
            nav.classList.add('scrolled');
        } else {
            nav.classList.remove('scrolled');
        }
    };
    window.addEventListener('scroll', handleNavScroll, { passive: true });

    // ── SCROLL REVEAL ──────────────────────────────
    const revealElements = document.querySelectorAll(
        '.intro__text-block, .intro__image-block, .service-card, .gallery-item, .testimonials__inner, .contact__left, .contact__right, .stat-item'
    );

    revealElements.forEach(el => {
        el.classList.add('reveal');
    });

    // Add delay classes
    document.querySelectorAll('.service-card').forEach((card, i) => {
        if (i > 0) card.classList.add(`reveal-delay-${i}`);
    });
    document.querySelectorAll('.gallery-item').forEach((item, i) => {
        item.classList.add(`reveal-delay-${Math.min(i, 3)}`);
    });

    const revealObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -60px 0px' });

    revealElements.forEach(el => revealObserver.observe(el));

    // ── STATS COUNTER ──────────────────────────────
    const statNumbers = document.querySelectorAll('.stat-number');
    let statsAnimated = false;

    const animateStats = () => {
        statNumbers.forEach(el => {
            const target = parseInt(el.dataset.target, 10);
            const duration = 2000;
            const start = performance.now();

            const tick = (now) => {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // Easing: ease out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);
                el.textContent = current;
                if (progress < 1) requestAnimationFrame(tick);
                else el.textContent = target;
            };
            requestAnimationFrame(tick);
        });
    };

    const statsObserver = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting && !statsAnimated) {
            statsAnimated = true;
            animateStats();
        }
    }, { threshold: 0.4 });

    const statsSection = document.querySelector('.stats-section');
    if (statsSection) statsObserver.observe(statsSection);

    // ── TESTIMONIAL SLIDER ──────────────────────────
    const testimonials = document.querySelectorAll('.testimonial');
    const dots = document.querySelectorAll('.dot');
    let currentTestimonial = 0;
    let autoSlideInterval;

    const showTestimonial = (index) => {
        testimonials[currentTestimonial].classList.remove('active');
        dots[currentTestimonial].classList.remove('active');
        currentTestimonial = index;
        testimonials[currentTestimonial].classList.add('active');
        dots[currentTestimonial].classList.add('active');
    };

    const nextTestimonial = () => {
        showTestimonial((currentTestimonial + 1) % testimonials.length);
    };

    dots.forEach((dot, i) => {
        dot.addEventListener('click', () => {
            clearInterval(autoSlideInterval);
            showTestimonial(i);
            autoSlideInterval = setInterval(nextTestimonial, 5000);
        });
    });

    autoSlideInterval = setInterval(nextTestimonial, 5000);

    // ── CONTACT FORM ───────────────────────────────
    const contactForm = document.getElementById('contactForm');
    const toast = document.getElementById('toast');

    if (contactForm) {
        contactForm.addEventListener('submit', (e) => {
            e.preventDefault();
            const submitBtn = contactForm.querySelector('.form-submit');
            submitBtn.disabled = true;
            submitBtn.querySelector('span').textContent = 'Sending...';

            // Simulate API call
            setTimeout(() => {
                contactForm.reset();
                submitBtn.disabled = false;
                submitBtn.querySelector('span').textContent = 'Send Your Vision';

                // Show toast
                toast.classList.add('show');
                setTimeout(() => toast.classList.remove('show'), 4000);
            }, 1500);
        });
    }

    // ── SMOOTH ANCHOR SCROLL ───────────────────────
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', (e) => {
            const targetId = anchor.getAttribute('href');
            if (targetId === '#') return;
            const target = document.querySelector(targetId);
            if (target) {
                e.preventDefault();
                const offset = 80; // nav height
                const top = target.getBoundingClientRect().top + window.scrollY - offset;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    // ── PARALLAX HERO IMAGES ───────────────────────
    const heroImgMain = document.querySelector('.hero__img--main');
    const heroImgSecondary = document.querySelector('.hero__img--secondary');

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        if (scrollY < window.innerHeight) {
            if (heroImgMain) {
                heroImgMain.style.transform = `translateY(${scrollY * 0.1}px)`;
            }
            if (heroImgSecondary) {
                heroImgSecondary.style.transform = `translateY(${scrollY * 0.06}px)`;
            }
        }
    }, { passive: true });

    // ── CURSOR TRAIL on hover for gallery ─────────
    const galleryItems = document.querySelectorAll('.gallery-item');
    galleryItems.forEach(item => {
        item.addEventListener('mousemove', (e) => {
            const rect = item.getBoundingClientRect();
            const x = ((e.clientX - rect.left) / rect.width - 0.5) * 10;
            const y = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
            item.querySelector('img').style.transform = `scale(1.06) translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        item.addEventListener('mouseleave', () => {
            item.querySelector('img').style.transform = '';
        });
    });

    console.log('✅ Kalyana Utsavam — All systems initialized');
});
