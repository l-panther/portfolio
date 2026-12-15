/* =========================================================
   ACTIVE NAVIGATION
========================================================= */

function initActiveNavigation() {
  const links = document.querySelectorAll(
    '.nav-links a[href^="#"], .mobile-links a[href^="#"]'
  );

  const sections = Array.from(
    document.querySelectorAll('section[id]')
  ).filter(section =>
    Array.from(links).some(
      link => link.getAttribute('href') === `#${section.id}`
    )
  );

  if (!sections.length || !links.length) return;

  function updateActiveNavigation() {
    let current = sections[0].id;

    sections.forEach(section => {
      if (section.getBoundingClientRect().top <= 140) {
        current = section.id;
      }
    });

    // Select the final section when reaching the page bottom
    const atBottom =
      window.scrollY + window.innerHeight >=
      document.documentElement.scrollHeight - 5;

    if (atBottom) {
      current = sections[sections.length - 1].id;
    }

    links.forEach(link => {
      const isActive =
        link.getAttribute('href') === `#${current}`;

      link.classList.toggle('active', isActive);

      if (isActive) {
        link.setAttribute('aria-current', 'location');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  }

  window.addEventListener(
    'scroll',
    updateActiveNavigation,
    { passive: true }
  );

  window.addEventListener(
    'resize',
    updateActiveNavigation
  );

  updateActiveNavigation();
}

initActiveNavigation();