export function EsCare() {
  return (
    <>
      <section className="hc">
        <div className="tall">
          <img src="/site/i/doc.webp" srcSet="/site/i/doc-m.webp 720w, /site/i/doc.webp 864w" sizes="(max-width:819px) 92vw, 36vw" alt="Un médico con estetoscopio explica una hoja de resultados" fetchPriority="high" width="864" height="1080" />
          <video id="v-doc" data-film="doc" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <button className="pause" type="button" data-for="v-doc" aria-label="Pausar el video"><span aria-hidden="true" /></button>
        </div>
        <div>
          <h1>Un médico para todo el año.</h1>
          <p>Cuando nadie conoce su historia, una enfermedad crónica como la diabetes puede pasar sin que nadie la note hasta que se vuelve una emergencia. El Programa de Acceso a la Atención Primaria le da alguien que conoce su nombre y su próximo paso.</p>
          <a className="btn" href="#register">Unirse a la lista</a>
        </div>
      </section>
      <section className="year1">
        <div className="ring" aria-hidden="true">
          <svg viewBox="0 0 400 400" />
          <p><b>12</b>meses</p>
        </div>
        <div>
          <h2>Un año, con cuatro tipos de ayuda.</h2>
          <ul>
            <li>
              <h3>Su propio médico</h3>
              <p>Atención primaria durante 12 meses con un proveedor con licencia en el estado de Nueva York.</p>
            </li>
            <li>
              <h3>Atención entre consultas</h3>
              <p>Telesalud desde casa, para que una pregunta pequeña no tenga que esperar.</p>
            </li>
            <li>
              <h3>Ayuda para llegar</h3>
              <p>Ayuda con el transporte cuando la consulta es en persona.</p>
            </li>
            <li>
              <h3>Alguien que se lo explique</h3>
              <p>Ayuda para aprovechar bien la atención, la cobertura y las herramientas de salud.</p>
            </li>
          </ul>
        </div>
      </section>
      <section className="cost">
        <div className="rounds">
          <p className="big"><b>$1,200</b>visita a emergencias</p>
          <p className="small"><b>$300</b>consulta de atención primaria</p>
        </div>
        <div>
          <h2>Una visita a emergencias cuesta casi lo mismo que cuatro consultas de atención primaria.</h2>
          <p>La atención constante detecta un problema cuando todavía es pequeño. Es mejor para la persona y alivia la carga de las familias, los hospitales y el condado.</p>
          <p className="src">Promedios redondeados de Nueva York. <a href="https://nyhealthfoundation.org/resource/data-brief-the-state-of-primary-care-in-new-york-a-2025-data-update/" rel="noopener noreferrer">New York Health Foundation and Primary Care Development Corporation, 2026</a>.</p>
        </div>
      </section>
      <section className="who1" id="who">
        <div>
          <h2>¿Es usted, o alguien a quien quiere?</h2>
          <p>Marque cada línea que sea cierta. Sus respuestas se quedan en esta página.</p>
          <p className="say2" id="fits" aria-live="polite">Marque las cuatro para saber si puede unirse a la lista.</p>
        </div>
        <ul className="ticks">
          <li><label><input type="checkbox" id="c1" /><span>Vivo en el estado de Nueva York</span></label></li>
          <li><label><input type="checkbox" id="c2" /><span>Tengo 64 años o menos</span></label></li>
          <li><label><input type="checkbox" id="c3" /><span>Vivo con una enfermedad crónica, como diabetes o presión arterial alta</span></label></li>
          <li><label><input type="checkbox" id="c4" /><span>Tengo necesidad económica</span></label></li>
        </ul>
      </section>
      <section className="join3">
        <h2>De su nombre a su primera consulta.</h2>
        <ol>
          <li>
            <h3>Únase a la lista</h3>
            <p>Deje su nombre y cómo comunicarnos con usted.</p>
          </li>
          <li>
            <h3>Vemos si es para usted</h3>
            <p>Repasamos los detalles con usted, de forma individual.</p>
          </li>
          <li>
            <h3>Conozca a su médico</h3>
            <p>Cuando haya un lugar, lo conectamos con un proveedor con licencia.</p>
          </li>
        </ol>
      </section>
    </>
  );
}
