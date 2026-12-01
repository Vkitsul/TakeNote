// Inline SVG icons (24x24, currentColor stroke).

const P = {
  back: '<path d="M15 18l-6-6 6-6"/>',
  forward: '<path d="M9 18l6-6-6-6"/>',
  moon: '<path d="M20 14.5A8 8 0 119.5 4a6.5 6.5 0 0010.5 10.5z"/>',
  sun: '<rect x="8.5" y="8.5" width="7" height="7"/><path d="M12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2"/>',
  collapse: '<path d="M4 14h6v6M20 10h-6V4M10 14l-6 6M14 10l6-6"/>',
  pen: '<path d="M4 20l1-4.5L15.5 5 19 8.5 8.5 19z"/><path d="M13.5 7l3.5 3.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  close: '<path d="M6 6l12 12M18 6L6 18"/>',
  check: '<path d="M5 12.5l4.5 4.5L19 7.5"/>',
  more: '<rect x="11" y="4" width="2.2" height="2.2" fill="currentColor" stroke="none"/><rect x="11" y="10.9" width="2.2" height="2.2" fill="currentColor" stroke="none"/><rect x="11" y="17.8" width="2.2" height="2.2" fill="currentColor" stroke="none"/>',
  undo: '<path d="M9 14L4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 010 11H11"/>',
  redo: '<path d="M15 14l5-5-5-5"/><path d="M20 9H9.5a5.5 5.5 0 000 11H13"/>',
  trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>',
  copy: '<rect x="9" y="9" width="11" height="11"/><path d="M5 15V4h11"/>',
  cut: '<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.6 8.6L20 18M8.6 15.4L20 6"/>',
  duplicate: '<rect x="8" y="8" width="12" height="12"/><path d="M14 11v6M11 14h6"/><path d="M4 16V4h12"/>',
  palette: '<path d="M12 3a9 9 0 100 18c1 0 1.6-.8 1.6-1.6 0-.5-.2-.8-.4-1.1-.3-.3-.4-.7-.4-1.1 0-.9.7-1.6 1.6-1.6H16a5 5 0 005-5c0-4.4-4-7.6-9-7.6z"/><circle cx="7.5" cy="11" r="1.2" fill="currentColor"/><circle cx="11" cy="7" r="1.2" fill="currentColor"/><circle cx="15.5" cy="8" r="1.2" fill="currentColor"/>',
  share: '<path d="M12 3v12M7 8l5-5 5 5"/><path d="M5 13v8h14v-8"/>',
  download: '<path d="M12 4v11M7 10l5 5 5-5M5 20h14"/>',
  folder: '<path d="M3 5h6l2 2h10v12H3z"/>',
  pages: '<rect x="4" y="3" width="7" height="8"/><rect x="13" y="3" width="7" height="8"/><rect x="4" y="13" width="7" height="8"/><rect x="13" y="13" width="7" height="8"/>',
  tray: '<rect x="3" y="5" width="14" height="12"/><path d="M7 21h14V9"/><path d="M3 14l4-4 4 4 2-2 4 4"/>',
  image: '<rect x="3" y="4" width="18" height="16"/><rect x="7.5" y="8.5" width="3" height="3"/><path d="M21 16l-5-5-9 9"/>',
  file: '<path d="M14 3H5v18h14V8z"/><path d="M14 3v5h5"/>',
  settings: '<path d="M4 6h10M18 6h2M4 12h3M11 12h9M4 18h11M19 18h1"/><rect x="14" y="4" width="4" height="4"/><rect x="7" y="10" width="4" height="4"/><rect x="15" y="16" width="4" height="4"/>',
  up: '<path d="M12 19V5M6 11l6-6 6 6"/>',
  down: '<path d="M12 5v14M6 13l6 6 6-6"/>',
  lasso: '<ellipse cx="12" cy="10" ry="6" stroke-dasharray="3 2.4"/><path d="M8.2 15.4c-.9 1.4-.4 2.9.9 3.6.9.5 1.2 1.4.8 2.4"/>',
  snip: '<path d="M4 8V4h4M16 4h4v4M20 16v4h-4M8 20H4v-4"/><path d="M8 15.5l2.6-3.2 2.1 2.1 1.5-1.6 1.8 2.7"/><rect x="8.5" y="8" width="2" height="2"/>',
  rect: '<rect x="4" y="5" width="16" height="14" stroke-dasharray="3 2.5"/>',
  freeform: '<path stroke-dasharray="3 2.5" d="M6 7c3-4 10-3 12 1s1 9-4 10-9 0-10-4 0-5 2-7z"/>',
  eraser: '<path d="M14.5 4L20 9.5 11 18.5H7.5L4 15z"/><path d="M9 9.5l5.5 5.5M11 18.5h9"/>',
  eraseStroke: '<path d="M3 15c3-6 5-6 6-3s3 3 5-1"/><path d="M16 14l5 5M21 14l-5 5"/>',
  eraseArea: '<rect x="5" y="5" width="14" height="14" stroke-dasharray="3 2.5"/><rect x="11" y="11" width="2" height="2" fill="currentColor"/>',
  fit: '<path d="M4 9V5h4M20 9V5h-4M4 15v4h4M20 15v4h-4"/>',
  book: '<path d="M5 4h14v16H5z"/><path d="M9 4v16"/>',
  move: '<path d="M12 3v18M3 12h18M12 3l-3 3M12 3l3 3M12 21l-3-3M12 21l3-3M3 12l3-3M3 12l3 3M21 12l-3-3M21 12l-3 3"/>',
  backup: '<path d="M4 7c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3z"/><path d="M4 7v10c0 1.7 3.6 3 8 3s8-1.3 8-3V7"/><path d="M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
  shapes: '<circle cx="8" cy="8" r="4.5"/><rect x="11" y="11" width="9" height="9"/>',
  plain: '<path d="M4 20l1-4.5L15.5 5 19 8.5 8.5 19z"/><path d="M13.5 7l3.5 3.5"/>',
  // Pens (drawn vertical, then rotated)
  fountain: '<g transform="rotate(40 12 12)"><path d="M10 2h4v8.5l2 3.5-4 8-4-8 2-3.5z"/><path d="M12 15.5v3.5"/></g>',
  ballpoint: '<g transform="rotate(40 12 12)"><path d="M10 2h4v13l-2 5.5-2-5.5z"/><path d="M10 14.5h4"/></g>',
  brush: '<g transform="rotate(40 12 12)"><path d="M10.5 2h3v9.5h-3z"/><path d="M9.8 11.5h4.4c0 4.2-1 7.3-2.2 10.5-1.2-3.2-2.2-6.3-2.2-10.5z"/></g>',
  pencil: '<g transform="rotate(40 12 12)"><path d="M10 2h4v14l-2 5.5-2-5.5z"/><path d="M10 15.8h4M11.3 19.2h1.4"/></g>',
  highlighter: '<g transform="rotate(40 12 12)"><path d="M9 2h6v10.5l-1.5 2v3.5L10.5 21v-6.5L9 12.5z"/><path d="M9 10h6"/></g>',
}

// Compact "pro tool" icons: sizes are scaled down, thin strokes with square ends and sharp joins.
export function icon(name, size = 22) {
  const px = Math.round(size * 0.78)
  const span = document.createElement('span')
  span.className = 'ic'
  span.innerHTML = `<svg width="${px}" height="${px}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter" aria-hidden="true">${P[name] || ''}</svg>`
  return span
}
