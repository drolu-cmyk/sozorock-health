const ink = '#071D3B', blue = '#0644AD', white = '#FFFFFF', pale = '#EFF5FF', ice = '#DCEAFF', mid = '#A9C6F0', lake = '#6E9BDF', deep = '#0B2F6E';
let typeface = '"Instrument Sans",Arial,sans-serif';
function tools(c) {
    function label(s, x, y, size, col, weight = 600, align = 'left', max = 10000) {
        c.fillStyle = col;
        c.textAlign = align;
        c.font = weight + ' ' + size + 'px ' + typeface;
        c.letterSpacing = (size > 45 ? -size * .046 : -size * .012) + 'px';
        c.fillText(s, x, y, max);
        c.letterSpacing = '0px';
    }
    function rect(x, y, w, h, r, col) { c.beginPath(); c.roundRect(x, y, w, h, r); c.fillStyle = col; c.fill(); }
    return { label, rect };
}
// Keep the projected polygons outside the JS bundle and reuse them for county search.
let counties;
let pending;
function countyData() {
    if (!pending) {
        pending = fetch("/design/counties.json").then(res => {
            if (!res.ok)
                throw new Error("Map unavailable");
            return res.json();
        }).catch(error => {
            pending = undefined;
            throw error;
        });
    }
    return pending;
}
function shape(c, rings, col, ratio = 1) {
    c.fillStyle = col;
    c.beginPath();
    for (const ring of rings) {
        let x = 0, y = 0;
        for (let i = 0; i < ring.length; i += 2) {
            x += ring[i];
            y += ring[i + 1];
        }
        x /= ring.length / 2;
        y /= ring.length / 2;
        for (let i = 0; i < ring.length; i += 2)
            c[i ? 'lineTo' : 'moveTo'](x + (ring[i] - x) * ratio, y + (ring[i + 1] - y) * ratio);
        c.closePath();
    }
    c.fill('evenodd');
}
// Prepare the national image in short batches. Keep the sourced summary in
// place until the last county has been painted, even on a slow device.
let cache;
async function prepareMap(rows, signal) {
    if (cache) return;
    const layer = document.createElement('canvas');
    layer.width = 1920;
    layer.height = 1200;
    const m = layer.getContext('2d');
    if (!m) return;
    m.scale(.8, .8);
    const colors = [deep, blue, lake, mid];
    let deadline = performance.now() + 5;
    for (const [, v, r] of rows) {
        shape(m, r, colors[v], .975);
        if (performance.now() < deadline) continue;
        if (window.scheduler?.yield) await window.scheduler.yield();
        else await new Promise(resolve => setTimeout(resolve, 0));
        if (signal.aborted) return;
        deadline = performance.now() + 5;
    }
    cache = layer;
}
function mapView(c, t) {
    const z = 1 + 5.15 * t, k = .29 * z;
    c.save();
    c.translate(370, 311);
    c.scale(k, k);
    c.translate(-2102 + (902 * (1 - t) ** 2), -352 - (398 * (1 - t) ** 2));
    c.drawImage(cache, 0, 0, 2400, 1500);
    // Reproject the focused county directly from the rings so closeups remain sharp.
    if (t > .85)
        shape(c, counties.rows.find(d => d[0] === '36041')[2], white, 1);
    c.restore();
}
function device(c, t, es) {
    const { rect, label } = tools(c);
    c.save();
    c.translate(378, 319);
    c.scale(.846, .846);
    c.rotate(-.16);
    c.transform(.96, .36, -.72, .63, 0, 0);
    const offset = 160 - 118 * t;
    for (let y = 27; y >= 0; y -= 1.5)
        rect(-248, offset - 165 + y, 496, 330, 34, y > 22 ? lake : y > 15 ? mid : y > 4 ? ice : white);
    rect(-237, offset - 154, 474, 308, 26, ink);
    rect(-218, offset - 135, 436, 270, 13, deep);
    rect(-3, offset - 148, 7, 7, 4, mid);
    rect(-39, offset + 141, 78, 6, 3, lake);
    label('SozoRock', 0, offset + 100, 37, white, 650, 'center');
    c.translate(0, -offset * .16);
    for (let y = 10; y >= 0; y -= 2)
        rect(-217, -135 + y, 434, 270, 12, y > 3 ? lake : blue);
    label(es ? 'Sesión privada' : 'Private session', 0, 91, 40, white, 600, 'center');
    c.translate(0, -offset * 1.1);
    for (let y = 9; y >= 0; y -= 2)
        rect(-217, -135 + y, 434, 270, 12, y > 2 ? mid : pale);
    label(es ? 'La plataforma' : 'Your provider’s', -176, -28, 51, ink, 620);
    label(es ? 'de su proveedor' : 'platform', -176, 26, es ? 45 : 51, blue, 620);
    c.restore();
}

