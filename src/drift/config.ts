/**
 * ============================================================================
 * DRIFT FEEL SETTINGS
 * ============================================================================
 * Every number that controls how the home page moves. Open the site with
 * ?tune at the end of the URL (or run it locally) to get live sliders, then
 * hit "Copy settings" and paste the values back in here.
 *
 * How the space is laid out: each wheel section is a "room" (a depth band).
 * Work is closest, Now is deepest. Turning the wheel flies the camera to that
 * room; scrolling through the space turns the wheel to match.
 */
export const DRIFT_CONFIG = {
  // The idea behind every number here: still at rest, alive on scroll.

  // --- CAMERA & SCROLL ---
  cameraFov: 46,
  scrollSensitivity: 0.028, // How far one scroll tick travels
  scrollDamping: 3.6, // Higher = camera catches up to scroll faster
  settleDelayMs: 260, // Pause after scrolling before it glides to the nearest room
  settleBias: 0.12, // How far into a room counts as "going there" (0.12 = a light scroll is enough)
  focusDistance: 16, // How far in front of a room the camera parks
  bandSpacing: 16, // Distance between rooms

  // --- BEND (photos curve while you travel, flat when you stop) ---
  bendAmount: 0.05, // Curve per unit of camera speed
  bendMax: 1.3, // Deepest curve, in world units
  bendDamping: 8, // Higher = flattens sooner

  // --- MOUSE (barely there) ---
  parallaxX: 0.35,
  parallaxY: 0.2,
  parallaxDamping: 2,

  // --- IDLE BREATH ---
  idleSpeed: 0.3,
  idleAmpY: 0.025, // Under 2px each way

  // --- CARDS ---
  cardScale: 1,
  tiltVariance: 1, // 0 = perfectly straight
  cornerRadius: 0.1,

  // --- INTRO (first visit in a tab; repeat visits use the short version) ---
  introHoldSec: 0.6,
  introFadeSec: 0.45,
  introStaggerSec: 0.18, // Gap between one card and the next

  // --- WHEEL ---
  wheelSensitivity: 0.0028, // Higher = a smaller flick steps one section
  wheelSnapStrength: 0.08, // Spring tightness when settling
  wheelInertiaDamping: 0.93, // How far a drag-and-release fling carries
  wheelStepCooldownMs: 380, // Stops trackpad momentum from skipping sections
  wheelVisibleFraction: 0.38, // How much of the wheel peeks above the bottom edge
};

export type DriftConfig = typeof DRIFT_CONFIG;
