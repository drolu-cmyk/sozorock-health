/* Hubs: which one fits. Primary care: twelve months and four questions. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";

export default function choices() {
  /* hubs: which hub fits */
  if ($("#fit")) {
    const a = [1, 1],
      show = () => {
        const h = !a[0] ? "hom" : a[1] ? "lib" : "com";
        $$(".ans article").forEach((x) => (x.hidden = x.dataset.h !== h));
      };
    $$("#fit button").forEach(
      (b) =>
        (b.onclick = () => {
          a[b.dataset.q] = +b.dataset.v;
          $$(`#fit [data-q="${b.dataset.q}"]`).forEach((x) => x.setAttribute("aria-pressed", x === b));
          show();
        }),
    );
  }
  /* primary care: twelve months and the four questions */
  if ($(".ring svg")) {
    const s = $(".ring svg");
    for (let i = 0; i < 12; i++) {
      const t = (i / 12) * Math.PI * 2 - Math.PI / 2,
        c = document.createElementNS(NS, "circle");
      c.setAttribute("cx", 200 + 158 * Math.cos(t));
      c.setAttribute("cy", 200 + 158 * Math.sin(t));
      c.setAttribute("r", 34);
      c.style.setProperty("--i", i);
      s.append(c);
    }
    new IntersectionObserver(
      (e, o) => {
        if (e[0].isIntersecting) {
          o.disconnect();
          s.classList.add("go");
        }
      },
      { threshold: 0.4 },
    ).observe(s);
  }
  if ($("#who"))
    $("#who").onchange = () => {
      const n = $$("#who input:checked").length;
      $("#fits").textContent =
        document.documentElement.lang === "es"
          ? n === 4
            ? "Puede unirse a la lista. Toma unos dos minutos."
            : n
              ? `Lleva ${n} de 4.`
              : "Marque las cuatro para saber si puede unirse a la lista."
          : n === 4
            ? "You may join the list. It takes about two minutes."
            : n
              ? `${n} of 4 so far.`
              : "Tick all four to see if you may join the list.";
      $("#fits").classList.toggle("yes", n === 4);
    };
}
