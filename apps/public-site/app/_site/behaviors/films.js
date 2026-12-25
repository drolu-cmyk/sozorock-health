/* Short silent films: they load when seen, stop when not, and wait to be asked when motion or data is reduced. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
const small = matchMedia("(max-width:719px)").matches;
const lean = !!navigator.connection?.saveData;

export const src = (v, n) => {
  const s = [
    [`/site/m/${n}-av1.mp4`, 'video/mp4; codecs="av01.0.08M.08"'],
    [`/site/m/${n}.mp4`, "video/mp4"],
  ];
  s.forEach(([u, t]) => {
    const e = document.createElement("source");
    e.src = u;
    e.type = t;
    v.append(e);
  });
  v.load();
};

export default function films() {
  const es = document.documentElement.lang === "es";
  const loop = (id, name) => {
    const v = $("#" + id),
      b = $(`[data-for=${id}]`);
    let held = calm || lean,
      loaded = false;
    const show = () => {
      b.classList.toggle("off", v.paused);
      b.setAttribute(
        "aria-label",
        es ? (v.paused ? "Reproducir el video" : "Pausar el video") : v.paused ? "Play the film" : "Pause the film",
      );
    };
    v.addEventListener("playing", () => v.classList.add("on"));
    v.addEventListener("play", show);
    v.addEventListener("pause", show);
    show();
    v.muted = true;
    let seen = false,
      again = 0;
    const go = () => {
      if (!loaded) {
        loaded = true;
        src(v, name);
      }
      v.play().catch((e) => {
        if (e.name === "NotAllowedError")
          addEventListener(
            "pointerup",
            () => {
              if (seen && !held) go();
            },
            { once: true },
          );
        else if (e.name === "NotSupportedError" && !again++)
          fetch(`/site/m/${name}.mp4`)
            .then((r) => r.blob())
            .then((d) => {
              v.replaceChildren();
              v.src = URL.createObjectURL(d);
              if (seen && !held) go();
            })
            .catch(() => {});
      });
    };
    b.onclick = () => {
      if (v.paused) {
        held = false;
        go();
      } else {
        held = true;
        v.pause();
      }
    };
    new IntersectionObserver(
      ([e]) => {
        seen = e.isIntersecting;
        if (seen) {
          if (!held) go();
        } else v.pause();
      },
      { threshold: 0.15 },
    ).observe(v.parentNode);
  };
  const start = () => {
    if ($("#people")) loop("people", small ? "people-2-m" : "people-2");
    if ($("#library")) loop("library", "library");
    $$("video[data-film]").forEach((v) => loop(v.id, v.dataset.film));
  };
  if (document.readyState === "complete") start();
  else addEventListener("load", start);
}
