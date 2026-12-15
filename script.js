
const menuToggle = document.getElementById('menu-toggle');
const container = document.getElementById('container');
const navLinks = document.querySelectorAll('nav a');

function updateNavigation(isOpen) {
    container.classList.toggle('show-nav', isOpen);

    menuToggle.textContent = isOpen ? '✕' : '☰';

    menuToggle.setAttribute('aria-expanded', isOpen);

    menuToggle.setAttribute(
        'aria-label',
        isOpen ? 'Close navigation' : 'Open navigation'
    );
}

menuToggle.addEventListener('click', () => {
    const isOpen = !container.classList.contains('show-nav');

    updateNavigation(isOpen);
});

navLinks.forEach((link) => {
    link.addEventListener('click', () => {
        updateNavigation(false);
    });
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape') {
        updateNavigation(false);
    }
});
