// Mobile Menu Toggle
function initMobileMenu() {
  const menuToggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('nav');

  if (menuToggle) {
    menuToggle.addEventListener('click', function() {
      nav.classList.toggle('active');
    });
  }
}

// FAQ Accordion
function initFAQ() {
  const faqItems = document.querySelectorAll('.faq-item');

  faqItems.forEach(item => {
    const question = item.querySelector('.faq-question');
    const answer = item.querySelector('.faq-answer');
    const toggle = item.querySelector('.faq-toggle');

    question.addEventListener('click', function() {
      faqItems.forEach(otherItem => {
        if (otherItem !== item) {
          const otherAnswer = otherItem.querySelector('.faq-answer');
          const otherToggle = otherItem.querySelector('.faq-toggle');
          otherAnswer.classList.remove('active');
          otherToggle.classList.remove('active');
        }
      });

      answer.classList.toggle('active');
      toggle.classList.toggle('active');
    });
  });
}

// Smooth Scroll
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      const target = document.querySelector(this.getAttribute('href'));
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Set Active Navigation Link
function setActiveNavLink() {
  const currentLocation = location.pathname;
  const menuItems = document.querySelectorAll('nav a');

  menuItems.forEach(item => {
    if (item.getAttribute('href') === currentLocation) {
      item.classList.add('active');
    } else {
      item.classList.remove('active');
    }
  });
}

// Lazy Loading Images
function initLazyLoadImages() {
  const images = document.querySelectorAll('img[data-src]');

  if ('IntersectionObserver' in window) {
    const imageObserver = new IntersectionObserver((entries, observer) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const img = entry.target;
          img.src = img.dataset.src;
          img.removeAttribute('data-src');
          observer.unobserve(img);
        }
      });
    });

    images.forEach(img => imageObserver.observe(img));
  }
}

// Form Submission
function initFormSubmission() {
  const form = document.querySelector('.contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      e.preventDefault();
      alert('Thank you for reaching out! We will contact you shortly.');
      form.reset();
    });
  }
}

// Sticky Header Effect
function initStickyHeader() {
  const header = document.querySelector('header');
  let lastScrollY = 0;

  window.addEventListener('scroll', function() {
    const scrollY = window.scrollY;

    if (scrollY > 100) {
      header.style.boxShadow = '0 4px 15px rgba(0, 0, 0, 0.15)';
    } else {
      header.style.boxShadow = '0 2px 10px rgba(0, 0, 0, 0.1)';
    }

    lastScrollY = scrollY;
  });
}

// Initialize All Functions
document.addEventListener('DOMContentLoaded', function() {
  initMobileMenu();
  initFAQ();
  initSmoothScroll();
  setActiveNavLink();
  initLazyLoadImages();
  initFormSubmission();
  initStickyHeader();
});

// WhatsApp Message
function sendWhatsAppMessage() {
  const phoneNumber = '919876543210';
  const message = 'Hi, I need emergency air ambulance services.';
  const whatsappURL = `https://wa.me/${phoneNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, '_blank');
}

// Call Function
function makeEmergencyCall() {
  window.location.href = 'tel:+919876543210';
}

// Scroll to Top
function scrollToTop() {
  window.scrollTo({
    top: 0,
    behavior: 'smooth'
  });
}
