/**
 * YouTube Shorts & Reels Content Script
 */

(function() {
  'use strict';

  // Selectors for YouTube Shorts and Reels elements to hide
  const YOUTUBE_SELECTORS = [
    // ========== SHORTS SELECTORS ==========
    // Sidebar Shorts button
    'ytd-guide-entry-renderer:has(a[title="Shorts"])',
    'ytd-guide-entry-renderer:has(a[href="/shorts"])',
    
    // Shorts shelves on Home feed
    'ytd-reel-shelf-renderer',
    
    // Shorts in search results
    'ytd-reel-shelf-renderer.style-scope.ytd-item-section-renderer',
    
    // Shorts shelf container
    'ytd-rich-section-renderer:has(ytd-reel-shelf-renderer)',
    
    // Shorts chip in feed filter
    'ytd-feed-filter-chip-bar-renderer:has(yt-chip-cloud-chip-renderer:has(a[href="/shorts"]))',
    
    // Shorts video player
    'ytd-player:has(video[src*="shorts"])',
    
    // Generic Shorts items
    'ytd-rich-item-renderer:has(a[href*="/shorts/"])',
    
    // Channel page Shorts tab
    'yt-tab-shape:has(a[href*="/shorts"])',
    
    // Additional selectors for Shorts sections
    'ytd-section-list-renderer:has(ytd-reel-shelf-renderer)',
    
    // Hide any element with "Shorts" in the URL
    'a[href*="/shorts/"]',
    
    // ========== REELS SELECTORS ==========
    // Sidebar Reels button
    'ytd-guide-entry-renderer:has(a[href*="/reels"])',
    'ytd-guide-entry-renderer:has(a[title="Reels"])',
    'ytd-guide-entry-renderer:has(a[title="reels"])',
    
    // Individual Reel items
    'ytd-reel-item-renderer',
    
    // Reel player overlay
    'ytd-reel-player-overlay-renderer',
    
    // Reel shelves
    'ytd-reel-shelf-renderer.style-scope',
    
    // Containers with Reel content
    'ytd-rich-section-renderer:has(ytd-reel-item-renderer)',
    
    // Reels in search results
    'ytd-item-section-renderer:has(ytd-reel-shelf-renderer)',
    
    // Reel links
    'a[href*="/reels/"]',
    
    // Reel video elements
    'video[src*="reel"]',
    
    // Reel grid items
    'ytd-rich-grid-media-renderer:has(a[href*="/reels/"])',
    
    // Reels section containers
    'ytd-section-list-renderer:has(ytd-reel-item-renderer)',
    
    // Reels tab in channel pages
    'yt-tab-shape:has(a[href*="/reels"])',
    
    // Reels in sidebar menu
    'ytd-guide-entry-renderer:has(#endpoint[href*="/reels"])'
  ];

  // Initialize the blocker
  const blocker = new DistractionBlocker(YOUTUBE_SELECTORS, {
    debounceMs: 150
  });

  // Run when DOM is ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => blocker.init());
  } else {
    blocker.init();
  }

  // Also run on YouTube's SPA navigation events
  window.addEventListener('yt-navigate-finish', () => {
    blocker.hideElements();
  });

  window.addEventListener('popstate', () => {
    blocker.hideElements();
  });

})();
