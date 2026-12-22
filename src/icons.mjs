const paths = {
  ink: '<path d="M3 21c1-5 5-1 7-5m0 0 1-4L20 3l2 2-9 10-3 1ZM3 12c-1-5 8-2 6-7-1-2-4-2-5 0"/>',
  layers: '<path d="m2 7 10-5 10 5-10 5zM2 12l10 5 10-5M2 17l10 5 10-5"/>',
  landscape: '<rect x="2" y="3" width="20" height="18" rx="3"/><circle cx="8" cy="9" r="2"/><path d="m3 19 5-5 3 3 6-7 5 6"/>',
  waveform: '<path d="M2 10v4m4-8v12m4-15v18m4-13v8m4-11v14m4-9v4"/>',
  arrow: '<path d="M7 17 17 7M7 7h10v10"/>',
  search: '<circle cx="10.8" cy="10.8" r="6.8"/><path d="m16 16 4 4"/>',
  notes:
    '<path d="M6 3h10l3 3v15H6zM10 8h5M10 12h5M10 16h3"/><path d="M3 6v15"/>',
  browser:
    '<rect x="3" y="4" width="18" height="16" rx="3"/><path d="M3 9h18M7 6.5h.01M10 6.5h.01m3 6 3 1.5-1.5 3-1-2-2-1z"/>',
  key: '<circle cx="8.5" cy="8.5" r="5"/><path d="m12 12 8 8m-4-4 3-3m-1 5 3-3M7 7h.01"/>',
  bean: '<path d="M13 3c4-1 8 2 8 6 0 7-6 12-12 12-4 0-7-3-6-7 .8-3 4-3 6-5 2-2 1-5 4-6Z"/><path d="M8 16c5-1 9-5 9-9"/>',
  replay: '<path d="M4 10a8 8 0 1 1 1 8M4 4v6h6"/><path d="m10 8 6 4-6 4z"/>',
  type: '<path d="M3 5h13M9.5 5v15M6 20h7M15 13h6M18 10v10M16 20h4"/>',
  gauge:
    '<path d="M4 19a10 10 0 1 1 16 0M12 5v2M5 9l2 1M19 9l-2 1M4 16h2M18 16h2m-8-3 4-4"/><circle cx="12" cy="14" r="2"/>',
  phone:
    '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M10 5h4M11 19h2m-1-11-3 5h3l-1 3 4-5h-3z"/>',
  watch:
    '<rect x="5" y="6" width="14" height="12" rx="4"/><path d="m8 6 1-4h6l1 4m-8 12 1 4h6l1-4m-7-6 2 2 4-4"/>',
  cloud:
    '<path d="M6 18a5 5 0 0 1-.5-10A7 7 0 0 1 19 7a5.5 5.5 0 0 1-.5 11"/><path d="m9 13-3 3 3 3m6-6 3 3-3 3"/>',
  terminal:
    '<rect x="2" y="4" width="20" height="16" rx="3"/><path d="m6 9 3 3-3 3m7 0h4"/>',
  book: '<path d="M12 6C8 3 5 3 2 4v15c3-1 6-1 10 2 4-3 7-3 10-2V4c-3-1-6-1-10 2v15M6 8l3 1M6 12l3 1m6-4 3-1m-3 5 3-1"/>',
  cricket:
    '<path d="m13 3 8 8-9 9-8-8zM9 17l-6 6M17 7l2-2"/><circle cx="5" cy="5" r="3"/>',
  send: '<path d="m21 3-7 18-4-7-7-4zM10 14 21 3"/>',
  music:
    '<path d="M9 17V5l11-2v12M9 8l11-2"/><ellipse cx="6" cy="18" rx="3" ry="3"/><ellipse cx="17" cy="16" rx="3" ry="3"/>',
  pulse: '<path d="M2 12h4l3-8 6 16 3-8h4"/>',
  chart: '<path d="M4 3v17h17M8 15l4-5 4 2 5-7"/>',
  video:
    '<rect x="2" y="5" width="15" height="14" rx="3"/><path d="m17 10 5-3v10l-5-3M6 10h7M6 14h4"/>',
  github:
    '<path d="M9 19c-4.3 1.3-4.3-2.2-6-2.7M15 22v-3.4a3 3 0 0 0-.8-2.3c2.7-.3 5.6-1.3 5.6-6A4.7 4.7 0 0 0 18.5 7a4.3 4.3 0 0 0-.1-3.3s-1-.3-3.4 1.3a11.5 11.5 0 0 0-6 0C6.6 3.4 5.6 3.7 5.6 3.7A4.3 4.3 0 0 0 5.5 7a4.7 4.7 0 0 0-1.3 3.3c0 4.7 2.9 5.7 5.6 6A3 3 0 0 0 9 18.6V22"/>',
  shuffle:
    '<path d="m18 3 3 3-3 3M3 6h3c5 0 7 12 12 12h3m-3-3 3 3-3 3M3 18h3c2.1 0 3.7-2.1 5.1-4.7M14 8.7C15.2 7.1 16.4 6 18 6h3"/>',
  down: '<path d="m6 9 6 6 6-6"/>',
  close: '<path d="m6 6 12 12M6 18 18 6"/>',
};

export function icon(name, className = "") {
  if (!paths[name]) throw new Error(`Unknown icon: ${name}`);
  return `<svg class="icon ${className}" aria-hidden="true" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${paths[name]}</svg>`;
}
