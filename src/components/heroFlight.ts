import { createSmoke } from './heroSmoke';

// Each icon gets a full turn. Keep the group shorter than the circumference
// so that the first icon can leave without crossing the last one.
const TURN = 1.75;
const clamp = (value: number) => Math.max(0, Math.min(1, value));
const smooth = (t: number) => t * t * (3 - 2 * t);

// Geometry is measured via a tiny attached offscreen SVG for cross-browser Safari/WebKit safety.
let measureSvg: SVGSVGElement | undefined;
function track(d: string) {
  if (!measureSvg) {
    measureSvg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
    measureSvg.setAttribute('aria-hidden', 'true');
    measureSvg.style.cssText = 'position:fixed;width:0;height:0;overflow:hidden;pointer-events:none;opacity:0';
    document.body.appendChild(measureSvg);
  }
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', d);
  measureSvg.appendChild(path);
  const length = path.getTotalLength();
  return { path, length };
}

// Cubic Hermite interpolation in arc length keeps the speed continuous when
// leaving the orbit, rounding the outside of the curve and coming to rest.
function glide(route: ReturnType<typeof track>, duration: number, from: number, to: number) {
  function at(time: number) {
    const u = clamp(time / duration);
    const distance = route.length * smooth(u)
      + duration * u * (1 - u) * (from * (1 - u) - to * u);
    return route.path.getPointAtLength(distance);
  }
  return { duration, at };
}

function measure(hero: HTMLElement, tools: HTMLElement, smoke: ReturnType<typeof createSmoke>) {
  measureSvg?.replaceChildren();
  const bounds = hero.getBoundingClientRect();
  const portrait = hero.querySelector('.hero-portrait')!.getBoundingClientRect();
  const dock = tools.getBoundingClientRect();
  const compact = window.matchMedia('(width < 48rem)').matches;
  const size = compact ? 21 : 27;
  const cx = portrait.left - bounds.left + portrait.width / 2;
  const cy = portrait.top - bounds.top + portrait.height / 2;
  const r = portrait.width / 2 + size / 2 + 5;
  const bottom = cy + r;
  const left = cx - r;
  smoke.resize(bounds.width, dock.bottom - bounds.top + 24);

  // Enter from the top-left, ending tangent to the bottom of the portrait.
  const start = `M ${-size / 2} 2`;
  const approach = track(left > 210
    ? `${start} C ${left * .2} ${bottom * .59} ${left * .72} ${bottom} ${cx} ${bottom}`
    : `${start} C 12 19 ${left} ${cy * .6} ${left} ${cy}
       A ${r} ${r} 0 0 0 ${cx} ${bottom}`);
  const speed = 2 * Math.PI * r / TURN;
  const before = .46 + approach.length / 1280;
  const lap = before + TURN;
  const buttons = tools.querySelectorAll<HTMLElement>('.hero-tool:not(.hero-tool--dot)');
  const stagger = TURN / (buttons.length + 1.6);

  // Leave space over the headline for one shallow wave. Both halves of the
  // wide turn share a vertical tangent in the gutter, clear of the text.
  const right = Math.min(bounds.width - size / 2 - 4, dock.right - bounds.left + 420);
  const drop = dock.top - bounds.top + buttons[0].offsetHeight / 2 - bottom;
  const apex = bottom + drop * .51;
  const corner = Math.min(drop * .84, Math.max(28, (bounds.width - 850) * .5));
  const span = right - corner - cx;
  const crest = bottom - (compact ? 8 : 23);
  const depth = Math.min(corner, apex - bottom - 6);
  const sweep = track(`M ${cx} ${bottom}
    C ${cx + span * .19} ${bottom} ${cx + span * .34} ${crest} ${cx + span * .51} ${crest}
    S ${right - corner - span * .2} ${bottom + 6} ${right - corner} ${bottom + 6}
    C ${right - corner * .44} ${bottom + 6} ${right} ${bottom + 6 + depth * .44}
      ${right} ${bottom + 6 + depth} V ${apex}`);
  const turnSpeed = compact ? 235 : 420;
  const sweepTime = compact ? .17 + sweep.length / 445 : .25 + sweep.length / 790;
  const outward = glide(sweep, sweepTime, speed, turnSpeed);
  const roundCorner = lap + outward.duration;

  const flights = Array.from(buttons, (button, i) => {
    const badge = button.querySelector<HTMLElement>('.hero-tool__badge')!;
    const box = button.getBoundingClientRect();
    const x = box.left - bounds.left + box.width / 2;
    const y = box.top - bounds.top + box.height / 2;
    // A tighter return on phones clears the icons already parked in row one.
    const bend = Math.min(compact ? 30 : Math.max(54, corner * .8), right - x);
    const rise = Math.min(bend, y - apex);
    const home = track(`M ${right} ${apex} V ${y - rise}
      C ${right} ${y - rise * .44} ${right - bend * .44} ${y} ${right - bend} ${y} H ${x}`);
    const returnTime = compact ? .30 + home.length / 465 : .43 + home.length / 770;
    const landing = glide(home, returnTime, turnSpeed, 0);
    const delay = i * stagger;
    const end = roundCorner + landing.duration;
    const emit = smoke.emitter();
    let landed = false;

    function position(t: number) {
      if (t < before) {
        const u = t / before;
        const distance = approach.length * (2 * u - u * u) - speed * before * u * (1 - u);
        return approach.path.getPointAtLength(distance);
      }
      if (t < lap) {
        const angle = (t - before) * 2 * Math.PI / TURN;
        return { x: cx + r * Math.sin(angle), y: cy + r * Math.cos(angle) };
      }
      return t < roundCorner ? outward.at(t - lap) : landing.at(t - roundCorner);
    }

    function draw(now: number) {
      if (landed) return;
      const t = now - delay;
      if (t <= 0) {
        badge.style.opacity = '0';
        return;
      }
      const point = position(t);
      const reveal = smooth(clamp(t / .16));
      const settle = smooth(clamp(1 - (end - t) / (compact ? .28 : .43)));
      const tint = smooth(clamp((t - lap) / .3));
      const scale = size / box.width;
      const zoom = scale * (.7 + .3 * reveal) + (1 - scale) * settle;
      badge.style.transform = `translate3d(${point.x - x}px, ${point.y - y}px, 0) scale(${zoom})`;
      badge.style.opacity = String(reveal * (.92 + .08 * settle));
      badge.style.setProperty('--tint', `${100 * tint}%`);

      // Let the face stay clear. The smoke is strongest on the colourful sweep
      // and stops being emitted before the badge comes to rest.
      const fade = smooth(clamp((end - t - .36) / .32));
      const strength = .021 + tint * (compact ? .078 : .1);
      emit(point, now, reveal * strength * fade, end - t);
      landed = t >= end;
    }

    return { badge, draw, end: delay + end };
  });
  return { flights, lap, before };
}

