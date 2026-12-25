import { Brand } from "./Header";

const TEXT = {
  en: {
    heading: "If you need care today, start here.",
    note: " is not an emergency service. These can help you right away.",
    links: [
      ["tel:911", "Call 911", "if someone is in danger"],
      ["tel:988", "Call or text 988", "if you or someone you know is in crisis"],
      ["https://findahealthcenter.hrsa.gov", "Find a health center", "near you, with fees based on what you can pay"],
    ],
  },
  es: {
    heading: "Si necesita atención hoy, empiece aquí.",
    note: " no es un servicio de emergencias. Estos sí pueden ayudarle ahora mismo.",
    links: [
      ["tel:911", "Llame al 911", "si alguien está en peligro"],
      ["tel:988", "Llame al 988", "en una crisis, y oprima 2 para español"],
      ["https://findahealthcenter.hrsa.gov", "Busque un centro de salud", "cerca de usted, con tarifas según lo que pueda pagar"],
    ],
  },
};

export function CareToday({ spanish }: { spanish: boolean }) {
  const text = TEXT[spanish ? "es" : "en"];
  return (
    <section className="now" aria-labelledby="now-h">
      <div>
        <h2 id="now-h">{text.heading}</h2>
        <p><Brand />{text.note}</p>
      </div>
      <ul>
        {text.links.map(([href, title, detail]) => (
          <li key={href}><a href={href} rel={href.startsWith("http") ? "noopener noreferrer" : undefined}><b>{title}</b><span>{detail}</span></a></li>
        ))}
      </ul>
    </section>
  );
}
