
import { ApprovedHealthPage } from "../../components/ApprovedHealthPages";
import { healthMetadata, healthPageSchema } from "../../lib/health-metadata";

const title = "Programa de Acceso a la Atención Primaria en Nueva York";
export const metadata = healthMetadata(
  title,
  "Un año de atención primaria con un proveedor con licencia, para personas en Nueva York que viven con una enfermedad crónica y tienen necesidad económica. Conozca los requisitos y cómo funciona.",
  "/es/primary-care-access",
  { spanish: true },
);

function spanishSchema() {
  const schema = healthPageSchema(title, "/es/primary-care-access");
  return { ...schema, "@graph": schema["@graph"].map((node, index) => (index === 0 ? { ...node, inLanguage: "es-US" } : node)) };
}

export default function SpanishProgramPage() {
  return <><ApprovedHealthPage pathname="/es/primary-care-access" spanish /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(spanishSchema()) }} /></>;
}
