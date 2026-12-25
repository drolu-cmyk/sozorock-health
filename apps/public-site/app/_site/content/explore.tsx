export function Explore() {
  return (
    <>
      <section className="hx" id="explore">
        <div className="top1">
          <h1>How healthy is your county?</h1>
          <p>Chronic illness, access to care and prevention look different from one county to the next. Pick yours, then compare it with any other in the United States.</p>
        </div>
        <div className="pick2">
          <div className="pk a1" role="group" aria-labelledby="pa">
            <p id="pa">Your county</p>
            <label htmlFor="s1">State</label>
            <select id="s1" autoComplete="off" />
            <label htmlFor="c1x">County</label>
            <select id="c1x" autoComplete="off" />
          </div>
          <div className="pk a2" role="group" aria-labelledby="pb">
            <p id="pb">Compare with</p>
            <label htmlFor="s2">State</label>
            <select id="s2" autoComplete="off" />
            <label htmlFor="c2x">County</label>
            <select id="c2x" autoComplete="off" />
          </div>
        </div>
        <div className="ms" role="group" aria-label="Group of measures" id="gs">
          <button type="button" aria-pressed="true">Chronic illness</button>
          <button type="button" aria-pressed="false">Access and daily life</button>
          <button type="button" aria-pressed="false">Prevention</button>
        </div>
        <h2 id="x-h" aria-live="polite">Albany County, New York</h2>
        <p className="how">The blue part of each circle is the share of people.</p>
        <ul className="meas" id="x-l" />
        <noscript>
          <p className="plain">This page needs scripts to run. You can read the same figures at CDC PLACES, linked below.</p>
        </noscript>
        <p className="acts2"><button className="btn" type="button" id="x-d">Download this data (CSV)</button><button className="more" type="button" id="x-c">Copy a link to this view</button><span id="x-m" role="status" /></p>
        <p className="src"><a href="https://data.cdc.gov/d/i46a-9kgh" rel="noopener noreferrer">CDC PLACES, 2025 release</a>, December 2025. <a href="https://www.cdc.gov/places/measure-definitions/" rel="noopener noreferrer">What each measure means</a>. <a href="https://www.cdc.gov/places/methodology/" rel="noopener noreferrer">How the CDC makes the estimates</a>. Figures describe communities, not people, and are not results of our programs.</p>
      </section>
    </>
  );
}
