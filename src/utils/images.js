const TINTS = {
  apartments: '#d9dde6',
  houses: '#dfe0d8',
  villas: '#e3dcd6',
  commercial: '#d8dfe0',
  plots: '#d9e1d6',
  electronics: '#dcdce3',
  furniture: '#e4ddd3',
  vehicles: '#d9dbe0',
  appliances: '#dde1e3',
  other: '#e0dfdb',
};

/** Local SVG placeholder (data URI) so a listing image can never appear broken. */
export function placeholderFor(category = 'other', label = '') {
  const bg = TINTS[category] || TINTS.other;
  const text = (label || category).replace(/[<>&"]/g, '');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" preserveAspectRatio="xMidYMid slice">
<rect width="1200" height="900" fill="${bg}"/>
<g fill="#ffffff" fill-opacity=".55"><rect x="430" y="300" width="340" height="260" rx="28"/><circle cx="520" cy="380" r="34"/><path d="M450 540l110-110 80 80 50-50 80 80z"/></g>
<text x="600" y="650" text-anchor="middle" font-family="Arial, sans-serif" font-size="34" font-weight="600" fill="#52525c">${text}</text>
</svg>`;
  return `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svg)}`;
}

/** Read an uploaded image, downscale it, and return a JPEG data URL (small enough for localStorage). */
export function fileToDataUrl(file, maxSize = 900, quality = 0.78) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('Could not read file'));
    reader.onload = () => {
      const img = new Image();
      img.onerror = () => reject(new Error('Not a valid image'));
      img.onload = () => {
        const scale = Math.min(1, maxSize / Math.max(img.width, img.height));
        const canvas = document.createElement('canvas');
        canvas.width = Math.round(img.width * scale);
        canvas.height = Math.round(img.height * scale);
        canvas.getContext('2d').drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL('image/jpeg', quality));
      };
      img.src = reader.result;
    };
    reader.readAsDataURL(file);
  });
}