// Search accepts the displayed Spanish labels as well as official Census names and FIPS.
export function countyKey(text) {
  return text.normalize("NFD").replace(/\p{M}/gu, "").toLowerCase()
    .replace(/[,\s]+/g, " ").trim()
    .replace(/\bestado de nueva york\b/g, "new york state")
    .replace(/\bnueva york\b/g, "new york")
    .replace(/\bcondado de /g, "county ");
}

async function setupCounty(root, signal) {
  const lookup = root.matches('[data-lookup]') ? root : root.querySelector('[data-lookup]');
  if (!lookup || signal.aborted) return;

  // A hidden lookup has no layout box. Observe its visible containing section.
  if ('IntersectionObserver' in window) {
    const near = await new Promise(resolve => {
      const observer = new IntersectionObserver(entries => {
        if (entries.some(entry => entry.isIntersecting)) finish(true);
      }, { rootMargin: '400px' });
      const cancel = () => finish(false);
      function finish(visible) {
        observer.disconnect();
        signal.removeEventListener('abort', cancel);
        resolve(visible);
      }
      signal.addEventListener('abort', cancel, { once: true });
      observer.observe(lookup.parentElement);
    });
    if (!near || signal.aborted) return;
  }

  try {
    const names = await fetch('/design/county-names.json', { signal })
      .then(response => response.ok ? response.json() : null);
    if (!names || signal.aborted) return;
    const { rows } = await countyData();
    if (signal.aborted) return;

    const search = lookup.querySelector('input[type="search"]');
    const select = lookup.querySelector('select');
    const output = lookup.querySelector('output');
    const empty = lookup.querySelector('[data-empty]').textContent.trim();
    const prompt = lookup.querySelector('[data-select-label]').textContent.trim();
    const legend = [...root.querySelectorAll('[data-legend]')].map(el => el.textContent.trim());
    const spanish = !!root.closest('[lang^="es"]');
    const counties = rows.map(([id, group]) => {
      const official = names[id].replace(/, New York$/, ', New York State');
      const name = spanish
        ? official.replace(/^(.+) County, /, "Condado de $1, ").replace(/, New York State$/, ", estado de Nueva York")
        : official;
      return { id, name, group, key: countyKey(official + ' ' + id) };
    });
    const byId = new Map(counties.map(item => [item.id, item]));
    function announce() {
      const item = byId.get(select.value);
      output.textContent = item ? item.name + ' · ' + legend[item.group] : select.disabled ? empty : prompt;
    }
    function filter() {
      const words = countyKey(search.value).split(' ');
      const matches = counties.filter(item => words.every(word => item.key.includes(word)));
      const options = document.createDocumentFragment();
      const first = new Option(matches.length ? prompt : empty, '');
      first.disabled = true;
      options.append(first);
      for (const item of matches) options.append(new Option(item.name, item.id));
      select.replaceChildren(options);
      select.disabled = !matches.length;
      select.value = !words[0] ? '36041' : matches.length === 1 ? matches[0].id : '';
      announce();
    }
    search.addEventListener('input', filter, { signal });
    select.addEventListener('change', announce, { signal });
    filter();
    lookup.hidden = false;
  } catch {
    // The sourced summary and table remain readable without the local index.
    lookup.hidden = true;
  }
}

