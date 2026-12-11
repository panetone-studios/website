import assert from 'node:assert/strict';
import { test } from 'node:test';
import { canReleaseGame, getArenaLayout, getWorldPoint, isArenaInViewport } from '../src/components/Footer/FooterLogoGame/helpers/arena.js';

const viewport = { top: 90, bottom: 800 };

function panel(top, bottom) {
  return { top, bottom, height: bottom - top };
}

test('the game section must fit below the header before release, unless it is too tall', () => {
  assert.equal(canReleaseGame(panel(510, 810), viewport), false);
  assert.equal(canReleaseGame(panel(50, 350), viewport), false);
  assert.equal(canReleaseGame(panel(500, 800), viewport), true);
  assert.equal(canReleaseGame(panel(-100, 810), viewport), false);
  assert.equal(canReleaseGame(panel(-100, 800), viewport), true);
  assert.equal(canReleaseGame(panel(-800, 90), viewport), false);
});

test('release tolerates fractional section edges without waiting for the footer bottom', () => {
  assert.equal(canReleaseGame(panel(89.5, 799.5), viewport), true);
  assert.equal(canReleaseGame(panel(200, 800.5), viewport), true);
  assert.equal(canReleaseGame(panel(200, 802), viewport), false);
});

test('the arena is visible only when it overlaps the usable viewport', () => {
  assert.equal(isArenaInViewport(panel(20, 90), viewport), false);
  assert.equal(isArenaInViewport(panel(100, 950), viewport), true);
  assert.equal(isArenaInViewport(panel(800, 950), viewport), false);
});

test('the launch stack and pointer use the same physics scale', () => {
  const arena = Object.freeze({ left: 10, top: 20, width: 500, height: 320 });
  const launcher = Object.freeze({ left: 300, top: 80, width: 116 });
  const layout = getArenaLayout(arena, launcher, 10);

  assert.equal(layout.scale, 0.5);
  assert.equal(layout.width, 1000);
  assert.equal(layout.height, 640);
  assert.equal(layout.starts.length, 5);
  assert.equal(layout.starts[0].x, layout.starts[2].x);
  assert.equal(layout.starts[0].y, layout.starts[3].y);
  assert.ok(layout.starts[2].y > layout.starts[1].y);
  assert.deepEqual(getWorldPoint({ x: 326.5, y: 70 }, arena, layout.scale), { x: 633, y: 100 });
});
