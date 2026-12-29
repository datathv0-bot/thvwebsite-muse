const PATHS = {
  sparkles: 'M12 3l1.8 4.6L18 9l-4.2 1.4L12 15l-1.8-4.6L6 9l4.2-1.4L12 3zM19 15l.9 2.1L22 18l-2.1.9L19 21l-.9-2.1L16 18l2.1-.9L19 15zM5 15l.9 2.1L8 18l-2.1.9L5 21l-.9-2.1L2 18l2.1-.9L5 15z',
  pin: 'M12 21s-7-5.5-7-11a7 7 0 1 1 14 0c0 5.5-7 11-7 11zm0-8.5A2.5 2.5 0 1 0 12 7.5a2.5 2.5 0 0 0 0 5z',
  globe: 'M12 21a9 9 0 1 1 0-18 9 9 0 0 1 0 18zm-8.5-9h17M12 3c2.5 2.6 3.8 5.7 3.8 9S14.5 18.4 12 21c-2.5-2.6-3.8-5.7-3.8-9S9.5 5.6 12 3z',
  code: 'M8 6l-6 6 6 6M16 6l6 6-6 6',
  phone: 'M7 2h10a1 1 0 0 1 1 1v18a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1V3a1 1 0 0 1 1-1zm5 18h.01',
  palette: 'M12 21a9 9 0 1 1 9-9c0 2-1.5 3-3.5 3H15a2.5 2.5 0 0 0-2 4c.3.8-.3 2-1 2zM7.5 10.5h.01M12 7.5h.01M16.5 10.5h.01',
  chart: 'M4 20V10M10 20V4M16 20v-8M22 20H2',
  cpu: 'M7 7h10v10H7zM10 10h4v4h-4zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3',
  brush: 'M18 3l3 3-9.5 9.5a2.1 2.1 0 0 1-3-3L18 3zM8.5 12.5C6 13 4 15 3 21c6-1 8-3 8.5-5.5',
  shield: 'M12 3l8 3v6c0 4.5-3.4 7.7-8 9-4.6-1.3-8-4.5-8-9V6l8-3zM9 12l2 2 4-4',
  bolt: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  lock: 'M6 11V8a6 6 0 0 1 12 0v3M5 11h14v10H5zM12 15v3',
  layers: 'M12 3l10 5-10 5L2 8l10-5zM2 13l10 5 10-5',
  chat: 'M21 12a8 8 0 0 1-8 8H4l2-3a8 8 0 1 1 15-5z',
  wallet: 'M3 7a2 2 0 0 1 2-2h13v3M3 7v10a2 2 0 0 0 2 2h16v-9H6a3 3 0 0 1-3-3zm14 8h.01',
  handshake: 'M8 12l3 3a2 2 0 0 0 3 0l2-2M3 9l5-4 4 3 4-3 5 4-4 6-3-2-3 3a2 2 0 0 1-3 0l-3-3-2 1z',
  mail: 'M3 5h18v14H3zM3 7l9 6 9-6',
  call: 'M5 4h4l2 5-2.5 1.5a12 12 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  link: 'M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1.7 1.7M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1.7-1.7',
  bank: 'M3 21h18M4 18h16M6 18v-7M10 18v-7M14 18v-7M18 18v-7M12 3l9 5H3l9-5z',
  bag: 'M5 8h14l-1 13H6L5 8zM9 8V6a3 3 0 0 1 6 0v2',
  health: 'M12 21C7 16.5 3 13.3 3 9.3A4.8 4.8 0 0 1 12 6a4.8 4.8 0 0 1 9 3.3c0 4-4 7.2-9 11.7zM12 8v6M9 11h6',
  book: 'M4 19V5a2 2 0 0 1 2-2h14v16H6a2 2 0 0 0-2 2zm0 0a2 2 0 0 0 2 2h14',
  home: 'M3 11l9-8 9 8M5 10v10h14V10M10 20v-6h4v6',
  plane: 'M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z',
  film: 'M4 4h16v16H4zM4 9h16M4 15h16M9 4v16M15 4v16',
  energy: 'M13 2L4 14h6l-1 8 9-12h-6l1-8z',
  signal: 'M5 20v-6M10 20V10M15 20V6M20 20V3',
  landmark: 'M3 21h18M5 18h14M7 18v-8M12 18v-8M17 18v-8M12 3l8 4H4l8-4z',
  flag: 'M5 21V4h11l-2 4 2 4H5',
}

export default function Icon({ name, size = 26, className = '' }) {
  const d = PATHS[name] || PATHS.sparkles
  return (
    <svg className={className} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d={d} />
    </svg>
  )
}
