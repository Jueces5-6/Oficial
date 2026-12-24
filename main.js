/* ============ NAVEGACIÓN ENTRE PÁGINAS ============ */
function irAPagina(pageId) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    const target = document.getElementById(pageId);
    if (target) target.classList.add('active');

    document.querySelectorAll('.nav-link').forEach(navLink => {
        navLink.classList.remove('active');
    });
    document.querySelectorAll(`.nav-link[data-page="${pageId}"]`).forEach(n => {
        n.classList.add('active');
    });

    const mobileNav = document.querySelector('.mobile-nav');
    const menuOverlay = document.querySelector('.menu-overlay');
    const hamburger = document.querySelector('.menu-hamburguesa');
    if (mobileNav && mobileNav.classList.contains('active')) {
        if (hamburger) hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        if (menuOverlay) menuOverlay.classList.remove('active');
        document.body.classList.remove('menu-open');
    }
    window.scrollTo(0, 0);
}

document.querySelectorAll('[data-page]').forEach(el => {
    el.addEventListener('click', function(e) {
        e.preventDefault();
        const pageId = this.getAttribute('data-page');
        irAPagina(pageId);
    });
});

/* ============ ENLACES QUE HACEN SCROLL A UNA SECCIÓN ============ */
document.querySelectorAll('[data-scroll]').forEach(el => {
    el.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('data-scroll');
        const target = document.getElementById(targetId);
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
        // Cerrar menú móvil si está abierto
        const mobileNav = document.querySelector('.mobile-nav');
        const menuOverlay = document.querySelector('.menu-overlay');
        const hamburger = document.querySelector('.menu-hamburguesa');
        if (mobileNav && mobileNav.classList.contains('active')) {
            if (hamburger) hamburger.classList.remove('active');
            mobileNav.classList.remove('active');
            if (menuOverlay) menuOverlay.classList.remove('active');
            document.body.classList.remove('menu-open');
        }
    });
});

/* ============ CONTROL DE AUDIO ============ */
document.addEventListener('DOMContentLoaded', function() {
    const playButtons = document.querySelectorAll('.play-btn');
    playButtons.forEach(button => {
        button.addEventListener('click', async function() {
            const audioId = this.getAttribute('data-audio');
            const audio = document.getElementById(audioId);
            if (!audio) return;
            try {
                if (audio.readyState === 0) {
                    await audio.load();
                }
                if (audio.paused) {
                    await audio.play();
                    this.classList.add('playing');
                    document.querySelectorAll('audio').forEach(a => {
                        if (a !== audio && !a.paused) {
                            a.pause();
                            a.currentTime = 0;
                            const otherBtn = document.querySelector(`[data-audio="${a.id}"]`);
                            if (otherBtn) otherBtn.classList.remove('playing');
                        }
                    });
                } else {
                    audio.pause();
                    this.classList.remove('playing');
                }
            } catch (error) {
                console.error('Error de reproducción:', error);
                alert(`Error al reproducir: ${error.message}`);
            }
        });
    });
});

/* ============ LIGHTBOX ============ */
const lightbox = document.getElementById('lightbox');
const lightboxImg = document.getElementById('lightbox-image');
const lightboxCaption = document.getElementById('lightbox-caption');

document.querySelectorAll('.galeria img').forEach(img => {
    img.addEventListener('click', function() {
        lightboxImg.src = this.src;
        const figcaption = this.parentElement.querySelector('figcaption');
        lightboxCaption.textContent = figcaption ? figcaption.textContent : '';
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
    });
});

document.querySelector('.close-lightbox').addEventListener('click', function() {
    lightbox.classList.remove('active');
    document.body.style.overflow = '';
});

lightbox.addEventListener('click', function(e) {
    if (e.target === lightbox) {
        lightbox.classList.remove('active');
        document.body.style.overflow = '';
    }
});

/* ============ BOTÓN SUBIR ============ */
document.addEventListener('DOMContentLoaded', function() {
    const handleScroll = () => {
        document.querySelectorAll('.btn-subir').forEach(btn => {
            if (window.scrollY > 300) {
                btn.classList.add('visible');
            } else {
                btn.classList.remove('visible');
            }
        });
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    document.querySelectorAll('.btn-subir').forEach(btn => {
        btn.addEventListener('click', (e) => {
            e.preventDefault();
            window.scrollTo({ top: 0, behavior: 'smooth' });
        });
    });
    handleScroll();
});

/* ============ FAQ ACORDEÓN ============ */
document.querySelectorAll('.faq-question').forEach(question => {
    question.addEventListener('click', () => {
        const answer = question.nextElementSibling;
        const item = question.parentElement;
        if (!question.classList.contains('active')) {
            question.classList.add('active');
            answer.style.maxHeight = answer.scrollHeight + 'px';
            answer.classList.add('show');
            document.querySelectorAll('.faq-item').forEach(otherItem => {
                if (otherItem !== item) {
                    otherItem.querySelector('.faq-question').classList.remove('active');
                    const otherAnswer = otherItem.querySelector('.faq-answer');
                    otherAnswer.style.maxHeight = null;
                    otherAnswer.classList.remove('show');
                }
            });
        } else {
            question.classList.remove('active');
            answer.style.maxHeight = null;
            answer.classList.remove('show');
        }
    });
});

/* ============ OPTIMIZACIÓN PARA CONEXIONES LENTAS ============ */
document.addEventListener('DOMContentLoaded', function() {
    if (navigator.connection &&
        (navigator.connection.effectiveType === 'slow-2g' ||
         navigator.connection.effectiveType === '2g')) {
        document.querySelectorAll('img').forEach(img => {
            if (img.dataset.lowres) {
                img.src = img.dataset.lowres;
            }
            img.loading = 'eager';
        });
    }
    document.querySelectorAll('img').forEach(img => {
        img.onload = () => img.classList.add('loaded');
        if (img.complete) img.classList.add('loaded');
    });
});

/* ============ SERVICE WORKER ============ */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', () => {
        navigator.serviceWorker.register('/sw.js').then(() => {
            console.log('SW registrado');
        }).catch(registrationError => {
            console.log('SW registration failed: ', registrationError);
        });
    });
}

