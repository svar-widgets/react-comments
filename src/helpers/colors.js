export function getContrastingColor(color) {
  if (color.startsWith('hsl')) {
    const n = toHSLArray(color);
    return n[2] > 55 ? 'dark' : 'light';
  }

  if (color.startsWith('#') || color.startsWith('rgb')) {
    const { r, g, b } = toRgb(color);
    const brightness = Math.round((r * 299 + g * 587 + b * 114) / 1000);
    return brightness > 180 ? 'dark' : 'light';
  }

  // consider it's an html color, most of them are vivid, so
  return 'light';
}

export function toHSLArray(hslStr) {
  return (hslStr.match(/\d+/g) || []).map(Number);
}

export function toRgb(color) {
  if (color.startsWith('rgb')) {
    // "rgb(r,g,b)" or "rgb(r g b)"
    const [r, g, b] = color.match(/\d+/g).map(Number);
    return { r, g, b };
  }

  let hex = color.slice(1);
  // 3 digits
  if (hex.length === 3) hex = hex.replace(/./g, (c) => c + c);
  if (hex.length !== 6) return { r: 0, g: 0, b: 0 };

  return {
    r: parseInt(hex.slice(0, 2), 16),
    g: parseInt(hex.slice(2, 4), 16),
    b: parseInt(hex.slice(4, 6), 16),
  };
}
