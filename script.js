document.addEventListener('DOMContentLoaded', () => {

    const dogsData = [
        {
            id: 1,
            nombre: 'Rocky',
            edad: '2 años',
            tamano: 'Mediano',
            sexo: 'Macho',
            descripcion: 'Un perro juguetón y enérgico que ama los paseos largos y jugar a la pelota. Se lleva bien con niños y otros perros.',
            historia: 'Rocky fue encontrado vagando solo en un parque. Es muy cariñoso y solo busca una familia que le dé mucho amor y atención.',
            fotos: [
                'https://images.pexels.com/photos/1108099/pexels-photo-1108099.jpeg',
                'https://images.pexels.com/photos/3361739/pexels-photo-3361739.jpeg',
                'https://images.pexels.com/photos/2607544/pexels-photo-2607544.jpeg'
            ]
        },
        {
            id: 2,
            nombre: 'Luna',
            edad: '5 años',
            tamano: 'Pequeño',
            sexo: 'Hembra',
            descripcion: 'Luna es una perrita tranquila y dulce. Le encanta acurrucarse en el sofá y recibir caricias. Ideal para un hogar tranquilo.',
            historia: 'Su anterior dueño no podía cuidarla más por motivos de salud. Luna es muy obediente y está acostumbrada a vivir en un apartamento.',
            fotos: [
                'https://images.pexels.com/photos/1805164/pexels-photo-1805164.jpeg',
                'https://images.pexels.com/photos/2253275/pexels-photo-2253275.jpeg',
                'https://images.pexels.com/photos/164186/pexels-photo-164186.jpeg'
            ]
        },
        {
            id: 3,
            nombre: 'Thor',
            edad: '1 año',
            tamano: 'Grande',
            sexo: 'Macho',
            descripcion: 'Thor es un cachorro grande lleno de vida. Es muy inteligente y aprende rápido. Necesita espacio para correr y jugar.',
            historia: 'Fue rescatado junto a sus hermanos. A pesar de su tamaño, es un gigante noble que solo quiere complacer a sus humanos.',
            fotos: [
                'https://images.pexels.com/photos/58997/pexels-photo-58997.jpeg',
                'https://images.pexels.com/photos/149090/pexels-photo-149090.jpeg',
                'https://images.pexels.com/photos/374898/pexels-photo-374898.jpeg'
            ]
        },
        {
            id: 4,
            nombre: 'Nala',
            edad: '3 años',
            tamano: 'Mediano',
            sexo: 'Hembra',
            descripcion: 'Nala es una perrita muy leal y protectora. Disfruta de la compañía humana y es una excelente compañera de aventuras.',
            historia: 'Nala fue rescatada de una situación de abandono. Ha recuperado la confianza y ahora está lista para encontrar un hogar definitivo.',
            fotos: [
                'https://images.pexels.com/photos/2023384/pexels-photo-2023384.jpeg',
                'https://images.pexels.com/photos/257540/pexels-photo-257540.jpeg',
                'https://images.pexels.com/photos/895259/pexels-photo-895259.jpeg'
            ]
        },
        {
            id: 5,
            nombre: 'Coco',
            edad: '4 años',
            tamano: 'Pequeño',
            sexo: 'Macho',
            descripcion: 'Coco es un perrito faldero por excelencia. Es sociable, amigable y se adapta fácilmente a nuevos entornos.',
            historia: 'Su familia se mudó al extranjero y no pudo llevarlo. Está un poco triste, pero su personalidad alegre resurge con un poco de cariño.',
            fotos: [
                'https://images.pexels.com/photos/1851164/pexels-photo-1851164.jpeg',
                'https://images.pexels.com/photos/4588052/pexels-photo-4588052.jpeg',
                'https://images.pexels.com/photos/4056462/pexels-photo-4056462.jpeg'
            ]
        },
        {
            id: 6,
            nombre: 'Kira',
            edad: '6 años',
            tamano: 'Grande',
            sexo: 'Hembra',
            descripcion: 'Kira es una perra serena y sabia. Perfecta para alguien que busca una compañera tranquila para paseos relajados.',
            historia: 'Kira ha vivido en el refugio durante mucho tiempo. Es una perra increíblemente paciente y agradecida que merece una segunda oportunidad.',
            fotos: [
                'https://images.pexels.com/photos/3196887/pexels-photo-3196887.jpeg',
                'https://images.pexels.com/photos/731022/pexels-photo-731022.jpeg',
                'https://images.pexels.com/photos/1254140/pexels-photo-1254140.jpeg'
            ]
        }
    ];
    const navMenu = document.getElementById('nav-menu');
    const navToggle = document.getElementById('nav-toggle');
    const navClose = document.querySelectorAll('.nav__link');

    if (navToggle) {
        navToggle.addEventListener('click', () => {
            navMenu.classList.toggle('show-menu');
        });
    }

    navClose.forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('show-menu');
        });
    });

    const header = document.getElementById('header');
    window.addEventListener('scroll', () => {
        if (window.scrollY >= 50) {
            header.classList.add('scroll-header');
        } else {
            header.classList.remove('scroll-header');
        }
    });

    const galleryContainer = document.querySelector('.gallery__container');

    function renderGallery() {
        galleryContainer.innerHTML = '';
        dogsData.forEach(dog => {
            const dogCard = document.createElement('div');
            dogCard.classList.add('dog-card');
            dogCard.classList.add('fade-in'); 
            dogCard.dataset.id = dog.id;
            dogCard.innerHTML = `
                <img src="${dog.fotos[0]}" alt="${dog.nombre}" class="dog-card__image">
                <div class="dog-card__content">
                    <h3 class="dog-card__name">${dog.nombre}</h3>
                    <div class="dog-card__info">
                        <span><i class="fas fa-calendar-alt"></i> ${dog.edad}</span>
                        <span><i class="fas fa-ruler-vertical"></i> ${dog.tamano}</span>
                        <span><i class="fas fa-venus-mars"></i> ${dog.sexo}</span>
                    </div>
                    <p class="dog-card__description">${dog.descripcion}</p>
                </div>
            `;
            galleryContainer.appendChild(dogCard);
        });
    }

    renderGallery();

    const modal = document.getElementById('dog-modal');
    const modalBody = modal.querySelector('.modal__body');
    const modalClose = document.getElementById('modal-close');

    galleryContainer.addEventListener('click', (e) => {
        const card = e.target.closest('.dog-card');
        if (card) {
            const dogId = parseInt(card.dataset.id);
            const dog = dogsData.find(d => d.id === dogId);
            if (dog) {
                modalBody.innerHTML = `
                    <div class="modal__image-container">
                        <img src="${dog.fotos[0]}" alt="${dog.nombre}" class="modal__main-image">
                        <div class="modal__thumbnails">
                            ${dog.fotos.map((foto, index) => 
                                `<img src="${foto}" alt="Miniatura ${index + 1}" class="modal__thumbnail ${index === 0 ? 'active' : ''}" data-src="${foto}">`
                            ).join('')}
                        </div>
                    </div>
                    <div class="modal__info">
                        <h3>${dog.nombre}</h3>
                        <p><strong>Historia:</strong> ${dog.historia}</p>
                        <ul>
                            <li><strong>Edad:</strong> ${dog.edad}</li>
                            <li><strong>Tamaño:</strong> ${dog.tamano}</li>
                            <li><strong>Sexo:</strong> ${dog.sexo}</li>
                        </ul>
                        <a href="#adopta" class="button" id="adopt-from-modal">Quiero Adoptarlo</a>
                    </div>
                `;
                modal.classList.add('active');

                
                const mainImage = modal.querySelector('.modal__main-image');
                const thumbnails = modal.querySelectorAll('.modal__thumbnail');

                thumbnails.forEach(thumb => {
                    thumb.addEventListener('click', () => {
                        mainImage.style.opacity = '0';
                        setTimeout(() => {
                            mainImage.src = thumb.dataset.src;
                            mainImage.style.opacity = '1';
                        }, 300); 
                        thumbnails.forEach(t => t.classList.remove('active'));
                        thumb.classList.add('active');
                    });
                });
            }
        }
    });

    function closeModal() {
        modal.classList.remove('active');
    }

    modalClose.addEventListener('click', closeModal);
    modal.addEventListener('click', (e) => {
        if (e.target === modal) {
            closeModal();
        }
    });

    modal.addEventListener('click', (e) => {
        if (e.target.id === 'adopt-from-modal') {
            closeModal();
        }
    });

    const form = document.getElementById('adoption-form');
    const successModal = document.getElementById('success-modal');
    const successModalClose = document.getElementById('success-modal-close');

    const inputs = form.querySelectorAll('input[required], select[required]');

    const validateField = (field) => {
        const errorSpan = field.nextElementSibling;
        let message = '';
        if (field.validity.valueMissing) {
            message = 'Este campo es obligatorio.';
        } else if (field.type === 'email' && field.validity.typeMismatch) {
            message = 'Por favor, introduce un correo válido.';
        } else if (field.type === 'tel' && field.validity.patternMismatch) {
            message = 'Por favor, introduce un número de teléfono válido.';
        }
        errorSpan.textContent = message;
        return field.checkValidity();
    };

    inputs.forEach(input => {
        input.addEventListener('input', () => validateField(input));
    });

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        let isFormValid = true;
        inputs.forEach(input => {
            if (!validateField(input)) {
                isFormValid = false;
            }
        });

        if (isFormValid) {
            console.log('Formulario enviado con éxito');
            form.reset();
            inputs.forEach(input => {
                const errorSpan = input.nextElementSibling;
                if(errorSpan) errorSpan.textContent = '';
            });
            successModal.classList.add('active');
        }
    });

    successModalClose.addEventListener('click', () => successModal.classList.remove('active'));
    successModal.addEventListener('click', (e) => {
        if (e.target === successModal) {
            successModal.classList.remove('active');
        }
    });

    const fadeInElements = document.querySelectorAll('.fade-in');

    const observerOptions = {
        root: null, 
        rootMargin: '0px',
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
                observer.unobserve(entry.target); 
            }
        });
    }, observerOptions);

    fadeInElements.forEach(el => observer.observe(el));
});