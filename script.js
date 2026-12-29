/* ===== Menú en celular ===== */
const menuIcon = document.querySelector('#menu-icon');
const navbar = document.querySelector('.navbar');
const header = document.querySelector('.header');
const secciones = document.querySelectorAll('section');
const enlaces = document.querySelectorAll('header nav a');

menuIcon.onclick = () => {
    menuIcon.classList.toggle('bx-x');
    navbar.classList.toggle('active');
};

/* ===== Marca en el menú la sección que se está viendo ===== */
window.addEventListener('scroll', () => {
    secciones.forEach((sec) => {
        const inicio = sec.offsetTop - 150;
        if (window.scrollY >= inicio && window.scrollY < inicio + sec.offsetHeight) {
            enlaces.forEach((a) => {
                a.classList.toggle('active', a.getAttribute('href') === '#' + sec.id);
            });
        }
    });

    header.classList.toggle('sticky', window.scrollY > 100);
    menuIcon.classList.remove('bx-x');
    navbar.classList.remove('active');
});

/* ===== Modo oscuro (se queda guardado) ===== */
const botonOscuro = document.querySelector('#darkMode-icon');

function ponerModo(oscuro) {
    document.body.classList.toggle('dark-mode', oscuro);
    botonOscuro.classList.toggle('bx-sun', oscuro);
    try { localStorage.setItem('darkMode', oscuro); } catch (e) {}
}

let guardado = false;
try { guardado = localStorage.getItem('darkMode') === 'true'; } catch (e) {}
ponerModo(guardado);
botonOscuro.onclick = () => ponerModo(!document.body.classList.contains('dark-mode'));

/* ===== Animaciones al bajar ===== */
if (window.ScrollReveal) {
    ScrollReveal({ distance: '60px', duration: 1200, delay: 100 });
    ScrollReveal().reveal('.heading', { origin: 'top' });
    ScrollReveal().reveal('.services-box, .proyecto, .contacto-botones', { origin: 'bottom', interval: 100 });
    ScrollReveal().reveal('.home-content h1', { origin: 'left' });
    ScrollReveal().reveal('.home-content h3, .home-content p, .about-content p', { origin: 'right' });
}
