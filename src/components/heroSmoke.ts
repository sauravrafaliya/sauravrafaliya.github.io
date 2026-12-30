type Point = { x: number; y: number };

interface Puff extends Point {
  born: number;
  life: number;
  strength: number;
  spread: number;
  rise: number;
  drift: number;
  roll: number;
  texture: HTMLCanvasElement;
}

const random = (min: number, max: number) => min + (max - min) * Math.random();
const smooth = (t: number) => t * t * (3 - 2 * t);
const mix = (a: number, b: number, t: number) => a + (b - a) * t;

// Cache a handful of irregular, translucent wisps. Warping several scales of
// smooth noise gives each one folded edges without doing pixel work per frame.
function makeWisps() {
  const grid = Float32Array.from({ length: 64 * 64 }, () => Math.random());
  const sample = (x: number, y: number) => grid[(x & 63) + (y & 63) * 64];
  function noise(x: number, y: number) {
    const i = Math.floor(x);
    const j = Math.floor(y);
    const u = smooth(x - i);
    return mix(
      mix(sample(i, j), sample(i + 1, j), u),
      mix(sample(i, j + 1), sample(i + 1, j + 1), u),
      smooth(y - j),
    );
  }

  return Array.from({ length: 8 }, (_, n) => {
    const sprite = document.createElement('canvas');
    const size = 64;
    sprite.width = sprite.height = size;
    const ctx = sprite.getContext('2d')!;
    const pixels = ctx.createImageData(size, size);
    for (let p = 0; p < size * size; p++) {
      const x = 2 * (p % size) / size - 1;
      const y = 2 * Math.floor(p / size) / size - 1;
      const edge = Math.max(0, 1 - x * x - y * y);
      if (!edge) continue;
      const u = x * 3 + n * 7 + 2 * noise(x * 2 + n, y * 2);
      const v = y * 3 + 2 * noise(x * 2, y * 2 + n);
      const cloud = .6 * noise(u, v) + .28 * noise(u * 2, v * 2) + .12 * noise(u * 4, v * 4);
      // Warm cream-neutral wisp matching #f5f0e7 ink on pure black #050506
      pixels.data[p * 4] = 240;
      pixels.data[p * 4 + 1] = 236;
      pixels.data[p * 4 + 2] = 228;
      pixels.data[p * 4 + 3] = 255 * edge ** 1.6 * Math.max(0, cloud - .31) * 2.4;
    }
    ctx.putImageData(pixels, 0, 0);
    return sprite;
  });
}

let wisps: HTMLCanvasElement[] | undefined;

export function createSmoke(canvas: HTMLCanvasElement) {
  const ctx = canvas.getContext('2d');
  const textures = wisps ??= makeWisps();
  const puffs: Puff[] = [];

  function resize(width: number, height: number) {
    canvas.style.height = `${height}px`;
    canvas.width = Math.ceil(width);
    canvas.height = Math.ceil(height);
    puffs.length = 0;
  }

  function emitter() {
    let next = 0;
    return (point: Point, now: number, strength: number, remaining: number) => {
      if (!ctx || now < next || strength <= 0) return;
      // Leave gaps between releases. Once detached, smoke moves independently
      // of the icon, so even a row of close neighbours won't draw a stroke.
      next = now + random(.09, .19);
      const scale = canvas.width < 768 ? .76 : 1;
      const roll = random(-1, 1);
      const rise = random(40, 68) * scale;
      const drift = random(-16, 16) * scale;
      const life = Math.min(remaining, random(.52, .76));
      for (const layer of [0, 1]) {
        puffs.push({
          x: point.x + random(-6, 6),
          y: point.y + random(-5, 2),
          born: now, life,
          strength: strength * random(.78, 1.18) * (layer ? .64 : 1),
          spread: random(34, 52) * scale,
          rise: rise * (layer ? 1.24 : .88),
          drift: drift + (layer ? 10 : -10) * roll,
          roll: layer ? -roll : roll,
          texture: textures[Math.floor(Math.random() * textures.length)],
        });
      }
    };
  }

  function render(now: number) {
    if (!ctx) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    let count = 0;
    for (const puff of puffs) {
      const age = (now - puff.born) / puff.life;
      if (age >= 1) continue;
      puffs[count++] = puff;
      const curl = Math.sin(age * Math.PI);
      const x = puff.x + puff.drift * age + 10 * curl * puff.roll;
      const y = puff.y - puff.rise * age;
      const size = puff.spread * (.48 + 1.25 * age);
      const fadeIn = smooth(Math.min(1, age / .22));
      ctx.globalAlpha = puff.strength * fadeIn * (1 - smooth(age));
      const angle = puff.roll * (1 + age * 2.6);
      const c = Math.cos(angle);
      const s = Math.sin(angle);
      ctx.setTransform(c, s, -s, c, x, y);
      ctx.drawImage(puff.texture, -size * .5, -size * .65, size, size * 1.3);
    }
    ctx.resetTransform();
    puffs.length = count;
  }

  return { resize, emitter, render, clear: () => resize(0, 0) };
}
