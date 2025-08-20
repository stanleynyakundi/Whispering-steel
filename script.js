 // Accordion toggling script
      const accordions = document.querySelectorAll(".accordion-header");
      accordions.forEach((header) => {
        header.addEventListener("click", () => toggleAccordion(header));
        header.addEventListener("keydown", (e) => {
          if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            toggleAccordion(header);
          }
        });
      });
      function toggleAccordion(header) {
        const expanded = header.getAttribute("aria-expanded") === "true";
        // Close all
        accordions.forEach((h) => {
          h.setAttribute("aria-expanded", "false");
          h.querySelector(".accordion-arrow").classList.remove("open");
          document
            .getElementById(h.getAttribute("aria-controls"))
            .classList.remove("open");
        });
        // Open selected if was closed
        if (!expanded) {
          header.setAttribute("aria-expanded", "true");
          header.querySelector(".accordion-arrow").classList.add("open");
          document
            .getElementById(header.getAttribute("aria-controls"))
            .classList.add("open");
        }
      }