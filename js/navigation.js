
export function initNavigation() {
    const header = document.getElementById('header');
    const menu = document.getElementById('menu');
    const toggle = document.getElementById('menu-toggle');
    const links = document.querySelectorAll('.nav-link');
    const sections = document.querySelectorAll(
        'main section[id], footer[id]'
    );

    function closeMenu() {
        menu.classList.remove('open');

        toggle.classList.remove('active');

        toggle.setAttribute('aria-expanded', 'false');

        toggle.setAttribute('aria-label', 'Открыть меню');
    }

    toggle.addEventListener('click', () => {
        const isOpen = menu.classList.toggle('open');

        toggle.classList.toggle('active', isOpen);

        toggle.setAttribute('aria-expanded', String(isOpen));

        toggle.setAttribute(
            'aria-label',
            isOpen ? 'Закрыть меню' : 'Открыть меню'
        );
    });

    links.forEach(link => {
        link.addEventListener('click', closeMenu);
    });

    document.addEventListener('click', event => {
        if (
            !menu.contains(event.target) &&
            !toggle.contains(event.target)
        ) {
            closeMenu();
        }
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 850) {
            closeMenu();
        }
    });

    function updateHeader() {
        header.classList.toggle(
            'scrolled',
            window.scrollY > 50
        );
    }
    window.addEventListener('scroll', updateHeader, {
        passive: true
    });
    updateHeader();

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            if (!entry.isIntersecting) return;

            const currentId = entry.target.id;

            links.forEach(link => {
                const isActive =
                    link.getAttribute('href') === `#${currentId}`;

                link.classList.toggle('active', isActive);

                if (isActive) {
                    link.setAttribute('aria-current', 'location');
                } else {
                    link.removeAttribute('aria-current');
                }
            });
        });
    }, {
        rootMargin: '-20% 0px -65% 0px',
        threshold: 0
    });

    sections.forEach(section => {
        observer.observe(section);
    });
}