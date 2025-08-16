// FAQ Toggle Functionality
function toggleFAQ(button) {
  const faqItem = button.parentElement;
  const isActive = faqItem.classList.contains('active');
  
  // Close all FAQ items
  document.querySelectorAll('.faq-item').forEach(item => {
    item.classList.remove('active');
  });
  
  // Open clicked item if it wasn't active
  if (!isActive) {
    faqItem.classList.add('active');
  }
}

// Counter Animation
function animateCounter(element, target, duration = 2000) {
  let start = 0;
  const increment = target / (duration / 16);
  const originalText = element.textContent;
  
  function formatNumber(num, target) {
    if (target === 100000) {
      return Math.floor(num / 1000) + 'k+';
    } else if (target === 2500000) {
      return 'R$ ' + (num / 1000000).toFixed(1) + 'M';
    } else if (target === 98) {
      return Math.floor(num) + '%';
    } else if (target === 30) {
      return Math.floor(num) + ' dias';
    }
    return Math.floor(num).toLocaleString();
  }
  
  function updateCounter() {
    start += increment;
    if (start < target) {
      element.textContent = formatNumber(start, target);
      requestAnimationFrame(updateCounter);
    } else {
      element.textContent = formatNumber(target, target);
    }
  }
  
  updateCounter();
}

// Initialize counters when they come into view
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = parseInt(entry.target.dataset.target);
        animateCounter(entry.target, target);
        observer.unobserve(entry.target);
      }
    });
  });
  
  counters.forEach(counter => {
    observer.observe(counter);
  });
}

// Video Modal Functionality
function openVideoModal() {
  const modal = document.getElementById('videoModal');
  if (modal) {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden';
  }
}

function closeVideoModal() {
  const modal = document.getElementById('videoModal');
  if (modal) {
    modal.style.display = 'none';
    document.body.style.overflow = 'auto';
  }
}

// Smooth scrolling for anchor links
function initSmoothScrolling() {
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

// Initialize all functionality when DOM is loaded
document.addEventListener('DOMContentLoaded', function() {
  initCounters();
  initSmoothScrolling();
  
  // Close modal when clicking outside
  window.addEventListener('click', function(e) {
    const modal = document.getElementById('videoModal');
    if (e.target === modal) {
      closeVideoModal();
    }
  });
  
  // Close modal with Escape key
  document.addEventListener('keydown', function(e) {
    if (e.key === 'Escape') {
      closeVideoModal();
    }
  });
});

// Add scroll animations
function initScrollAnimations() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = '1';
        entry.target.style.transform = 'translateY(0)';
      }
    });
  }, {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
  });
  
  // Observe elements for animation
  document.querySelectorAll('.feature-card, .benefit-item, .testimonial-item, .objection-item').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
  });
}

// Initialize scroll animations after DOM load
document.addEventListener('DOMContentLoaded', initScrollAnimations);