// script.js

document.addEventListener("DOMContentLoaded", () => {
  // Check that portfolioData is loaded
  if (typeof portfolioData === 'undefined') {
    console.error("portfolio-data.js was not loaded properly.");
    return;
  }

  // 1. INITIALIZE DATA INJECTION
  initPersonalInfo();
  initSkills();
  initProjects();
  initCertifications();
  initEducation();
  initTheme();
  initNavigation();
  initTypewriter();
  initScrollAnimation();
  initContactForm();
});

// ==========================================
// 1. PERSONAL INFO (HERO SECTION)
// ==========================================
function initPersonalInfo() {
  const info = portfolioData.personalInfo;
  
  document.getElementById("heroName").textContent = info.name;
  document.getElementById("heroSummary").textContent = info.summary;
  
  // Render Social Media Icons
  const socialsContainer = document.getElementById("heroSocials");
  socialsContainer.innerHTML = ""; // Clear
  
  const socials = [
    { name: "GitHub", url: info.github, iconClass: "fa-brands fa-github" },
    { name: "LinkedIn", url: info.linkedin, iconClass: "fa-brands fa-linkedin-in" },
    { name: "Email", url: `mailto:${info.email}`, iconClass: "fa-solid fa-envelope" },
    { name: "Phone", url: `tel:${info.phone}`, iconClass: "fa-solid fa-phone" }
  ];
  
  socials.forEach(social => {
    const link = document.createElement("a");
    link.href = social.url;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.className = "social-icon";
    link.ariaLabel = social.name;
    link.title = social.name;
    link.innerHTML = `<i class="${social.iconClass}"></i>`;
    socialsContainer.appendChild(link);
  });


}

// ==========================================
// 2. TYPEWRITER EFFECT
// ==========================================
function initTypewriter() {
  const subtitles = portfolioData.personalInfo.subtitles;
  const element = document.getElementById("typewriter");
  
  let subtitleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;
  
  function type() {
    const currentText = subtitles[subtitleIndex];
    
    if (isDeleting) {
      // Remove character
      element.textContent = currentText.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50; // Speed up deleting
    } else {
      // Add character
      element.textContent = currentText.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100; // Normal typing speed
    }
    
    if (!isDeleting && charIndex === currentText.length) {
      // Finished typing, pause before delete
      isDeleting = true;
      typingSpeed = 1500; // Hold full text
    } else if (isDeleting && charIndex === 0) {
      // Finished deleting, shift to next subtitle
      isDeleting = false;
      subtitleIndex = (subtitleIndex + 1) % subtitles.length;
      typingSpeed = 500; // Pause before typing next
    }
    
    setTimeout(type, typingSpeed);
  }
  
  // Start typewriter loops
  if (subtitles && subtitles.length > 0) {
    type();
  }
}

// ==========================================
// 3. SKILLS SECTION
// ==========================================
function initSkills() {
  const skillsGrid = document.getElementById("skillsGrid");
  skillsGrid.innerHTML = ""; // Clear
  
  portfolioData.skills.forEach(category => {
    const card = document.createElement("div");
    card.className = "skill-category-card fade-in-el";
    
    let itemsHTML = "";
    category.items.forEach(skill => {
      // Determine icon
      let iconHTML = "";
      if (skill.iconClass.startsWith("devicon-")) {
        iconHTML = `<i class="${skill.iconClass}"></i>`;
      } else {
        iconHTML = `<i class="${skill.iconClass}" style="color: var(--primary-color)"></i>`;
      }
      
      itemsHTML += `
        <div class="skill-item">
          ${iconHTML}
          <span>${skill.name}</span>
        </div>
      `;
    });
    
    card.innerHTML = `
      <h3 class="skill-category-title">${category.category}</h3>
      <div class="skill-items-list">
        ${itemsHTML}
      </div>
    `;
    
    skillsGrid.appendChild(card);
  });
}

// ==========================================
// 4. PROJECTS SECTION
// ==========================================
function initProjects() {
  const projectsGrid = document.getElementById("projectsGrid");
  projectsGrid.innerHTML = ""; // Clear
  
  portfolioData.projects.forEach(project => {
    const card = document.createElement("div");
    card.className = "project-card fade-in-el";
    
    const tagsHTML = project.tags
      .map(tag => `<span class="tech-tag">${tag}</span>`)
      .join("");
      
    card.innerHTML = `
      <div class="project-header">
        <div class="project-folder-icon">
          <i class="fa-regular fa-folder-open"></i>
        </div>
        <div class="project-links">
          <a href="${project.github}" target="_blank" rel="noopener noreferrer" class="project-link-icon" title="View Source on GitHub" aria-label="View Source">
            <i class="fa-brands fa-github"></i>
          </a>
        </div>
      </div>
      <h3 class="project-title">${project.title}</h3>
      <p class="project-desc">${project.description}</p>
      <div class="project-tags">
        ${tagsHTML}
      </div>
    `;
    
    projectsGrid.appendChild(card);
  });
}

// ==========================================
// 5. CERTIFICATIONS
// ==========================================
function initCertifications() {
  const certsGrid = document.getElementById("certsGrid");
  certsGrid.innerHTML = ""; // Clear
  
  portfolioData.certifications.forEach(cert => {
    const card = document.createElement("div");
    card.className = "cert-card fade-in-el";
    
    card.innerHTML = `
      <div class="cert-icon-container">
        <i class="${cert.iconClass}"></i>
      </div>
      <h3 class="cert-title">${cert.title}</h3>
      <span class="cert-issuer">${cert.issuer}</span>
    `;
    
    certsGrid.appendChild(card);
  });
}

