export function Day() {
  return (
    <>
      <section className="hd">
        <div>
          <h1>One day can start a lifetime of care.</h1>
          <p>Many New Yorkers live with an illness no one has found yet, because care is far, costly or hard to understand. So for one day, we bring screenings, health education and interpretation to them.</p>
          <a className="btn w" href="#register">Request a Health Access Day</a>
        </div>
        <div className="disc">
          <img src="/site/i/van.webp" srcSet="/site/i/van-m.webp 720w, /site/i/van.webp 1000w" sizes="(max-width:819px) 92vw, 60vw" alt="A model of a blue Health Access Day vehicle parked outside a community center" fetchPriority="high" width="1000" height="870" />
          <video id="v-van" data-film="van" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>
        <button className="pause" type="button" data-for="v-van" aria-label="Pause the film"><span aria-hidden="true" /></button>
      </section>
      <section className="finds">
        <h2>What a neighbor finds inside.</h2>
        <ul>
          <li>
            <h3>A screening</h3>
            <p>A licensed provider checks for problems such as high blood pressure and explains what the result means.</p>
          </li>
          <li>
            <h3>Plain answers</h3>
            <p>Health education on prevention and chronic illness, in words people use every day.</p>
          </li>
          <li>
            <h3>Your language</h3>
            <p>Interpretation, so no one misses care over words.</p>
          </li>
          <li>
            <h3>A next step</h3>
            <p>If a result needs a closer look, you leave knowing where to go.</p>
          </li>
        </ul>
      </section>
      <section className="turn" id="turn">
        <div className="head">
          <h2>When is it your county’s turn?</h2>
          <p>The day is planned for all ten regions by the end of 2027. We look first to the ZIP Codes where chronic illness runs highest, and match the day to the county’s own health priorities.</p>
        </div>
        <div className="two-map">
          <div className="mapw">
            <svg id="map" viewBox="0 0 1000 776" role="img" aria-label="Map of New York’s 62 counties, colored by the quarter of 2027 planned for each region" />
            <ul className="key">
              <li className="q0"><i />First quarter</li>
              <li className="q1"><i />Second quarter</li>
              <li className="q2"><i />Third quarter</li>
              <li className="q3"><i />Fourth quarter</li>
            </ul>
          </div>
          <div className="when">
            <label htmlFor="pick">Your county</label>
            <select id="pick" autoComplete="off" />
            <div aria-live="polite">
              <h3 id="w-q">First quarter of 2027</h3>
              <p id="w-r">Capital Region, January to March. Tentative.</p>
              <ul id="w-f" />
            </div>
            <a className="btn w" id="w-b" href="#register" data-want="county">Request a day here</a>
          </div>
        </div>
        <noscript>
          <ul className="plain">
            <li><b>First quarter</b>, January to March 2027: Capital Region</li>
            <li><b>Second quarter</b>, April to June 2027: Mohawk Valley, North Country, Central New York</li>
            <li><b>Third quarter</b>, July to September 2027: Southern Tier, Finger Lakes, Western New York</li>
            <li><b>Fourth quarter</b>, October to December 2027: Mid-Hudson, New York City, Long Island</li>
          </ul>
        </noscript>
        <p className="src">The 2027 schedule is tentative. We will set each date and place with the community that hosts it. Figures: <a href="https://www.countyhealthrankings.org/health-data/new-york" rel="noopener noreferrer">County Health Rankings, 2025</a>; <a href="https://www.cdc.gov/places/" rel="noopener noreferrer">CDC PLACES, 2025 release</a>, estimates for 2023; Census Bureau, 2020 to 2024.</p>
      </section>
      <section className="pairs">
        <h2>People do not miss care for one reason, so the day is planned around all of them.</h2>
        <ul>
          <li>
            <p><b>1.3 million</b> adults have no reliable way to get where they need to go.</p>
            <p>The day comes to a library, a community center or a street you know.</p>
          </li>
          <li>
            <p><b>9,830</b> people for each primary care doctor in Orleans County.</p>
            <p>Licensed providers come to the neighborhood for the day.</p>
          </li>
          <li>
            <p><b>62 in 100</b> people on Medicare waited more than two weeks for a first visit.</p>
            <p>A screening happens that day, so you get a first answer sooner.</p>
          </li>
          <li>
            <p><b>38 in 100</b> adults with family income under $25,000 skipped care because of the cost.</p>
            <p>A problem found early can be treated before it becomes an emergency.</p>
          </li>
          <li>
            <p><b>2.55 million</b> New Yorkers do not speak English very well.</p>
            <p>Interpreters and health education in plain words are part of the day.</p>
          </li>
        </ul>
        <p className="src"><a href="https://www.cdc.gov/places/" rel="noopener noreferrer">CDC PLACES, 2025 release</a>; <a href="https://www.countyhealthrankings.org/health-data/new-york" rel="noopener noreferrer">County Health Rankings, 2025</a>; MedPAC, which advises Congress on Medicare, March 2026, nationwide, among people who looked for a new primary care provider; <a href="https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-economic-hardships.htm" rel="noopener noreferrer">Federal Reserve, May 2026</a>, nationwide; Census Bureau, 2020 to 2024.</p>
      </section>
      <section className="proof">
        <div>
          <h2>In one rural mobile clinic, 6 in 10 blood pressure readings were too high.</h2>
          <p>Finding the problem was only half of it. Everyone with a high reading left with a next step, and that is the standard we plan for.</p>
        </div>
        <figure>
          <blockquote>“All abnormal tests resulted in either a medication adjustment, scheduled follow-up at future mobile clinic, or referral to a provider.”</blockquote>
          <figcaption>A pharmacist-led mobile clinic, 589 blood pressure checks. <a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC13207266/" rel="noopener noreferrer">International Journal of Environmental Research and Public Health, May 2026</a>. This is another team’s result, not ours.</figcaption>
        </figure>
      </section>
    </>
  );
}
