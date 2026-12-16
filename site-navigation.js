(() => {
    const navContent = document.querySelector('.navbar .nav-content');
    if (!navContent || navContent.dataset.navigationReady === 'true') return;

    const path = window.location.pathname.toLowerCase().replace(/\/+$/, '').replace(/\.html$/, '');
    const links = [
        { label: 'FAQ', href: '/faq' },
        { label: 'Why Us', href: '/why-cleaning-heroes' },
        { label: 'Join Our Team', href: '/join' },
        { label: 'Refer & Earn', href: '/referral' },
        { label: 'Commercial', href: '/commercial-cleaning' },
        { label: 'Gift Certificates', href: '/gift-certificates' },
        { label: 'Residential Quote', href: '/quote' }
    ];

    function currentSection() {
        if (path.startsWith('/gift-certificates')) return '/gift-certificates';
        if (/why-cleaning-heroes|best-cleaning-company|cleaning-heroes-facts/.test(path)) return '/why-cleaning-heroes';
        if (path.includes('commercial-cleaning')) return '/commercial-cleaning';
        return path;
    }

    const section = currentSection();
    const home = window.location.hostname === 'cleaning-heroes-crm.vercel.app' ? 'https://mycleaningheroes.com' : '';
    const styles = document.createElement('link');
    styles.rel = 'stylesheet';
    styles.href = '/site-navigation.css?v=20261216';
    document.head.appendChild(styles);

    navContent.dataset.navigationReady = 'true';
    navContent.closest('.navbar').classList.add('shared-site-navbar');
    navContent.innerHTML = `
        <a href="${home}/" class="shared-site-brand" aria-label="Cleaning Heroes home">
            <img src="${home}/assets/images/logo.png" alt="" width="46" height="48">
            <span>Cleaning <span>Heroes</span></span>
        </a>
        <div class="shared-site-actions">
            <a href="tel:8438942440" class="shared-site-phone"><span aria-hidden="true">📞</span> (843) 894-2440</a>
            <a href="${home}/gift-certificates" class="shared-site-gifts">Gift Certificates</a>
            <button class="shared-site-toggle" type="button" aria-expanded="false" aria-controls="shared-site-menu">Menu <span aria-hidden="true">⌄</span></button>
            <div class="shared-site-menu" id="shared-site-menu">
                ${links.map(({ label, href }) => `<a href="${home}${href}"${href === section ? ' aria-current="page"' : ''}${href === '/quote' ? ' class="shared-site-quote"' : ''}>${label}</a>`).join('')}
            </div>
        </div>`;

    const toggle = navContent.querySelector('.shared-site-toggle');
    const menu = navContent.querySelector('.shared-site-menu');
    toggle.addEventListener('click', () => {
        const visible = menu.classList.toggle('is-open');
        toggle.setAttribute('aria-expanded', String(visible));
    });
    navContent.addEventListener('keydown', (event) => {
        if (event.key === 'Escape' && menu.classList.contains('is-open')) {
            menu.classList.remove('is-open');
            toggle.setAttribute('aria-expanded', 'false');
            toggle.focus();
        }
    });
})();
