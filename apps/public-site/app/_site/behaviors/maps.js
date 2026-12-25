/* New York county maps: the Health Access Day calendar and the nine county measures. */
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];
const NS = "http://www.w3.org/2000/svg";

export default function maps() {
  const QS = [
    ["First quarter of 2027", "January to March", ["Capital Region"]],
    ["Second quarter of 2027", "April to June", ["Mohawk Valley", "North Country", "Central New York"]],
    ["Third quarter of 2027", "July to September", ["Southern Tier", "Finger Lakes", "Western New York"]],
    ["Fourth quarter of 2027", "October to December", ["Mid-Hudson", "New York City", "Long Island"]],
  ];
  const one = (v) => Math.round(v),
    num = (v) => v.toLocaleString("en-US");
  /* name, short name, sentence after the figure, what we do, page */
  const MS = [
    [
      "Doctors",
      (v) => num(v),
      "people for every primary care doctor",
      "Health Equity Hubs bring a licensed provider to a room nearby.",
      "/health-equity-hubs",
      "See how a hub works",
    ],
    [
      "Age",
      (v) => one(v) + "%",
      "of people are 65 or older",
      "Home Hubs and nearby screenings save an older neighbor a long trip.",
      "/health-equity-hubs",
      "See how a hub works",
    ],
    [
      "Blood pressure",
      (v) => one(v) + "%",
      "of adults have high blood pressure",
      "Health Access Day offers screenings, so the problem is found early.",
      "/health-access-day",
      "See Health Access Day",
    ],
    [
      "Diabetes",
      (v) => one(v) + "%",
      "of adults have been told they have diabetes",
      "The Primary Care Access Program gives a person a doctor for the year.",
      "/primary-care-access",
      "See the program",
    ],
    [
      "Rides",
      (v) => one(v) + "%",
      "of adults have no reliable way to get where they need to go",
      "The Primary Care Access Program helps with transportation.",
      "/primary-care-access",
      "See the program",
    ],
    [
      "Internet",
      (v) => one(v) + "%",
      "of homes have no internet",
      "Every hub has its own secure Wi-Fi.",
      "/health-equity-hubs",
      "See how a hub works",
    ],
    [
      "Language",
      (v) => (v < 1 ? "Under 1%" : one(v) + "%"),
      "of people speak limited English",
      "Health Access Day brings interpreters.",
      "/health-access-day",
      "See Health Access Day",
    ],
    [
      "Poverty",
      (v) => one(v) + "%",
      "of people live in poverty",
      "The Primary Care Access Program is for people with financial need.",
      "/primary-care-access",
      "See the program",
    ],
    [
      "Insurance",
      (v) => one(v) + "%",
      "of people have no health insurance",
      "Health Access Day offers a first check and a clear next step.",
      "/health-access-day",
      "See Health Access Day",
    ],
  ];
  fetch("/site/d/counties.json")
    .then((r) => r.json())
    .then((D) => {
      const svg = $("#map"),
        pick = $("#pick"),
        C = D.c,
        day = !!$("#turn");
      svg.setAttribute("viewBox", Array.isArray(D.box) ? D.box.join(" ") : D.box);
      let at = C.findIndex((r) => r[1] === (day ? "Greene" : "Orleans")),
        m = 0;
      const P = C.map((r, i) => {
        const p = document.createElementNS(NS, "path");
        p.setAttribute("d", r[5]);
        p.dataset.i = i;
        const t = document.createElementNS(NS, "title");
        t.textContent = r[1] + " County";
        p.append(t);
        svg.append(p);
        pick.add(new Option(r[1], i));
        return p;
      });
      const rings = ["ring1", "ring1 ring2"].map((k) => {
        const x = document.createElementNS(NS, "path");
        x.setAttribute("class", k);
        svg.append(x);
        return x;
      });
      const q = (r) => QS.findIndex((x) => x[2].includes(r[2]));
      const drawDay = () => {
        P.forEach((p, i) => p.setAttribute("class", "q" + q(C[i])));
        const r = C[at],
          k = QS[q(r)],
          s = D.state,
          v = r[4];
        $("#w-q").textContent = k[0];
        $("#w-r").textContent = `${r[2]}, ${k[1]}. Tentative.`;
        const f = [
          [num(v[0]), `people for every primary care doctor. The state has ${num(s[0])}.`],
          [one(v[2]) + "%", `of adults have high blood pressure. The state has ${one(s[2])}%.`],
          [one(v[1]) + "%", `of people are 65 or older. The state has ${one(s[1])}%.`],
        ];
        $("#w-f").replaceChildren(
          ...f.map(([a, b]) => {
            const l = document.createElement("li"),
              e = document.createElement("b");
            e.textContent = a;
            l.append(e, b);
            return l;
          }),
        );
      };
      const drawData = () => {
        const S = C.map((r) => r[4][m]).sort((a, b) => a - b),
          cut = [0.2, 0.4, 0.6, 0.8].map((x) => S[Math.floor(x * S.length)]),
          M = MS[m],
          r = C[at],
          v = r[4][m],
          s = D.state[m];
        P.forEach((p, i) => p.setAttribute("class", "v" + cut.filter((x) => C[i][4][m] >= x).length));
        $("#lo").textContent = M[1](S[0]);
        $("#hi").textContent = M[1](S.at(-1));
        $("#i-n").textContent = M[1](v);
        $("#i-t").textContent = `${M[2]} in ${r[1]} County.`;
        const rank = C.filter((x) => x[4][m] > v).length + 1,
          A = M[1](v),
          B = M[1](s);
        $("#i-s").textContent =
          `${A === B ? "About the same as" : v > s ? "Higher than" : "Lower than"} New York State as a whole, at ${B}. ${rank === 1 ? "No other county is higher." : rank === 2 ? "Only one county is higher." : `${rank - 1} of the 62 counties are higher.`}`;
        $("#i-do").textContent = M[3] + " ";
        const a = document.createElement("a");
        a.href = M[4];
        a.textContent = M[5];
        $("#i-do").append(a);
        $("#cmp").href = "/explore?kind=county&geoid=" + r[0];
        $("#f-h").textContent = `All nine measures for ${r[1]} County`;
        $("#f-l").replaceChildren(
          ...MS.map((x, i) => {
            const l = document.createElement("li"),
              b = document.createElement("b"),
              t = document.createElement("p"),
              z = document.createElement("small");
            l.className = x[1](r[4][i]) !== x[1](D.state[i]) && r[4][i] > D.state[i] ? "hi1" : "";
            b.textContent = x[1](r[4][i]);
            t.textContent = x[2];
            z.textContent = "State: " + x[1](D.state[i]);
            l.append(b, t, z);
            return l;
          }),
        );
        $$("#ms button").forEach((b, i) => b.setAttribute("aria-pressed", i === m));
      };
      const draw = () => {
        pick.value = at;
        (day ? drawDay : drawData)();
        rings.forEach((x) => x.setAttribute("d", C[at][5]));
      };
      if (!day)
        $("#ms").replaceChildren(
          ...MS.map((x, i) => {
            const b = document.createElement("button");
            b.type = "button";
            b.textContent = x[0];
            b.onclick = () => {
              m = i;
              draw();
            };
            return b;
          }),
        );
      svg.addEventListener("click", (e) => {
        const p = e.target.closest("[data-i]");
        if (p) {
          at = +p.dataset.i;
          draw();
        }
      });
      pick.onchange = () => {
        at = +pick.value;
        draw();
      };
      draw();
    })
    .catch(() => {
      const w = $(".mapw");
      w.textContent = "The map did not load. Please refresh the page to try again.";
    });
}
