/* The menu button, and a header that steps aside while reading. */
const $ = (s, r = document) => r.querySelector(s);

export default function menu() {
  const es = document.documentElement.lang === "es";
  const H = $("header"),
    M = $("#menu"),
    rest = [$("main"), $("footer"), $(".brand"), $(".skip")];
  const nav = (o) => {
    H.classList.toggle("open", o);
    M.setAttribute("aria-expanded", o);
    M.setAttribute("aria-label", es ? (o ? "Cerrar el menú" : "Menú") : o ? "Close menu" : "Menu");
    document.body.style.overflow = o ? "hidden" : "";
    rest.forEach((e) => (e.inert = o));
  };
  M.onclick = () => nav(!H.classList.contains("open"));
  $("#nav").onclick = (e) => e.target.closest("a") && nav(false);
  addEventListener("keydown", (e) => {
    if (e.key === "Escape" && H.classList.contains("open")) {
      nav(false);
      M.focus();
    }
  });
  matchMedia("(min-width:1181px)").addEventListener("change", (e) => e.matches && nav(false));
  let last = 0;
  addEventListener(
    "scroll",
    () => {
      const y = scrollY;
      if (Math.abs(y - last) < 8) return;
      H.classList.toggle("up", y > last && y > 160);
      last = y;
    },
    { passive: true },
  );
}
