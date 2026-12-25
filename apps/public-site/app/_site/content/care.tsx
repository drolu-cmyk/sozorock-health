export function Care() {
  return (
    <>
      <section className="hc">
        <div className="tall">
          <img src="/site/i/doc.webp" srcSet="/site/i/doc-m.webp 720w, /site/i/doc.webp 864w" sizes="(max-width:819px) 92vw, 36vw" alt="A doctor with a stethoscope explains a page of results" fetchPriority="high" width="864" height="1080" />
          <video id="v-doc" data-film="doc" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <button className="pause" type="button" data-for="v-doc" aria-label="Pause the film"><span aria-hidden="true" /></button>
        </div>
        <div>
          <h1>A doctor for the whole year.</h1>
          <p>When no one knows your history, a chronic illness such as diabetes is easy to miss until it turns into an emergency. The Primary Care Access Program gives you someone who knows your name and your next step.</p>
          <a className="btn" href="#register">Join the list</a>
        </div>
      </section>
      <section className="year1">
        <div className="ring" aria-hidden="true">
          <svg viewBox="0 0 400 400" />
          <p><b>12</b>months</p>
        </div>
        <div>
          <h2>One year, with four kinds of help.</h2>
          <ul>
            <li>
              <h3>A doctor of your own</h3>
              <p>Primary care for 12 months from a licensed provider in New York State.</p>
            </li>
            <li>
              <h3>Care between visits</h3>
              <p>Telehealth from home, so a small question does not have to wait.</p>
            </li>
            <li>
              <h3>A way to get there</h3>
              <p>Help with transportation when the visit is in person.</p>
            </li>
            <li>
              <h3>Someone to explain it</h3>
              <p>Help to use care, coverage and health tools well.</p>
            </li>
          </ul>
        </div>
      </section>
      <section className="cost">
        <div className="rounds">
          <p className="big"><b>$1,200</b>emergency visit</p>
          <p className="small"><b>$300</b>primary care visit</p>
        </div>
        <div>
          <h2>One emergency visit costs about as much as four primary care visits.</h2>
          <p>Steady care finds a problem while it is small. That is better for the person, and it eases the load on families, hospitals and the county.</p>
          <p className="src">Rounded averages for New York. <a href="https://nyhealthfoundation.org/resource/data-brief-the-state-of-primary-care-in-new-york-a-2025-data-update/" rel="noopener noreferrer">New York Health Foundation and Primary Care Development Corporation, 2026</a>.</p>
        </div>
      </section>
      <section className="who1" id="who">
        <div>
          <h2>Could this be you, or someone you love?</h2>
          <p>Tick each line that is true. Your answers stay on this page.</p>
          <p className="say2" id="fits" aria-live="polite">Tick all four to see if you may join the list.</p>
        </div>
        <ul className="ticks">
          <li><label><input type="checkbox" id="c1" /><span>I live in New York State</span></label></li>
          <li><label><input type="checkbox" id="c2" /><span>I am 64 or younger</span></label></li>
          <li><label><input type="checkbox" id="c3" /><span>I live with a chronic illness, such as diabetes or high blood pressure</span></label></li>
          <li><label><input type="checkbox" id="c4" /><span>I have financial need</span></label></li>
        </ul>
      </section>
      <section className="join3">
        <h2>From your name to your first visit.</h2>
        <ol>
          <li>
            <h3>Join the list</h3>
            <p>Leave your name and how to reach you.</p>
          </li>
          <li>
            <h3>Check that it fits</h3>
            <p>We go through the details with you, one to one.</p>
          </li>
          <li>
            <h3>Meet your doctor</h3>
            <p>When a place opens, we connect you with a licensed provider.</p>
          </li>
        </ol>
      </section>
    </>
  );
}