// The first frame, reduced motion view and viewport playback use one drawing routine.
async function setupArt(figure, signal, reduced) {
  const canvas = figure.querySelector("canvas");
  const button = figure.querySelector("[data-play]");
  if (!canvas || !canvas.getContext("2d")) return;
  // Use the painted size on small devices. The intrinsic aspect ratio never changes.
  const sizeCanvas = () => {
    const scale = Math.min(2, window.devicePixelRatio || 1);
    const width = Math.max(370, Math.min(1480, Math.ceil(canvas.parentElement.clientWidth * scale)));
    if (canvas.width === width) return;
    canvas.width = width;
    canvas.height = Math.round(width * 620 / 740);
  };
  const loop = 10000;
  let elapsed = 0, last = 0, frame = 0;
  let visible = false, playing = !reduced.matches;
  const focused = figure.querySelector("[data-focus]");
  const overview = figure.querySelector("[data-overview]");
  const context = canvas.getContext("2d");
  function draw() {
    const progress = elapsed / loop;
    const t = .5 - .5 * Math.cos(Math.PI * 2 * progress);
    context.setTransform(canvas.width / 740, 0, 0, canvas.height / 620, 0, 0);
    context.clearRect(0, 0, 740, 620);
    mapView(context, t);
    const closeup = t > .85;
    if (overview.hidden !== closeup) {
      focused.hidden = !closeup;
      overview.hidden = closeup;
    }
  }
  let painted = 0;
  function tick(now) {
    // Track real elapsed time even when the device skips a frame.
    if (last) elapsed = (elapsed + now - last) % loop;
    last = now;
    if (now - painted >= 1000 / 24 - 1) {
      draw();
      painted = now;
    }
    frame = requestAnimationFrame(tick);
  }
  function sync() {
    cancelAnimationFrame(frame);
    last = 0;
    if (reduced.matches) {
      playing = false;
      elapsed = 0;
      draw();
    }
    button.hidden = reduced.matches;
    button.textContent = playing ? button.dataset.pause : button.dataset.start;
    if (visible && !document.hidden && playing) frame = requestAnimationFrame(tick);
  }
  try {
    counties = await countyData();
    if (signal.aborted) return;
    await prepareMap(counties.rows, signal);
  } catch {
    return; // The HTML summary and source stay visible.
  }
  if (signal.aborted || !cache) return;
  sizeCanvas();
  draw();
  if ("ResizeObserver" in window) {
    const resize = new ResizeObserver(() => { sizeCanvas(); draw(); });
    resize.observe(figure.querySelector(".sr-drawing") || figure);
    signal.addEventListener("abort", () => resize.disconnect(), { once: true });
  }
  figure.querySelector("[data-fallback]").hidden = true;
  canvas.hidden = false;
  if (!button) return;
  button.addEventListener("click", () => { playing = !playing; sync(); }, { signal });
  reduced.addEventListener("change", sync, { signal });
  document.addEventListener("visibilitychange", sync, { signal });
  const observer = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  observer.observe(figure);
  sync();
  signal.addEventListener("abort", () => {
    observer.disconnect();
    cancelAnimationFrame(frame);
  }, { once: true });
}

