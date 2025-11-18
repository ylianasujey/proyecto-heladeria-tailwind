// ==========================================
// MANEJO DEL MENÚ MÓVIL
// ==========================================

const mobileMenuButton = document.getElementById('mobile-menu-button');
const mobileMenu = document.getElementById('mobile-menu');

// Toggle del menú móvil
if (mobileMenuButton && mobileMenu) {
    mobileMenuButton.addEventListener('click', () => {
        mobileMenu.classList.toggle('hidden');
        
        // Cambiar el ícono del botón
        const isOpen = !mobileMenu.classList.contains('hidden');
        const icon = mobileMenuButton.querySelector('svg path');
        
        if (isOpen) {
            icon.setAttribute('d', 'M6 18L18 6M6 6l12 12'); // Ícono X
        } else {
            icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16'); // Ícono hamburguesa
        }
    });

    // Cerrar menú al hacer clic en un enlace
    const mobileLinks = mobileMenu.querySelectorAll('a');
    mobileLinks.forEach(link => {
        link.addEventListener('click', () => {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuButton.querySelector('svg path');
            icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        });
    });

    // Cerrar menú al hacer clic fuera
    document.addEventListener('click', (event) => {
        const isClickInside = mobileMenuButton.contains(event.target) || mobileMenu.contains(event.target);
        
        if (!isClickInside && !mobileMenu.classList.contains('hidden')) {
            mobileMenu.classList.add('hidden');
            const icon = mobileMenuButton.querySelector('svg path');
            icon.setAttribute('d', 'M4 6h16M4 12h16M4 18h16');
        }
    });
}

// ==========================================
// VALIDACIÓN DEL FORMULARIO DE CONTACTO
// ==========================================

const contactForm = document.getElementById('contact-form');

