import test from 'node:test';
import assert from 'node:assert/strict';
import {
  DEFAULT_WHATSAPP_MESSAGE,
  buildWhatsAppUrl,
  clampUnit,
  computeMouseParallax,
  computeTilt,
  getActiveServiceIndex,
} from './studio';

test('buildWhatsAppUrl returns exact default UdayaVisuals WhatsApp URL', () => {
  const url = buildWhatsAppUrl();
  assert.equal(
    url,
    'https://wa.me/6285166625005?text=Halo%20UdayaVisuals%2C%20saya%20ingin%20konsultasi%20tentang%20proyek%20saya.'
  );
  assert.equal(
    buildWhatsAppUrl(DEFAULT_WHATSAPP_MESSAGE),
    'https://wa.me/6285166625005?text=Halo%20UdayaVisuals%2C%20saya%20ingin%20konsultasi%20tentang%20proyek%20saya.'
  );
});

test('buildWhatsAppUrl encodes custom project inquiry safely', () => {
  const url = buildWhatsAppUrl('Halo, saya mau tanya konsep Sagara Ubud.');
  assert.equal(
    url,
    'https://wa.me/6285166625005?text=Halo%2C%20saya%20mau%20tanya%20konsep%20Sagara%20Ubud.'
  );
});

test('computeTilt clamps extreme pointer offsets strictly within 6 degrees', () => {
  const maxCorner = computeTilt(2, -2, 12);
  assert.equal(maxCorner.rotateY, 6);
  assert.equal(maxCorner.rotateX, 6);

  const center = computeTilt(0, 0, 6);
  assert.equal(center.rotateX, 0);
  assert.equal(center.rotateY, 0);
  assert.equal(center.shadowX, 0);
  assert.equal(center.shadowY, 18);
});

test('computeMouseParallax caps shift at 20px and handles zero viewport', () => {
  const zeroVp = computeMouseParallax(100, 100, 0, 0, 1, 20);
  assert.deepEqual(zeroVp, { x: 0, y: 0 });

  const edge = computeMouseParallax(2000, -50, 1440, 900, 1, 20);
  assert.equal(edge.x, 20);
  assert.equal(edge.y, -20);

  const mid = computeMouseParallax(720, 450, 1440, 900, 1, 20);
  assert.equal(mid.x, 0);
  assert.equal(mid.y, 0);
});

test('getActiveServiceIndex maps scroll progress across 3 services', () => {
  assert.equal(getActiveServiceIndex(-0.2, 3), 0);
  assert.equal(getActiveServiceIndex(0.0, 3), 0);
  assert.equal(getActiveServiceIndex(0.32, 3), 0);
  assert.equal(getActiveServiceIndex(0.34, 3), 1);
  assert.equal(getActiveServiceIndex(0.66, 3), 1);
  assert.equal(getActiveServiceIndex(0.67, 3), 2);
  assert.equal(getActiveServiceIndex(1.0, 3), 2);
  assert.equal(getActiveServiceIndex(1.5, 3), 2);
});

test('clampUnit handles NaN and out-of-range numbers', () => {
  assert.equal(clampUnit(Number.NaN), 0);
  assert.equal(clampUnit(-5), 0);
  assert.equal(clampUnit(0.42), 0.42);
  assert.equal(clampUnit(9), 1);
});
