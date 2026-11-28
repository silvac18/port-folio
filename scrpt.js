document.addEventListener("DOMContentLoaded", () => {
  // Automatically update the footer year.
  document.getElementById("year").textContent = new Date().getFullYear();

  // Close the mobile navigation after selecting a section.
  const navLinks = document.querySelectorAll("#navLinks .nav-link, #navLinks .nav-cta");
  const navCollapse = document.getElementById("navLinks");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (window.innerWidth < 992 && navCollapse.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(navCollapse).hide();
      }
    });
  });

  // Project category filter.
  const filterButtons = document.querySelectorAll(".filter-btn");
  const projectItems = document.querySelectorAll(".project-item");
  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;
      filterButtons.forEach((item) => item.classList.toggle("active", item === button));
      projectItems.forEach((project) => {
        const categories = (project.dataset.category || "").split(" ");
        const shouldShow = filter === "all" || categories.includes(filter);
        project.classList.toggle("is-hidden", !shouldShow);
      });
    });
  });

  // Back-to-top button appears after scrolling.
  const backToTop = document.querySelector(".back-to-top");
  const updateBackToTop = () => backToTop.classList.toggle("show", window.scrollY > 450);
  window.addEventListener("scroll", updateBackToTop, { passive: true });
  updateBackToTop();

  // Contact form validation. A mailto link is prepared; no server is connected.
  const form = document.getElementById("contactForm");
  const status = document.getElementById("formStatus");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    status.textContent = "";

    const name = document.getElementById("contactName");
    const email = document.getElementById("contactEmail");
    const subject = document.getElementById("contactSubject");
    const message = document.getElementById("contactMessage");
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    const fields = [
      { input: name, valid: name.value.trim().length > 0 },
      { input: email, valid: emailPattern.test(email.value.trim()) },
      { input: subject, valid: subject.value.trim().length > 0 },
      { input: message, valid: message.value.trim().length > 0 }
    ];

    let valid = true;
    fields.forEach(({ input, valid: fieldValid }) => {
      input.classList.toggle("is-invalid", !fieldValid);
      input.classList.toggle("is-valid", fieldValid);
      if (!fieldValid) valid = false;
    });

    if (!valid) {
      status.textContent = "Please correct the highlighted fields and try again.";
      status.style.color = "#ff9aa7";
      return;
    }

    const recipient = "your.email@example.com"; // Replace with your real email.
    const mailSubject = encodeURIComponent(subject.value.trim());
    const mailBody = encodeURIComponent(
      `Hello Emmanuel,\n\n${message.value.trim()}\n\nFrom: ${name.value.trim()}\nReply to: ${email.value.trim()}`
    );
    status.textContent = "Your email app should open with the message prepared.";
    status.style.color = "var(--accent-2)";
    window.location.href = `mailto:${recipient}?subject=${mailSubject}&body=${mailBody}`;
  });

  // Clear invalid styles as a visitor edits a field.
  form.querySelectorAll("input, textarea").forEach((field) => {
    field.addEventListener("input", () => {
      field.classList.remove("is-invalid");
      if (field.value.trim()) field.classList.add("is-valid");
      else field.classList.remove("is-valid");
    });
  });
});
