/**
 * Animated statistics counters
 */

document.addEventListener('DOMContentLoaded', () => {
  const counters = document.querySelectorAll('.counter-value');
  const speed = 200; // The lower the slower

  const animateCounters = () => {
    counters.forEach(counter => {
      const animate = () => {
        const value = +counter.getAttribute('data-target');
        const data = +counter.innerText.replace(/,/g, '');
        
        const time = value / speed;
        
        if (data < value) {
          counter.innerText = Math.ceil(data + time).toLocaleString();
          setTimeout(animate, 20);
        } else {
          counter.innerText = value.toLocaleString() + (counter.getAttribute('data-suffix') || '');
        }
      };

      // Ensure it triggers only when in viewport
      const rect = counter.getBoundingClientRect();
      if(rect.top < window.innerHeight && rect.bottom >= 0) {
        if(!counter.classList.contains('animated')) {
          counter.classList.add('animated');
          animate();
        }
      }
    });
  };

  window.addEventListener('scroll', animateCounters);
  animateCounters(); // Check on load
});
