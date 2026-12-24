export const WHATSAPP_NUMBER = '6285166625005';
export const WHATSAPP_DISPLAY = '0851-6662-5005';
export const DEFAULT_WHATSAPP_MESSAGE =
  'Halo UdayaVisuals, saya ingin konsultasi tentang proyek saya.';
export const LOGO_SRC = '/assets/aistudio/Udaya_7fdd58d0.png';

export function buildWhatsAppUrl(message: string = DEFAULT_WHATSAPP_MESSAGE): string {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export function clamp(value: number, min: number, max: number): number {
  if (!Number.isFinite(value)) return min;
  return Math.min(max, Math.max(min, value));
}

export function clampUnit(value: number): number {
  return clamp(value, 0, 1);
}

/**
 * Computes damped 3D card tilt capped strictly within [-maxDeg, maxDeg] (default 6deg).
 */
export function computeTilt(
  relativeX: number,
  relativeY: number,
  maxDeg: number = 6
): { rotateX: number; rotateY: number; shadowX: number; shadowY: number } {
  const safeMax = clamp(maxDeg, 0, 6);
  const nx = clamp(relativeX, -0.5, 0.5) * 2; // -1..1
  const ny = clamp(relativeY, -0.5, 0.5) * 2; // -1..1

  const rotateY = Number((nx * safeMax).toFixed(2));
  const rotateX = Number((-ny * safeMax).toFixed(2));
  const shadowX = Number((-nx * 14).toFixed(2));
  const shadowY = Number((-ny * 10 + 18).toFixed(2));

  return { rotateX, rotateY, shadowX, shadowY };
}

/**
 * Computes hero mouse parallax shift capped within [-maxPx, maxPx] (default 20px).
 */
export function computeMouseParallax(
  cursorX: number,
  cursorY: number,
  viewportW: number,
  viewportH: number,
  multiplier: number = 1,
  maxPx: number = 20
): { x: number; y: number } {
  if (viewportW <= 0 || viewportH <= 0) {
    return { x: 0, y: 0 };
  }
  const safeMax = clamp(maxPx, 0, 20);
  const nx = clamp(cursorX / viewportW, 0, 1) * 2 - 1;
  const ny = clamp(cursorY / viewportH, 0, 1) * 2 - 1;
  const mult = clamp(multiplier, -1.5, 1.5);

  return {
    x: Number(clamp(nx * safeMax * mult, -safeMax, safeMax).toFixed(2)),
    y: Number(clamp(ny * safeMax * mult, -safeMax, safeMax).toFixed(2)),
  };
}

/**
 * Maps a normalized section scroll progress (0..1) to an active service index.
 */
export function getActiveServiceIndex(progress: number, totalItems: number): number {
  if (totalItems <= 1) return 0;
  const safe = clampUnit(progress);
  const index = Math.floor(safe * totalItems);
  return Math.min(totalItems - 1, Math.max(0, index));
}