// ==========================================
// 6. EDUCATION
// ==========================================
function initEducation() {
  const educationTimeline = document.getElementById("educationTimeline");
  educationTimeline.innerHTML = ""; // Clear
  
  portfolioData.education.forEach(edu => {
    const item = document.createElement("div");
    item.className = "timeline-item fade-in-el";
    
    item.innerHTML = `
      <div class="timeline-marker"></div>
      <div class="timeline-content">
        <div class="timeline-header">
          <h3 class="timeline-degree">${edu.degree}</h3>
          <span class="timeline-duration">${edu.duration}</span>
        </div>
        <div class="timeline-school">${edu.school}</div>
        <p class="timeline-details">${edu.details}</p>
      </div>
    `;
    
    educationTimeline.appendChild(item);
  });
}



// ==========================================
// 8. THEME MANAGEMENT (DARK/LIGHT)
// ==========================================
function initTheme() {
  const themeToggle = document.getElementById("themeToggle");
  const htmlNode = document.documentElement;
  
  // Set default theme from localStorage or system setting
  const savedTheme = localStorage.getItem("portfolio-theme");
  
  if (savedTheme) {
    htmlNode.setAttribute("data-theme", savedTheme);
  } else {
    // Default to dark theme, as it is modern/premium
    htmlNode.setAttribute("data-theme", "dark");
  }
  
  updateToggleIcon();

  themeToggle.addEventListener("click", () => {
    const currentTheme = htmlNode.getAttribute("data-theme");
    const newTheme = currentTheme === "dark" ? "light" : "dark";
    
    htmlNode.setAttribute("data-theme", newTheme);
    localStorage.setItem("portfolio-theme", newTheme);
    
    // Change theme color meta tag smoothly
    const metaThemeColor = document.querySelector('meta[name="theme-color"]');
    if (metaThemeColor) {
      metaThemeColor.setAttribute("content", newTheme === "dark" ? "#0b0f19" : "#f8fafc");
    }

    updateToggleIcon();
  });
  
  function updateToggleIcon() {
    const currentTheme = htmlNode.getAttribute("data-theme");
    const icon = themeToggle.querySelector("i");
    if (currentTheme === "dark") {
      icon.className = "fa-solid fa-sun";
    } else {
      icon.className = "fa-solid fa-moon";
    }
  }
}

// ==========================================
// 9. NAVIGATION LOGIC
// ==========================================
function initNavigation() {
  const mobileToggle = document.getElementById("mobileToggle");
  const navMenu = document.getElementById("navMenu");
  const navLinks = document.querySelectorAll(".nav-link");
  const navbar = document.querySelector(".navbar");

  // Mobile menu open/close
  mobileToggle.addEventListener("click", () => {
    navMenu.classList.toggle("active");
    const icon = mobileToggle.querySelector("i");
    icon.classList.toggle("fa-bars");
    icon.classList.toggle("fa-xmark");
  });

  // Close menu when link is clicked
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("active");
      const icon = mobileToggle.querySelector("i");
      icon.className = "fa-solid fa-bars";
    });
  });

  // Navbar background glassmorphic scale on scroll
  window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
      navbar.style.padding = "0.75rem 0";
      navbar.style.boxShadow = "var(--shadow-md)";
    } else {
      navbar.style.padding = "1.25rem 0";
      navbar.style.boxShadow = "none";
    }
  });
}

// ==========================================
// 10. SCROLL ENTRANCE ANIMATION (Intersection Observer)
// ==========================================
function initScrollAnimation() {
  const elements = document.querySelectorAll(".fade-in-el");
  
  // Basic fallback style if JS is active, inject inline classes for transitions
  elements.forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(25px)";
    el.style.transition = "opacity 0.7s cubic-bezier(0.4, 0, 0.2, 1), transform 0.7s cubic-bezier(0.4, 0, 0.2, 1)";
  });

  const observerOptions = {
    root: null,
    rootMargin: "0px",
    threshold: 0.12
  };

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        target.style.opacity = "1";
        target.style.transform = "translateY(0)";
        observer.unobserve(target); // Animate once
      }
    });
  }, observerOptions);

  elements.forEach(el => observer.observe(el));
}

// ==========================================
// 11. CONTACT FORM HANDLING
// ==========================================
function initContactForm() {
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    
    // Animate submit button feedback
    const btn = form.querySelector(".btn-submit");
    const originalHTML = btn.innerHTML;
    btn.disabled = true;
    btn.innerHTML = `Sending... <i class="fa-solid fa-spinner fa-spin" style="margin-left: 8px;"></i>`;
    
    // Simulate API request to server/formspree/emailJS
    setTimeout(() => {
      btn.disabled = false;
      btn.innerHTML = originalHTML;
      
      status.className = "form-status success";
      status.innerHTML = `<i class="fa-solid fa-circle-check" style="margin-right: 8px;"></i> Thank you! Your message has been sent successfully to Sahil.`;
      
      // Clear inputs
      form.reset();
      
      // Clear status after 5s
      setTimeout(() => {
        status.style.display = "none";
      }, 5000);
    }, 1800);
  });
}
