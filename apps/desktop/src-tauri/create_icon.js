const fs = require('fs');
const { createCanvas } = require('canvas');

function createIcon(size, filename) {
  const canvas = createCanvas(size, size);
  const ctx = canvas.getContext('2d');

  // Fill with blue background
  ctx.fillStyle = 'rgba(79, 70, 229, 1)';
  ctx.fillRect(0, 0, size, size);

  // Add some padding and draw a simple token icon
  const padding = size * 0.2;
  const innerSize = size - (padding * 2);
  
  // Draw a circle (token shape)
  ctx.fillStyle = 'rgba(255, 255, 255, 0.9)';
  ctx.beginPath();
  ctx.arc(size/2, size/2, innerSize/2, 0, 2 * Math.PI);
  ctx.fill();

  // Add text
  ctx.fillStyle = 'rgba(79, 70, 229, 1)';
  ctx.font = `bold ${size/3}px Arial`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText('T', size/2, size/2);

  // Write to file
  const buffer = canvas.toBuffer('image/png');
  fs.writeFileSync(filename, buffer);
}

// Create different sizes
createIcon(32, '32x32.png');
createIcon(128, '128x128.png');
createIcon(512, 'icon.png');

console.log('Icons created successfully');