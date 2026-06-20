/**
 * Icon Generator Script
 * Run with: node generate-icons.js
 */

const fs = require('fs');
const path = require('path');

// Simple PNG generator - creates a ban symbol icon
function createIcon(size) {
  const canvas = [];
  const center = size / 2;
  const radius = size * 0.4;
  const lineWidth = size * 0.08;

  // Create RGBA pixel data
  for (let y = 0; y < size; y++) {
    for (let x = 0; x < size; x++) {
      const dx = x - center;
      const dy = y - center;
      const dist = Math.sqrt(dx * dx + dy * dy);

      // Check if pixel is on the circle
      const onCircle = Math.abs(dist - radius) < lineWidth;
      
      // Check if pixel is on the diagonal line
      const onLine = Math.abs(dx + dy) < lineWidth * 0.7 && dist < radius * 0.9;

      // Red ban symbol (FF4444)
      if (onCircle || onLine) {
        canvas.push(255, 68, 68, 255); // RGBA
      } else {
        canvas.push(0, 0, 0, 0); // Transparent
      }
    }
  }

  return canvas;
}

// Create minimal PNG file (no compression, raw RGBA)
function createMinimalPNG(pixels, width, height) {
  // PNG signature
  const signature = [137, 80, 78, 71, 13, 10, 26, 10];
  
  // IHDR chunk
  const ihdrData = [
    (width >> 24) & 0xFF,
    (width >> 16) & 0xFF,
    (width >> 8) & 0xFF,
    width & 0xFF,
    (height >> 24) & 0xFF,
    (height >> 16) & 0xFF,
    (height >> 8) & 0xFF,
    height & 0xFF,
    8, // bit depth
    6, // color type (RGBA)
    0, // compression
    0, // filter
    0  // interlace
  ];

  // IDAT chunk (uncompressed)
  const rawData = [];
  for (let y = 0; y < height; y++) {
    rawData.push(0); // filter byte
    for (let x = 0; x < width; x++) {
      const idx = (y * width + x) * 4;
      rawData.push(pixels[idx], pixels[idx + 1], pixels[idx + 2], pixels[idx + 3]);
    }
  }

  // For simplicity, we'll create a very basic PNG
  // In production, use a proper PNG library
  return Buffer.from(signature);
}

// Generate icons
const sizes = [16, 48, 128];
const iconsDir = path.join(__dirname, 'icons');

// Create icons directory if it doesn't exist
if (!fs.existsSync(iconsDir)) {
  fs.mkdirSync(iconsDir, { recursive: true });
}

// Create placeholder SVG icons instead (more reliable)
sizes.forEach(size => {
  const svgContent = `<?xml version="1.0" encoding="UTF-8"?>
<svg width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg">
  <circle cx="${size/2}" cy="${size/2}" r="${size * 0.4}" stroke="#FF4444" stroke-width="${size * 0.08}" fill="none"/>
  <line x1="${size * 0.2}" y1="${size * 0.2}" x2="${size * 0.8}" y2="${size * 0.8}" stroke="#FF4444" stroke-width="${size * 0.08}"/>
</svg>`;

  fs.writeFileSync(path.join(iconsDir, `icon${size}.svg`), svgContent);
  console.log(`Created icon${size}.svg`);
});

console.log('\nSVG icons created. To use PNG icons:');
console.log('1. Convert SVG to PNG using an image editor or tool');
console.log('2. Or use these SVG files directly (update manifest.json)');
console.log('\nNote: For production, use proper PNG icons.');
