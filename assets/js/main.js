const body = document.body;

function initMobileNav() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const nav = document.querySelector("[data-site-nav]");

  if (!toggle || !nav) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(isOpen));
  });
}

function initTheme() {
  const toggle = document.querySelector("[data-theme-toggle]");
  const storedTheme = localStorage.getItem("jd-theme");

  if (storedTheme === "dark") {
    body.classList.add("dark-theme");
  }

  if (!toggle) {
    return;
  }

  const setLabel = () => {
    toggle.textContent = body.classList.contains("dark-theme") ? "Light Theme" : "Dark Theme";
  };

  setLabel();

  toggle.addEventListener("click", () => {
    body.classList.toggle("dark-theme");
    localStorage.setItem("jd-theme", body.classList.contains("dark-theme") ? "dark" : "light");
    setLabel();
  });
}

function initGreetingClock() {
  const greetingNode = document.querySelector("[data-greeting]");
  const clockNode = document.querySelector("[data-clock]");

  const renderTime = () => {
    const now = new Date();
    const hour = now.getHours();
    let greeting = "Good evening";

    if (hour < 12) {
      greeting = "Good morning";
    } else if (hour < 18) {
      greeting = "Good afternoon";
    }

    if (greetingNode) {
      greetingNode.textContent = `${greeting}, welcome to JD Electronics`;
    }

    if (clockNode) {
      clockNode.textContent = now.toLocaleTimeString();
    }
  };

  renderTime();
  setInterval(renderTime, 1000);
}

function initYear() {
  document.querySelectorAll("[data-year]").forEach((node) => {
    node.textContent = new Date().getFullYear();
  });
}

function initSlider() {
  const slider = document.querySelector("[data-slider]");

  if (!slider) {
    return;
  }

  const slides = [...slider.querySelectorAll("[data-slide]")];
  const dotsContainer = slider.querySelector("[data-slider-dots]");
  const prev = slider.querySelector("[data-slide-prev]");
  const next = slider.querySelector("[data-slide-next]");
  let currentIndex = 0;
  let intervalId;

  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.addEventListener("click", () => {
      showSlide(index);
      restart();
    });
    dotsContainer.appendChild(dot);
    return dot;
  });

  const showSlide = (index) => {
    currentIndex = (index + slides.length) % slides.length;

    slides.forEach((slide, slideIndex) => {
      slide.classList.toggle("active", slideIndex === currentIndex);
    });

    dots.forEach((dot, dotIndex) => {
      dot.classList.toggle("active", dotIndex === currentIndex);
    });
  };

  const restart = () => {
    clearInterval(intervalId);
    intervalId = setInterval(() => showSlide(currentIndex + 1), 4500);
  };

  prev.addEventListener("click", () => {
    showSlide(currentIndex - 1);
    restart();
  });

  next.addEventListener("click", () => {
    showSlide(currentIndex + 1);
    restart();
  });

  showSlide(0);
  restart();
}

function initModal() {
  const modal = document.querySelector("[data-modal]");

  if (!modal) {
    return;
  }

  const media = modal.querySelector("[data-modal-media]");
  const title = modal.querySelector("[data-modal-title]");
  const bodyText = modal.querySelector("[data-modal-body]");
  const closeButton = modal.querySelector("[data-modal-close]");

  const closeModal = () => modal.classList.remove("open");

  document.querySelectorAll("[data-modal-trigger]").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const image = trigger.dataset.image;
      const heading = trigger.dataset.title || "More details";
      const text = trigger.dataset.body || "";

      media.innerHTML = image ? `<img src="${image}" alt="${heading}">` : "";
      title.textContent = heading;
      bodyText.textContent = text;
      modal.classList.add("open");
    });
  });

  closeButton.addEventListener("click", closeModal);
  modal.addEventListener("click", (event) => {
    if (event.target === modal) {
      closeModal();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      closeModal();
    }
  });
}

function initContactForm() {
  const form = document.querySelector("[data-contact-form]");

  if (!form) {
    return;
  }

  const success = document.querySelector("[data-form-success]");
  const validators = {
    name: (value) => value.trim().length >= 3 || "Please enter at least 3 characters.",
    email: (value) => /\S+@\S+\.\S+/.test(value) || "Enter a valid email address.",
    phone: (value) => value.trim().length >= 10 || "Enter a valid phone number.",
    service: (value) => value.trim() !== "" || "Please select a service.",
    message: (value) => value.trim().length >= 15 || "Please describe your request in at least 15 characters."
  };

  const showError = (field, message) => {
    const wrapper = field.closest(".field");
    const helper = wrapper.querySelector(".error-text");
    wrapper.classList.toggle("invalid", Boolean(message));
    helper.textContent = message || "";
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();
    success.textContent = "";
    let hasError = false;

    Object.entries(validators).forEach(([name, validate]) => {
      const field = form.elements[name];
      const result = validate(field.value);
      const message = result === true ? "" : result;

      showError(field, message);

      if (message) {
        hasError = true;
      }
    });

    if (hasError) {
      return;
    }

    form.reset();
    form.querySelectorAll(".field").forEach((field) => field.classList.remove("invalid"));
    form.querySelectorAll(".error-text").forEach((node) => {
      node.textContent = "";
    });
    success.textContent = "Your inquiry has been prepared successfully. A team member will contact you soon.";
  });
}

document.addEventListener("DOMContentLoaded", () => {
  initMobileNav();
  initTheme();
  initGreetingClock();
  initYear();
  initSlider();
  initModal();
  initContactForm();
});
