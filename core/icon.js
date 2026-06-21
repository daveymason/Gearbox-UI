// Fetch and inline the SVG sprite to avoid <use> CORS issues and enable styling
export async function inlineIcons() {
  try {
    const res = await fetch('/core/icons.svg');
    if (!res.ok) return;
    const svg = await res.text();
    const div = document.createElement('div');
    div.style.display = 'none';
    div.innerHTML = svg;
    document.body.insertBefore(div, document.body.firstChild);
  } catch (e) {
    console.warn('Failed to inline icons', e);
  }
}
