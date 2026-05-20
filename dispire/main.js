// ── Formspree configuration
const FORMSPREE_ENDPOINT = 'https://formspree.io/f/xaqkqgvn';

// ── Custom cursor
const dot = document.getElementById('cursorDot');
const ring = document.getElementById('cursorRing');

if (!dot || !ring) {
  console.error('Cursor elements not found');
} else {
  let mouseX = 0;
  let mouseY = 0;
  let ringX = 0;
  let ringY = 0;

  // Track mouse position
  document.addEventListener('mousemove', (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
    
    // Update dot immediately
    dot.style.left = mouseX + 'px';
    dot.style.top = mouseY + 'px';
  });

  // Animate ring with lag for smooth follow
  function animateRing() {
    ringX += (mouseX - ringX) * 0.25;
    ringY += (mouseY - ringY) * 0.25;
    
    ring.style.left = ringX + 'px';
    ring.style.top = ringY + 'px';
    
    requestAnimationFrame(animateRing);
  }
  animateRing();

  // Hover effects on interactive elements
  const interactiveElements = document.querySelectorAll('a, button, .project-card, .service-item, input, textarea');
  interactiveElements.forEach(el => {
    el.addEventListener('mouseenter', () => {
      ring.style.width = '56px';
      ring.style.height = '56px';
      ring.style.borderColor = 'rgba(184,150,90,0.8)';
      dot.style.transform = 'translate(-50%,-50%) scale(0)';
    });
    el.addEventListener('mouseleave', () => {
      ring.style.width = '36px';
      ring.style.height = '36px';
      ring.style.borderColor = 'rgba(184,150,90,0.7)';
      dot.style.transform = 'translate(-50%,-50%) scale(1)';
    });
  });
}

// ── Navbar scroll
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 60);
});

// ── Intersection observer for reveals
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry, i) => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

const elementsToObserve = document.querySelectorAll('.observe, .stat-item, .project-card, .service-item, .process-step, .testimonial-card');
elementsToObserve.forEach(el => {
  observer.observe(el);
  // Force visibility check for elements already in viewport on load
  const rect = el.getBoundingClientRect();
  if (rect.top < window.innerHeight && rect.bottom > 0) {
    el.classList.add('visible');
    observer.unobserve(el);
  }
});

// ── Form submit with Formspree
const contactForm = document.querySelector('.contact-form');
if (contactForm) {
  contactForm.addEventListener('submit', handleSubmit);
}

async function handleSubmit(e) {
  e.preventDefault();
  const btn = document.getElementById('submitBtn');
  const form = e.target;
  
  btn.textContent = 'Sending...';
  btn.style.opacity = '0.6';
  btn.disabled = true;

  try {
    const formData = new FormData(form);
    const response = await fetch(FORMSPREE_ENDPOINT, {
      method: 'POST',
      body: formData,
      headers: {
        'Accept': 'application/json'
      }
    });

    if (response.ok) {
      btn.textContent = 'Enquiry Sent ✓';
      btn.style.background = '#4a8a5a';
      btn.style.opacity = '1';
      form.reset();

      setTimeout(() => {
        btn.textContent = 'Send Enquiry';
        btn.style.background = '';
        btn.disabled = false;
      }, 4000);
    } else {
      throw new Error('Form submission failed');
    }
  } catch (error) {
    console.error('Form submission error:', error);
    btn.textContent = 'Error sending. Try again.';
    btn.style.background = '#8b4a2f';
    btn.style.opacity = '1';
    btn.disabled = false;

    setTimeout(() => {
      btn.textContent = 'Send Enquiry';
      btn.style.background = '';
    }, 4000);
  }
}

// ── Smooth anchor scrolling with offset
document.querySelectorAll('a[href^="#"]').forEach(a => {
  const href = a.getAttribute('href');
  if (!href || href === '#!') return;
  if (href === '#') {
    a.addEventListener('click', e => e.preventDefault());
    return;
  }
  a.addEventListener('click', e => {
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();
      window.scrollTo({ top: target.offsetTop - 80, behavior: 'smooth' });
    }
  });
});

// ── Add aria-labels for accessibility
document.addEventListener('DOMContentLoaded', () => {
  document.querySelectorAll('.project-card').forEach((card, i) => {
    card.setAttribute('role', 'article');
    card.setAttribute('aria-label', `Project ${i + 1}`);
  });
  
  document.querySelectorAll('button').forEach(btn => {
    if (!btn.getAttribute('aria-label')) {
      btn.setAttribute('aria-label', btn.textContent.trim());
    }
  });
});
