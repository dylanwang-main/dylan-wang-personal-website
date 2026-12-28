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
  // --- CAMERA & SCROLL ---
  cameraFov: 46,
  scrollSensitivity: 0.014, // How far one scroll tick travels
  scrollDamping: 3.6, // Higher = camera catches up to scroll faster
  focusDistance: 16, // How far in front of a room the camera parks

  // --- ROOMS (depth bands) ---
  bandSpacing: 16, // Distance between rooms
  bandDepth: 9, // How deep each room is
  spreadX: 8.2, // Half-width of the field (scaled down on narrow screens)
  spreadY: 3.1, // Half-height of the field

  // --- PARALLAX ---
  parallaxX: 1.3,
  parallaxY: 0.8,
  parallaxDamping: 2.6,

  // --- IDLE FLOAT ---
  idleSpeed: 0.55,
  idleAmpY: 0.12,
  idleAmpX: 0.05,
  idleTilt: 0.008,

  // --- CARDS ---
  cardBaseWidth: 3.0,
  cardSizeJitter: 0.3, // 0.3 = sizes vary ±30%
  tiltSubtleMax: 2.5, // degrees. Low, so it stays calm
  tiltVariance: 1.0,
  hoverScale: 1.04,
  inactiveOpacity: 1, // Cards further in. Distance fades them into the cream

  // --- INTRO ---
  introHoldSec: 0.4, // A beat of empty cream first
  introFadeSec: 1.1,
  introStaggerSec: 0.6,

  // --- WHEEL ---
  wheelSensitivity: 0.0028, // Higher = a smaller flick steps one section
  wheelSnapStrength: 0.08, // Spring tightness when settling
  wheelInertiaDamping: 0.93, // How far a drag-and-release fling carries
  wheelStepCooldownMs: 380, // Stops trackpad momentum from skipping sections
  wheelVisibleFraction: 0.38, // How much of the wheel peeks above the bottom edge
};

export type DriftConfig = typeof DRIFT_CONFIG;
