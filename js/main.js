// Mobile menu toggle
document.addEventListener('DOMContentLoaded', function() {
  const toggle = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');

  if (toggle && nav) {
    toggle.addEventListener('click', function() {
      nav.classList.toggle('open');
      const expanded = nav.classList.contains('open');
      toggle.setAttribute('aria-expanded', expanded);
    });

    // Mobile dropdown toggle
    nav.querySelectorAll('.nav-item').forEach(function(item) {
      const link = item.querySelector('.nav-link');
      const dropdown = item.querySelector('.dropdown-menu');
      if (dropdown && link) {
        link.addEventListener('click', function(e) {
          if (window.innerWidth <= 768) {
            if (link.getAttribute('href') === 'products.html' || link.textContent.includes('▾')) {
              e.preventDefault();
              dropdown.classList.toggle('open');
            }
          }
        });
      }
    });

    // Close menu on outside click
    document.addEventListener('click', function(e) {
      if (!nav.contains(e.target) && !toggle.contains(e.target)) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        nav.querySelectorAll('.dropdown-menu.open').forEach(function(d) {
          d.classList.remove('open');
        });
      }
    });
  }

  // Header scroll effect
  var header = document.querySelector('.header');
  if (header) {
    window.addEventListener('scroll', function() {
      if (window.scrollY > 50) {
        header.style.boxShadow = '0 4px 20px rgba(0,0,0,0.2)';
      } else {
        header.style.boxShadow = '0 2px 10px rgba(0,0,0,0.15)';
      }
    });
  }

  // Contact form validation
  var form = document.getElementById('contact-form');
  if (form) {
    form.addEventListener('submit', function(e) {
      var name = form.querySelector('[name="name"]');
      var email = form.querySelector('[name="email"]');
      var message = form.querySelector('[name="message"]');
      var valid = true;

      [name, email, message].forEach(function(field) {
        if (field && !field.value.trim()) {
          field.style.borderColor = '#e74c3c';
          valid = false;
        } else if (field) {
          field.style.borderColor = '';
        }
      });

      if (email && email.value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.value)) {
        email.style.borderColor = '#e74c3c';
        valid = false;
      }

      if (!valid) {
        e.preventDefault();
      }
    });
  }
});
