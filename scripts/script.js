// Smooth scrolling
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    e.preventDefault();
    const target = document.querySelector(this.getAttribute("href"));
    if (target) {
      target.scrollIntoView({
        behavior: "smooth",
        block: "start",
      });
    }
  });
});

// Header background and shadow change on scroll
window.addEventListener("scroll", () => {
  const header = document.getElementById("header");
  if (window.scrollY > 100) {
    header.classList.add("scrolled");
  } else {
    header.classList.remove("scrolled");
  }
});

// Mobile menu toggle logic
const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const allNavLinks = document.querySelectorAll(".nav-links a");

function toggleMobileMenu() {
  menuToggle.classList.toggle("active");
  navLinks.classList.toggle("active");
  document.body.style.overflow = navLinks.classList.contains("active") ? "hidden" : "";
}

menuToggle.addEventListener("click", toggleMobileMenu);

allNavLinks.forEach((link) => {
  link.addEventListener("click", () => {
    toggleMobileMenu();
  });
});

document.addEventListener("click", (e) => {
  if (!menuToggle.contains(e.target) && !navLinks.contains(e.target) && navLinks.classList.contains("active")) {
    toggleMobileMenu();
  }
});

// Intersection Observer for scroll animations
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
    }
  });
}, observerOptions);

document.querySelectorAll(".fade-in").forEach((el) => {
  observer.observe(el);
});

// Dynamic hover effects for benefit cards
document.querySelectorAll(".benefit-card").forEach((card) => {
  const icon = card.querySelector(".benefit-icon i");
  card.addEventListener("mouseenter", () => {
    icon.style.transform = "scale(1.2) rotate(10deg)";
  });
  card.addEventListener("mouseleave", () => {
    icon.style.transform = "scale(1) rotate(0deg)";
  });
});

document.getElementById("footer-text").textContent = `© ${new Date().getFullYear()} Belajar LinkedIn. All rights reserved.`;

// Registration handler and modal logic
const instagramModal = document.getElementById("instagramModal");

function handleRegistration(event) {
  event.preventDefault(); 
  const button = event.currentTarget;
  const originalText = button.innerHTML;

  button.innerHTML = '<i class="fas fa-spinner fa-spin"></i> Loading...';
  button.style.pointerEvents = "none";

  setTimeout(() => {
    button.innerHTML = originalText;
    button.style.pointerEvents = "auto";
    instagramModal.style.display = "block";
    document.body.style.overflow = "hidden";
  }, 1500);
}

function redirectToInstagram() {
  window.open("https://www.instagram.com/belajarlinkedin/", "_blank");
  closeModal();
}

function closeModal() {
  instagramModal.style.display = "none";
  document.body.style.overflow = "";
}

// Close modal when clicking outside of the content
window.addEventListener("click", (event) => {
  if (event.target === instagramModal) {
    closeModal();
  }
});

// Interactive Dots Canvas Class
class InteractiveDots {
  constructor() {
    this.canvas = document.getElementById("dotsCanvas");
    this.ctx = this.canvas.getContext("2d");
    this.cursor = document.getElementById("customCursor");
    this.hero = document.getElementById("hero");
    this.dots = [];
    this.mouse = { x: 0, y: 0 };
    this.isMouseInHero = false;

    this.init();
    this.animate();
    this.bindEvents();
  }

  init() {
    this.resizeCanvas();
    this.createRandomDots();
  }

  resizeCanvas() {
    this.canvas.width = this.hero.offsetWidth;
    this.canvas.height = this.hero.offsetHeight;
  }

  createRandomDots() {
    const targetDots = 120;
    while (this.dots.filter((d) => d.isRandom).length < targetDots) {
      this.dots.push({
        x: Math.random() * this.canvas.width,
        y: Math.random() * this.canvas.height,
        size: Math.random() * 1 + 0.3,
        alpha: Math.random() * 0.4 + 0.2,
        vx: (Math.random() - 0.5) * 0.1,
        vy: (Math.random() - 0.5) * 0.1,
        life: Math.random() * 300 + 200,
        isRandom: true,
      });
    }
  }

  createMouseDots() {
    if (!this.isMouseInHero) return;

    for (let i = 0; i < 3; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 25;
      this.dots.push({
        x: this.mouse.x + Math.cos(angle) * radius,
        y: this.mouse.y + Math.sin(angle) * radius,
        size: Math.random() * 1 + 0.5,
        alpha: 0.9,
        vx: (Math.random() - 0.5) * 0.2,
        vy: (Math.random() - 0.5) * 0.2,
        life: 50,
        isRandom: false,
      });
    }

    if (this.dots.length > 220) {
      this.dots = this.dots.slice(-220);
    }
  }

  updateDots() {
    for (let i = this.dots.length - 1; i >= 0; i--) {
      const dot = this.dots[i];
      dot.x += dot.vx;
      dot.y += dot.vy;
      dot.life--;
      dot.alpha *= 0.99;

      if (dot.life <= 0 || dot.alpha < 0.01) {
        this.dots.splice(i, 1);
      }
    }
  }

  drawDots() {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
    this.dots.forEach((dot) => {
      this.ctx.beginPath();
      this.ctx.arc(dot.x, dot.y, dot.size, 0, Math.PI * 2);
      this.ctx.fillStyle = `rgba(33, 150, 243, ${dot.alpha})`;
      this.ctx.shadowBlur = 6;
      this.ctx.shadowColor = `rgba(33, 150, 243, ${dot.alpha * 0.5})`;
      this.ctx.fill();
      this.ctx.shadowBlur = 0;
    });
  }

  animate() {
    this.createRandomDots();
    this.createMouseDots();
    this.updateDots();
    this.drawDots();
    requestAnimationFrame(() => this.animate());
  }

  bindEvents() {
    this.hero.addEventListener("mousemove", (e) => {
      const rect = this.hero.getBoundingClientRect();
      this.mouse.x = e.clientX - rect.left;
      this.mouse.y = e.clientY - rect.top;
      this.cursor.style.left = this.mouse.x - 10 + "px";
      this.cursor.style.top = this.mouse.y - 10 + "px";
      this.cursor.style.opacity = "1";
    });

    this.hero.addEventListener("mouseenter", () => {
      this.isMouseInHero = true;
      this.cursor.style.opacity = "1";
    });

    this.hero.addEventListener("mouseleave", () => {
      this.isMouseInHero = false;
      this.cursor.style.opacity = "0";
    });

    window.addEventListener("resize", () => {
      this.resizeCanvas();
    });
  }
}

document.addEventListener("DOMContentLoaded", () => {
  new InteractiveDots();
});