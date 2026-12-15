document.addEventListener('DOMContentLoaded', () => {
  const menuToggle = document.getElementById('menu-toggle');
  const navLinks = document.getElementById('nav-links');

  menuToggle.addEventListener('click', () => {
    const isOpen = navLinks.classList.toggle('open');
    menuToggle.setAttribute('aria-expanded', String(isOpen));
  });

  navLinks.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => {
      navLinks.classList.remove('open');
      menuToggle.setAttribute('aria-expanded', 'false');
    });
  });

  const themeToggle = document.getElementById('theme-toggle');
  const savedTheme = localStorage.getItem('eya-portfolio-theme');

  if (savedTheme === 'dark') {
    document.body.classList.add('dark-mode');
    themeToggle.textContent = 'Mode clair';
  }

  themeToggle.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('dark-mode');
    themeToggle.textContent = isDark ? 'Mode clair' : 'Mode sombre';
    localStorage.setItem('eya-portfolio-theme', isDark ? 'dark' : 'light');
  });

  const skillBars = document.querySelectorAll('.progress-fill');
  const skillsSection = document.getElementById('competences');

  function animateSkills() {
    skillBars.forEach((bar) => {
      const targetWidth = bar.dataset.level;
      bar.style.width = `${targetWidth}%`;
    });
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          animateSkills();
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  if (skillsSection) {
    observer.observe(skillsSection);
  }

  const backToTopBtn = document.getElementById('back-to-top');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 350) {
      backToTopBtn.classList.add('visible');
    } else {
      backToTopBtn.classList.remove('visible');
    }
  });

  backToTopBtn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });

  const contactForm = document.getElementById('contact-form');
  const nameInput = document.getElementById('full-name');
  const emailInput = document.getElementById('email');
  const subjectInput = document.getElementById('subject');
  const messageInput = document.getElementById('message');

  const nameError = document.getElementById('name-error');
  const emailError = document.getElementById('email-error');
  const subjectError = document.getElementById('subject-error');
  const messageError = document.getElementById('message-error');
  const formStatus = document.getElementById('form-status');

  contactForm.addEventListener('submit', (event) => {
    event.preventDefault();

    nameError.textContent = '';
    emailError.textContent = '';
    subjectError.textContent = '';
    messageError.textContent = '';
    formStatus.textContent = '';

    let isValid = true;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (nameInput.value.trim().length < 2) {
      nameError.textContent = 'Veuillez saisir votre nom complet (au moins 2 caractères).';
      isValid = false;
    }

    if (!emailPattern.test(emailInput.value.trim())) {
      emailError.textContent = 'Veuillez saisir une adresse e-mail valide.';
      isValid = false;
    }

    if (subjectInput.value.trim().length < 3) {
      subjectError.textContent = "Veuillez indiquer l'objet de votre message.";
      isValid = false;
    }

    if (messageInput.value.trim().length < 10) {
      messageError.textContent = 'Votre message doit contenir au moins 10 caractères.';
      isValid = false;
    }

    if (isValid) {
      formStatus.textContent = `Merci ${nameInput.value.trim()}, votre message a bien été enregistré !`;
      contactForm.reset();
    }
  });
});
