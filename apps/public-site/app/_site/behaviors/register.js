/* The one form used on every page. It checks each answer, says what to fix, and sends to /api/contact. */
import { NEW_YORK_COUNTIES } from "../../lib/program-interest.ts";

const $ = (s, r = document) => r.querySelector(s);

const REGIONS = [
  "Capital Region",
  "Mohawk Valley",
  "North Country",
  "Central New York",
  "Southern Tier",
  "Finger Lakes",
  "Western New York",
  "Mid-Hudson",
  "New York City",
  "Long Island",
];

/* What our team reads, in English, whichever language the visitor used. */
const REQUEST = {
  visit: "See a provider at a hub",
  day: "Come to a Health Access Day",
  provider: "See patients through BYOP",
  host: "Offer a room",
  county: "Bring a Health Access Day here",
  partner: "Partner with us",
  ask: "Ask a question",
};
const HUBS = ["Library Hub", "Community Hub", "Home Hub", "Not sure yet"];

/** The exact fields /api/contact accepts for each kind of request. */
export function contactBody({ want, name, email, phone, place, county, choice, detail, note, language, website }) {
  if (want === "care") {
    const [firstName, ...rest] = name.trim().split(/\s+/);
    return {
      inquiryType: "program-interest",
      firstName,
      lastName: rest.join(" "),
      email: email.trim(),
      phone: phone.trim(),
      preferredContact: ["email", "phone", "text"][choice],
      county,
      language,
      newYorkResident: true,
      ageConfirmed: true,
      consent: true,
      website,
    };
  }
  const about = want === "visit" ? HUBS[choice] : want === "day" ? REGIONS[choice] : detail.trim();
  return {
    inquiryType: REQUEST[want],
    name: name.trim(),
    email: email.trim(),
    role: about ? `${REQUEST[want]}: ${about}` : REQUEST[want],
    stateOrCounty: place.trim(),
    message: `Request: ${REQUEST[want]}\n${about ? `Details: ${about}\n` : ""}Preferred language: ${language}\n\n${note.trim() || "No message added."}`,
    consent: true,
    website,
  };
}

