/**
 * Facebook Content Script
 * Targets specific sponsored ad structures
 */

(function() {
  'use strict';

  /**
   * Hide element
   */
  function hideElement(element) {
    if (element) {
      element.style.setProperty('display', 'none', 'important');
    }
  }

  /**
   * Hide sponsored ads in main feed
   */
  function hideFeedAds() {
    // Target feed posts that have "Sponsored" as a label
    document.querySelectorAll('div[role="feed"] > div').forEach(post => {
      // Look for h3 or span with "Sponsored" at the start
      const spans = post.querySelectorAll('span');
      for (const span of spans) {
        const text = span.textContent.trim();
        if (text === 'Sponsored' || text.startsWith('Sponsored\u200B')) {
          hideElement(post);
          return;
        }
      }
      
      // Also check for "Paid partnership"
      if (post.textContent.includes('Paid partnership')) {
        hideElement(post);
      }
    });
  }

  /**
   * Hide sponsored ads in right sidebar
   */
  function hideSidebarAds() {
    const sidebar = document.querySelector('[role="complementary"]');
    if (!sidebar) return;

    // Method 1: Find by aria-label containing "sponsored content"
    sidebar.querySelectorAll('[aria-label*="sponsored content"]').forEach(el => {
      let container = el;
      // Walk up to find the ad container
      for (let i = 0; i < 8; i++) {
        container = container.parentElement;
        if (!container) break;
        if (container.getAttribute('role') === 'complementary') break;
        
        // Check if this is a reasonable container size
        const rect = container.getBoundingClientRect();
        if (rect.width > 150 && rect.height > 150 && rect.width < 400) {
          hideElement(container);
          break;
        }
      }
    });

    // Method 2: Find by h3 with "Sponsored" text
    sidebar.querySelectorAll('h3').forEach(h3 => {
      if (h3.textContent.includes('Sponsored')) {
        let container = h3;
        for (let i = 0; i < 8; i++) {
          container = container.parentElement;
          if (!container) break;
          if (container.getAttribute('role') === 'complementary') break;
          
          const rect = container.getBoundingClientRect();
          if (rect.width > 150 && rect.height > 150 && rect.width < 400) {
            hideElement(container);
            break;
          }
        }
      }
    });

    // Method 3: Find by ads.facebook.com link
    sidebar.querySelectorAll('a[href*="ads.facebook.com"]').forEach(link => {
      let container = link;
      for (let i = 0; i < 6; i++) {
        container = container.parentElement;
        if (!container) break;
        if (container.getAttribute('role') === 'complementary') break;
        
        const rect = container.getBoundingClientRect();
        if (rect.width > 150 && rect.height > 150) {
          hideElement(container);
          break;
        }
      }
    });
  }

  /**
   * Hide reels
   */
  function hideReels() {
    const selectors = [
      '[role="navigation"] a[href*="/reels/"]',
      'nav a[href*="/reels/"]',
      '[aria-label="Reels and short videos"]',
      'a[href*="facebook.com/reels/"]',
      'a[href*="/reel/"]'
    ];
    
    selectors.forEach(selector => {
      try {
        document.querySelectorAll(selector).forEach(el => {
          hideElement(el.closest('div[role="article"]') || el);
        });
      } catch (e) {}
    });
  }

  /**
   * Main function
   */
  function hideAll() {
    hideFeedAds();
    hideSidebarAds();
    hideReels();
  }

  // Initial run
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      hideAll();
      startObserver();
    });
  } else {
    hideAll();
    startObserver();
  }

  function startObserver() {
    let timer = null;
    const observer = new MutationObserver(() => {
      if (timer) clearTimeout(timer);
      timer = setTimeout(hideAll, 300);
    });

    observer.observe(document.body, {
      childList: true,
      subtree: true
    });
  }

  // Run on navigation
  window.addEventListener('popstate', () => setTimeout(hideAll, 500));

})();
