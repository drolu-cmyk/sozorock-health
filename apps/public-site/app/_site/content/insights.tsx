import type { CSSProperties } from "react";
import { Arrow } from "../Arrow";

export function Insights() {
  return (
    <>
      <section className="hi" id="tool">
        <div className="top1">
          <h1>What stands between your county and good health?</h1>
          <p>Every county faces its own mix of distance, age, illness and cost. Pick a measure, then a county.</p>
        </div>
        <div className="ms" role="group" aria-label="Measure" id="ms" />
        <div className="two-map">
          <div className="mapw">
            <svg id="map" viewBox="0 0 1000 776" role="img" aria-label="Map of New York’s 62 counties, shaded by the measure you choose" />
            <p className="scale"><span id="lo" /><i className="v0" /><i className="v1" /><i className="v2" /><i className="v3" /><i className="v4" /><span id="hi" /></p>
          </div>
          <div className="when">
            <label htmlFor="pick">County</label>
            <select id="pick" autoComplete="off" />
            <div aria-live="polite">
              <p className="num" id="i-n">9,830</p>
              <h2 id="i-t">people for every primary care doctor in Orleans County.</h2>
              <p id="i-s">Higher than New York State as a whole, at 1,210. No other county is higher.</p>
            </div>
            <p id="i-do" className="fix" />
          </div>
        </div>
        <noscript>
          <p className="plain">The map needs scripts to run. You can read the same figures at County Health Rankings and CDC PLACES, linked below.</p>
        </noscript>
        <p className="src">Doctors: <a href="https://www.countyhealthrankings.org/health-data/new-york" rel="noopener noreferrer">County Health Rankings, 2025</a>, using 2022 counts. Diabetes, blood pressure and rides: <a href="https://www.cdc.gov/places/" rel="noopener noreferrer">CDC PLACES, 2025 release</a>, modeled estimates for adults in 2023. Age, internet, language, poverty and insurance: <a href="https://www.census.gov/programs-surveys/acs" rel="noopener noreferrer">Census Bureau, 2020 to 2024</a>. Figures describe communities, not people, and are not results of our programs.</p>
      </section>
      <section className="full">
        <div className="head">
          <h2 id="f-h">All nine measures</h2>
          <p>A darker circle means the county has more of a problem than New York State as a whole.</p>
        </div>
        <ul id="f-l" aria-live="polite" />
        <p className="acts2"><a className="btn" id="cmp" href={"/explore?kind=county&geoid=36073"}>Compare this county with another</a><a className="more" href="/site/d/new-york-counties.csv" download>Download all 62 counties (CSV)</a><a className="more" href="/evidence">How we got these figures<Arrow /></a></p>
      </section>
      <section className="stand" id="stand">
        <div className="ny">
          <span className="share big" style={{"--d": "59.5%"} as CSSProperties} aria-hidden="true"><i /></span>
          <p><b>35%</b>New York State</p>
        </div>
        <div>
          <h2>Where doctors are short, New York has about a third of the ones it needs.</h2>
          <p>All five neighboring states do better, and so does the country as a whole. About 5.3 million New Yorkers live in these areas, and ending the shortage would take 1,130 more primary care doctors.</p>
          <ul>
            <li><span className="share " style={{"--d": "91.2%"} as CSSProperties} aria-hidden="true"><i /></span><b>83%</b><span>New Jersey</span></li>
            <li><span className="share " style={{"--d": "90.9%"} as CSSProperties} aria-hidden="true"><i /></span><b>83%</b><span>Vermont</span></li>
            <li><span className="share " style={{"--d": "77.5%"} as CSSProperties} aria-hidden="true"><i /></span><b>60%</b><span>Connecticut</span></li>
            <li><span className="share " style={{"--d": "76.6%"} as CSSProperties} aria-hidden="true"><i /></span><b>59%</b><span>Massachusetts</span></li>
            <li><span className="share " style={{"--d": "74.5%"} as CSSProperties} aria-hidden="true"><i /></span><b>55%</b><span>Pennsylvania</span></li>
            <li><span className="share " style={{"--d": "68.4%"} as CSSProperties} aria-hidden="true"><i /></span><b>47%</b><span>United States</span></li>
          </ul>
          <p className="src">The blue part of each circle is the share of need met in areas short of primary care doctors. It counts doctors, not people who get care. Nurse practitioners and physician assistants are not counted. <a href="https://data.hrsa.gov/topics/health-workforce/shortage-areas" rel="noopener noreferrer">Health Resources and Services Administration</a>, September 30, 2026. <a href="/evidence#sources">Read the report</a>.</p>
        </div>
      </section>
      <section id="insights">
        <h2>Research that starts with a real county.</h2>
        <div className="lead">
          <a href="https://www.sozorockfoundation.org/publication/rebs-v1-2025" rel="noopener noreferrer"><img src="/site/i/walkers.webp" srcSet="/site/i/walkers-m.webp 720w, /site/i/walkers.webp 1400w" sizes="(max-width:819px) 95vw, 62vw" alt="Three older friends walk side by side along a road" loading="lazy" width="1400" height="788" /><span><small>Rural Equity Blueprint, October 2025</small><b>Why is care nearby still out of reach?</b><em>Because care, training and local reporting rarely work together. This plan for rural New York links them.</em></span></a>
          <div>
            <a href="https://www.sozorockfoundation.org/publication/rrg-v1-2025" rel="noopener noreferrer"><img src="/site/i/rrg-cover-2.webp" alt="" loading="lazy" width="440" height="569" /><span><small>Rethinking Rural Governance, November 2025</small><b>Your county already has the data. Put it to work.</b></span></a>
            {" "}
            <a href="https://www.sozorockfoundation.org/publication/hsa-v1-2026" rel="noopener noreferrer"><img src="/site/i/hsa-cover-2.webp" alt="" loading="lazy" width="440" height="569" /><span><small>Health Systems Assurance, August 2026</small><b>When should we trust digital health? When someone has tested it and can show the result.</b></span></a>
          </div>
        </div>
      </section>
    </>
  );
}
