(() => {
    const nav = document.getElementById('nav');
    const menuBtn = document.getElementById('menu-btn');
    const menu = document.getElementById('menu');

    const setMenu = open => {
        menu.hidden = !open;
        menuBtn.setAttribute('aria-expanded', String(open));
        menuBtn.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
        nav.classList.toggle('is-scrolled', open || window.scrollY > 8);
    };
    menuBtn.addEventListener('click', () => setMenu(menu.hidden));
    menu.querySelectorAll('a').forEach(a => a.addEventListener('click', () => setMenu(false)));
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && !menu.hidden) { setMenu(false); menuBtn.focus(); }
    });

    const onScroll = () => nav.classList.toggle('is-scrolled', !menu.hidden || window.scrollY > 8);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    const io = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (entry.isIntersecting) { entry.target.classList.add('is-in'); io.unobserve(entry.target); }
        });
    }, { rootMargin: '0px 0px -10% 0px' });
    document.querySelectorAll('[data-reveal]').forEach(el => io.observe(el));

    const year = document.getElementById('year');
    if (year) year.textContent = new Date().getFullYear();
})();
