import type { CSSProperties } from "react";

export function Providers() {
  return (
    <>
      <section className="hp">
        <div>
          <h1>Your practice can reach the next county.</h1>
          <p>Your patient may live far away and have no quiet room or good Wi-Fi. With Bring Your Own Platform (BYOP), you keep your own system and we supply the room.</p>
        </div>
        <div className="wide">
          <img src="/site/i/online.webp" srcSet="/site/i/online-m.webp 720w, /site/i/online.webp 1366w" sizes="(max-width:819px) 95vw, 100vw" alt="An older doctor speaks with a patient on a laptop video call" fetchPriority="high" width="1366" height="720" />
          <video id="v-online" data-film="online" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
          <p>No cost to you and no agreement to sign.</p>
          <button className="pause" type="button" data-for="v-online" aria-label="Pause the film"><span aria-hidden="true" /></button>
        </div>
      </section>
      <section className="run">
        <div className="head">
          <h2>One visit, shared between you and the room.</h2>
          <p>You stay in charge of care. We look after the place, so the patient has less to worry about and you lose less time to a dropped call.</p>
        </div>
        <div className="lanes">
          <h3 className="l0">Before</h3>
          <h3 className="l1">During</h3>
          <h3 className="l2">After</h3>
          <p className="you l0"><b>You</b>Set the time and get the patient’s consent.</p>
          <p className="you l1"><b>You</b>Check who the patient is, then see them on your platform.</p>
          <p className="you l2"><b>You</b>Write the note and arrange the follow-up.</p>
          <p className="us l0"><b>The hub</b>Keeps the room free and sets up the tablet and secure Wi-Fi.</p>
          <p className="us l1"><b>The hub</b>Keeps the room private. Nothing is recorded.</p>
          <p className="us l2"><b>The hub</b>Leaves no patient record on the tablet.</p>
        </div>
      </section>
      <section className="need1">
        <div className="head">
          <h2>An open hour in your week goes further here.</h2>
          <p>Each circle shows how many people there are for every primary care doctor. 51 of New York’s 62 counties are worse off than the state as a whole.</p>
        </div>
        <div className="bubs">
          <p style={{"--k": "1.210"} as CSSProperties}><b>1,210</b><span>New York State</span></p>
          <p style={{"--k": "3.590"} as CSSProperties}><b>3,590</b><span>Allegany</span></p>
          <p style={{"--k": "3.980"} as CSSProperties}><b>3,980</b><span>Sullivan</span></p>
          <p style={{"--k": "4.340"} as CSSProperties}><b>4,340</b><span>Wayne</span></p>
          <p style={{"--k": "9.830"} as CSSProperties}><b>9,830</b><span>Orleans</span></p>
        </div>
        <p className="src"><a href="https://www.countyhealthrankings.org/health-data/new-york" rel="noopener noreferrer">County Health Rankings, 2025</a>, using 2022 counts of physicians. Nurse practitioners are not counted.</p>
      </section>
      <section className="profs">
        <h2>New York lets many professions care by video.</h2>
        <ul>
          <li>Physicians</li>
          <li>Nurse practitioners</li>
          <li>Physician assistants</li>
          <li>Psychologists</li>
          <li>Social workers</li>
          <li>Midwives</li>
          <li>Dentists</li>
          <li>Optometrists</li>
          <li>Podiatrists</li>
          <li>Physical therapists</li>
          <li>Occupational therapists</li>
          <li>Speech-language pathologists</li>
          <li>Audiologists</li>
          <li>Certified diabetes educators</li>
          <li>Certified asthma educators</li>
          <li>Genetic counselors</li>
        </ul>
        <p className="src">Examples from <a href="https://www.nysenate.gov/legislation/laws/PBH/2999-CC" rel="noopener noreferrer">New York Public Health Law, section 2999-cc</a>, which lists all of them and the limits for each.</p>
      </section>
      <section className="six">
        <div className="ready" id="ready" role="group" aria-labelledby="ready-h">
          <div>
            <h2 id="ready-h">Six things to have in place.</h2>
            <p>They come from New York and federal rules on telehealth and privacy. Tick each one you meet.</p>
            <p className="score" id="score" aria-live="polite"><b>0</b> of 6</p>
          </div>
          <ul>
            <li><label><input type="checkbox" id="r1" /><span><b>Current New York license</b> in a profession the state allows to use telehealth</span></label></li>
            <li><label><input type="checkbox" id="r2" /><span><b>A platform that meets HIPAA</b>, the federal privacy law</span></label></li>
            <li><label><input type="checkbox" id="r3" /><span><b>Consent and identity checks</b> kept in your own records</span></label></li>
            <li><label><input type="checkbox" id="r4" /><span><b>Malpractice cover</b> that includes telehealth</span></label></li>
            <li><label><input type="checkbox" id="r5" /><span><b>A follow-up and emergency plan</b> for where the patient is sitting</span></label></li>
            <li><label><input type="checkbox" id="r6" /><span><b>Nothing left behind</b>: no recording, and no patient record on our tablet</span></label></li>
          </ul>
        </div>
        <p className="src"><a href="https://www.nysenate.gov/legislation/laws/PBH/2999-CC" rel="noopener noreferrer">New York Public Health Law, section 2999-cc</a>; <a href="https://www.hhs.gov/hipaa/for-professionals/special-topics/telehealth/index.html" rel="noopener noreferrer">U.S. Department of Health and Human Services, HIPAA and telehealth</a>.</p>
      </section>
    </>
  );
}
