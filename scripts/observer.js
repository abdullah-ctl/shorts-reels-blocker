/**
 * Shared MutationObserver utility for handling dynamic content
 */

class DistractionBlocker {
  constructor(selectors, options = {}) {
    this.selectors = selectors;
    this.debounceMs = options.debounceMs || 100;
    this.observer = null;
    this.debounceTimer = null;
  }

  /**
   * Initialize the blocker and start observing
   */
  init() {
    this.hideElements();
    this.startObserver();
  }

  /**
   * Hide all elements matching the selectors
   */
  hideElements() {
    this.selectors.forEach(selector => {
      try {
        const elements = document.querySelectorAll(selector);
        elements.forEach(el => {
          if (el && el.style.display !== 'none') {
            el.style.setProperty('display', 'none', 'important');
          }
        });
      } catch (e) {
        console.debug('Distraction Blocker: Invalid selector', selector);
      }
    });
  }

  /**
   * Debounced version of hideElements
   */
  debouncedHide() {
    if (this.debounceTimer) {
      clearTimeout(this.debounceTimer);
    }
    this.debounceTimer = setTimeout(() => {
      this.hideElements();
    }, this.debounceMs);
  }

  /**
   * Start the MutationObserver
   */
  startObserver() {
    if (this.observer) {
      this.observer.disconnect();
    }

    this.observer = new MutationObserver(mutations => {
      let shouldHide = false;

      for (const mutation of mutations) {
        if (mutation.type === 'childList' && mutation.addedNodes.length > 0) {
          shouldHide = true;
          break;
        }
      }

      if (shouldHide) {
        this.debouncedHide();
      }
    });

    this.observer.observe(document.documentElement, {
      childList: true,
      subtree: true
    });
  }

  /**
   * Stop the MutationObserver
   */
  stopObserver() {
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
  }
}

// Export for use in content scripts
if (typeof module !== 'undefined' && module.exports) {
  module.exports = DistractionBlocker;
}