/* ============ FILTROS DE GALERÍA ============ */
document.querySelectorAll('.categoria-btn').forEach(btn => {
    btn.addEventListener('click', function() {
        document.querySelectorAll('.categoria-btn').forEach(b => {
            b.classList.remove('active');
        });
        this.classList.add('active');
        const categoria = this.getAttribute('data-categoria');
        const galeria = document.querySelector('.galeria');
        galeria.className = 'galeria';
        if (categoria !== 'todas') {
            galeria.classList.add(`mostrar-${categoria}`);
        } else {
            galeria.classList.add('mostrar-todas');
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const galeria = document.querySelector('.galeria');
    if (galeria) galeria.classList.add('mostrar-todas');
});

/* ============ MENÚ HAMBURGUESA ============ */
document.addEventListener('DOMContentLoaded', function() {
    const hamburger = document.querySelector('.menu-hamburguesa');
    const mobileNav = document.querySelector('.mobile-nav');
    const closeMenu = document.querySelector('.close-menu');
    const body = document.body;

    const menuOverlay = document.createElement('div');
    menuOverlay.className = 'menu-overlay';
    document.body.appendChild(menuOverlay);

    hamburger.addEventListener('click', function() {
        this.classList.add('active');
        mobileNav.classList.add('active');
        menuOverlay.classList.add('active');
        body.classList.add('menu-open');
    });

    function closeMobileMenu() {
        hamburger.classList.remove('active');
        mobileNav.classList.remove('active');
        menuOverlay.classList.remove('active');
        body.classList.remove('menu-open');
    }

    closeMenu.addEventListener('click', closeMobileMenu);
    menuOverlay.addEventListener('click', closeMobileMenu);
    document.querySelectorAll('.mobile-nav .nav-link').forEach(link => {
        link.addEventListener('click', closeMobileMenu);
    });

    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        if (scrollPosition > 100) {
            hamburger.style.top = '15px';
        } else {
            hamburger.style.top = '20px';
        }
    });
});

/* ============ HEADER SCROLL ============ */
document.addEventListener('DOMContentLoaded', function() {
    const hero = document.querySelector('.hero');
    const hamburger = document.querySelector('.menu-hamburguesa');
    window.addEventListener('scroll', function() {
        const scrollPosition = window.scrollY;
        const heroHeight = hero ? hero.offsetHeight : 0;
        if (scrollPosition > heroHeight - 50) {
            hamburger.classList.add('scrolled');
        } else {
            hamburger.classList.remove('scrolled');
        }
    });
});

/* ============ BOTONES COMPARTIR ============ */
document.querySelectorAll('.btn-compartir').forEach(btn => {
    btn.addEventListener('click', function() {
        const redSocial = this.getAttribute('data-red');
        const url = encodeURIComponent(window.location.href);
        const titulo = encodeURIComponent(document.title);
        if (redSocial === 'facebook') {
            window.open(`https://www.facebook.com/sharer/sharer.php?u=${url}`, '_blank');
        } else if (redSocial === 'whatsapp') {
            window.open(`https://wa.me/?text=${titulo}%20${url}`, '_blank');
        }
    });
});

/* ============ COPOS DE NIEVE (siempre visibles) ============ */
document.addEventListener('DOMContentLoaded', function() {
    const nieve = document.getElementById('nieve');
    if (!nieve) return;
    const copos = 18;
    for (let i = 0; i < copos; i++) {
        const s = document.createElement('span');
        s.textContent = i % 3 === 0 ? '❄' : (i % 3 === 1 ? '✦' : '❅');
        s.style.left = Math.random() * 100 + '%';
        s.style.fontSize = (10 + Math.random() * 14) + 'px';
        s.style.animationDuration = (8 + Math.random() * 12) + 's';
        s.style.animationDelay = (Math.random() * 8) + 's';
        s.style.opacity = (0.4 + Math.random() * 0.5);
        nieve.appendChild(s);
    }
});

/* ============ BOTÓN COPIAR TARJETA (DONACIONES) ============ */
document.addEventListener('DOMContentLoaded', function() {
    const btn = document.getElementById('btnCopiarFija');
    const tarjeta = document.getElementById('tarjetaNumeroFija');
    if (!btn || !tarjeta) return;

    btn.addEventListener('click', async () => {
        const numero = tarjeta.textContent.replace(/\s+/g, '');
        try {
            if (navigator.clipboard && navigator.clipboard.writeText) {
                await navigator.clipboard.writeText(numero);
            } else {
                const ta = document.createElement('textarea');
                ta.value = numero;
                ta.style.position = 'fixed';
                ta.style.opacity = '0';
                document.body.appendChild(ta);
                ta.select();
                document.execCommand('copy');
                document.body.removeChild(ta);
            }
            btn.textContent = '✓ Copiado';
            btn.classList.add('copiado');
            setTimeout(() => {
                btn.textContent = 'Copiar número';
                btn.classList.remove('copiado');
            }, 1800);
        } catch (err) {
            btn.textContent = 'No se pudo copiar';
            setTimeout(() => {
                btn.textContent = 'Copiar número';
            }, 1800);
        }
    });
});