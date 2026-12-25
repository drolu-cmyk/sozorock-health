export function Hubs() {
  return (
    <>
      <section className="hs">
        <div>
          <h1>See your provider from a room near you.</h1>
          <p>For many rural and older New Yorkers, the hardest part of care is getting to it. A Health Equity Hub brings the visit to a place you already know.</p>
          <a className="btn" href="#register">Register for a hub</a>
        </div>
        <div className="shape">
          <img src="/site/i/visit.webp" srcSet="/site/i/visit-m.webp 720w, /site/i/visit.webp 1280w" sizes="(max-width:819px) 95vw, 56vw" alt="Two people sit side by side on a video visit with a provider" fetchPriority="high" width="1280" height="720" />
          <video id="v-visit" data-film="visit" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <button className="pause" type="button" data-for="v-visit" aria-label="Pause the film"><span aria-hidden="true" /></button>
        </div>
      </section>
      <section className="path">
        <h2>From your first message to your next step.</h2>
        <ol>
          <li>
            <h3>Tell us where you are</h3>
            <p>Register with your county. We write back when a room is ready near you.</p>
          </li>
          <li>
            <h3>Set a time with your provider</h3>
            <p>They join by video, so you keep the person who knows your history.</p>
          </li>
          <li>
            <h3>Come a few minutes early</h3>
            <p>The tablet and Wi-Fi are ready, so there is nothing to set up.</p>
          </li>
          <li>
            <h3>Close the door and talk</h3>
            <p>The room is private and the visit is not recorded.</p>
          </li>
          <li>
            <h3>Leave with a plan</h3>
            <p>Your provider tells you what comes next and how to follow up.</p>
          </li>
        </ol>
      </section>
      <section className="fit" id="fit">
        <div className="ask">
          <h2>Which hub fits you?</h2>
          <div role="group" aria-labelledby="q1">
            <p id="q1">Can you leave home for a visit?</p>
            <button type="button" data-q="0" data-v="1" aria-pressed="true">Yes, for a short trip</button>
            <button type="button" data-q="0" data-v="0" aria-pressed="false">It is hard to leave home</button>
          </div>
          <div role="group" aria-labelledby="q2">
            <p id="q2">What suits you best?</p>
            <button type="button" data-q="1" data-v="1" aria-pressed="true">A time I choose</button>
            <button type="button" data-q="1" data-v="0" aria-pressed="false">A community event</button>
          </div>
        </div>
        <div className="ans" aria-live="polite">
          <article data-h="lib">
            <img src="/site/i/reader.webp" srcSet="/site/i/reader-m.webp 720w, /site/i/reader.webp 1400w" sizes="(max-width:819px) 94vw, 50vw" alt="A man reads at a table in a public library" loading="lazy" width="1400" height="738" />
            <div>
              <h3>Library Hub</h3>
              <p>Reserve a private room in a public library, by appointment, at a time that works for you and your provider. The library offers the space and takes no part in your care.</p>
              <a className="btn w" href="#register" data-want="visit" data-note="Library Hub">Register for a Library Hub</a>
            </div>
          </article>
          <article data-h="com" hidden>
            <img src="/site/i/community.webp" srcSet="/site/i/community-m.webp 720w, /site/i/community.webp 1400w" sizes="(max-width:819px) 94vw, 50vw" alt="Neighbors talk around tables in a bright community space" loading="lazy" width="1400" height="788" />
            <div>
              <h3>Community Hub</h3>
              <p>Meet a provider at a scheduled event, in a place your community already uses.</p>
              <a className="btn w" href="#register" data-want="visit" data-note="Community Hub">Register for a Community Hub</a>
            </div>
          </article>
          <article data-h="hom" hidden>
            <img src="/site/i/home.webp" srcSet="/site/i/home-m.webp 720w, /site/i/home.webp 1400w" sizes="(max-width:819px) 94vw, 50vw" alt="An older man uses a tablet at his kitchen table" loading="lazy" width="1400" height="788" />
            <div>
              <h3>Home Hub</h3>
              <p>Now in development. It will help you set up a device and a connection, so you can use your provider’s platform from home. It is not a home care service.</p>
              <a className="btn w" href="#register" data-want="visit" data-note="Home Hub">Register for a Home Hub</a>
            </div>
          </article>
        </div>
      </section>
      <section className="pack">
        <figure>
          <img src="/site/i/nurse.webp" srcSet="/site/i/nurse-m.webp 720w, /site/i/nurse.webp 1400w" sizes="(max-width:819px) 95vw, 42vw" alt="A health worker with a notebook listens to an older woman on a sofa" loading="lazy" width="1400" height="788" />
        </figure>
        <div className="ready" id="ready" role="group" aria-labelledby="ready-h">
          <div>
            <h2 id="ready-h">Arrive ready.</h2>
            <p>A little planning gives you more time to talk. Tick what you have.</p>
          </div>
          <ul>
            <li><label><input type="checkbox" id="k1" /><span><b>A list of your medicines</b>, with the dose of each</span></label></li>
            <li><label><input type="checkbox" id="k2" /><span><b>Your top three questions</b>, written down</span></label></li>
            <li><label><input type="checkbox" id="k3" /><span><b>Recent readings</b>, such as blood pressure or blood sugar</span></label></li>
            <li><label><input type="checkbox" id="k4" /><span><b>Your glasses or hearing aid</b>, if you use them</span></label></li>
          </ul>
          <p className="src">More tips: <a href="https://telehealth.hhs.gov/patients/what-should-i-know-before-my-telehealth-visit" rel="noopener noreferrer">U.S. Department of Health and Human Services, before your telehealth visit</a>.</p>
        </div>
      </section>
    </>
  );
}
