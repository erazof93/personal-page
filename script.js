document.addEventListener('DOMContentLoaded', () => {
    initTypewriter();
    initNavLinks();
    initForm();
});

function initTypewriter() {
    const el = document.querySelector('.typewriter');
    if (!el) return;
    
    const text = el.getAttribute('data-text') || el.textContent;
    el.textContent = '';
    let i = 0;
    
    const type = () => {
        if (i < text.length) {
            el.textContent += text[i++];
            setTimeout(type, 40);
        }
    };
    setTimeout(type, 500);
}

function initNavLinks() {
    const links = document.querySelectorAll('a[href^="#"]');
    const sections = document.querySelectorAll('section[id]');

    links.forEach(link => {
        link.addEventListener('click', e => {
            e.preventDefault();
            const target = document.querySelector(link.getAttribute('href'));
            if (target) {
                const nav = document.querySelector('.terminal-nav');
                const top = target.offsetTop - nav.offsetHeight - 20;
                window.scrollTo({ top, behavior: 'smooth' });
            }
        });
    });

    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY + 150;
        sections.forEach(section => {
            if (scrollY >= section.offsetTop && scrollY < section.offsetTop + section.offsetHeight) {
                links.forEach(l => l.classList.remove('active'));
                document.querySelector(`a[href="#${section.id}"]`)?.classList.add('active');
            }
        });
    });
}

function initForm() {
    const form = document.getElementById('contactForm');
    if (!form) return;

    form.addEventListener('submit', e => {
        e.preventDefault();
        const inputs = form.querySelectorAll('input, textarea');
        let valid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                valid = false;
                input.style.borderColor = '#ff0040';
            } else {
                input.style.borderColor = '';
            }
        });

        if (valid) {
            showMessage('> Mensaje enviado correctamente');
            form.reset();
        }
    });

    form.querySelectorAll('input, textarea').forEach(input => {
        input.addEventListener('input', () => input.style.borderColor = '');
    });
}

function showMessage(text) {
    const msg = document.createElement('div');
    msg.textContent = text;
    msg.style.cssText = `
        position: fixed;
        bottom: 1.5rem;
        right: 1.5rem;
        background: #1A1A1B;
        border: 1px solid #00FF41;
        padding: 0.75rem 1rem;
        font-family: monospace;
        color: #00FF41;
        z-index: 1000;
    `;
    document.body.appendChild(msg);
    setTimeout(() => msg.remove(), 2500);
}

console.log('%c[SYSTEM] Portfolio initialized', 'color: #00FF41');
console.log('%c[Brayan Erazo Funes] Ready', 'color: #00E5FF');