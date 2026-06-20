# Distraction Blocker

A secure, open source Chrome extension that blocks YouTube Shorts, YouTube Reels, Facebook Reels, and Facebook sponsored ads to help you stay focused and productive.

![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg)
![Open Source](https://img.shields.io/badge/Open%20Source-✓-green)
![Secure](https://img.shields.io/badge/Secure-✓-blue)
![Privacy](https://img.shields.io/badge/No%20Data%20Collected-✓-red)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-orange)

## Features

- **YouTube Shorts Blocker** - Removes Shorts shelves, buttons, and links from YouTube
- **YouTube Reels Blocker** - Hides all Reels content on YouTube
- **Facebook Reels Blocker** - Removes Reels from Facebook feed and navigation
- **Facebook Ads Blocker** - Hides sponsored posts and right sidebar ads
- **Dynamic Content Handling** - Catches dynamically loaded content using MutationObserver
- **Zero Data Collection** - No tracking, no analytics, no data stored
- **Lightweight** - Minimal memory and CPU usage
- **Privacy First** - No external API calls, no permissions required

## Installation

### From Source (Recommended)

1. **Clone the repository**
   ```bash
   git clone https://github.com/abdullah-ctl/distraction-blocker.git
   ```

2. **Open Chrome Extensions**
   - Navigate to `chrome://extensions/`
   - Enable **Developer mode** (toggle in top right)

3. **Load Extension**
   - Click **Load unpacked**
   - Select the `distraction-blocker` folder

4. **Done!**
   - The extension icon should appear in your toolbar
   - Click it to see the status popup

### Manual Installation

1. Download the source code as a ZIP file
2. Extract the ZIP file
3. Follow steps 2-4 from "From Source" installation

## How It Works

### YouTube Blocking
- Hides Shorts shelves on home feed
- Removes Shorts button from sidebar
- Blocks Shorts in search results
- Hides Reels tabs and content
- Uses CSS injection for immediate hiding
- MutationObserver catches dynamically loaded content

### Facebook Blocking
- Hides sponsored posts in News Feed
- Removes right sidebar sponsored ads
- Blocks Reels in feed and navigation
- Targets elements with "Sponsored" labels
- Handles Facebook's dynamic content loading

## Architecture

```
distraction-blocker/
├── manifest.json          # Manifest V3 configuration
├── icons/                 # Extension icons
├── popup/                 # Status popup UI
├── styles/                # CSS hiding rules
│   ├── youtube.css
│   └── facebook.css
└── scripts/               # Content scripts
    ├── observer.js        # MutationObserver utility
    ├── content-youtube.js # YouTube blocking logic
    └── content-facebook.js # Facebook blocking logic
```

## Permissions

This extension requests **minimal permissions**:

- **Host Permissions Only**: `*://*.youtube.com/*` and `*://*.facebook.com/*`
- **No API Access**: Does not access any external APIs
- **No Data Storage**: Does not store any user data
- **No Background Processing**: Runs only when needed

## Privacy

- **Zero Data Collection**: We do not collect, store, or transmit any data
- **No Analytics**: No tracking of user behavior
- **No External Calls**: All processing happens locally in your browser
- **Open Source**: Full code transparency - verify what we do

## Browser Compatibility

- Google Chrome (latest)
- Microsoft Edge (latest)
- Brave Browser (latest)
- Any Chromium-based browser

## Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Author

**Abdullah Al Mamun**

- GitHub: [@abdullah-ctl](https://github.com/abdullah-ctl)

## Support

If you found this project helpful, please give it a ⭐ star on GitHub!

## Disclaimer

This extension is provided as-is. YouTube and Facebook frequently update their DOM structure, which may require selector updates. Contributions to fix broken selectors are welcome.

---

**Made with ❤️ for a distraction-free browsing experience**
