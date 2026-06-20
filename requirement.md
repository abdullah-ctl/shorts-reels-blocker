
## Software Requirements Specification (SRS)

## Project Name: Distraction Blocker Chrome Extension## 1. Project Overview
The Distraction Blocker is a Google Chrome extension built using Manifest V3. Its primary goal is to enhance user productivity by automatically identifying and removing short-form video content (YouTube Shorts and Facebook Reels) from the user's browser interface in real time.
## 2. Functional Requirements## 2.1 Core Blocking Engine

* FR-1.1: Automated Detection: The system must actively scan the Document Object Model (DOM) of open tabs to locate elements associated with short-form video content.
* FR-1.2: YouTube Shorts Removal: The extension must hide the following elements on youtube.com:
* The "Shorts" navigation button in the left-hand sidebar layout.
   * The horizontal "Shorts" shelves/rows appearing on the Home feed.
   * The "Shorts" sections appearing inside search result listings.
* FR-1.3: Facebook Reels Removal: The extension must hide the following elements on facebook.com:
* The "Reels" navigation items in the left sidebar and top navbar.
   * The horizontal "Reels and short videos" trays inserted into the main News Feed.
* FR-1.4: Dynamic Content Handling: The system must use a continuous background observer (MutationObserver) to catch and hide blocked elements that load dynamically as the user scrolls down the page.
* FR-1.5: Permanent Hiding: Content elimination must be enforced via CSS (display: none !important) to guarantee elements do not flicker or take up layout space on the page.

## 2.2 User Interface (UI)

* FR-2.1: Visual Status Indicator: The extension toolbar icon must provide a popup UI when clicked, explicitly confirming to the user that the blocker status is active.

------------------------------
## 3. Non-Functional Requirements## 3.1 Performance & Efficiency

* NFR-1.1: Zero Lag Insertion: The scripts must execute immediately upon document initialization (run_at: document_start) to strip elements before the user has a chance to click them.
* NFR-1.2: Minimal Memory Footprint:** The dynamic page scanner must be highly optimized to ensure it does not cause CPU spikes or slow down page scrolling speed.

## 3.2 Security & Privacy

* NFR-2.1: Principle of Least Privilege: The extension must request zero external API permissions or broad data access tokens in the manifest.json. It will only request permission to run scripts on the targeted URLs.
* NFR-2.2: Local Data Storage: No user browser history, website data, or analytics may be tracked, stored, or transmitted to external servers.

## 3.3 Compatibility & Standards

* NFR-3.1: Architecture Standard: The extension must fully comply with the Google Chrome Manifest V3 specification.
* NFR-3.2: Platform Compatibility: The codebase must run natively on Google Chrome and Chromium-based web browsers (e.g., Brave, Microsoft Edge).

------------------------------
## 4. Target Environment

* Platform: Google Chrome Browser (Desktop)
* Languages: JavaScript (ES6+), HTML5, CSS3
* Configuration Format: JSON (Manifest V3)


NB: user can't on/off toggle the blocking behavior
