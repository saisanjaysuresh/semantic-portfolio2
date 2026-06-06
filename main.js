/**
 * Saisanjay Suresh's Portfolio — Main JavaScript
 * Handles: Navigation, scroll effects, reveal animations, form validation
 */

(function () {
  'use strict';

  /* =========================================
     DOM References
     ========================================= */
  const header      = document.querySelector('.site-header');
  const navToggle   = document.querySelector('.nav-toggle');
  const mainNav     = document.querySelector('.main-nav');
  const navOverlay  = document.querySelector('.nav-overlay');
  const navLinks    = document.querySelectorAll('.nav-link');
  const reveals     = document.querySelectorAll('.reveal');
  const contactForm = document.getElementById('contact-form');
  const themeToggle = document.getElementById('theme-toggle');

  /* =========================================
     Theme Toggle (Light/Dark Mode)
     ========================================= */
  function setTheme(theme) {
    document.documentElement.setAttribute('data-theme', theme);
    localStorage.setItem('theme', theme);
    if (themeToggle) {
      themeToggle.setAttribute('aria-label', theme === 'dark' ? 'Switch to light theme' : 'Switch to dark theme');
    }
  }

  // Detect and apply initial theme
  const savedTheme = localStorage.getItem('theme');
  const systemPrefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  const initialTheme = savedTheme || (systemPrefersDark ? 'dark' : 'light');
  setTheme(initialTheme);

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      const currentTheme = document.documentElement.getAttribute('data-theme');
      const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
      setTheme(newTheme);
    });
  }

  /* =========================================
     Header — Scroll Shadow
     ========================================= */
  function handleScroll() {
    if (!header) return;
    if (window.scrollY > 10) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
  }

  window.addEventListener('scroll', handleScroll, { passive: true });
  handleScroll(); // Initial check

  /* =========================================
     Mobile Navigation Toggle
     ========================================= */
  function openNav() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.add('open');
    navToggle.setAttribute('aria-expanded', 'true');
    if (navOverlay) navOverlay.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeNav() {
    if (!mainNav || !navToggle) return;
    mainNav.classList.remove('open');
    navToggle.setAttribute('aria-expanded', 'false');
    if (navOverlay) navOverlay.classList.remove('active');
    document.body.style.overflow = '';
  }

  if (navToggle) {
    navToggle.addEventListener('click', function () {
      const isExpanded = this.getAttribute('aria-expanded') === 'true';
      isExpanded ? closeNav() : openNav();
    });
  }

  if (navOverlay) {
    navOverlay.addEventListener('click', closeNav);
  }

  // Close nav when a link is clicked (mobile)
  navLinks.forEach(function (link) {
    link.addEventListener('click', closeNav);
  });

  // Close nav on Escape key
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape') closeNav();
  });

  /* =========================================
     Scroll Reveal Animation
     ========================================= */
  function revealOnScroll() {
    const windowHeight = window.innerHeight;
    reveals.forEach(function (el) {
      const elementTop = el.getBoundingClientRect().top;
      const revealPoint = 120;
      if (elementTop < windowHeight - revealPoint) {
        el.classList.add('visible');
      }
    });
  }

  window.addEventListener('scroll', revealOnScroll, { passive: true });
  window.addEventListener('load', revealOnScroll);

  /* =========================================
     Contact Form — Client-Side Validation
     ========================================= */
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();

      const formData  = new FormData(contactForm);
      const name      = formData.get('name')    || '';
      const email     = formData.get('email')   || '';
      const subject   = formData.get('subject') || '';
      const message   = formData.get('message') || '';

      // Clear previous messages
      clearFormMessages();

      // Validate
      let isValid = true;

      if (name.trim().length < 2) {
        showFieldError('name', 'Please enter your full name.');
        isValid = false;
      }

      if (!isValidEmail(email)) {
        showFieldError('email', 'Please enter a valid email address.');
        isValid = false;
      }

      if (subject.trim().length < 2) {
        showFieldError('subject', 'Please enter a subject.');
        isValid = false;
      }

      if (message.trim().length < 10) {
        showFieldError('message', 'Please enter a message (at least 10 characters).');
        isValid = false;
      }

      if (isValid) {
        showFormMessage('success', 'Thank you, ' + name.trim() + '! Your message has been sent successfully. I\'ll get back to you soon.');
        contactForm.reset();
      }
    });
  }

  /**
   * Show an error message below a form field
   */
  function showFieldError(fieldName, message) {
    const field = document.getElementById(fieldName);
    if (!field) return;

    field.classList.add('field-error');
    field.setAttribute('aria-invalid', 'true');

    const errorEl = document.createElement('span');
    errorEl.className = 'field-error-message';
    errorEl.setAttribute('role', 'alert');
    errorEl.textContent = message;
    errorEl.id = fieldName + '-error';
    field.setAttribute('aria-describedby', errorEl.id);
    field.parentNode.appendChild(errorEl);
  }

  /**
   * Clear all form error/success messages
   */
  function clearFormMessages() {
    // Remove field-level errors
    document.querySelectorAll('.field-error-message').forEach(function (el) {
      el.remove();
    });
    document.querySelectorAll('.field-error').forEach(function (el) {
      el.classList.remove('field-error');
      el.removeAttribute('aria-invalid');
      el.removeAttribute('aria-describedby');
    });
    // Remove form-level messages
    const msgs = document.querySelectorAll('.form-message');
    msgs.forEach(function (el) {
      el.classList.remove('success', 'error');
      el.style.display = 'none';
    });
  }

  /**
   * Show a global form message (success or error)
   */
  function showFormMessage(type, text) {
    let messageEl = document.querySelector('.form-message');
    if (!messageEl) {
      messageEl = document.createElement('div');
      messageEl.className = 'form-message';
      messageEl.setAttribute('role', 'status');
      messageEl.setAttribute('aria-live', 'polite');
      contactForm.appendChild(messageEl);
    }
    messageEl.textContent = text;
    messageEl.className = 'form-message ' + type;
    messageEl.style.display = 'block';
  }

  /**
   * Basic email validation
   */
  function isValidEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  }

  /* =========================================
     Dynamic year in footer
     ========================================= */
  const yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

})();
