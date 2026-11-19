/* Custom Google Analytics events. Delegated, so it works for content added later. */
(() => {
    const track = (name, params) => {
        if (typeof window.gtag === 'function') window.gtag('event', name, params);
    };
    // Send via sendBeacon so events fired by a click that navigates away are not lost.
    if (typeof window.gtag === 'function') window.gtag('set', { transport_type: 'beacon' });

    const page = location.pathname.split('/').pop() || 'index.html';
    const isCase = /^case-study-/.test(page);
    const caseName = page.replace(/^case-study-|\.html$/g, '');
    const sectionOf = el => (el.closest('section[id]') || {}).id || '';

    /* ---------- Clicks ---------- */
    document.addEventListener('click', e => {
        const product = e.target.closest('[data-product]');
        if (product) {
            const name = product.querySelector('.product__name');
            track('gallery_open', { product_name: name ? name.textContent.trim() : '' });
            return;
        }

        const a = e.target.closest('a[href]');
        if (!a) return;
        const href = a.getAttribute('href');
        const label = a.textContent.trim().slice(0, 80);
        const section = sectionOf(a);

        if (/^case-study-[^#?]+\.html/.test(href)) {
            track('case_study_open', {
                case_study: href.replace(/^case-study-|\.html.*$/g, ''),
                link_text: label,
                from_page: page,
                section
            });
        } else if (href.startsWith('mailto:')) {
            track('contact_click', { method: 'email', link_text: label, from_page: page, section });
        } else if (href === '#contact') {
            track('contact_click', { method: 'scroll_to_contact', link_text: label, from_page: page, section });
        } else if (/^https?:\/\//.test(href) && a.hostname !== location.hostname) {
            const host = a.hostname.replace(/^www\./, '');
            const params = { destination: host, link_text: label, from_page: page, section };
            if (/linkedin/.test(host)) track('contact_click', { method: 'linkedin', ...params });
            else if (/behance/.test(host)) track('social_click', params);
            else track('outbound_click', { ...params, link_url: a.href });
        }
    });

    /* ---------- Showreel: real play/pause clicks (it autoplays in view, so 'play' is not a signal) ---------- */
    const reelToggle = document.getElementById('reel-toggle');
    if (reelToggle) {
        reelToggle.addEventListener('click', () => {
            // Runs before script.js updates the button, so read the state next tick.
            setTimeout(() => {
                track(reelToggle.classList.contains('is-paused') ? 'showreel_pause' : 'showreel_play');
            }, 0);
        });
    }

    /* ---------- Gallery viewer: screens viewed ---------- */
    const viewerCount = document.getElementById('viewer-count');
    const viewerTitle = document.getElementById('viewer-title');
    if (viewerCount) {
        let last = '';
        new MutationObserver(() => {
            const text = viewerCount.textContent.trim();
            const m = text.match(/^(\d+)\s*\/\s*(\d+)$/);
            if (!m || text === last) return;
            last = text;
            if (m[1] === '1') return; // the first screen is already counted by gallery_open
            track('gallery_screen', {
                product_name: viewerTitle ? viewerTitle.textContent.trim() : '',
                screen: +m[1],
                total: +m[2]
            });
        }).observe(viewerCount, { childList: true, characterData: true, subtree: true });
        // Reset when the viewer closes so reopening the same screen counts again.
        const viewer = document.getElementById('viewer');
        if (viewer) viewer.addEventListener('close', () => { last = ''; });
    }

    /* ---------- Home page: which sections get reached ---------- */
    if (page === 'index.html') {
        const seen = new Set();
        const io = new IntersectionObserver(entries => {
            entries.forEach(entry => {
                if (!entry.isIntersecting || seen.has(entry.target.id)) return;
                seen.add(entry.target.id);
                io.unobserve(entry.target);
                track('section_view', { section: entry.target.id });
            });
        }, { threshold: 0.35 });
        document.querySelectorAll('main section[id]').forEach(s => io.observe(s));
    }

    /* ---------- Case studies: scroll depth ---------- */
    if (isCase) {
        const marks = [25, 50, 75, 100];
        const fired = new Set();
        let ticking = false;
        const check = () => {
            ticking = false;
            const doc = document.documentElement;
            const pct = ((window.scrollY + window.innerHeight) / doc.scrollHeight) * 100;
            marks.forEach(m => {
                if (pct >= m - 1 && !fired.has(m)) {
                    fired.add(m);
                    track('case_study_scroll', { case_study: caseName, percent: m });
                }
            });
            if (fired.size === marks.length) window.removeEventListener('scroll', onScroll);
        };
        const onScroll = () => {
            if (!ticking) { ticking = true; requestAnimationFrame(check); }
        };
        window.addEventListener('scroll', onScroll, { passive: true });
    }
})();
