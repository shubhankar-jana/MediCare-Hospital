// ============ CONTINUOUS TYPEWRITER EFFECT ============
const typewriterText = document.getElementById("typewriter-text");
const text = "Your Health, Our Priority";
let charIndex = 0;
let isDeleting = false;
let typeSpeed = 100; // Typing speed in ms
let deleteSpeed = 50; // Deleting speed in ms
let pauseTime = 2000; // Pause time after typing (2 seconds)

function typeWriterEffect() {
  if (!isDeleting && charIndex <= text.length) {
    // Typing forward
    typewriterText.textContent = text.substring(0, charIndex);
    charIndex++;
    setTimeout(typeWriterEffect, typeSpeed);

    if (charIndex === text.length + 1) {
      // Complete typing, wait 2 seconds
      setTimeout(() => {
        isDeleting = true;
        typeWriterEffect();
      }, pauseTime);
    }
  } else if (isDeleting && charIndex >= 0) {
    // Deleting backward
    typewriterText.textContent = text.substring(0, charIndex);
    charIndex--;
    setTimeout(typeWriterEffect, deleteSpeed);

    if (charIndex === 0) {
      // Complete deleting, restart
      setTimeout(() => {
        isDeleting = false;
        typeWriterEffect();
      }, 500);
    }
  }
}

// Start typewriter effect when page loads
window.addEventListener("load", () => {
  setTimeout(typeWriterEffect, 1000);
});

// ============ Custom Alert Functions ============
function showCustomAlert(title, message) {
  document.getElementById("alertTitle").textContent = title;
  document.getElementById("alertMessage").textContent = message;
  document.getElementById("customAlert").style.display = "flex";
  document.body.style.overflow = "hidden";
}

function closeCustomAlert() {
  document.getElementById("customAlert").style.display = "none";
  document.body.style.overflow = "auto";
}

// ============ Mobile Navigation Toggle ============
const hamburger = document.querySelector(".hamburger");
const navLinks = document.querySelector(".nav-links");

if (hamburger) {
  hamburger.addEventListener("click", () => {
    navLinks.classList.toggle("active");
    hamburger.classList.toggle("active");
    document.body.style.overflow = navLinks.classList.contains("active")
      ? "hidden"
      : "auto";
  });
}

// Close mobile menu when clicking on a link
document.querySelectorAll(".nav-links a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
    document.body.style.overflow = "auto";
  });
});

// Close mobile menu when clicking outside
document.addEventListener("click", (e) => {
  if (
    window.innerWidth <= 768 &&
    !e.target.closest(".nav-links") &&
    !e.target.closest(".hamburger") &&
    navLinks.classList.contains("active")
  ) {
    navLinks.classList.remove("active");
    hamburger.classList.remove("active");
    document.body.style.overflow = "auto";
  }
});

// ============ Smooth Scrolling ============
document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
  anchor.addEventListener("click", function (e) {
    const href = this.getAttribute("href");
    if (!href || href === "#") return;
    const target = document.querySelector(href);
    if (target) {
      e.preventDefault();

      // Close mobile menu if open
      if (window.innerWidth <= 768) {
        navLinks.classList.remove("active");
        hamburger.classList.remove("active");
        document.body.style.overflow = "auto";
      }

      // Calculate offset for fixed header
      const headerHeight = document.querySelector(".header").offsetHeight;
      const targetPosition =
        target.getBoundingClientRect().top + window.pageYOffset - headerHeight;

      window.scrollTo({
        top: targetPosition,
        behavior: "smooth",
      });
    }
  });
});

// ============ Navbar Background on Scroll ============
let lastScrollTop = 0;
window.addEventListener("scroll", () => {
  const header = document.querySelector(".header");
  if (!header) return;

  const scrollTop = window.pageYOffset || document.documentElement.scrollTop;

  if (scrollTop > 100) {
    header.style.background = "rgba(255, 255, 255, 0.98)";
    header.style.boxShadow = "0 2px 30px rgba(0,0,0,0.15)";
  } else {
    header.style.background = "rgba(255, 255, 255, 0.95)";
    header.style.boxShadow = "0 2px 20px rgba(0,0,0,0.1)";
  }

  // Hide/show navbar on scroll for mobile
  if (window.innerWidth <= 768) {
    if (scrollTop > lastScrollTop && scrollTop > 100) {
      header.style.transform = "translateY(-100%)";
    } else {
      header.style.transform = "translateY(0)";
    }
  }

  lastScrollTop = scrollTop;
});

