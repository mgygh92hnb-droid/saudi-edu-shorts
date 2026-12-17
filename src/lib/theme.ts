// Design tokens. PROVISIONAL until STYLE_BIBLE.md §Visual is filled from the reference analysis;
// when the bible changes, change the values here (one place) and nowhere else.
export const VIDEO = { width: 1080, height: 1920, fps: 30 } as const;

export const COLORS = {
  bg: "#0E1A2B",          // deep blueprint navy
  bgLift: "#16273F",
  grid: "#2A4466",
  ink: "#0B0A0C",         // outlines
  paper: "#F4EFE6",
  primary: "#2F8FFF",     // engineering blue
  accent: "#FFB23F",      // highlight / "the important thing"
  danger: "#FF5A4E",
  success: "#3DDC97",
  steel: "#9AA7B8",
  text: "#FFFFFF",
  textStroke: "#000000",
} as const;

export const FONTS = {
  display: "Tajawal",          // titles, big numbers
  body: "IBM Plex Sans Arabic",// subtitles / labels
  naskh: "Noto Naskh Arabic",  // quotes, formal text
  cairo: "Cairo",
} as const;

// Safe areas for 9:16 platforms (TikTok/Reels/Shorts UI overlays)
export const SAFE = { top: 220, bottom: 420, side: 70 } as const;

// Captions: lower-middle band (above platform UI)
export const CAPTION = {
  centerY: 0.68,              // fraction of height
  fontSize: 78,
  maxWordsPerPage: 3,
  combineWithinMs: 900,
  activeColor: COLORS.accent,
} as const;
