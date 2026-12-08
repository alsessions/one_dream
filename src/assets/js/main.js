/**
 * One Dream site JavaScript
 * Alpine.js setup
 */

import Alpine from "alpinejs";
import collapse from "@alpinejs/collapse";
import intersect from "@alpinejs/intersect";
import "lite-youtube-embed";
import "@zachleat/table-saw";

// Register Alpine plugins
Alpine.plugin(collapse);
Alpine.plugin(intersect);

// Make Alpine available globally
window.Alpine = Alpine;

/**
 * Accordion component
 */
Alpine.data("accordion", (initialOpen = null) => {
  return {
    openItem: initialOpen,

    toggle(index) {
      this.openItem = this.openItem === index ? null : index;
    },

    isOpen(index) {
      return this.openItem === index;
    },
  };
});

/**
 * Initialize range inputs (for Chrome/Safari progress fill)
 */
function initRangeInputs() {
  // Firefox has native ::-moz-range-progress, skip it
  if (navigator.userAgent.includes("Firefox")) return;

  const updateProgress = (input) => {
    const min = parseFloat(input.min) || 0;
    const max = parseFloat(input.max) || 100;
    const value = parseFloat(input.value);
    const percent = ((value - min) / (max - min)) * 100;
    input.style.background = `linear-gradient(to right, var(--color-primary-600) ${percent}%, var(--color-zinc-200) ${percent}%)`;
  };

  document.querySelectorAll('input[type="range"]').forEach((input) => {
    updateProgress(input);
    input.addEventListener("input", () => updateProgress(input));
  });
}

/**
 * DOM ready handler
 */
document.addEventListener(
  "DOMContentLoaded",
  () => {
    // Add loaded class for CSS transitions
    document.body.classList.add("loaded");

    // Start Alpine
    Alpine.start();

    // Initialize range inputs
    initRangeInputs();
  },
  { once: true }
);
