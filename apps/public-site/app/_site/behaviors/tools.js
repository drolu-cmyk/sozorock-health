/* Tools inside the page sections: the hub room, the three hubs, regions, barriers and the provider checklist. */
import { src } from "./films.js";
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const small = matchMedia("(max-width:719px)").matches;
const lean = !!navigator.connection?.saveData;

export default function tools() {
  /* photos inside the statement */
  if ($(".truth"))
    new IntersectionObserver(
      (es, o) => {
        if (es.some((e) => e.isIntersecting)) {
          o.disconnect();
          $$(".pill").forEach((p) => (p.style.backgroundImage = `url(/site/i/${p.dataset.i}-m.webp)`));
        }
      },
      { rootMargin: "300px" },
    ).observe($(".truth"));
  /* the room */
  if ($("#room")) {
    const room = $("#room"),
      walk = $("#walk"),
      still = $("#room img");
    const done = () => room.classList.add("done");
    if (small || calm || lean) {
      if (!small) still.src = "/site/i/room-end.webp";
      done();
    } else
      new IntersectionObserver(
        ([e], o) => {
          if (!e.isIntersecting) return;
          o.disconnect();
          src(walk, "room-2");
          walk.addEventListener("playing", () => walk.classList.add("on"), { once: true });
          walk.addEventListener("ended", () => {
            done();
          });
          walk.addEventListener("error", done);
          walk.play().catch(done);
        },
        { threshold: 0.5 },
      ).observe($(".stage"));
    const tabs = $$(".tabs button"),
      dots = $$(".dot");
    const pick = (k) => {
      tabs.forEach((b, i) => b.setAttribute("aria-pressed", i === k));
      dots.forEach((b, i) => b.classList.toggle("on", i === k));
      $$("#inside p").forEach((p, i) => (p.hidden = i !== k));
    };
    tabs.forEach((b, i) => (b.onclick = () => pick(i)));
    dots.forEach((b, i) => (b.onclick = () => pick(i)));
    pick(0);
  }
  /* three hubs */
  const arts = $$("#three article");
  const open = (a) =>
    arts.forEach((x) => {
      x.classList.toggle("on", x === a);
      $("button", x).setAttribute("aria-expanded", x === a);
    });
  arts.forEach((a) => {
    $("button", a).onclick = () => {
      const f = document.activeElement === $("button", a);
      open(a);
      if (f) $(".btn", a).focus({ preventScroll: true });
    };
  });
  /* regions */
  const spots = $$(".region");
  const yb = $$("#year button");
  yb.forEach(
    (b) =>
      (b.onclick = () => {
        const region = b.textContent;
        yb.forEach((x) => x.setAttribute("aria-pressed", x === b));
        spots.forEach((x) => (x.hidden = x.dataset.r !== region));
        const t = $("#region"),
          q = t.getBoundingClientRect();
        if (q.top > innerHeight * 0.72) t.scrollIntoView({ block: "center", behavior: calm ? "auto" : "smooth" });
      }),
  );
  /* barriers */
  if ($("#barriers")) {
    const strip = $("#barriers ul");
    $$(".step button").forEach(
      (b) =>
        (b.onclick = () =>
          strip.scrollBy({
            left: b.dataset.d * (strip.firstElementChild.offsetWidth + 14) * 2,
            behavior: calm ? "auto" : "smooth",
          })),
    );
    const ends = () =>
      $$(".step button").forEach((b) =>
        b.setAttribute(
          "aria-disabled",
          b.dataset.d < 0 ? strip.scrollLeft < 8 : strip.scrollLeft > strip.scrollWidth - strip.clientWidth - 8,
        ),
      );
    strip.addEventListener("scroll", ends, { passive: true });
    new IntersectionObserver(ends).observe(strip);
  }
  /* provider check */
  if ($("#score"))
    $("#ready").onchange = () => {
      const n = $$("#ready input:checked").length;
      $("#score").innerHTML = "";
      const b = document.createElement("b");
      b.textContent = n;
      $("#score").append(b, n === 6 ? " of 6. You meet them all." : " of 6");
    };
}
