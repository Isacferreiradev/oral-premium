document.addEventListener('DOMContentLoaded', () => {
  // Navigation elements
  const navbar = document.getElementById('navbar');
  const menuToggle = document.getElementById('menu-toggle');
  const menuClose = document.getElementById('menu-close');
  const mobileMenu = document.getElementById('mobile-menu');
  const mobileLinks = mobileMenu.querySelectorAll('a');

  // Sticky effect on scroll
  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      navbar.classList.add('glass-effect');
      navbar.style.padding = '0.5rem 5%';
    } else {
      navbar.classList.remove('glass-effect');
      navbar.style.padding = '1rem 5%';
    }
  });

  // Mobile Menu Toggles
  const openMenu = () => mobileMenu.classList.add('active');
  const closeMenu = () => mobileMenu.classList.remove('active');

  menuToggle.addEventListener('click', openMenu);
  menuClose.addEventListener('click', closeMenu);
  mobileLinks.forEach(link => link.addEventListener('click', closeMenu));

  // Intersection Observer for Reveal Animations
  const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('animate-reveal');
        // Stop observing once animated
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Targets for reveal animation
  const targets = [
    'section',
    '.card-premium',
    '.journey-step',
    '.grid-2 > div',
    '.hero-content'
  ];

  targets.forEach(selector => {
    document.querySelectorAll(selector).forEach(el => {
      el.style.opacity = '0';
      el.style.transform = 'translateY(30px)';
      el.style.transition = 'all 0.8s cubic-bezier(0.4, 0, 0.2, 1)';
      observer.observe(el);
    });
  });

  console.log('Oral Premium: Premium Mobile-First UI Ready');
});
