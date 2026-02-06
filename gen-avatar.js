const { createCanvas } = require('canvas');
const fs = require('fs');

const size = 800;
const canvas = createCanvas(size, size);
const ctx = canvas.getContext('2d');

// Background - deep dark
ctx.fillStyle = '#0a0a0f';
ctx.fillRect(0, 0, size, size);

// Subtle radial gradient background
const bgGrad = ctx.createRadialGradient(size/2, size/2, 50, size/2, size/2, 400);
bgGrad.addColorStop(0, 'rgba(20, 60, 80, 0.3)');
bgGrad.addColorStop(0.5, 'rgba(10, 20, 40, 0.2)');
bgGrad.addColorStop(1, 'rgba(5, 5, 15, 0)');
ctx.fillStyle = bgGrad;
ctx.fillRect(0, 0, size, size);

// Draw concentric radar rings
ctx.strokeStyle = 'rgba(0, 180, 220, 0.08)';
ctx.lineWidth = 1;
for (let r = 60; r < 400; r += 50) {
  ctx.beginPath();
  ctx.arc(size/2, size/2, r, 0, Math.PI * 2);
  ctx.stroke();
}

// Draw signal wave across the middle - like an oscilloscope
ctx.lineWidth = 2.5;
const gradient = ctx.createLinearGradient(0, 0, size, 0);
gradient.addColorStop(0, 'rgba(0, 180, 220, 0)');
gradient.addColorStop(0.2, 'rgba(0, 180, 220, 0.6)');
gradient.addColorStop(0.4, 'rgba(0, 220, 255, 1)');
gradient.addColorStop(0.5, 'rgba(120, 255, 220, 1)');
gradient.addColorStop(0.6, 'rgba(0, 220, 255, 1)');
gradient.addColorStop(0.8, 'rgba(0, 180, 220, 0.6)');
gradient.addColorStop(1, 'rgba(0, 180, 220, 0)');
ctx.strokeStyle = gradient;

ctx.beginPath();
for (let x = 0; x < size; x++) {
  const t = x / size;
  // Main signal - sharp spike in center, flat elsewhere
  const centerDist = Math.abs(t - 0.5) * 2;
  const envelope = Math.exp(-centerDist * centerDist * 8);
  const freq = 25;
  const y = size/2 + Math.sin(t * freq) * envelope * 120;
  if (x === 0) ctx.moveTo(x, y);
  else ctx.lineTo(x, y);
}
ctx.stroke();

// Glow effect - draw the same wave but blurred
ctx.lineWidth = 8;
ctx.strokeStyle = 'rgba(0, 200, 255, 0.15)';
ctx.beginPath();
for (let x = 0; x < size; x++) {
  const t = x / size;
  const centerDist = Math.abs(t - 0.5) * 2;
  const envelope = Math.exp(-centerDist * centerDist * 8);
  const freq = 25;
  const y = size/2 + Math.sin(t * freq) * envelope * 120;
  if (x === 0) ctx.moveTo(x, y);
  else ctx.lineTo(x, y);
}
ctx.stroke();

// Add a bright center dot - the "ghost" ping
const pingGrad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, 30);
pingGrad.addColorStop(0, 'rgba(200, 255, 255, 0.9)');
pingGrad.addColorStop(0.3, 'rgba(0, 220, 255, 0.6)');
pingGrad.addColorStop(1, 'rgba(0, 180, 220, 0)');
ctx.fillStyle = pingGrad;
ctx.beginPath();
ctx.arc(size/2, size/2, 30, 0, Math.PI * 2);
ctx.fill();

// Scan lines for texture
ctx.strokeStyle = 'rgba(0, 0, 0, 0.15)';
ctx.lineWidth = 1;
for (let y = 0; y < size; y += 3) {
  ctx.beginPath();
  ctx.moveTo(0, y);
  ctx.lineTo(size, y);
  ctx.stroke();
}

// Add some scattered data points
ctx.fillStyle = 'rgba(0, 200, 255, 0.3)';
const seed = 42;
for (let i = 0; i < 50; i++) {
  const px = ((seed * (i + 1) * 7919) % size);
  const py = ((seed * (i + 1) * 6271) % size);
  const ps = ((seed * (i + 1) * 3571) % 3) + 1;
  ctx.beginPath();
  ctx.arc(px, py, ps, 0, Math.PI * 2);
  ctx.fill();
}

// Save
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('avatar.png', buffer);
console.log('Avatar generated: avatar.png (' + buffer.length + ' bytes)');
