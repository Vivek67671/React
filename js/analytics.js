/* Custom Google Analytics events. Delegated, so it works for content added later. */
(() => {
    const track = (name, params) => {
        if (typeof window.gtag === 'function') window.gtag('event', name, params);
    };
    const page = location.pathname.split('/').pop() || 'index.html';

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

        if (/^case-study-[^#?]+\.html/.test(href)) {
            track('case_study_open', {
                case_study: href.replace(/^case-study-|\.html.*$/g, ''),
                link_text: label,
                from_page: page
            });
        } else if (href.startsWith('mailto:')) {
            track('contact_click', { method: 'email', from_page: page });
        } else if (href === '#contact' || a.classList.contains('nav__cta')) {
            track('contact_click', { method: 'cta', link_text: label, from_page: page });
        } else if (/^https?:\/\//.test(href) && a.hostname !== location.hostname) {
            const host = a.hostname.replace(/^www\./, '');
            track(/linkedin|behance/.test(host) ? 'social_click' : 'outbound_click', {
                destination: host,
                from_page: page
            });
        }
    });

    const video = document.getElementById('reel-video');
    if (video) {
        let played = false;
        video.addEventListener('play', () => {
            if (played) return;
            played = true;
            track('showreel_play');
        });
    }
})();
