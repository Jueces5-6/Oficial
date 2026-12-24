// conciertos.js

document.addEventListener('DOMContentLoaded', function() {
    // Configuración del countdown (próximo concierto)
    const nextConcertDate = new Date('2025-10-15T19:00:00').getTime();
    
    // Actualizar el countdown cada segundo
    const countdown = setInterval(function() {
        const now = new Date().getTime();
        const distance = nextConcertDate - now;
        
        // Cálculos de tiempo
        const days = Math.floor(distance / (1000 * 60 * 60 * 24));
        const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((distance % (1000 * 60)) / 1000);
        
        // Mostrar el resultado
        document.getElementById('days').textContent = days.toString().padStart(2, '0');
        document.getElementById('hours').textContent = hours.toString().padStart(2, '0');
        document.getElementById('minutes').textContent = minutes.toString().padStart(2, '0');
        document.getElementById('seconds').textContent = seconds.toString().padStart(2, '0');
        
        // Si el countdown termina
        if (distance < 0) {
            clearInterval(countdown);
            document.getElementById('countdown').innerHTML = '<div class="countdown-item"><span>¡El evento está ocurriendo ahora!</span></div>';
        }
    }, 1000);
    
    // Modal de información de eventos
    const modalEvento = document.getElementById('modal-evento');
    const modalReserva = document.getElementById('modal-reserva');
    const cerrarModales = document.querySelectorAll('.cerrar-modal');
    const btnsMasInfo = document.querySelectorAll('.btn-mas-info');
    const btnsReserva = document.querySelectorAll('.btn-reserva');
    const btnsVerGaleria = document.querySelectorAll('.btn-ver-galeria');
    
    // Datos de los eventos (podrías cargarlos desde una API en un proyecto real)
    const eventosData = {
        'Concierto en la Parroquia': {
            fecha: '7 de Septiembre, 2025 - 7:00 PM',
            lugar: 'Santa Isabel de las Lajas, Cienfuegos',
            imagen: '../imagenes/concierto_parroquia.webp',
            tags: ['Evento Especial', 'Colaboración'],
            detalles: `
                <p>Junto a los Mariachis "Galanes Aztecas" en un evento especial de música cristiana que unirá lo tradicional con lo contemporáneo.</p>
                <p>Este concierto forma parte de las celebraciones por el aniversario de la parroquia y contará con:</p>
                <ul>
                    <li>Repertorio especial de alabanza y adoración</li>
                    <li>Colaboraciones musicales únicas</li>
                    <li>Testimonios de fe</li>
                    <li>Espacio para oración comunitaria</li>
                </ul>
                <p><strong>Nota:</strong> Entrada libre hasta completar aforo. Se recomienda llegar con anticipación.</p>
            `,
            galeria: [
                '../imagenes/grupo_2.webp',
                '../imagenes/galeria/parroquia2.webp',
                '../imagenes/galeria/parroquia3.webp',
                '../imagenes/galeria/parroquia4.webp'
            ],
            precio: 0
        },
        'Festival de Música Cristiana': {
            fecha: '15 de Octubre, 2025 - 5:00 PM',
            lugar: 'Plaza de Cienfuegos',
            imagen: '../imagenes/festival_cristiano.webp',
            tags: ['Festival', 'Evento Multitudinario'],
            detalles: `
                <p>Participación en el festival anual que reúne a los mejores grupos cristianos de la región. Este año con un repertorio especial y sorpresas.</p>
                <p>El festival incluirá:</p>
                <ul>
                    <li>Presentaciones de 5 bandas cristianas</li>
                    <li>Espacio de oración y adoración</li>
                    <li>Testimonios de jóvenes</li>
                    <li>Stand de materiales cristianos</li>
                    <li>Food trucks con opciones saludables</li>
                </ul>
                <p><strong>Precio:</strong> $5 CUP (menores de 12 años entran gratis)</p>
                <p><strong>Nota:</strong> Se permitirá el acceso hasta las 6:30 PM</p>
            `,
            galeria: [
                '../imagenes/galeria/festival1.webp',
                '../imagenes/galeria/festival2.webp',
                '../imagenes/galeria/festival3.webp',
                '../imagenes/galeria/festival4.webp'
            ],
            precio: 5
        },
        'Concierto de Navidad': {
            fecha: '24 de Diciembre, 2025 - 8:00 PM',
            lugar: 'Teatro Tomás Terry, Cienfuegos',
            imagen: '../imagenes/concierto_navidad.webp',
            tags: ['Navideño', 'Evento Familiar'],
            detalles: `
                <p>Evento especial de Navidad con nuestro repertorio de villancicos renovados y canciones propias en un marco histórico espectacular.</p>
                <p>El programa incluye:</p>
                <ul>
                    <li>Villancicos tradicionales con arreglos modernos</li>
                    <li>Nuevas canciones navideñas compuestas por el grupo</li>
                    <li>Representación del nacimiento de Jesús</li>
                    <li>Sorpresas para los niños</li>
                    <li>Mensaje navideño especial</li>
                </ul>
                <p><strong>Precio:</strong> $10 CUP (incluye un pequeño obsequio navideño)</p>
                <p><strong>Nota:</strong> Se recomienda llegar con al menos 30 minutos de anticipación</p>
            `,
            galeria: [
                '../imagenes/galeria/navidad1.webp',
                '../imagenes/galeria/navidad2.webp',
                '../imagenes/galeria/navidad3.webp',
                '../imagenes/galeria/navidad4.webp'
            ],
            precio: 10
        },
        'JDJ Cienfuegos': {
            fecha: '12 de Junio, 2025 - 4:00 PM',
            lugar: 'Cienfuegos',
            imagen: '../imagenes/evento_pasado1.webp',
            tags: ['Evento Pasado', 'Juvenil'],
            detalles: `
                <p>Participación en la Jornada Diocesana de la Juventud con más de 500 jóvenes presentes.</p>
                <p>Este evento incluyó:</p>
                <ul>
                    <li>Concierto de alabanza y adoración</li>
                    <li>Talleres para jóvenes</li>
                    <li>Eucaristía presidida por el obispo</li>
                    <li>Actividades recreativas</li>
                </ul>
                <p>Fue un día lleno de alegría, fe y comunidad donde pudimos compartir nuestra música y testimonio.</p>
            `,
            galeria: [
                '../imagenes/galeria/jdj1.webp',
                '../imagenes/galeria/jdj2.webp',
                '../imagenes/galeria/jdj3.webp',
                '../imagenes/galeria/jdj4.webp'
            ],
            precio: 0
        },
        'Concierto en Rodas': {
            fecha: '30 de Mayo, 2025 - 6:00 PM',
            lugar: 'Rodas, Cienfuegos',
            imagen: '../imagenes/evento_pasado2.webp',
            tags: ['Evento Pasado', 'Comunitario'],
            detalles: `
                <p>Presentación en la fiesta patronal de nuestra Señora del Carmen con lleno total.</p>
                <p>Este concierto especial incluyó:</p>
                <ul>
                    <li>Repertorio mariano</li>
                    <li>Colaboración con el coro parroquial</li>
                    <li>Procesión con la imagen de la Virgen</li>
                    <li>Momento de oración comunitaria</li>
                </ul>
                <p>Fue una noche inolvidable donde la música y la fe se unieron en honor a la Virgen del Carmen.</p>
            `,
            galeria: [
                '../imagenes/galeria/rodas1.webp',
                '../imagenes/galeria/rodas2.webp',
                '../imagenes/galeria/rodas3.webp',
                '../imagenes/galeria/rodas4.webp'
            ],
            precio: 0
        },
        'Retiro Juvenil': {
            fecha: '15 de Abril, 2025 - Todo el día',
            lugar: 'Seminario San Carlos',
            imagen: '../imagenes/evento_pasado3.webp',
            tags: ['Evento Pasado', 'Retiro'],
            detalles: `
                <p>Participación especial en el retiro juvenil diocesano con música para la reflexión.</p>
                <p>Nuestro aporte incluyó:</p>
                <ul>
                    <li>Música para los momentos de oración</li>
                    <li>Taller sobre música y espiritualidad</li>
                    <li>Testimonios personales</li>
                    <li>Concierto de clausura</li>
                </ul>
                <p>Fue un día de profunda reflexión donde la música sirvió como puente para el encuentro con Dios.</p>
            `,
            galeria: [
                '../imagenes/galeria/retiro1.webp',
                '../imagenes/galeria/retiro2.webp',
                '../imagenes/galeria/retiro3.webp',
                '../imagenes/galeria/retiro4.webp'
            ],
            precio: 0
        }
    };
    
    // Abrir modal de información del evento
    btnsMasInfo.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.evento-card');
            const titulo = card.querySelector('h3').textContent;
            abrirModalEvento(titulo);
        });
    });
    
    // Abrir modal de reserva
    btnsReserva.forEach(btn => {
        btn.addEventListener('click', function() {
            let card;
            if (this.classList.contains('btn-reserva')) {
                card = this.closest('.evento-card');
            } else {
                // Si se hace clic en el botón de reserva del hero
                card = document.querySelector('.evento-card.destacado');
            }
            
            if (card) {
                const titulo = card.querySelector('h3').textContent;
                abrirModalReserva(titulo);
            } else {
                // Si no hay card (como en el botón del hero sin evento destacado)
                abrirModalReserva('Festival de Música Cristiana');
            }
        });
    });
    
    // Abrir modal de galería para eventos pasados
    btnsVerGaleria.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.evento-card');
            const titulo = card.querySelector('h3').textContent;
            abrirModalEvento(titulo);
        });
    });
    
    // Cerrar modales
    cerrarModales.forEach(btn => {
        btn.addEventListener('click', function() {
            document.querySelectorAll('.modal').forEach(modal => {
                modal.classList.remove('active');
            });
        });
    });
    
    // Cerrar modal al hacer clic fuera del contenido
    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
    
    // Función para abrir modal de evento
    function abrirModalEvento(titulo) {
        const evento = eventosData[titulo];
        
        if (evento) {
            document.getElementById('modal-titulo').textContent = titulo;
            document.getElementById('modal-fecha').innerHTML = `<i class="fas fa-calendar-alt"></i> ${evento.fecha}`;
            document.getElementById('modal-lugar').innerHTML = `<i class="fas fa-map-marker-alt"></i> ${evento.lugar}`;
            document.getElementById('modal-imagen').src = evento.imagen;
            document.getElementById('modal-imagen').alt = titulo;
            
            // Limpiar y agregar tags
            const tagsContainer = document.getElementById('modal-tags');
            tagsContainer.innerHTML = '';
            evento.tags.forEach(tag => {
                const span = document.createElement('span');
                span.className = 'tag';
                
                // Asignar clase según el tipo de tag
                if (tag.toLowerCase().includes('especial')) span.classList.add('especial');
                if (tag.toLowerCase().includes('colaboración') || tag.toLowerCase().includes('colaboracion')) span.classList.add('colaboracion');
                if (tag.toLowerCase().includes('festival')) span.classList.add('festival');
                if (tag.toLowerCase().includes('multitudinario')) span.classList.add('multitudinario');
                if (tag.toLowerCase().includes('navideño') || tag.toLowerCase().includes('navidad')) span.classList.add('navidad');
                if (tag.toLowerCase().includes('familiar')) span.classList.add('familiar');
                if (tag.toLowerCase().includes('pasado')) span.classList.add('pasado');
                
                span.textContent = tag;
                tagsContainer.appendChild(span);
            });
            
            // Detalles del evento
            document.getElementById('modal-detalles').innerHTML = evento.detalles;
            
            // Galería de imágenes
            const galeriaContainer = document.getElementById('modal-galeria');
            galeriaContainer.innerHTML = '';
            evento.galeria.forEach(img => {
                const imgElement = document.createElement('img');
                imgElement.src = img;
                imgElement.alt = titulo;
                galeriaContainer.appendChild(imgElement);
            });
            
            // Mostrar modal
            modalEvento.classList.add('active');
        }
    }
    
    // Función para abrir modal de reserva
    function abrirModalReserva(titulo) {
        const evento = eventosData[titulo];
        
        if (evento) {
            document.getElementById('reserva-evento').textContent = titulo;
            
            // Actualizar precio total cuando cambia la cantidad
            const cantidadSelect = document.getElementById('reserva-cantidad');
            const precioTotal = document.getElementById('precio-total');
            
            function actualizarPrecio() {
                const cantidad = parseInt(cantidadSelect.value);
                const total = cantidad * evento.precio;
                precioTotal.textContent = evento.precio === 0 ? 'Entrada libre' : `$${total} CUP`;
            }
            
            cantidadSelect.addEventListener('change', actualizarPrecio);
            actualizarPrecio(); // Actualizar al abrir
            
            // Mostrar modal
            modalReserva.classList.add('active');
        }
    }
    
    // Manejo del formulario de reserva
    const formReserva = document.querySelector('.form-reserva');
    if (formReserva) {
        formReserva.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // Simular envío de reserva
            const nombre = document.getElementById('reserva-nombre').value;
            const cantidad = document.getElementById('reserva-cantidad').value;
            const evento = document.getElementById('reserva-evento').textContent;
            
            // Mostrar mensaje de éxito
            alert(`¡Gracias, ${nombre}! Tu reserva para ${cantidad} entrada(s) al evento "${evento}" ha sido recibida. Te contactaremos pronto para confirmar los detalles.`);
            
            // Cerrar modal
            modalReserva.classList.remove('active');
            
            // Resetear formulario
            this.reset();
        });
    }
    
    // Manejo del formulario de suscripción
    const formSuscripcion = document.querySelector('.form-suscripcion');
    if (formSuscripcion) {
        formSuscripcion.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const ciudad = document.getElementById('ciudad').value;
            
            // Simular envío
            alert(`¡Gracias por suscribirte! Te mantendremos informado sobre nuestros próximos eventos${ciudad ? ' en ' + ciudad : ''}.`);
            
            // Resetear formulario
            this.reset();
        });
    }
    
    // Manejo del formulario de contacto
    const formContacto = document.querySelector('.contacto-form form');
    if (formContacto) {
        formContacto.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const nombre = document.getElementById('contacto-nombre').value;
            const tipoEvento = document.getElementById('contacto-evento').value;
            
            // Simular envío
            alert(`¡Gracias, ${nombre}! Hemos recibido tu solicitud para un evento ${tipoEvento || ''}. Nos pondremos en contacto contigo pronto.`);
            
            // Resetear formulario
            this.reset();
        });
    }
    
    // Compartir evento
    const btnCompartirEvento = document.querySelector('.btn-compartir-evento');
    if (btnCompartirEvento) {
        btnCompartirEvento.addEventListener('click', function() {
            const titulo = document.getElementById('modal-titulo').textContent;
            const fecha = document.getElementById('modal-fecha').textContent;
            const lugar = document.getElementById('modal-lugar').textContent;
            
            const texto = `¡No te pierdas el evento "${titulo}"! ${fecha} en ${lugar}. Más info: ${window.location.href}`;
            
            if (navigator.share) {
                navigator.share({
                    title: titulo,
                    text: texto,
                    url: window.location.href
                }).catch(err => {
                    console.log('Error al compartir:', err);
                    alert(texto + '\n\nCopia este mensaje para compartirlo.');
                });
            } else {
                alert(texto + '\n\nCopia este mensaje para compartirlo.');
            }
        });
    }
    
    // Botones de compartir en las cards
    const btnsCompartir = document.querySelectorAll('.btn-compartir');
    btnsCompartir.forEach(btn => {
        btn.addEventListener('click', function() {
            const card = this.closest('.evento-card');
            const titulo = card.querySelector('h3').textContent;
            const fecha = card.querySelector('.evento-fecha .dia').textContent + ' ' + 
                          card.querySelector('.evento-fecha .mes').textContent;
            const lugar = card.querySelector('.evento-lugar').textContent;
            
            const texto = `¡No te pierdas el evento "${titulo}"! ${fecha} en ${lugar}. Más info: ${window.location.href}`;
            
            if (navigator.share) {
                navigator.share({
                    title: titulo,
                    text: texto,
                    url: window.location.href
                }).catch(err => {
                    console.log('Error al compartir:', err);
                    alert(texto + '\n\nCopia este mensaje para compartirlo.');
                });
            } else {
                alert(texto + '\n\nCopia este mensaje para compartirlo.');
            }
        });
    });
    
    // Mapa interactivo
    const areasMapa = document.querySelectorAll('map[name="eventosmap"] area');
    areasMapa.forEach(area => {
        area.addEventListener('click', function(e) {
            e.preventDefault();
            const titulo = this.getAttribute('title');
            abrirModalEvento(titulo.replace('Concierto en ', '').replace('Festival en ', '').replace('Concierto de ', ''));
        });
    });
    
    // Animación al hacer scroll
    function animarAlScroll() {
        const elementos = document.querySelectorAll('.evento-card, .testimonio-card, .contacto-item');
        
        elementos.forEach(elemento => {
            const elementoTop = elemento.getBoundingClientRect().top;
            const windowHeight = window.innerHeight;
            
            if (elementoTop < windowHeight - 100) {
                elemento.style.opacity = '1';
                elemento.style.transform = 'translateY(0)';
            }
        });
    }
    
    // Configurar observadores de intersección para animaciones
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });
    
    document.querySelectorAll('.evento-card, .testimonio-card, .contacto-item').forEach(el => {
        observer.observe(el);
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
    });
    
    // Escuchar evento scroll
    window.addEventListener('scroll', animarAlScroll);
    animarAlScroll(); // Ejecutar al cargar
});