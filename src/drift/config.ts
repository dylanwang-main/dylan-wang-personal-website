/**
 * ============================================================================
 * DRIFT SETTINGS
 * ============================================================================
 * Tuned defaults for the home page's infinite 3D photo drift.
 * Scrolling glides smoothly forward and backward forever with no pause or snap.
 */
export const DRIFT_CONFIG = {
  // --- CAMERA & SCROLL ---
  cameraFov: 46,
  scrollSensitivity: 0.032, // How far one scroll tick travels
  scrollDamping: 5.2, // Silky, fluid glide without abrupt steps or sluggish delay
  touchInertiaDamping: 0.94, // Gentle momentum after lifting a finger on touch screens
  focusDistance: 16, // How far in front of a room the camera starts
  bandSpacing: 16, // Distance between sections along the infinite loop

  // --- BEND (photos gently curve while you glide, lie flat when still) ---
  bendAmount: 0.04, // Curve per unit of camera speed
  bendMax: 1.15, // Deepest curve, in world units
  bendDamping: 6.5, // Smooth recovery back to flat

  // --- MOUSE (subtle depth shift) ---
  parallaxX: 0.35,
  parallaxY: 0.22,
  parallaxDamping: 2.8,

  // --- IDLE BREATH ---
  idleSpeed: 0.28,
  idleAmpY: 0.03,

  // --- CARDS ---
  cardScale: 1,
  tiltVariance: 1, // 0 = perfectly straight
  cornerRadius: 0.1,

  // --- FAST LANE (Easter egg: keep scrolling really fast) ---
  warpSpeed: 46, // Units per second that count as "really fast"
  warpSpeedTouch: 30,
  warpHoldSec: 0.7, // How long you have to keep it up
  warpExitSpeed: 14, // Drops you back out below this
  warpFov: 16, // Degrees the view widens

  // --- OPENING (the name and the window live in components/Intro.tsx) ---
  flySec: 2.4, // The flight past every section on the way in
  // Arriving from another page instead: photos fade in one after another
  introHoldSec: 0.05,
  introFadeSec: 0.45,
  introStaggerSec: 0.06,
};

export type DriftConfig = typeof DRIFT_CONFIG;
