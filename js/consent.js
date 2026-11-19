/* Cookie consent. Loaded in <head> BEFORE the Google tag so Consent Mode defaults are set first.
   - Google Analytics runs in Consent Mode v2: analytics_storage stays "denied" until the visitor accepts.
   - Microsoft Clarity (heatmaps/recordings) is only loaded after the visitor accepts.
   - No advertising storage is ever granted. */
(() => {
    const KEY = 'cookie-consent';
    const CLARITY_ID = 'zg5j81spo7';

    const read = () => { try { return localStorage.getItem(KEY); } catch (e) { return null; } };
    const write = v => { try { localStorage.setItem(KEY, v); } catch (e) { /* storage blocked: banner will show again */ } };

    window.dataLayer = window.dataLayer || [];
    function gtag() { window.dataLayer.push(arguments); }

    const state = granted => ({
        analytics_storage: granted ? 'granted' : 'denied',
        ad_storage: 'denied',
        ad_user_data: 'denied',
        ad_personalization: 'denied'
    });

    let stored = read();
    gtag('consent', 'default', { ...state(stored === 'granted'), wait_for_update: 500 });

    const loadClarity = () => {
        if (window.__clarityLoaded) { window.clarity && window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' }); return; }
        window.__clarityLoaded = true;
        (function (c, l, a, r, i, t, y) {
            c[a] = c[a] || function () { (c[a].q = c[a].q || []).push(arguments); };
            t = l.createElement(r); t.async = 1; t.src = 'https://www.clarity.ms/tag/' + i;
            y = l.getElementsByTagName(r)[0]; y.parentNode.insertBefore(t, y);
        })(window, document, 'clarity', 'script', CLARITY_ID);
        window.clarity('consentv2', { ad_Storage: 'denied', analytics_Storage: 'granted' });
    };

    const apply = granted => {
        gtag('consent', 'update', state(granted));
        if (granted) loadClarity();
        else if (window.clarity) window.clarity('consent', false); // stops recording and clears Clarity cookies
    };

    document.addEventListener('DOMContentLoaded', () => {
        let banner = null;

        const hide = () => { if (banner) { banner.remove(); banner = null; } };
        const choose = granted => {
            stored = granted ? 'granted' : 'denied';
            write(stored);
            apply(granted);
            hide();
        };

        const show = () => {
            if (banner) return;
            banner = document.createElement('div');
            banner.className = 'consent';
            banner.setAttribute('role', 'dialog');
            banner.setAttribute('aria-label', 'Cookie preferences');
            banner.innerHTML =
                '<p class="consent__text">I use Google Analytics and Microsoft Clarity to see how this portfolio is used, ' +
                'for example which pages get read and where people get stuck. No ads, no selling data. ' +
                '<a href="/privacy.html">Privacy details</a></p>' +
                '<div class="consent__actions">' +
                '<button type="button" class="btn btn--solid" data-consent="accept">Accept</button>' +
                '<button type="button" class="btn btn--ghost" data-consent="decline">Decline</button>' +
                '</div>';
            banner.addEventListener('click', e => {
                const b = e.target.closest('[data-consent]');
                if (b) choose(b.dataset.consent === 'accept');
            });
            document.body.appendChild(banner);
        };

        document.addEventListener('click', e => {
            if (e.target.closest('[data-cookie-settings]')) show();
        });

        if (stored === 'granted') loadClarity();
        else if (stored !== 'denied') show();
    });
})();
