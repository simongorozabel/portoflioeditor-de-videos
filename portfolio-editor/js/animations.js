/**
 * Main animations and component initialization
 */

document.addEventListener('DOMContentLoaded', () => {
  // Load Components
  loadComponents().then(() => {
    initNavbar();
    highlightCurrentPage();
    // Init scroll reveal after components are injected into the DOM
    initScrollReveal();
  });

  // Parallax subtle effect
  initParallax();
});

async function loadComponents() {
  const components = document.querySelectorAll('[data-component]');
  
  for (const el of components) {
    const componentName = el.getAttribute('data-component');
    try {
      const resp = await fetch(`components/${componentName}.html`);
      if (resp.ok) {
        const html = await resp.text();
        el.innerHTML = html;
        
        // Execute scripts inside loaded components (like the footer year)
        const scripts = el.querySelectorAll('script');
        scripts.forEach(script => {
          const newScript = document.createElement('script');
          newScript.textContent = script.textContent;
          document.body.appendChild(newScript).parentNode.removeChild(newScript);
        });
      }
    } catch (e) {
      console.error(`Failed to load component: ${componentName}`, e);
    }
  }
}

function initNavbar() {
  const navbar = document.getElementById('navbar');
  const mobileToggle = document.getElementById('mobile-toggle');
  const navbarNav = document.getElementById('navbar-nav');

  if(navbar) {
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }

  if(mobileToggle && navbarNav) {
    mobileToggle.addEventListener('click', () => {
      mobileToggle.classList.toggle('active');
      navbarNav.classList.toggle('active');
    });
  }
}

function highlightCurrentPage() {
  const path = window.location.pathname;
  const page = path.split("/").pop() || "index.html";
  
  document.querySelectorAll('.nav-link').forEach(link => {
    if (link.getAttribute('href') === page) {
      link.classList.add('active');
    }
  });
}

function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal');
  
  const revealOnScroll = () => {
    const windowHeight = window.innerHeight;
    const elementVisible = 100;
    
    reveals.forEach(reveal => {
      const elementTop = reveal.getBoundingClientRect().top;
      if (elementTop < windowHeight - elementVisible) {
        reveal.classList.add('active');
      }
    });
  };

  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // Trigger once on load
}

function initParallax() {
  document.addEventListener('mousemove', (e) => {
    const cards = document.querySelectorAll('.glass-card');
    const xAxis = (window.innerWidth / 2 - e.pageX) / 50;
    const yAxis = (window.innerHeight / 2 - e.pageY) / 50;

    cards.forEach(card => {
      // Very subtle floating parallax for cards on mouse move
      // card.style.transform = `translate(${xAxis}px, ${yAxis}px)`; 
      // Disabled by default to keep it stable, but can be enabled
    });
  });
}

// Function to load Instagram embeds dynamically on click
window.loadInstagramVideo = function(containerId, embedUrl) {
  const container = document.getElementById(containerId);
  if(container) {
    container.innerHTML = `<iframe src="${embedUrl}" width="100%" height="100%" frameborder="0" scrolling="no" allowtransparency="true" style="position: absolute; top:0; left:0; width: 100%; height: 100%; z-index: 20; border-radius: 16px;"></iframe>`;
    container.style.cursor = 'default';
    container.onclick = null;
    
    // Remove hover effects when playing video
    const parentItem = container.closest('.portfolio-item') || container.closest('.video-card');
    if (parentItem) {
      parentItem.style.pointerEvents = 'auto'; 
    }
  }
};
