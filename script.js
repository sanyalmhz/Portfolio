/* ==========================================
   Riwaj Neupane - Portfolio JavaScript
   Vanilla JavaScript
   ========================================== */

"use strict";

document.addEventListener("DOMContentLoaded", () => {

  const menuToggle = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector(".nav-links");
  const year = document.querySelector("#current-year");

  // 1. Automatically update the footer year
  if (year) {
    year.textContent = new Date().getFullYear();
  }

  // 2. Mobile navigation menu
  if (menuToggle && navLinks) {

    menuToggle.addEventListener("click", () => {

      const isOpen =
        menuToggle.getAttribute("aria-expanded") === "true";

      menuToggle.setAttribute(
        "aria-expanded",
        String(!isOpen)
      );

      menuToggle.setAttribute(
        "aria-label",
        isOpen ? "Open navigation" : "Close navigation"
      );

      navLinks.classList.toggle("is-open", !isOpen);

    });

    // Close menu when a navigation link is clicked
    navLinks.querySelectorAll("a").forEach((link) => {

      link.addEventListener("click", () => {

        navLinks.classList.remove("is-open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation"
        );

      });

    });

    // Close mobile navigation using Escape key
    document.addEventListener("keydown", (event) => {

      if (
        event.key === "Escape" &&
        navLinks.classList.contains("is-open")
      ) {

        navLinks.classList.remove("is-open");

        menuToggle.setAttribute(
          "aria-expanded",
          "false"
        );

        menuToggle.setAttribute(
          "aria-label",
          "Open navigation"
        );

        menuToggle.focus();

      }

    });

  }

  // 3. Scroll reveal animations
  const revealItems = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {

    const observer = new IntersectionObserver(
      (entries, currentObserver) => {

        entries.forEach((entry) => {

          if (entry.isIntersecting) {

            entry.target.classList.add("is-visible");

            currentObserver.unobserve(entry.target);

          }

        });

      },
      {
        threshold: 0.12
      }
    );

    revealItems.forEach((item) => {
      observer.observe(item);
    });

  } else {

    // Fallback for older browsers
    revealItems.forEach((item) => {
      item.classList.add("is-visible");
    });

  }

}); 