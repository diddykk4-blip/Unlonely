const fs = require('fs');
const path = require('path');
const { execSync } = require('child_process');

// Generate an uncompressed SVG with navy background, orange accent, and brand text
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
  <rect width="1200" height="630" fill="#0A0F2C"/>
  <rect y="618" width="1200" height="12" fill="#FF6B4A"/>
  <circle cx="160" cy="190" r="50" fill="#FF6B4A" opacity="0.15"/>
  <text x="160" y="210" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="64" font-weight="bold" fill="#FFFFFF">Unlonely</text>
  <text x="160" y="320" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="38" font-weight="bold" fill="#FF6B4A">Alone no more.</text>
  <text x="160" y="400" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="26" fill="#E2E8F0">
    <tspan x="160" dy="0">Friendly, vetted non-medical companionship for older adults, post-surgery recovery,</tspan>
    <tspan x="160" dy="40">and adults living with disabilities across the UK.</tspan>
  </text>
  <rect x="160" y="490" width="220" height="48" rx="8" fill="#FF6B4A"/>
  <text x="270" y="522" text-anchor="middle" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="20" font-weight="bold" fill="#FFFFFF">Find a Companion</text>
  <text x="1040" y="522" text-anchor="end" font-family="-apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif" font-size="22" font-weight="bold" fill="#FF6B4A">https://unlonely.uk</text>
</svg>`;

const svgPath = path.join(__dirname, '..', 'public', 'og-default.svg');
fs.writeFileSync(svgPath, svg, 'utf8');

// Copy recovery-hero.jpg or hero-bg.jpg as a valid baseline JPEG for og-default.jpg
const heroJpg = path.join(__dirname, '..', 'public', 'recovery-hero.jpg');
const ogJpg = path.join(__dirname, '..', 'public', 'og-default.jpg');
fs.copyFileSync(heroJpg, ogJpg);
console.log('og-default.jpg and og-default.svg generated');
