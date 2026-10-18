(() => {
    document.documentElement.classList.add('js');
    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const $ = (sel, root = document) => root.querySelector(sel);
    const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
    const range = (dir, n, ext = 'webp') => Array.from({ length: n }, (_, i) => `${dir}/${i + 1}.${ext}`);

    /* ---------- Hero: rotating word ---------- */
    const rotWords = $$('.rotator__word');
    if (rotWords.length > 1 && !reduceMotion) {
        let rot = 0;
        setInterval(() => {
            if (document.hidden) return;
            const prev = rotWords[rot];
            rot = (rot + 1) % rotWords.length;
            prev.classList.remove('is-on');
            prev.classList.add('is-out');
            rotWords[rot].classList.remove('is-out');
            rotWords[rot].classList.add('is-on');
            setTimeout(() => prev.classList.remove('is-out'), 900);
        }, 2600);
    }

    /* ---------- Products ---------- */
    const products = [
        {
            title: 'Sapience One app',
            info: 'Mobile app for parents and learners',
            role: 'Lead UI/UX designer',
            cover: 'assets/web/thumb-sapience-app.webp',
            images: [
                'assets/Case_Studies/Sapience Case/21 (1).webp',
                'assets/Case_Studies/Sapience Case/21 (2).webp',
                'assets/Case_Studies/Sapience Case/98798798798 (3).webp',
                'assets/Case_Studies/Sapience Case/98798798798 (5).webp',
                'assets/Case_Studies/Sapience Case/Screenshot 2026-01-27 151116.webp',
                'assets/Case_Studies/Sapience Case/Screenshot 2026-01-27 151829.webp'
            ]
        },
        {
            title: 'FinTrack',
            info: 'Personal finance dashboard, desktop and responsive',
            role: 'Product designer, UX and UI',
            cover: 'assets/web/thumb-fintrack.webp',
            images: [
                'assets/Gallery/Fintrack/Dashboard V2 - Overview.webp',
                'assets/Gallery/Fintrack/Dashboard V3 - Overview.webp',
                'assets/Gallery/Fintrack/Dashboard V4 - Overview.webp',
                'assets/Gallery/Fintrack/Dashboard V1 - Statistics.webp',
                'assets/Gallery/Fintrack/Dashboard V1 - Transaction.webp',
                'assets/Gallery/Fintrack/Dashboard V1 - Transaction - Details Transaction.webp',
                'assets/Gallery/Fintrack/Dashboard V1 - Transfer.webp',
                'assets/Gallery/Fintrack/Wallets.webp',
                'assets/Gallery/Fintrack/Wallets - Add new Card.webp',
                'assets/Gallery/Fintrack/Settings - Security.webp',
                'assets/Gallery/Fintrack/Dashboard V2 Responsive - Overview.webp',
                'assets/Gallery/Fintrack/Wallet Responsive.webp'
            ]
        },
        {
            title: 'Lear-N',
            info: 'Course platform for instructors and students',
            role: 'Product designer, UX and UI',
            cover: 'assets/web/thumb-learn.webp',
            images: range('assets/Gallery/Edtech', 5)
        },
        {
            title: 'Circle',
            info: 'Sales and fund analytics for enterprise teams',
            role: 'Product designer, UX and UI',
            cover: 'assets/web/thumb-circle.webp',
            images: ['Overview', 'Performance', 'Administration', 'Candidates', 'Company', 'Funds Listing', 'Messages', 'Product List']
                .map(n => `assets/Gallery/Sales NAlytics/Circle_${n}.webp`)
        },
        {
            title: 'Control',
            info: 'Project management SaaS',
            role: 'Product designer, UX and UI',
            cover: 'assets/web/thumb-control.webp',
            images: range('assets/Gallery/px-conversions (3)', 12)
        },
        {
            title: 'ParkSpace',
            info: 'Parking discovery and booking app',
            role: 'Product designer, end to end',
            cover: 'assets/web/thumb-parkspace.webp',
            images: range('assets/Gallery/px-conversions (1)', 48)
        },
        {
            title: 'Tinker',
            info: 'Website for a mental health service',
            role: 'UI designer',
            cover: 'assets/web/thumb-tinker.webp',
            images: [
                'assets/Gallery/Tinker1.webp',
                'assets/Gallery/V2.webp',
                'assets/Gallery/PrecisionPlanners.webp',
                'assets/Gallery/Desktop (1).webp'
            ]
        },
        {
            title: 'Design library',
            info: 'Components and patterns for a fintech dashboard',
            role: 'Systems designer',
            cover: 'assets/web/thumb-design-system.webp',
            images: [
                ...range('assets/Gallery/Design Systems', 6),
                'assets/Gallery/Design Systems/Group 11-min.webp',
                'assets/Gallery/Design Systems/Group 427320669.webp'
            ]
        }
    ];

    const rail = $('#rail');
    rail.innerHTML = products.map((p, i) => `
        <li>
            <button class="product" data-product="${i}" aria-haspopup="dialog">
                <span class="product__img"><img src="${p.cover}" alt="" loading="lazy" decoding="async"></span>
                <span class="product__name">${p.title}</span>
                <span class="product__info">${p.info}. ${p.role}.</span>
            </button>
        </li>`).join('');

    // Rail arrows
    const prevBtn = $('[data-rail="prev"]');
    const nextBtn = $('[data-rail="next"]');
    const step = () => (rail.querySelector('li')?.offsetWidth || 400) + 24;
    const syncRail = () => {
        prevBtn.disabled = rail.scrollLeft <= 4;
        nextBtn.disabled = rail.scrollLeft + rail.clientWidth >= rail.scrollWidth - 4;
    };
    prevBtn.addEventListener('click', () => rail.scrollBy({ left: -step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    nextBtn.addEventListener('click', () => rail.scrollBy({ left: step(), behavior: reduceMotion ? 'auto' : 'smooth' }));
    rail.addEventListener('scroll', syncRail, { passive: true });
    window.addEventListener('resize', syncRail);
    syncRail();

    /* ---------- Viewer ---------- */
    const viewer = $('#viewer');
    const stage = $('#viewer-stage');
    const count = $('#viewer-count');
    const vPrev = $('#viewer-prev');
    const vNext = $('#viewer-next');
    let current = null;
    let index = 0;
    let opener = null;

    const show = () => {
        const src = current.images[index];
        stage.innerHTML = '';
        const img = new Image();
        img.src = src;
        img.alt = `${current.title}, screen ${index + 1} of ${current.images.length}`;
        img.decoding = 'async';
        stage.appendChild(img);
        count.textContent = `${index + 1} / ${current.images.length}`;
        vPrev.disabled = index === 0;
        vNext.disabled = index === current.images.length - 1;
        // Warm the next image
        if (current.images[index + 1]) new Image().src = current.images[index + 1];
    };

    const open = (i, trigger) => {
        current = products[i];
        index = 0;
        opener = trigger;
        $('#viewer-title').textContent = current.title;
        $('#viewer-role').textContent = `${current.info}. ${current.role}.`;
        show();
        viewer.showModal();
        document.body.style.overflow = 'hidden';
    };

    rail.addEventListener('click', e => {
        const btn = e.target.closest('[data-product]');
        if (btn) open(+btn.dataset.product, btn);
    });
    vPrev.addEventListener('click', () => { if (index > 0) { index--; show(); } });
    vNext.addEventListener('click', () => { if (index < current.images.length - 1) { index++; show(); } });
    $('#viewer-close').addEventListener('click', () => viewer.close());
    viewer.addEventListener('close', () => {
        document.body.style.overflow = '';
        stage.innerHTML = '';
        opener?.focus();
    });
    viewer.addEventListener('keydown', e => {
        if (e.key === 'ArrowRight') vNext.click();
        if (e.key === 'ArrowLeft') vPrev.click();
    });
    // Swipe on touch devices
    let touchX = null;
    stage.addEventListener('touchstart', e => { touchX = e.touches[0].clientX; }, { passive: true });
    stage.addEventListener('touchend', e => {
        if (touchX === null) return;
        const dx = e.changedTouches[0].clientX - touchX;
        if (Math.abs(dx) > 50) (dx < 0 ? vNext : vPrev).click();
        touchX = null;
    });

    /* ---------- Navigation ---------- */
    const nav = $('#nav');
    const menuBtn = $('#menu-btn');
    const menu = $('#menu');
    const setMenu = openState => {
        menu.hidden = !openState;
        menuBtn.setAttribute('aria-expanded', String(openState));
        menuBtn.setAttribute('aria-label', openState ? 'Close menu' : 'Open menu');
        nav.classList.toggle('is-scrolled', openState || window.scrollY > 8);
    };
    menuBtn.addEventListener('click', () => setMenu(menu.hidden));
    $$('a', menu).forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => { if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); } });

    const navLinks = $$('.nav__links a');
    const sectionObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;
            navLinks.forEach(a => a.classList.toggle('is-active', a.getAttribute('href') === `#${entry.target.id}`));
        });
    }, { rootMargin: '-45% 0px -50% 0px' });
    $$('main section[id]').forEach(s => sectionObserver.observe(s));

    /* ---------- Showreel ---------- */
    const video = $('#reel-video');
    const toggle = $('#reel-toggle');
    let userPaused = reduceMotion;
    const setPaused = paused => {
        toggle.classList.toggle('is-paused', paused);
        toggle.setAttribute('aria-label', paused ? 'Play showreel' : 'Pause showreel');
    };
    setPaused(userPaused);
    toggle.addEventListener('click', () => {
        userPaused = !video.paused;
        userPaused ? video.pause() : video.play().catch(() => {});
        setPaused(userPaused);
    });
    new IntersectionObserver(([entry]) => {
        if (entry.isIntersecting && !userPaused) video.play().catch(() => setPaused(true));
        else video.pause();
    }, { threshold: 0.2 }).observe(video);

    /* ---------- Statement: words light up as you read ---------- */
    const statement = $('#statement');
    const words = statement.textContent.trim().split(/\s+/);
    statement.setAttribute('aria-label', statement.textContent.trim());
    statement.innerHTML = words.map(w => `<span class="w" aria-hidden="true">${w}</span>`).join(' ');
    const wordEls = $$('.w', statement);

    /* ---------- Story: highlight the chapter in view ---------- */
    const chapterObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => entry.target.classList.toggle('is-current', entry.isIntersecting));
    }, { rootMargin: '-40% 0px -40% 0px' });
    $$('.chapter').forEach(c => chapterObserver.observe(c));

    /* ---------- Image reveal ---------- */
    const revealObserver = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('is-in');
                revealObserver.unobserve(entry.target);
            }
        });
    }, { rootMargin: '0px 0px -10% 0px' });
    $$('[data-reveal]').forEach(el => revealObserver.observe(el));

    /* ---------- Certification cards: cursor spotlight ---------- */
    if (!reduceMotion) {
        $$('.cert').forEach(card => {
            card.addEventListener('pointermove', e => {
                const r = card.getBoundingClientRect();
                card.style.setProperty('--mx', `${e.clientX - r.left}px`);
                card.style.setProperty('--my', `${e.clientY - r.top}px`);
            });
        });
    }

    /* ---------- Scroll-linked frame ---------- */
    const reel = $('.reel');
    const frame = $('.reel__frame');
    const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v));
    let ticking = false;

    const onScroll = () => {
        const vh = window.innerHeight;
        nav.classList.toggle('is-scrolled', !menu.hidden || window.scrollY > 8);

        if (!reduceMotion) {
            const r = reel.getBoundingClientRect();
            const p = clamp(-r.top / (r.height - vh) * 1.6);
            frame.style.setProperty('--p', p.toFixed(4));

            const s = statement.getBoundingClientRect();
            const sp = clamp((vh * 0.85 - s.top) / (s.height + vh * 0.35));
            const lit = Math.round(sp * wordEls.length);
            wordEls.forEach((w, i) => w.classList.toggle('on', i < lit));
        }
        ticking = false;
    };
    window.addEventListener('scroll', () => {
        if (!ticking) { ticking = true; requestAnimationFrame(onScroll); }
    }, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();

    $('#year').textContent = new Date().getFullYear();
})();