// ============ Appointment Form Submission ============
const appointmentForm = document.getElementById("appointmentForm");
if (appointmentForm) {
  appointmentForm.addEventListener("submit", function (e) {
    e.preventDefault();

    const formData = {
      name: document.getElementById("name").value.trim(),
      phone: document.getElementById("phone").value.trim(),
      email: document.getElementById("email").value.trim(),
      date: document.getElementById("date").value,
      department: document.getElementById("department").value,
      doctor: document.getElementById("doctor").value,
      message: document.getElementById("message").value.trim(),
    };

    if (
      !formData.name ||
      !formData.phone ||
      !formData.email ||
      !formData.date ||
      !formData.department ||
      !formData.doctor
    ) {
      showCustomAlert(
        "⚠️ Missing Information",
        "Please fill in all required fields marked with *"
      );
      return;
    }

    showCustomAlert(
      "✅ Appointment Booked Successfully!",
      `Thank you, ${formData.name}!\n\nYour appointment has been booked with ${formData.doctor} on ${formData.date}.\n\n📞 We will contact you shortly on ${formData.phone}.\n\n📍 Please arrive 15 minutes before your scheduled time.`
    );
    this.reset();
  });
}

// ============ Contact Form Submission ============
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    showCustomAlert(
      "📧 Message Sent!",
      "Thank you for contacting MediCare Hospital!\n\nWe have received your message and will get back to you within 24 hours.\n\n🏥 For emergencies, please call: +91 98765 43210"
    );
    this.reset();
  });
}

// ============ Testimonial Slider ============
const testimonials = document.querySelectorAll(".testimonial");
const prevBtn = document.querySelector(".prev");
const nextBtn = document.querySelector(".next");
let currentTestimonial = 0;

function showTestimonial(index) {
  testimonials.forEach((testimonial, i) => {
    testimonial.classList.toggle("active", i === index);
  });
}

if (nextBtn && prevBtn && testimonials.length > 0) {
  nextBtn.addEventListener("click", () => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  });

  prevBtn.addEventListener("click", () => {
    currentTestimonial =
      (currentTestimonial - 1 + testimonials.length) % testimonials.length;
    showTestimonial(currentTestimonial);
  });

  // Auto-slide testimonials (paused on hover)
  let slideInterval = setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
  }, 5000);

  // Pause auto-slide on hover
  const slider = document.querySelector(".testimonial-slider");
  if (slider) {
    slider.addEventListener("mouseenter", () => {
      clearInterval(slideInterval);
    });
    slider.addEventListener("mouseleave", () => {
      slideInterval = setInterval(() => {
        currentTestimonial = (currentTestimonial + 1) % testimonials.length;
        showTestimonial(currentTestimonial);
      }, 5000);
    });
  }

  // Initialize first testimonial
  showTestimonial(0);
}

// ============ Alert Functions for Different Sections ============

function showDepartmentAlert(title, description) {
  showCustomAlert(`🏥 ${title} Department`, description);
}

function showServiceAlert(title, description) {
  showCustomAlert(`🩺 ${title} Service`, description);
}

function showDoctorAlert(name, specialty, experience, expertise) {
  showCustomAlert(
    `👨‍⚕️ ${name}`,
    `Specialty: ${specialty}\n\nExperience: ${experience}\n\nExpertise: ${expertise}\n\n🌟 Rated 4.8/5 by patients\n\n📅 Available: Mon-Sat, 10 AM - 6 PM`
  );
}

function showPortalFeatureAlert(title, description) {
  showCustomAlert(`💻 ${title}`, description);
}

function showPaymentAlert(method, description) {
  showCustomAlert(`💳 ${method} Payment`, description);
}

function showPrivacyAlert() {
  showCustomAlert(
    "🔒 Privacy Policy",
    "MediCare Hospital respects your privacy. We collect only necessary information for medical purposes. All data is encrypted and stored securely. We never share your information with third parties without your consent."
  );
}

function showTermsAlert() {
  showCustomAlert(
    "📋 Terms of Service",
    "By using MediCare Hospital services, you agree to our terms:\n\n1. Provide accurate medical information\n2. Follow doctor's instructions\n3. Pay bills on time\n4. Respect hospital staff\n5. Maintain hygiene standards"
  );
}

function showSitemapAlert() {
  showCustomAlert(
    "🗺️ Site Map",
    "MediCare Hospital Website Structure:\n\n• Home Page\n• About Us\n• Departments\n• Doctors\n• Services\n• Patient Portal\n• Contact Us\n• Emergency Services\n• Appointment Booking"
  );
}

