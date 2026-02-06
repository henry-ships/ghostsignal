const { createCanvas } = require('canvas');
const fs = require('fs');

const size = 800;
const canvas = createCanvas(size, size);
const ctx = canvas.getContext('2d');

// Deep black background
ctx.fillStyle = '#050508';
ctx.fillRect(0, 0, size, size);

// Subtle dark radial glow
const bgGrad = ctx.createRadialGradient(size/2, size/2, 0, size/2, size/2, 380);
bgGrad.addColorStop(0, 'rgba(0, 40, 60, 0.4)');
bgGrad.addColorStop(0.6, 'rgba(0, 15, 30, 0.2)');
bgGrad.addColorStop(1, 'rgba(0, 0, 0, 0)');
ctx.fillStyle = bgGrad;
ctx.fillRect(0, 0, size, size);

// Very subtle grid
ctx.strokeStyle = 'rgba(0, 120, 180, 0.04)';
ctx.lineWidth = 0.5;
for (let i = 0; i < size; i += 40) {
  ctx.beginPath(); ctx.moveTo(i, 0); ctx.lineTo(i, size); ctx.stroke();
  ctx.beginPath(); ctx.moveTo(0, i); ctx.lineTo(size, i); ctx.stroke();
}

// Signal function - sharp heartbeat/ping style
function signal(t) {
  const center = 0.5;
  const d = (t - center);
  
  // Sharp spike up
  const spike1 = Math.exp(-d * d * 800) * 180;
  // Secondary dip
  const spike2 = -Math.exp(-(d + 0.06) * (d + 0.06) * 600) * 90;
  // Third small bump
  const spike3 = Math.exp(-(d - 0.08) * (d - 0.08) * 500) * 60;
  // Pre-bump
  const spike4 = -Math.exp(-(d + 0.12) * (d + 0.12) * 400) * 40;
  
  return spike1 + spike2 + spike3 + spike4;
}

// Draw outer glow layers
for (let layer = 3; layer >= 0; layer--) {
  const width = [1.5, 3, 8, 20][layer];
  const alpha = [1.0, 0.5, 0.15, 0.05][layer];
  
  ctx.lineWidth = width;
  
  if (layer === 0) {
    // Main line - bright gradient
    const grad = ctx.createLinearGradient(0, 0, size, 0);
    grad.addColorStop(0, `rgba(0, 150, 200, 0)`);
    grad.addColorStop(0.15, `rgba(0, 150, 200, ${alpha * 0.3})`);
    grad.addColorStop(0.35, `rgba(0, 200, 255, ${alpha * 0.8})`);
    grad.addColorStop(0.5, `rgba(180, 255, 240, ${alpha})`);
    grad.addColorStop(0.65, `rgba(0, 200, 255, ${alpha * 0.8})`);
    grad.addColorStop(0.85, `rgba(0, 150, 200, ${alpha * 0.3})`);
    grad.addColorStop(1, `rgba(0, 150, 200, 0)`);
    ctx.strokeStyle = grad;
  } else {
    ctx.strokeStyle = `rgba(0, 180, 255, ${alpha})`;
  }
  
  ctx.beginPath();
  for (let x = 0; x < size; x++) {
    const t = x / size;
    const y = size/2 - signal(t);
    if (x === 0) ctx.moveTo(x, y);
    else ctx.lineTo(x, y);
  }
  ctx.stroke();
}

// Bright center ping
const pingGrad = ctx.createRadialGradient(size/2, size/2 - 180, 0, size/2, size/2 - 180, 40);
pingGrad.addColorStop(0, 'rgba(255, 255, 255, 0.95)');
pingGrad.addColorStop(0.15, 'rgba(180, 255, 255, 0.7)');
pingGrad.addColorStop(0.4, 'rgba(0, 200, 255, 0.3)');
pingGrad.addColorStop(1, 'rgba(0, 150, 220, 0)');
ctx.fillStyle = pingGrad;
ctx.beginPath();
ctx.arc(size/2, size/2 - 180, 40, 0, Math.PI * 2);
ctx.fill();

// Horizontal baseline with subtle glow
ctx.strokeStyle = 'rgba(0, 120, 180, 0.15)';
ctx.lineWidth = 0.5;
ctx.beginPath();
ctx.moveTo(0, size/2);
ctx.lineTo(size, size/2);
ctx.stroke();

// Scan lines for CRT texture
for (let y = 0; y < size; y += 2) {
  ctx.fillStyle = `rgba(0, 0, 0, ${0.08 + Math.sin(y * 0.1) * 0.02})`;
  ctx.fillRect(0, y, size, 1);
}

// Subtle noise texture
for (let i = 0; i < 2000; i++) {
  const x = Math.random() * size;
  const y = Math.random() * size;
  const a = Math.random() * 0.06;
  ctx.fillStyle = `rgba(0, 200, 255, ${a})`;
  ctx.fillRect(x, y, 1, 1);
}

// Save
const buffer = canvas.toBuffer('image/png');
fs.writeFileSync('avatar-v2.png', buffer);
console.log('Avatar v2 generated: avatar-v2.png (' + buffer.length + ' bytes)');
