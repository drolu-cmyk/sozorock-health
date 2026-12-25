/* Compare any two U.S. counties on 21 measures. */
export default function explore() {
  const $ = (s) => document.querySelector(s),
    $$ = (s) => [...document.querySelectorAll(s)],
    A = "Adults 18 or older, 2023";
  /* group, name, who and when; the order follows the data files */
  const M = [
    [0, "High blood pressure", A],
    [0, "Diabetes, told by a doctor", A],
    [0, "Heart disease", A],
    [0, "Stroke", A],
    [0, "Cancer, not skin cancer", A],
    [0, "Asthma", A],
    [0, "COPD, a lung disease", A],
    [0, "Depression", A],
    [0, "Obesity", A],
    [1, "No health insurance", "Adults 18 to 64, 2023"],
    [1, "No reliable transportation", A],
    [1, "Not enough food at times", A],
    [1, "Trouble paying for housing", A],
    [1, "Power or water shut off, or at risk", A],
    [1, "Loneliness", A],
    [1, "Living with a disability", A],
    [2, "Routine checkup in the past year", A],
    [2, "Dental visit in the past year", "Adults 18 or older, 2022"],
    [2, "Cholesterol test in the past five years", A],
    [2, "Up to date on colorectal screening", "Adults 45 to 75, 2022"],
    [2, "Mammogram in the past two years", "Women 50 to 74, 2022"],
  ];
  const K = [
    "high_blood_pressure",
    "diabetes",
    "coronary_heart_disease",
    "stroke",
    "cancer_excluding_skin",
    "asthma",
    "copd",
    "depression",
    "obesity",
    "no_health_insurance",
    "no_reliable_transportation",
    "food_insecurity",
    "housing_insecurity",
    "utility_shutoff_or_threat",
    "loneliness",
    "any_disability",
    "annual_checkup",
    "dental_visit",
    "cholesterol_screening",
    "colorectal_screening",
    "mammography",
  ];
  const LIVE = location.origin + "/explore",
    S = [$("#s1"), $("#s2")],
    C = [$("#c1x"), $("#c2x")],
    got = {},
    el = (t, c, x) => {
      const e = document.createElement(t);
      if (c) e.className = c;
      if (x !== undefined) e.textContent = x;
      return e;
    };
  const load = (f) =>
    (got[f] ??= fetch(`/site/d/us/${f}.json`)
      .then((r) => {
        if (!r.ok) throw 0;
        return r.json();
      })
      .catch((e) => {
        delete got[f];
        throw e;
      }));
  let at = [null, null],
    g = 0,
    ST = [],
    turn = 0;
  const pct = (v) => v.toFixed(1) + "%",
    nm = (i) => at[i][1] + ", " + ST.find((s) => s[0] === at[i][0].slice(0, 2))[1];
  const fig = (r, k, i) => {
    const d = el("div", "fg b" + i),
      v = r[3][k],
      t = el("p");
    if (at[1]) t.append(el("small", "", at[i][1]));
    if (!v) {
      t.append(el("b", "none", "No estimate"));
      d.append(t);
      return d;
    }
    const s = el("span", "share");
    s.setAttribute("aria-hidden", "true");
    s.style.setProperty("--d", Math.sqrt(v[0]) * 10 + "%");
    s.append(el("i"));
    t.append(el("b", "", pct(v[0])));
    if (v.length > 2) t.append(el("span", "", `Likely between ${pct(v[1])} and ${pct(v[2])}`));
    d.append(s, t);
    return d;
  };
  const query = () => `?kind=county&geoid=${at[0][0]}${at[1] ? "&compare=" + at[1][0] : ""}`;
  const draw = () => {
    if (!at[0]) return;
    $("#x-h").textContent = at[1] ? `${nm(0)} and ${nm(1)}` : nm(0);
    $("#x-l").classList.toggle("two", !!at[1]);
    $("#x-l").replaceChildren(
      ...M.map((m, k) => [m, k])
        .filter(([m]) => m[0] === g)
        .map(([m, k]) => {
          const l = el("li"),
            h = el("div", "nm");
          h.append(el("h3", "", m[1]), el("p", "", m[2]));
          l.append(h);
          const w = el("div", "fgs");
          at.forEach((r, i) => r && w.append(fig(r, k, i)));
          l.append(w);
          return l;
        }),
    );
    $$("#gs button").forEach((b, i) => b.setAttribute("aria-pressed", i === g));
    $("#x-m").textContent = "";
    try {
      history.replaceState(null, "", query());
    } catch {}
  };
  const fail = () => {
    $("#x-h").textContent = "The data did not load. Please try again.";
  };
  const county = async (i, f, want) => {
    const n = ++turn;
    if (!f) {
      at[1] = null;
      C[1].replaceChildren(new Option("Choose a state first", ""));
      C[1].disabled = true;
      draw();
      return;
    }
    try {
      const l = await load(f);
      if (n !== turn && i === 1 && S[1].value !== f) return;
      C[i].disabled = false;
      C[i].replaceChildren(...l.map((r) => new Option(r[1], r[0])));
      at[i] = l.find((r) => r[0] === want) || l[0];
      C[i].value = at[i][0];
      draw();
    } catch {
      fail();
    }
  };
  S.forEach((s, i) => (s.onchange = () => county(i, s.value)));
  C.forEach(
    (c, i) =>
      (c.onchange = async () => {
        at[i] = (await load(S[i].value)).find((r) => r[0] === c.value);
        draw();
      }),
  );
  $$("#gs button").forEach(
    (b, i) =>
      (b.onclick = () => {
        g = i;
        draw();
      }),
  );
  $("#x-d").onclick = () => {
    const q = (v) => `"${String(v).replaceAll('"', '""')}"`,
      rows = [["county", "fips", "measure", "population", "percent", "ci_low", "ci_high", "source"]];
    at.forEach(
      (r, i) =>
        r &&
        M.forEach((m, k) => {
          const v = r[3][k] || [];
          rows.push([nm(i), r[0], K[k], m[2], v[0] ?? "", v[1] ?? "", v[2] ?? "", "CDC PLACES, 2025 release"]);
        }),
    );
    const a = el("a"),
      u = URL.createObjectURL(new Blob([rows.map((r) => r.map(q).join(",")).join("\r\n")], { type: "text/csv" }));
    a.href = u;
    a.download = `county-health-${at
      .filter(Boolean)
      .map((r) => r[0])
      .join("-")}.csv`;
    document.body.append(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(u), 2000);
    $("#x-m").textContent = "Your file is downloading.";
  };
  $("#x-c").onclick = async () => {
    const u = LIVE + query();
    try {
      await navigator.clipboard.writeText(u);
      $("#x-m").textContent = "Link copied.";
    } catch {
      $("#x-m").textContent = u;
    }
  };
  fetch("/site/d/us/states.json")
    .then((r) => r.json())
    .then(async (s) => {
      ST = s;
      S[0].replaceChildren(...s.map((x) => new Option(x[1], x[0])));
      S[1].replaceChildren(new Option("No comparison", ""), ...s.map((x) => new Option(x[1], x[0])));
      const p = new URLSearchParams(location.search),
        ok = (v) => (/^\d{5}$/.test(v || "") && s.some((x) => x[0] === v.slice(0, 2)) ? v : null),
        a = ok(p.get("geoid")) || "36001",
        b = ok(p.get("compare"));
      S[0].value = a.slice(0, 2);
      S[1].value = b ? b.slice(0, 2) : "";
      await county(0, S[0].value, a);
      await county(1, S[1].value, b);
      if (p.get("area") === "shared") {
        const note = Object.assign(document.createElement("p"), {
          className: "how",
          textContent:
            "The place you chose is in more than one county. This is the one that covers most of it. You can pick another above.",
        });
        note.setAttribute("role", "status");
        $("#gs").before(note);
        $(".pick2").addEventListener("change", () => note.remove(), { once: true });
      }
    })
    .catch(fail);
  document.addEventListener("click", (e) => {
    if (e.target.closest("header .btn,.end .btn") && at[0]) $("#f-place").value = at[0][1];
  });
}