// One timeline connects the visual sequence, captions, transcript and native range input.
// This is a silent control demonstration, with no media downloads or audio permissions.
function setupPlayer(root, signal, reduced) {
  const player = root.querySelector("[data-player]");
  const steps = [...root.querySelectorAll("[data-step]")];
  const canvas = player.querySelector("canvas");
  const context = canvas.getContext("2d");
  if (!context || !steps.length) return;
  const run = player.querySelector("[data-run]");
  const range = player.querySelector("input");
  const cc = player.querySelector("[data-cc]");
  const title = player.querySelector("[data-frame]");
  const caption = player.querySelector("[data-caption]");
  const es = !!root.closest('[lang^="es"]');
  const end = Number(range.max);
  const segment = end / steps.length;
  let position = 0, index = -1, frame = 0, start = 0, lastStill = -1;
  function paint(time) {
    position = Math.min(end, Math.max(time, 0));
    range.value = String(position);
    const next = Math.min(steps.length - 1, Math.floor(position / segment));
    if (index !== next) {
      index = next;
      steps.forEach((step, i) => step.querySelector("button").setAttribute("aria-pressed", String(i === index)));
      title.textContent = steps[index].querySelector("button").textContent;
      caption.textContent = steps[index].querySelector("p").textContent;
      range.setAttribute("aria-valuetext", title.textContent);
    }
    if (reduced.matches && position > 0 && next === lastStill) return;
    lastStill = reduced.matches ? next : -1;
    const t = reduced.matches ? .5 : Math.min(1, (position - index * segment) / segment);
    context.setTransform(1.5, 0, 0, 1.5, 0, 0);
    context.clearRect(0, 0, 740, 620);
    device(context, index === 0 ? 1 - t : index === 1 ? 0 : t, es);
  }
  function pause() {
    cancelAnimationFrame(frame);
    frame = 0;
    run.textContent = position === end ? run.dataset.replay : run.dataset.start;
  }
  function tick(now) {
    paint((now - start) / 10);
    if (position === end) pause();
    else frame = requestAnimationFrame(tick);
  }
  run.addEventListener("click", () => {
    if (frame) return pause();
    if (position === end) paint(0);
    start = performance.now() - position * 10;
    run.textContent = run.dataset.pause;
    frame = requestAnimationFrame(tick);
  }, { signal });
  range.addEventListener("input", () => { paint(Number(range.value)); pause(); }, { signal });
  cc.addEventListener("click", () => {
    const active = cc.getAttribute("aria-pressed") !== "true";
    cc.setAttribute("aria-pressed", String(active));
    caption.classList.toggle("sr-muted", !active);
  }, { signal });
  steps.forEach((step, i) => {
    const button = step.querySelector("button");
    button.disabled = false;
    button.addEventListener("click", () => {
      paint(i * segment);
      pause();
      if (!reduced.matches) title.animate(
        [{ transform: "translateY(.35rem)" }, { transform: "translateY(0)" }],
        { duration: 280, easing: "cubic-bezier(.2,.7,.2,1)" }
      );
    }, { signal });
  });
  reduced.addEventListener("change", () => { pause(); paint(position); }, { signal });
  document.addEventListener("visibilitychange", () => { if (document.hidden) pause(); }, { signal });
  const observer = new IntersectionObserver(([entry]) => { if (!entry.isIntersecting) pause(); });
  observer.observe(player);
  signal.addEventListener("abort", () => { pause(); observer.disconnect(); }, { once: true });
  paint(0);
  canvas.hidden = false;
  player.querySelector(".sr-controls").hidden = false;
}

export function activate(root, signal) {
  const menu = root.querySelector(".sr-menu");
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  document.addEventListener("keydown", event => {
    if (event.key === "Escape" && menu.open) {
      menu.open = false;
      menu.querySelector("summary").focus();
    }
  }, { signal });
  document.addEventListener("click", event => {
    if (!menu.contains(event.target) || event.target.closest("a")) menu.open = false;
  }, { signal });
  menu.addEventListener("focusout", event => {
    if (event.relatedTarget && !menu.contains(event.relatedTarget)) menu.open = false;
  }, { signal });
  if (!("IntersectionObserver" in window)) return;
  const face = getComputedStyle(root).fontFamily;
  const fonts = [460, 650].map(weight => document.fonts.load(weight + " 1em " + face));
  Promise.allSettled(fonts).then(() => {
    if (signal.aborted) return;
    typeface = face;
    const nearby = new IntersectionObserver(entries => {
      for (const { target, isIntersecting } of entries) {
        if (!isIntersecting) continue;
        nearby.unobserve(target);
        if (target.hasAttribute("data-sequence")) setupPlayer(target, signal, reduced);
        else setupArt(target, signal, reduced);
      }
    }, { rootMargin: "300px" });
    root.querySelectorAll("[data-sequence], [data-motion]").forEach(el => nearby.observe(el));
    signal.addEventListener("abort", () => nearby.disconnect(), { once: true });
  });
  setupCounty(root, signal);
}
