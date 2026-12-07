import { arena as arenaConfig, artboard, launchGrid, launchSlots, pieceWidth } from '../constants/gameConfig.js';

function getArenaLayout(arena, launcher, gap) {
  const { columns } = launchGrid;
  const logoWidth = (launcher.width - gap * (columns - 1)) / columns;
  const logoHeight = logoWidth * artboard.height / artboard.width;
  const scale = logoWidth / pieceWidth;

  return {
    scale,
    width: arena.width / scale,
    height: arena.height / scale,
    starts: launchSlots.map(({ column, row }) => ({
      x: (launcher.left - arena.left + logoWidth / 2 + column * (logoWidth + gap)) / scale,
      y: (launcher.top - arena.top + logoHeight / 2 + row * (logoHeight + gap)) / scale,
    })),
  };
}

function getWorldPoint(point, arena, scale) {
  return {
    x: (point.x - arena.left) / scale,
    y: (point.y - arena.top) / scale,
  };
}

function isArenaInViewport(arena, viewport) {
  return arena.bottom > viewport.top && arena.top < viewport.bottom;
}

function canReleaseFooter(footer, viewport) {
  // Allow for fractional pixels at the viewport edge.
  const tolerance = arenaConfig.releaseTolerancePx;
  const usableHeight = viewport.bottom - viewport.top;
  const fits = footer.height <= usableHeight + tolerance;
  const bottomVisible = footer.bottom > viewport.top && footer.bottom <= viewport.bottom + tolerance;

  return bottomVisible && (!fits || footer.top >= viewport.top - tolerance);
}

export { canReleaseFooter, getArenaLayout, getWorldPoint, isArenaInViewport };
