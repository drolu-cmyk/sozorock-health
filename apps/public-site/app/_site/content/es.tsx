import { Arrow } from "../Arrow";

export function Es() {
  return (
    <>
      <section className="hs">
        <div>
          <h1>La buena salud debe estar cerca de casa.</h1>
          <p>SozoRock<sup>®</sup> Health acerca la atención con licencia, las pruebas de detección y la educación en salud a comunidades rurales y desatendidas de todo el estado de Nueva York.</p>
          <a className="btn" href="#register">Registrarse</a>
        </div>
        <div className="shape">
          <img src="/site/i/visit.webp" srcSet="/site/i/visit-m.webp 720w, /site/i/visit.webp 1280w" sizes="(max-width:819px) 95vw, 56vw" alt="Dos personas sentadas juntas en una consulta por video con un proveedor" fetchPriority="high" width="1280" height="720" />
          <video id="v-visit" data-film="visit" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <button className="pause" type="button" data-for="v-visit" aria-label="Pausar el video"><span aria-hidden="true" /></button>
        </div>
      </section>
      <section className="finds">
        <span id="hubs" className="at" />
        <h2>Un lugar privado para ver a su proveedor.</h2>
        <ul>
          <li>
            <h3>En la biblioteca</h3>
            <p>Reserve con cita previa una sala privada en una biblioteca pública. La biblioteca presta el espacio y no participa en su atención.</p>
          </li>
          <li>
            <h3>En la comunidad</h3>
            <p>Hable con un proveedor en un evento programado, en un lugar que su comunidad ya usa.</p>
          </li>
          <li>
            <h3>En casa</h3>
            <p>En desarrollo. Le ayudará a usar la plataforma de su proveedor desde su casa. No es un servicio de atención a domicilio.</p>
          </li>
          <li>
            <h3>Todo listo</h3>
            <p>Cada Health Equity Hub tiene una sala tranquila, una tableta segura de SozoRock y wifi seguro.</p>
          </li>
        </ul>
      </section>
      <section className="used">
        <span id="day" className="at" />
        <div>
          <h2>Health Access Day llega a las diez regiones de Nueva York.</h2>
          <p>Muchas personas viven con una enfermedad que nadie ha detectado, porque la atención queda lejos, cuesta mucho o no está en su idioma. Por un día, llevamos hasta ellas pruebas de detección, educación en salud e interpretación.</p>
          <p><a className="btn w" href="#register" data-want="day">Quiero asistir</a></p>
        </div>
        <ul className="qs">
          <li><b>De enero a marzo</b>Capital Region</li>
          <li><b>De abril a junio</b>Mohawk Valley, North Country y Central New York</li>
          <li><b>De julio a septiembre</b>Southern Tier, Finger Lakes y Western New York</li>
          <li><b>De octubre a diciembre</b>Mid-Hudson, Ciudad de Nueva York y Long Island</li>
          <li className="src">Fechas previstas para 2027. Pueden cambiar.</li>
        </ul>
      </section>
      <section className="cty">
        <span id="care" className="at" />
        <figure>
          <img src="/site/i/care.webp" srcSet="/site/i/care-m.webp 720w, /site/i/care.webp 1400w" sizes="(max-width:819px) 95vw, 46vw" alt="Una doctora con una carpeta habla con una niña y su madre en un sofá" loading="lazy" width="1400" height="788" />
        </figure>
        <div>
          <h2>Un médico que conoce su nombre y su historia.</h2>
          <p>El Programa de Acceso a la Atención Primaria conecta a personas con una enfermedad crónica y necesidad económica con atención primaria, telesalud y ayuda con el transporte.</p>
          <p>Puede unirse a la lista si vive en el estado de Nueva York y tiene 64 años o menos.</p>
          <p className="acts"><a className="btn" href="#register" data-want="care">Unirse a la lista</a><a className="more" href="/es/primary-care-access">Conozca el programa<Arrow /></a></p>
        </div>
      </section>
      <section className="join3">
        <span id="partner" className="at" />
        <h2>Ayude a acercar la atención.</h2>
        <ul className="r3">
          <li className="duo">
            <h3><a href="#register" data-want="provider">Proveedores</a></h3>
            <p>Atienda a sus pacientes en su propia plataforma, sin costo y sin contrato. Nosotros ponemos la sala.</p>
          </li>
          <li className="duo">
            <h3><a href="#register" data-want="host">Bibliotecas y centros</a></h3>
            <p>Ofrezca una sala privada. Nosotros llevamos la tableta segura y el wifi seguro.</p>
          </li>
          <li className="duo">
            <h3><a href="#register" data-want="county">Condados</a></h3>
            <p>Pida un Health Access Day para las comunidades que más lo necesitan.</p>
          </li>
        </ul>
      </section>
    </>
  );
}
