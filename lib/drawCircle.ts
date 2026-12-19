// Drawing one circle on a 2D canvas: colour, shade, gloss, then its text (from the build guide).
import type { Circle } from './data';
import type { Ball } from './physics';

const SMALL = 62; // under this radius, only the short label fits

export type Look = Circle & { background: string; text: string };

function shading(ctx: CanvasRenderingContext2D, b: Ball, look: Look) {
  ctx.beginPath();
  ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
  ctx.fillStyle = look.background;
  ctx.fill();

  const shade = ctx.createRadialGradient(b.x - b.r * 0.2, b.y - b.r * 0.2, b.r * 0.4, b.x + b.r * 0.2, b.y + b.r * 0.25, b.r * 1.05);
  shade.addColorStop(0, 'rgba(0,0,0,0)');
  shade.addColorStop(1, 'rgba(0,0,0,.35)');
  ctx.fillStyle = shade;
  ctx.fill();

  const gloss = ctx.createRadialGradient(b.x - b.r * 0.4, b.y - b.r * 0.45, 0, b.x - b.r * 0.4, b.y - b.r * 0.45, b.r * 0.75);
  gloss.addColorStop(0, 'rgba(235,235,240,.55)');
  gloss.addColorStop(1, 'rgba(235,235,240,0)');
  ctx.fillStyle = gloss;
  ctx.fill();
}

/** The biggest bold size (from `start`) at which `text` fits in `max` pixels. */
function fitSize(ctx: CanvasRenderingContext2D, text: string, start: number, max: number, family: string) {
  let size = start;
  ctx.font = `700 ${size}px ${family}`;
  while (size > 8 && ctx.measureText(text).width > max) {
    size -= 1;
    ctx.font = `700 ${size}px ${family}`;
  }
  return size;
}

/* The down chevron image (public/icons/chevron-down.png), tinted once per text colour. Until it loads, the circles just show "open". */
let arrowImage: HTMLImageElement | null = null;
const tinted = new Map<string, HTMLCanvasElement>();

function arrowIn(colour: string): HTMLCanvasElement | null {
  if (typeof window === 'undefined') return null;
  if (!arrowImage) {
    arrowImage = new Image();
    arrowImage.src = '/icons/chevron-down.png';
  }
  if (!arrowImage.complete || !arrowImage.naturalWidth) return null;
  let c = tinted.get(colour);
  if (!c) {
    c = document.createElement('canvas');
    c.width = c.height = 128;
    const t = c.getContext('2d')!;
    t.drawImage(arrowImage, 0, 0, 128, 128);
    t.globalCompositeOperation = 'source-in';
    t.fillStyle = colour;
    t.fillRect(0, 0, 128, 128);
    tinted.set(colour, c);
  }
  return c;
}

function label(ctx: CanvasRenderingContext2D, b: Ball, look: Look, family: string) {
  ctx.fillStyle = look.text;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  if (b.r < SMALL) {
    const size = fitSize(ctx, look.short, b.r * 0.34, b.r * 1.6, family);
    ctx.font = `700 ${size}px ${family}`;
    ctx.fillText(look.short, b.x, b.y);
    return;
  }
  const small = Math.max(10, b.r * 0.12);
  const name = fitSize(ctx, look.name, b.r * 0.28, b.r * 1.6, family);
  const gap = name / 2 + small * 0.9; // from the name's middle to the lines above and below it
  ctx.font = `600 ${small}px ${family}`;
  ctx.fillText(look.heading, b.x, b.y - gap);
  ctx.font = `700 ${name}px ${family}`;
  ctx.fillText(look.name, b.x, b.y);
  ctx.font = `500 ${small}px ${family}`;
  ctx.fillText(look.detail, b.x, b.y + gap);
  ctx.font = `600 ${small}px ${family}`;
  const y = b.y + gap + small * 1.6;
  const arrow = arrowIn(look.text);
  if (!arrow) {
    ctx.fillText('open', b.x, y);
    return;
  }
  const word = ctx.measureText('open ').width;
  const size = small * 0.9;
  const left = b.x - (word + size) / 2;
  ctx.textAlign = 'left';
  ctx.fillText('open ', left, y);
  ctx.save();
  ctx.translate(left + word + size / 2, y);
  ctx.drawImage(arrow, -size / 2, -size / 2, size, size);
  ctx.restore();
}

export function drawCircle(ctx: CanvasRenderingContext2D, b: Ball, look: Look, family: string) {
  shading(ctx, b, look);
  label(ctx, b, look, family);
}
