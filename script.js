document.addEventListener("DOMContentLoaded", () => {
    const accordions = document.querySelectorAll(".accordion-header");

    accordions.forEach(acc => {
        acc.addEventListener("click", function() {
            // Toggle active class on button
            this.classList.toggle("active");

            // Update aria-expanded
            const isExpanded = this.getAttribute("aria-expanded") === "true";
            this.setAttribute("aria-expanded", !isExpanded);

            // Toggle max-height on content div
            const panel = this.nextElementSibling;
            if (panel.style.maxHeight) {
                // If max-height is set, it means it is open, so close it
                panel.style.maxHeight = null;
            } else {
                // Otherwise open it
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });

    // Optional: Recalculate max height on window resize to avoid cutting off text
    window.addEventListener("resize", () => {
        accordions.forEach(acc => {
            if (acc.classList.contains("active")) {
                const panel = acc.nextElementSibling;
                panel.style.maxHeight = panel.scrollHeight + "px";
            }
        });
    });
});