export function playHero(hero: HTMLElement, replay = false) {
  const returnToTop = replay && hero.getBoundingClientRect().top < -24;
  if (returnToTop) hero.scrollIntoView({ behavior: 'smooth', block: 'start' });
  const tools = hero.querySelector<HTMLElement>('.hero-tools')!;
  const smoke = createSmoke(hero.querySelector<HTMLCanvasElement>('.hero-wisp')!);
  const photo = hero.querySelector<HTMLElement>('.hero-portrait img')!;
  const rim = hero.querySelector<SVGElement>('.hero-portrait svg')!;
  tools.inert = true;
  let route = measure(hero, tools, smoke);
  const observer = new ResizeObserver(() => { route = measure(hero, tools, smoke); });
  observer.observe(hero);
  observer.observe(tools);
  observer.observe(photo);
  let frame = 0;
  const origin = performance.now() + (returnToTop ? 350 : 0);

  function stop() {
    cancelAnimationFrame(frame);
    observer.disconnect();
    for (const { badge } of route.flights) {
      badge.style.removeProperty('transform');
      badge.style.removeProperty('opacity');
      badge.style.removeProperty('--tint');
    }
    smoke.clear();
    photo.style.removeProperty('filter');
    photo.style.removeProperty('transform');
    rim.style.removeProperty('transform');
    tools.inert = false;
  }

  function tick(now: number) {
    const t = (now - origin) / 1000;
    const { flights, before, lap } = route;
    const bloom = smooth(clamp((t - lap + .18) / .58));
    photo.style.filter = `grayscale(${1 - bloom})`;
    photo.style.transform = `scale(${1 + .035 * Math.sin(bloom * Math.PI)})`;
    rim.style.transform = `rotate(${-100 - 360 * smooth(clamp((t - before) / TURN))}deg)`;
    for (const flight of flights) flight.draw(t);
    smoke.render(t);
    if (flights.some((flight) => t < flight.end)) frame = requestAnimationFrame(tick);
    else stop();
  }
  tick(origin - 1);
  return stop;
}
