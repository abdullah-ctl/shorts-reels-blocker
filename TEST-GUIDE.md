# Distraction Blocker - Test Guide

## Installation Instructions

### Step 1: Load Extension in Chrome

1. Open Google Chrome browser
2. Navigate to `chrome://extensions/`
3. Enable **Developer mode** (toggle in top right corner)
4. Click **Load unpacked**
5. Select the `distraction-blocker` folder
6. The extension should now appear in your extensions list

### Step 2: Verify Installation

1. Check that the extension icon appears in the Chrome toolbar
2. Click the icon to see the popup showing "Active" status
3. Verify no error messages in the extension details

---

## YouTube Testing

### Test Case 1: Home Feed Shorts Removal
1. Navigate to `youtube.com`
2. Scroll through the home feed
3. **Expected:** No "Shorts" shelves or rows should appear
4. **Expected:** The Shorts button in the left sidebar should be hidden

### Test Case 2: Search Results
1. Search for any term on YouTube
2. **Expected:** No Shorts sections should appear in search results

### Test Case 3: Channel Pages
1. Navigate to any YouTube channel
2. **Expected:** The "Shorts" tab should be hidden from the channel navigation

### Test Case 4: Dynamic Content
1. Scroll down on YouTube home page
2. Wait for new content to load
3. **Expected:** Any dynamically loaded Shorts content should be hidden

### Test Case 5: Navigation
1. Click on different sections (Home, Trending, Subscriptions)
2. Navigate back to home
3. **Expected:** Shorts remain hidden after navigation

---

## Facebook Testing

### Test Case 1: News Feed Reels Removal
1. Navigate to `facebook.com`
2. Scroll through your News Feed
3. **Expected:** No "Reels and short videos" trays should appear

### Test Case 2: Navigation Menu
1. Check the left sidebar navigation
2. **Expected:** "Reels" menu item should be hidden

### Test Case 3: Top Navigation
1. Check the top navigation bar
2. **Expected:** No Reels shortcuts should be visible

### Test Case 4: Dynamic Content
1. Scroll down on Facebook
2. Wait for new content to load
3. **Expected:** Any dynamically loaded Reels content should be hidden

### Test Case 5: Facebook Watch
1. Navigate to Facebook Watch
2. **Expected:** No Reels sections should appear

### Test Case 6: Sponsored Ads Removal
1. Scroll through Facebook News Feed
2. **Expected:** No posts labeled "Sponsored" should appear
3. **Expected:** No sponsored video posts should appear
4. **Expected:** No sponsored image posts should appear
5. **Expected:** No carousel ads should appear

### Test Case 7: Sponsored Content in Different Formats
1. Look for sponsored content with different formats:
   - Single image ads
   - Video ads
   - Carousel ads
   - Collection ads
2. **Expected:** All sponsored formats should be hidden

### Test Case 8: Paid Partnership Posts
1. Scroll through Facebook News Feed
2. Look for posts with "Paid partnership" label
3. **Expected:** These posts should be hidden

---

## Performance Testing

### Test Case 1: Page Load Time
1. Open Chrome DevTools (F12)
2. Go to Network tab
3. Navigate to YouTube/Facebook
4. **Expected:** No significant increase in page load time

### Test Case 2: Scrolling Performance
1. Open Chrome DevTools
2. Go to Performance tab
3. Record while scrolling on YouTube/Facebook
4. **Expected:** Smooth scrolling without frame drops

### Test Case 3: Memory Usage
1. Open Chrome Task Manager (Shift+Esc)
2. Navigate to YouTube/Facebook
3. **Expected:** Extension memory usage stays under 10MB

---

## Debugging

### Check Console for Errors
1. Open Chrome DevTools (F12)
2. Go to Console tab
3. Navigate to YouTube/Facebook
4. Look for any error messages from the extension

### Verify Content Scripts are Running
1. Open Chrome DevTools
2. Go to Sources tab
3. Check that content scripts are loaded:
   - `scripts/observer.js`
   - `scripts/content-youtube.js` (on YouTube)
   - `scripts/content-facebook.js` (on Facebook)

### Check CSS Injection
1. Open Chrome DevTools
2. Go to Elements tab
3. Inspect the page
4. Verify that hidden elements have `display: none !important` applied

---

## Troubleshooting

### Issue: Extension not loading
- Verify all files are in the correct folder structure
- Check that manifest.json is valid JSON
- Reload the extension from chrome://extensions/

### Issue: Shorts/Reels/Sponsored Ads still appearing
1. Check if the CSS selectors are correct for current YouTube/Facebook version
2. Verify content scripts are running in DevTools
3. Try refreshing the page (Ctrl+F5)
4. For sponsored ads, check if Facebook changed the "Sponsored" label format

### Issue: Page layout broken
1. Check if CSS selectors are too broad
2. Verify no essential elements are being hidden
3. Adjust selectors in styles/youtube.css or styles/facebook.css

---

## Updating Selectors

YouTube and Facebook frequently update their DOM structure. If the extension stops working:

1. Open DevTools on the affected site
2. Inspect the Shorts/Reels/Sponsored elements
3. Identify new CSS selectors
4. Update the appropriate CSS file:
   - `styles/youtube.css` for YouTube
   - `styles/facebook.css` for Facebook
5. Also update the JavaScript selectors in:
   - `scripts/content-youtube.js`
   - `scripts/content-facebook.js`
6. For sponsored ads, look for:
   - "Sponsored" text label
   - Ads with links to `ads.facebook.com`
   - Elements with `data-testid` containing "sponsored"

---

## Final Verification Checklist

- [ ] Extension loads without errors
- [ ] Popup shows "Active" status
- [ ] YouTube Shorts are hidden on home feed
- [ ] YouTube Shorts are hidden in search results
- [ ] YouTube Shorts tab is hidden on channels
- [ ] YouTube Reels are hidden on home feed
- [ ] YouTube Reels are hidden in search results
- [ ] Facebook Reels are hidden in News Feed
- [ ] Facebook Reels navigation is hidden
- [ ] Facebook Sponsored ads are hidden (image, video, carousel)
- [ ] Facebook Paid Partnership posts are hidden
- [ ] Dynamic content loading doesn't expose blocked content
- [ ] Page performance is not degraded
- [ ] Memory usage is minimal

---

## Browser Compatibility

This extension should work on:
- Google Chrome (latest)
- Microsoft Edge (latest)
- Brave Browser (latest)
- Any Chromium-based browser

Test on at least one Chromium-based browser to verify compatibility.
