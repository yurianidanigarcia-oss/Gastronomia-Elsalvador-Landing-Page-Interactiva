//-- ===== JAVASCRIPT ===== --//
  
    // ---- Año dinámico ----
    document.getElementById('year').textContent = new Date().getFullYear();

    // ---- Navbar: clase al hacer scroll ----
    window.addEventListener('scroll', () => {
      document.getElementById('navbar').classList.toggle('scrolled', window.scrollY > 60);
    });

    // ---- Menú hamburguesa ----
    const hamburger   = document.getElementById('hamburger');
    const mobileMenu  = document.getElementById('mobileMenu');

    hamburger.addEventListener('click', () => {
      hamburger.classList.toggle('open');
      mobileMenu.classList.toggle('open');
    });

    function closeMobileMenu() {
      hamburger.classList.remove('open');
      mobileMenu.classList.remove('open');
    }

    // ---- Reveal on scroll (IntersectionObserver – interacción con el DOM) ----
    const reveals = document.querySelectorAll('.reveal');
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('visible');
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });

    reveals.forEach(el => observer.observe(el));

    // ---- Validación del formulario ----
    const form = document.getElementById('reservaForm');

    function showError(id, msg) {
      document.getElementById(id).textContent = msg;
    }

    function clearErrors() {
      ['err-nombre','err-apellido','err-email','err-telefono','err-servicio','err-mensaje']
        .forEach(id => document.getElementById(id).textContent = '');
    }

    function validateEmail(email) {
      return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
    }

    function validatePhone(tel) {
      return /^[\d\s\+\-\(\)]{7,15}$/.test(tel);
    }

    form.addEventListener('submit', (e) => {
      e.preventDefault();
      clearErrors();

      const nombre   = document.getElementById('nombre').value.trim();
      const apellido = document.getElementById('apellido').value.trim();
      const email    = document.getElementById('email').value.trim();
      const telefono = document.getElementById('telefono').value.trim();
      const servicio = document.getElementById('servicio').value;
      const mensaje  = document.getElementById('mensaje').value.trim();

      let valid = true;

      if (!nombre) {
        showError('err-nombre', 'El nombre es obligatorio.');
        valid = false;
      } else if (nombre.length < 2) {
        showError('err-nombre', 'Ingresa al menos 2 caracteres.');
        valid = false;
      }

      if (!apellido) {
        showError('err-apellido', 'El apellido es obligatorio.');
        valid = false;
      }

      if (!email) {
        showError('err-email', 'El correo es obligatorio.');
        valid = false;
      } else if (!validateEmail(email)) {
        showError('err-email', 'Ingresa un correo válido.');
        valid = false;
      }

      if (!telefono) {
        showError('err-telefono', 'El teléfono es obligatorio.');
        valid = false;
      } else if (!validatePhone(telefono)) {
        showError('err-telefono', 'Ingresa un número de teléfono válido.');
        valid = false;
      }

      if (!servicio) {
        showError('err-servicio', 'Selecciona un servicio.');
        valid = false;
      }

      if (!mensaje) {
        showError('err-mensaje', 'El mensaje es obligatorio.');
        valid = false;
      } else if (mensaje.length < 15) {
        showError('err-mensaje', 'El mensaje debe tener al menos 15 caracteres.');
        valid = false;
      }

      if (valid) {
        // Mostrar mensaje de éxito manipulando el DOM
        const successDiv = document.getElementById('success-msg');
        successDiv.style.display = 'block';
        form.reset();
        setTimeout(() => { successDiv.style.display = 'none'; }, 5000);
      }
    });

    // ---- Limpiar error individual al escribir ----
    ['nombre','apellido','email','telefono','servicio','mensaje'].forEach(id => {
      const el = document.getElementById(id);
      el.addEventListener('input', () => {
        document.getElementById('err-' + id).textContent = '';
      });
    });
  