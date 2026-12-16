// ASLAH C J portfolio — simple vanilla JavaScript interactions.
document.addEventListener("DOMContentLoaded", () => {
  const menuToggle = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  const navItems = document.querySelectorAll(".nav-link");
  const themeToggle = document.getElementById("themeToggle");
  const backToTop = document.getElementById("backToTop");
  const progressBar = document.getElementById("scrollProgress");

  // Mobile navigation opens and closes when the hamburger is clicked.
  menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
  });

  // Close the mobile menu after choosing a section.
  navItems.forEach(link => link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    menuToggle.setAttribute("aria-expanded", "false");
  }));

  // Theme preference is saved locally in this browser.
  if (localStorage.getItem("aslah-theme") === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
  }
  themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("light-theme");
    const isLight = document.body.classList.contains("light-theme");
    themeToggle.textContent = isLight ? "☾" : "☼";
    localStorage.setItem("aslah-theme", isLight ? "light" : "dark");
  });

  // Reveal elements as they enter the viewport.
  const revealObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  document.querySelectorAll(".reveal").forEach(item => revealObserver.observe(item));

  // Update active navigation item based on the visible section.
  const sections = document.querySelectorAll("main section[id]");
  const sectionObserver = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        navItems.forEach(link => {
          link.classList.toggle("active", link.getAttribute("href") === `#${entry.target.id}`);
        });
      }
    });
  }, { rootMargin: "-35% 0px -55% 0px" });
  sections.forEach(section => sectionObserver.observe(section));

  // Scroll progress, back-to-top visibility.
  window.addEventListener("scroll", () => {
    const scrollable = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
    progressBar.style.width = `${progress}%`;
    backToTop.classList.toggle("visible", window.scrollY > 500);
  });
  backToTop.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // Small typing effect in the hero title.
  const typingText = document.getElementById("typingText");
  const phrases = ["BCA 1st-Year Student", "Future IT Professional", "Curious Problem Solver"];
  let phraseIndex = 0, letterIndex = phrases[0].length, deleting = true;
  function typePhrase() {
    const current = phrases[phraseIndex];
    if (deleting) {
      letterIndex--;
      typingText.textContent = current.slice(0, Math.max(0, letterIndex));
      if (letterIndex <= 0) {
        deleting = false;
        phraseIndex = (phraseIndex + 1) % phrases.length;
      }
    } else {
      const next = phrases[phraseIndex];
      letterIndex++;
      typingText.textContent = next.slice(0, letterIndex);
      if (letterIndex >= next.length) {
        deleting = true;
        setTimeout(typePhrase, 1500);
        return;
      }
    }
    setTimeout(typePhrase, deleting ? 45 : 75);
  }
  setTimeout(typePhrase, 1800);

  // Certificate preview modal: shows the editable sample details.
  const modal = document.getElementById("certificateModal");
  document.querySelectorAll(".certificate-button").forEach(button => {
    button.addEventListener("click", () => {
      document.getElementById("modalTitle").textContent = button.dataset.title;
      document.getElementById("modalOrg").textContent = `Issuing organization: ${button.dataset.org}`;
      document.getElementById("modalDate").textContent = `Completion date: ${button.dataset.date}`;
      modal.hidden = false;
    });
  });
  modal.querySelectorAll("[data-close-modal]").forEach(item => {
    item.addEventListener("click", () => { modal.hidden = true; });
  });
  document.addEventListener("keydown", event => {
    if (event.key === "Escape") modal.hidden = true;
  });

  // Contact form validation only. No server is connected, so nothing is sent.
  const contactForm = document.getElementById("contactForm");
  const feedback = document.getElementById("formFeedback");
  contactForm.addEventListener("submit", event => {
    event.preventDefault();
    const fields = [...contactForm.querySelectorAll("input, textarea")];
    let valid = true;
    fields.forEach(field => {
      const fieldIsValid = field.checkValidity();
      field.classList.toggle("invalid", !fieldIsValid);
      if (!fieldIsValid) valid = false;
    });
    if (!valid) {
      feedback.textContent = "Please check the highlighted fields and enter valid information.";
      feedback.className = "form-feedback error";
      contactForm.querySelector(":invalid")?.focus();
      return;
    }
    feedback.textContent = "Your form looks good! This demo does not send messages. Connect a backend or form service to receive submissions.";
    feedback.className = "form-feedback success";
    contactForm.reset();
    fields.forEach(field => field.classList.remove("invalid"));
  });

  // Remove the default action from sample placeholder links until real URLs are added.
  document.querySelectorAll(".placeholder-link").forEach(link => {
    link.addEventListener("click", event => {
      if (link.getAttribute("href") === "#") {
        event.preventDefault();
        alert("Replace this sample link with your real GitHub, certificate, or project URL.");
      }
    });
  });

  document.getElementById("currentYear").textContent = new Date().getFullYear();
});
