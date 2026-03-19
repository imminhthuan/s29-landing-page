// main.ts - Load components dynamically
import './style.css';

async function loadComponent(selector: string, path: string): Promise<void> {
  const container = document.querySelector(selector);
  if (!container) return;

  try {
    const res = await fetch(path);
    const html = await res.text();
    container.innerHTML += html; // append vào container
  } catch (error) {
    console.error(`Error loading component from ${path}:`, error);
  }
}

// Load tất cả components vào #app
async function initApp(): Promise<void> {
  await loadComponent('#app', '/src/components/header.html');
  await loadComponent('#app', '/src/components/hero.html');
  // await loadComponent('#app', '/src/components/features.html');
  await loadComponent('#app', '/src/components/stats.html');
  await loadComponent('#app', '/src/components/timeline.html');
  await loadComponent('#app', '/src/components/testimonials.html');
  await loadComponent('#app', '/src/components/faq.html');
  await loadComponent('#app', '/src/components/footer.html');

  // Initialize smooth scroll và animations sau khi load xong
  initSmoothScroll();
  initScrollAnimations();
}

// Smooth scroll cho các liên kết anchor
function initSmoothScroll(): void {
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e: Event) {
      e.preventDefault();
      const href = (this as HTMLAnchorElement).getAttribute('href');
      if (!href) return;

      const target = document.querySelector(href);
      if (target) {
        target.scrollIntoView({
          behavior: 'smooth',
          block: 'start'
        });
      }
    });
  });
}

// Animation khi scroll vào view
function initScrollAnimations(): void {
  const observerOptions: IntersectionObserverInit = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target as HTMLElement;
        target.style.opacity = '1';
        target.style.transform = 'translateY(0)';
      }
    });
  }, observerOptions);

  // Áp dụng animation cho các section
  document.querySelectorAll('section').forEach(section => {
    const sectionElement = section as HTMLElement;
    sectionElement.style.opacity = '0';
    sectionElement.style.transform = 'translateY(20px)';
    sectionElement.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(section);
  });
}

// Start app
initApp();