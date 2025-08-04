// Smooth scroll for "Get Started" button
document.getElementById('get-started')?.addEventListener('click', function (e) {
  e.preventDefault();
  const target = document.querySelector(this.getAttribute('href'));
  if (target) {
    window.scrollTo({
      top: target.offsetTop - 60,
      behavior: 'smooth'
    });
  }
});

// (Optional) mobile nav toggle placeholder – expand if you'd add a real menu
const toggle = document.querySelector('.menu-toggle');
toggle?.addEventListener('click', () => {
  alert('Mobile menu toggle clicked (implement as needed)');
});
// Banner close behavior
document.addEventListener('click', (e) => {
  if (e.target.matches('.banner-close')) {
    const banner = e.target.closest('.big-banner');
    if (banner) {
      banner.style.transition = 'opacity .3s ease';
      banner.style.opacity = '0';
      setTimeout(() => banner.remove(), 300);
    }
  }
});


document.addEventListener("DOMContentLoaded", function () {
  const cards = document.querySelectorAll(".mission-card");
  if (!cards.length) return;

  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  cards.forEach(card => {
    io.observe(card);
  });
});
document.querySelectorAll(".faq-question").forEach(button => {
  button.addEventListener("click", () => {
    const faqItem = button.parentElement;
    faqItem.classList.toggle("active");

    // Change icon
    const icon = button.querySelector(".faq-icon");
    icon.textContent = faqItem.classList.contains("active") ? "−" : "+";
  });
});
 
document.addEventListener("DOMContentLoaded", () => {
  const cards = document.querySelectorAll(".testimonial-card");

  const io = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.2 });

  cards.forEach(card => {
    card.style.opacity = "0";
    card.style.transform = "translateY(20px)";
    card.style.transition = "all 0.6s ease";
    io.observe(card);
  });
});