if (contactForm) {
    const nombreInput = document.getElementById('nombre');
    const emailInput = document.getElementById('email');
    const mensajeInput = document.getElementById('mensaje');
    
    const nombreError = document.getElementById('nombre-error');
    const emailError = document.getElementById('email-error');
    const mensajeError = document.getElementById('mensaje-error');
    
    const successMessage = document.getElementById('success-message');

    // Función para validar email
    function validarEmail(email) {
        const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return regex.test(email);
    }

    // Función para mostrar error
    function mostrarError(input, errorElement, mensaje) {
        errorElement.textContent = mensaje;
        errorElement.classList.remove('hidden');
        input.classList.add('border-fresa-500');
        input.classList.remove('border-gray-300');
    }

    // Función para ocultar error
    function
    ocultarError(input, errorElement) {
    errorElement.textContent = '';
    errorElement.classList.add('hidden');
    input.classList.remove('border-fresa-500');
    input.classList.add('border-gray-300');
    }

    // Validación en tiempo real para nombre
nombreInput.addEventListener('input', () => {
    if (nombreInput.value.trim().length < 3 && nombreInput.value.trim().length > 0) {
        mostrarError(nombreInput, nombreError, 'El nombre debe tener al menos 3 caracteres');
    } else {
        ocultarError(nombreInput, nombreError);
    }
});

// Validación en tiempo real para email
emailInput.addEventListener('input', () => {
    if (emailInput.value.trim() !== '' && !validarEmail(emailInput.value.trim())) {
        mostrarError(emailInput, emailError, 'Por favor ingresa un email válido');
    } else {
        ocultarError(emailInput, emailError);
    }
});

// Validación en tiempo real para mensaje
mensajeInput.addEventListener('input', () => {
    if (mensajeInput.value.trim().length < 10 && mensajeInput.value.trim().length > 0) {
        mostrarError(mensajeInput, mensajeError, 'El mensaje debe tener al menos 10 caracteres');
    } else {
        ocultarError(mensajeInput, mensajeError);
    }
});

// Validación al enviar el formulario
contactForm.addEventListener('submit', (e) => {
    e.preventDefault();
    
    let isValid = true;

    // Ocultar mensaje de éxito previo
    successMessage.classList.add('hidden');

    // Validar nombre
    if (nombreInput.value.trim() === '') {
        mostrarError(nombreInput, nombreError, 'El nombre es obligatorio');
        isValid = false;
    } else if (nombreInput.value.trim().length < 3) {
        mostrarError(nombreInput, nombreError, 'El nombre debe tener al menos 3 caracteres');
        isValid = false;
    } else {
        ocultarError(nombreInput, nombreError);
    }

    // Validar email
    if (emailInput.value.trim() === '') {
        mostrarError(emailInput, emailError, 'El email es obligatorio');
        isValid = false;
    } else if (!validarEmail(emailInput.value.trim())) {
        mostrarError(emailInput, emailError, 'Por favor ingresa un email válido');
        isValid = false;
    } else {
        ocultarError(emailInput, emailError);
    }

    // Validar mensaje
    if (mensajeInput.value.trim() === '') {
        mostrarError(mensajeInput, mensajeError, 'El mensaje es obligatorio');
        isValid = false;
    } else if (mensajeInput.value.trim().length < 10) {
        mostrarError(mensajeInput, mensajeError, 'El mensaje debe tener al menos 10 caracteres');
        isValid = false;
    } else {
        ocultarError(mensajeInput, mensajeError);
    }

    // Si todo es válido, mostrar mensaje de éxito
    if (isValid) {
        successMessage.classList.remove('hidden');
        
        // Aquí iría el código para enviar el formulario a un servidor
        console.log('Formulario válido. Datos:', {
            nombre: nombreInput.value.trim(),
            email: emailInput.value.trim(),
            mensaje: mensajeInput.value.trim()
        });

        // Limpiar el formulario después de 2 segundos
        setTimeout(() => {
            contactForm.reset();
            successMessage.classList.add('hidden');
        }, 3000);

        // Scroll suave al mensaje de éxito
        successMessage.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    } else {
        // Scroll al primer campo con error
        const primerError = contactForm.querySelector('.border-fresa-500');
        if (primerError) {
            primerError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            primerError.focus();
        }
    }
});

// Limpiar errores al resetear el formulario
contactForm.addEventListener('reset', () => {
    ocultarError(nombreInput, nombreError);
    ocultarError(emailInput, emailError);
    ocultarError(mensajeInput, mensajeError);
    successMessage.classList.add('hidden');
});

}
// ==========================================
// SMOOTH SCROLL PARA ENLACES DE NAVEGACIÓN
// ==========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
anchor.addEventListener('click', function (e) {
e.preventDefault();
const targetId = this.getAttribute('href');

if (targetId === '#') return;
    
    const targetElement = document.querySelector(targetId);
    
    if (targetElement) {
        const offsetTop = targetElement.offsetTop - 80; // 80px para el navbar fijo
        
        window.scrollTo({
            top: offsetTop,
            behavior: 'smooth'
        });
    }
});

});
// ==========================================
// ANIMACIÓN DEL NAVBAR AL HACER SCROLL
// ==========================================
let lastScroll = 0;
const navbar = document.querySelector('nav');
window.addEventListener('scroll', () => {
const currentScroll = window.pageYOffset;

if (currentScroll > 100) {
    navbar.classList.add('shadow-2xl');
} else {
    navbar.classList.remove('shadow-2xl');
}

lastScroll = currentScroll;

});
// ==========================================
// BOTONES "AGREGAR" DE PRODUCTOS
// ==========================================
const botonesAgregar = document.querySelectorAll('.card-producto button');
botonesAgregar.forEach(boton => {
boton.addEventListener('click', function() {
const producto = this.closest('.card-producto').querySelector('h3').textContent;
const precio = this.closest('.card-producto').querySelector('span.text-3xl').textContent;

// Cambiar texto del botón temporalmente
    const textoOriginal = this.textContent;
    this.textContent = '✓ Agregado';
    this.classList.add('bg-green-500', 'hover:bg-green-600');
    this.classList.remove('bg-helado-500', 'hover:bg-helado-600');
    
    // Efecto de escala
    this.style.transform = 'scale(0.95)';
    setTimeout(() => {
        this.style.transform = 'scale(1)';
    }, 100);
    
    console.log(`Producto agregado: ${producto} - ${precio}`);
    
    // Restaurar botón después de 2 segundos
    setTimeout(() => {
        this.textContent = textoOriginal;
        this.classList.remove('bg-green-500', 'hover:bg-green-600');
        this.classList.add('bg-helado-500', 'hover:bg-helado-600');
    }, 2000);
});

});
// ==========================================
// MENSAJE DE CARGA INICIAL
// ==========================================
window.addEventListener('load', () => {
console.log('🍦 Página de Dulce Nieve cargada correctamente');
});