// ============ Portal Login Alert ============
const portalLogin = document.getElementById("portalLogin");
if (portalLogin) {
  portalLogin.addEventListener("click", function (e) {
    e.preventDefault();
    showCustomAlert(
      "🔐 Patient Portal Login",
      "Welcome to the MediCare Hospital Patient Portal!\n\n📋 In a real system, you would login here to:\n\n• View medical records\n• Access test reports\n• Check appointment history\n• Download prescriptions\n• Message your doctor\n\n🔒 All your health data is encrypted and secure.\n\n📱 Download our mobile app for easier access."
    );
  });
}

// ============ Counter Animation for Stats ============
let countersStarted = false;

function startCounters() {
  if (countersStarted) return;
  countersStarted = true;

  const counters = document.querySelectorAll(".counter");
  counters.forEach((counter) => {
    const target = parseInt(counter.getAttribute("data-target"), 10);
    const suffix = counter.getAttribute("data-suffix") || "";
    let current = 0;
    const duration = 2000;
    const startTime = performance.now();

    function update(now) {
      const progress = Math.min((now - startTime) / duration, 1);
      const value = Math.floor(progress * target);

      if (suffix === "+") {
        if (target >= 1000) {
          const kValue = Math.floor(value / 1000);
          counter.textContent = kValue + "K+";
        } else {
          counter.textContent = value + "+";
        }
      } else if (suffix === "/7") {
        counter.textContent = value + "/7";
      } else {
        counter.textContent = value + suffix;
      }

      if (progress < 1) {
        requestAnimationFrame(update);
      }
    }

    requestAnimationFrame(update);
  });
}

const statsSection = document.querySelector(".hero-stats");
if (statsSection) {
  const statsObserver = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          startCounters();
        }
      });
    },
    { threshold: 0.3 }
  );

  statsObserver.observe(statsSection);
}

// ============ Animate on Scroll ============
const observerOptions = {
  threshold: 0.1,
  rootMargin: "0px 0px -50px 0px",
};

const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = "1";
      entry.target.style.transform = "translateY(0)";
      entry.target.style.animation = "fadeInUp 0.8s ease forwards";
    }
  });
}, observerOptions);

document
  .querySelectorAll(
    ".dept-card, .service-card, .doctor-card, .stat, .payment-card, .blog-card, .info-item"
  )
  .forEach((el) => {
    el.style.opacity = "0";
    el.style.transform = "translateY(20px)";
    observer.observe(el);
  });

// ============ Close alert when clicking outside ============
document.getElementById("customAlert").addEventListener("click", function (e) {
  if (e.target === this) {
    closeCustomAlert();
  }
});

// ============ Form Input Validation ============
const phoneInput = document.getElementById("phone");
if (phoneInput) {
  phoneInput.addEventListener("input", function (e) {
    this.value = this.value.replace(/\D/g, "").slice(0, 10);
  });
}

// ============ Responsive Image Handling ============
function handleResponsiveImages() {
  const doctorImages = document.querySelectorAll(".doctor-image img");
  doctorImages.forEach((img) => {
    // Add loading="lazy" for better performance
    if (!img.hasAttribute("loading")) {
      img.setAttribute("loading", "lazy");
    }

    // Set alt text if missing
    if (!img.alt) {
      const doctorName = img
        .closest(".doctor-card")
        .querySelector("h3").textContent;
      img.alt = `Portrait of ${doctorName}`;
    }
  });
}

// Initialize responsive images
handleResponsiveImages();

// ============ Touch Events for Mobile Swipe ============
let touchStartX = 0;
let touchEndX = 0;

document.addEventListener(
  "touchstart",
  (e) => {
    touchStartX = e.changedTouches[0].screenX;
  },
  { passive: true }
);

document.addEventListener(
  "touchend",
  (e) => {
    touchEndX = e.changedTouches[0].screenX;
    handleSwipe();
  },
  { passive: true }
);

function handleSwipe() {
  const swipeThreshold = 50;

  if (touchEndX < touchStartX - swipeThreshold) {
    // Swipe left - next testimonial
    if (nextBtn) nextBtn.click();
  }

  if (touchEndX > touchStartX + swipeThreshold) {
    // Swipe right - previous testimonial
    if (prevBtn) prevBtn.click();
  }
}

// ============ Handle Window Resize ============
let resizeTimer;
window.addEventListener("resize", () => {
  clearTimeout(resizeTimer);
  resizeTimer = setTimeout(() => {
    // Recalculate heights and positions
    if (window.innerWidth > 768) {
      navLinks.classList.remove("active");
      hamburger.classList.remove("active");
      document.body.style.overflow = "auto";
    }
  }, 250);
});

// ============ Initialize Everything ============
document.addEventListener("DOMContentLoaded", () => {
  // Add CSS for reduced motion preference
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    document.documentElement.style.setProperty("--transition", "none");
  }
});
