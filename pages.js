// Fills each power bar when it scrolls into view
const bars = document.querySelectorAll('.bar');

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      const value = Number(entry.target.dataset.value);
      entry.target.querySelector('.bar-fill').style.width = (value * 10) + '%';
      if (value >= 10) entry.target.classList.add('maxed');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.4 });

bars.forEach((bar) => observer.observe(bar));