export default function register() {
  const es = document.documentElement.lang === "es";
  if (!$("#form")) return;
  const calm = matchMedia("(prefers-reduced-motion:reduce)").matches;
  const W = es
    ? {
        mail: "Correo electrónico",
        mailo: "Correo electrónico (opcional)",
        q: "Su pregunta",
        note: "Mensaje (opcional)",
        cty: "Condado de Nueva York",
        place: "Condado o código postal",
      }
    : {
        mail: "Email",
        mailo: "Email (optional)",
        q: "Your question",
        note: "Message (optional)",
        cty: "New York county",
        place: "County or ZIP Code",
      };
  const F = $("#form"),
    L = $("#more-l"),
    S = $("#more-s"),
    I = $("#more-i");
  const ask = es
    ? {
        visit: ["Centro que prefiere", ["En la biblioteca", "En la comunidad", "En casa", "No sé todavía"]],
        day: ["Región", REGIONS],
        care: ["Cómo prefiere que le contactemos", ["Correo electrónico", "Llamada", "Mensaje de texto"]],
        provider: ["Tipo y número de licencia"],
        host: ["Nombre de su biblioteca o centro"],
        county: ["Su organización o función"],
        partner: ["Su organización o función"],
        ask: ["Su organización o función (opcional)"],
      }
    : {
        visit: ["Preferred hub", ["Library Hub", "Community Hub", "Home Hub", "Not sure yet"]],
        day: ["Region", REGIONS],
        care: ["Best way to reach you", ["Email", "Phone call", "Text message"]],
        provider: ["License type and number"],
        host: ["Name of your library or center"],
        county: ["Your organization or role"],
        partner: ["Your organization or role"],
        ask: ["Your organization or role (optional)"],
      };
  const county = (t) => {
    const k = t
        .trim()
        .toLowerCase()
        .replace(/^condado de\s+|\s+county$/g, "")
        .replace(/^saint /, "st. ")
        .replace(/^st /, "st. "),
      b = { brooklyn: "Kings", manhattan: "New York", "staten island": "Richmond" };
    return b[k] || NEW_YORK_COUNTIES.find((c) => c.toLowerCase() === k);
  };
  const phone = () => {
    const p = F.want.value === "care" && S.selectedIndex > 0;
    $("#tel").hidden = !p;
    F.phone.required = p;
    F.email.required = !p;
    $("label[for=f-email]").textContent = p ? W.mailo : W.mail;
  };
  S.onchange = phone;
  const shape = (w, note) => {
    F.want.value = w;
    const [l, o] = ask[w];
    L.textContent = l;
    L.htmlFor = o ? "more-s" : "more-i";
    I.required = !o && w !== "ask";
    S.hidden = !o;
    I.hidden = !!o;
    S.replaceChildren(...(o || []).map((t) => new Option(t)));
    if (note && o && o.includes(note)) S.value = note;
    const c = w === "care";
    $("#res").hidden = !c;
    F.res.required = c;
    $("#note").hidden = c;
    F.note.required = w === "ask";
    $("#note-l").textContent = w === "ask" ? W.q : W.note;
    $("#place-l").textContent = c ? W.cty : W.place;
    phone();
  };
  F.addEventListener("change", (e) => e.target.name === "want" && shape(e.target.value));
  const Q = new URLSearchParams(location.search),
    first =
      Q.get("want") ||
      { residents: "visit", providers: "provider", counties: "county", funders: "partner", media: "ask" }[
        Q.get("audience")
      ];
  shape(ask[first] ? first : F.want.value || "visit");
  document.addEventListener("click", (e) => {
    const a = e.target.closest("[data-want]");
    if (!a) return;
    shape(a.dataset.want, a.dataset.note);
    if (a.closest("#region")) F.place.value = $(".region:not([hidden])").dataset.r;
    else if (a.closest(".when")) F.place.value = $("#pick").selectedOptions[0]?.textContent + " County";
    if (!a.hash || a.hash === "#register") {
      const n = a.closest(".asks,.join3");
      if (n) setTimeout(() => F.elements.name.focus({ preventScroll: true }), calm ? 0 : 900);
    }
  });
  if ($("#quick"))
    $("#quick").onsubmit = (e) => {
      e.preventDefault();
      shape($("#q-want").value);
      const p = $("#q-place").value.trim();
      if (p) F.place.value = p;
      $("#register").scrollIntoView();
      setTimeout(() => F.elements.name.focus({ preventScroll: true }), calm ? 0 : 900);
    };
  const say = (x, t) => {
    const e = $("#e-" + x.name);
    e.textContent = t;
    if (t) x.setAttribute("aria-invalid", "true");
    else x.removeAttribute("aria-invalid");
  };
  const why = es
    ? {
        phone: "Escriba un número de teléfono con el código de área.",
        note: "Escriba aquí su pregunta.",
        res: "Marque la casilla si ambas cosas son ciertas. Esta lista es para personas de Nueva York de 64 años o menos.",
        name: "Escriba su nombre completo.",
        email: "Escriba un correo electrónico, como nombre@ejemplo.com.",
        place: "Escriba su condado o código postal.",
        cty: "Escriba su condado de Nueva York, como Orleans.",
        more2: "Llene este campo para que podamos ayudarle.",
        ok: "Marque la casilla para que podamos comunicarnos con usted.",
      }
    : {
        phone: "Enter a phone number with the area code.",
        note: "Write your question here.",
        res: "Tick the box if both are true. This list is for New Yorkers 64 or younger.",
        name: "Enter your full name.",
        email: "Enter an email address, such as name@example.com.",
        place: "Enter your county or ZIP Code.",
        cty: "Enter your New York county, such as Orleans.",
        more2: "Fill in this box so we can help.",
        ok: "Tick the box so we may contact you.",
      };
  const wrong = (x) =>
    x.name in why &&
    !(
      (!x.required && !x.value.trim()) ||
      x.closest("[hidden]") ||
      (x.type === "checkbox"
        ? x.checked || !x.required
        : x.value.trim() &&
          x.checkValidity() &&
          !(x.name === "place" && F.want.value === "care" && !county(x.value)) &&
          !(x.name === "phone" && !/^\+?1?\d{10}$/.test(x.value.replace(/[\s().-]/g, ""))))
    );
  F.onsubmit = (e) => {
    e.preventDefault();
    const bad = ["name", "email", "place", "more2", "phone", "note", "res", "ok"]
      .map((n) => F.elements[n])
      .filter((x) => {
        const b = wrong(x);
        say(x, b ? (x.name === "place" && F.want.value === "care" ? why.cty : why[x.name]) : "");
        return b;
      });
    $("#msg").textContent = "";
    if (bad.length) return bad[0].focus();
    send();
  };
  /* Answers the server sends back about one box, matched to that box here. */
  const BOX = {
    firstName: "name",
    lastName: "name",
    county: "place",
    newYorkResident: "res",
    ageConfirmed: "res",
    consent: "ok",
  };
  const tell = es
    ? {
        busy: "Enviando…",
        done: "Gracias. Recibimos sus datos y nos comunicaremos con usted.",
        wait: "Recibimos varias solicitudes seguidas. Espere un momento e intente de nuevo.",
        closed: "Esta lista está cerrada por ahora. Escríbanos y le ayudaremos a encontrar otra opción.",
        fail: "No pudimos enviar su solicitud. Intente de nuevo o use el correo electrónico de abajo.",
      }
    : {
        busy: "Sending…",
        done: "Thank you. We have your details and will be in touch.",
        wait: "Several requests came in at once. Please wait a moment and try again.",
        closed: "This list is closed for now. Write to us and we will help you find another option.",
        fail: "We could not send your request. Please try again, or use the email address below.",
      };
  const send = async () => {
    const b = $("button[type=submit]", F),
      label = b.textContent,
      want = F.want.value,
      msg = $("#msg");
    if (b.getAttribute("aria-disabled") === "true") return;
    b.setAttribute("aria-disabled", "true");
    b.textContent = tell.busy;
    try {
      const r = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(
          contactBody({
            want,
            name: F.elements.name.value,
            email: F.email.value,
            phone: $("#tel").hidden ? "" : F.phone.value,
            place: F.place.value,
            county: county(F.place.value),
            choice: S.selectedIndex,
            detail: I.value,
            note: F.note.value,
            language: F.lang.value,
            website: F.website.value,
          }),
        ),
      });
      if (r.ok) {
        F.reset();
        shape(want);
        msg.textContent = tell.done;
        return;
      }
      const errors = r.status === 400 ? (await r.json().catch(() => ({}))).errors : null;
      const boxes = Object.keys(errors || {})
        .map((k) => F.elements[BOX[k] || k])
        .filter((x) => x && x.name in why);
      boxes.forEach((x) => say(x, x.name === "place" ? why.cty : why[x.name]));
      if (boxes.length) boxes[0].focus();
      else msg.textContent = r.status === 429 ? tell.wait : r.status === 410 ? tell.closed : tell.fail;
    } catch {
      msg.textContent = tell.fail;
    } finally {
      b.removeAttribute("aria-disabled");
      b.textContent = label;
    }
  };
  F.addEventListener("input", (e) => {
    const x = e.target;
    if (x.getAttribute("aria-invalid") && !wrong(x)) say(x, "");
  });
}
