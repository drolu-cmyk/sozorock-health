import { Arrow } from "../Arrow";

export function Home() {
  return (
    <>
      <section className="hero">
        <div className="film">
          <img src="/site/i/people.webp" srcSet="/site/i/people-m.webp 800w, /site/i/people.webp 1200w" sizes="(max-width:1000px) 100vw, 55vw" alt="" fetchPriority="high" width="1200" height="900" />
          <video id="people" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>
        <div className="say">
          <h1>Good health should be close to home.</h1>
          <p>SozoRock<sup>®</sup> Health brings licensed care, screenings and health education to rural and underserved communities across New York State.</p>
        </div>
        <button className="pause" type="button" data-for="people" aria-label="Pause the film"><span aria-hidden="true" /></button>
      </section>
      <form className="want" id="quick" aria-label="Start your registration">
        <label><span>I want to</span><select id="q-want">
          <option value="visit">see a provider at a hub</option>
          <option value="day">come to a Health Access Day</option>
          <option value="care">join the primary care list</option>
          <option value="provider">see patients through BYOP</option>
          <option value="host">offer a room for a hub</option>
          <option value="county">bring a Health Access Day here</option>
          <option value="partner">partner with SozoRock® Health</option>
          <option value="ask">ask a question</option>
        </select></label>
        {" "}
        <label><span>in<span className="vh"> your county or ZIP Code</span></span><input id="q-place" type="text" autoComplete="off" placeholder="your county or ZIP Code" maxLength={60} /></label>
        {" "}
        <button className="btn" type="submit">Register</button>
      </form>
      <section className="truth">
        <p className="big"><b>1 in 4 New Yorkers</b> live where primary care is <span className="nb">short.</span> We bring care to places people already know: the <span className="nb"><i className="pill" data-i="reader" />library,</span> the <span className="nb"><i className="pill" data-i="community" />community</span> center and <span className="nb"><i className="pill" data-i="home" />home.</span></p>
        <p className="src"><a href="https://data.hrsa.gov/topics/health-workforce/shortage-areas" rel="noopener noreferrer">Health Resources and Services Administration</a>, September 2026, and Census Bureau, 2024.</p>
      </section>
      <section id="barriers">
        <div className="top">
          <h2 id="bar-h"><span className="ln">Care gets missed for many reasons.</span> <span className="ln">We plan for each one.</span></h2>
          <div className="step">
            <button type="button" data-d="-1" aria-label="Earlier barriers"><Arrow /></button>
            <button type="button" data-d="1" aria-label="More barriers"><Arrow /></button>
          </div>
        </div>
        <ul tabIndex={0} aria-labelledby="bar-h">
          <li>
            <b>51 of 62</b>
            <p>New York counties have fewer primary care doctors for their people than the state as a whole.</p>
            <a href="#hubs">Hubs bring the provider</a>
          </li>
          <li>
            <b>1.3 million</b>
            <p>adults in New York do not have a reliable way to get where they need to go.</p>
            <a href="#care">Primary care with help to travel</a>
          </li>
          <li>
            <b>1 in 4</b>
            <p>rural homes in New York has no fast internet for a video visit.</p>
            <a href="#hubs">Secure Wi-Fi in every hub</a>
          </li>
          <li>
            <b>2.55 million</b>
            <p>New Yorkers do not speak English very well.</p>
            <a href="#day">Interpretation on the day</a>
          </li>
          <li>
            <b>6 in 10</b>
            <p>deaths in New York are tied to chronic illness, and a screening can find some of it early.</p>
            <a href="#day">Screenings close to home</a>
          </li>
          <li>
            <b>38 in 100</b>
            <p>U.S. adults with a family income under $25,000 skipped care in 2025 because of the cost.</p>
            <a href="#care">Care for people in financial need</a>
          </li>
          <li>
            <b>3.6 million</b>
            <p>New Yorkers are 65 or older, and a long trip gets harder with age.</p>
            <a href="#hubs">Home Hub, from where you live</a>
          </li>
        </ul>
        <p className="src"><a href="https://www.countyhealthrankings.org/health-data/new-york" rel="noopener noreferrer">County Health Rankings, 2025</a>; <a href="https://www.cdc.gov/places/" rel="noopener noreferrer">CDC PLACES, 2025 release</a>; <a href="https://nyhealthfoundation.org/resource/data-brief-the-state-of-primary-care-in-new-york-a-2025-data-update/" rel="noopener noreferrer">New York Health Foundation and Primary Care Development Corporation, 2026</a>; <a href="https://www.federalreserve.gov/publications/2026-economic-well-being-of-us-households-in-2025-economic-hardships.htm" rel="noopener noreferrer">Federal Reserve, May 2026</a>; Census Bureau, 2020 to 2024.</p>
      </section>
      <section id="hubs">
        <div className="head">
          <h2>Meet your provider from a private room near you.</h2>
          <p>A Health Equity Hub takes away the long drive and the weak signal. It puts a quiet room, a SozoRock secure tablet and secure Wi-Fi inside a place you already trust.</p>
        </div>
        <div className="room" id="room">
          <div className="stage">
            <picture>
              <source media="(max-width:719px)" srcSet="/site/i/room-m.webp" />
              <img src="/site/i/room.webp" alt="A bright private room with two armchairs, bookshelves and a round table. On the table, a SozoRock secure tablet shows a provider." width="1280" height="720" loading="lazy" />
            </picture>
            <video id="walk" muted playsInline preload="none" aria-hidden="true" tabIndex={-1} />
            <button type="button" className="dot d0" data-k="0" tabIndex={-1} aria-hidden="true" />
            <button type="button" className="dot d1" data-k="1" tabIndex={-1} aria-hidden="true" />
            <button type="button" className="dot d2" data-k="2" tabIndex={-1} aria-hidden="true" />
            <button type="button" className="dot d3" data-k="3" tabIndex={-1} aria-hidden="true" />
          </div>
          <div className="inside">
            <div className="tabs" role="group" aria-label="What is in the room">
              <button type="button" aria-pressed="true">Secure tablet</button>
              <button type="button" aria-pressed="false">Privacy</button>
              <button type="button" aria-pressed="false">Trusted place</button>
              <button type="button" aria-pressed="false">Next step</button>
            </div>
            <div id="inside" aria-live="polite">
              <p>Your provider joins by video on a SozoRock secure tablet. The visit is not recorded, and no patient record stays on the tablet.</p>
              <p hidden>The door closes and the visit is yours. Your health record stays with your own provider, not with us.</p>
              <p hidden>Hubs sit inside places people already use, such as a public library, and bring their own secure Wi-Fi.</p>
              <p hidden>Every provider has a plan for follow-up before the visit starts, so you leave knowing what comes next.</p>
            </div>
          </div>
        </div>
        <div className="three" id="three">
          <article className="on">
            <img src="/site/i/reader.webp" srcSet="/site/i/reader-m.webp 720w, /site/i/reader.webp 1400w" sizes="(max-width:819px) 94vw, 62vw" alt="A man reads at a table in a public library" loading="lazy" width="1400" height="738" />
            <button type="button" aria-expanded="true"><span>Library Hub</span></button>
            <div>
              <h3>Library Hub</h3>
              <p>Reserve a private room in a public library, by appointment. Tell us your county and we will write to you when a room is ready there.</p>
              <a className="btn" href="#register" data-want="visit" data-note="Library Hub">Register for a Library Hub</a>
            </div>
          </article>
          <article>
            <img src="/site/i/community.webp" srcSet="/site/i/community-m.webp 720w, /site/i/community.webp 1400w" sizes="(max-width:819px) 200px, (max-width:1100px) 720px, 62vw" alt="Neighbors talk around tables in a bright community space" loading="lazy" width="1400" height="788" />
            <button type="button" aria-expanded="false"><span>Community Hub</span></button>
            <div>
              <h3>Community Hub</h3>
              <p>Meet a provider at a scheduled event, in a place your community already uses.</p>
              <a className="btn" href="#register" data-want="visit" data-note="Community Hub">Register for a Community Hub</a>
            </div>
          </article>
          <article>
            <img src="/site/i/home.webp" srcSet="/site/i/home-m.webp 720w, /site/i/home.webp 1400w" sizes="(max-width:819px) 200px, (max-width:1100px) 720px, 62vw" alt="An older man uses a tablet at his kitchen table" loading="lazy" width="1400" height="788" />
            <button type="button" aria-expanded="false"><span>Home Hub</span></button>
            <div>
              <h3>Home Hub</h3>
              <p>Now in development. It will help you use your provider’s platform from home, if travel is hard. It is not a home care service.</p>
              <a className="btn" href="#register" data-want="visit" data-note="Home Hub">Register your interest</a>
            </div>
          </article>
        </div>
        <p className="morep"><a href="/health-equity-hubs" className="more">See how a visit works<Arrow /></a></p>
      </section>
      <section id="day">
        <span id="health-access-day" />
        <div className="head">
          <h2>Health Access Day is coming to all ten regions of New York.</h2>
          <p>A hub helps when you know you need care. Many people do not know yet, because distance, cost, long waits, language and too few nurses and doctors keep them from a first check. So for one day, we bring screenings, health education and interpretation to them, starting where chronic illness runs highest.</p>
        </div>
        <div className="year" id="year">
          <div>
            <h3>First quarter<span>January to March 2027</span></h3>
            <button type="button" aria-pressed="true">Capital Region</button>
          </div>
          <div>
            <h3>Second quarter<span>April to June 2027</span></h3>
            <button type="button" aria-pressed="false">Mohawk Valley</button>
            <button type="button" aria-pressed="false">North Country</button>
            <button type="button" aria-pressed="false">Central New York</button>
          </div>
          <div>
            <h3>Third quarter<span>July to September 2027</span></h3>
            <button type="button" aria-pressed="false">Southern Tier</button>
            <button type="button" aria-pressed="false">Finger Lakes</button>
            <button type="button" aria-pressed="false">Western New York</button>
          </div>
          <div>
            <h3>Fourth quarter<span>October to December 2027</span></h3>
            <button type="button" aria-pressed="false">Mid-Hudson</button>
            <button type="button" aria-pressed="false">New York City</button>
            <button type="button" aria-pressed="false">Long Island</button>
          </div>
        </div>
        <div id="region" aria-live="polite">
          <div className="region" data-r="Capital Region">
            <p className="num">26%</p>
            <div>
              <h3><small>Capital Region</small>of people in Columbia County are 65 or older.</h3>
              <p className="why">Six of the eight counties here have fewer doctors for their people than the state does.</p>
              <p className="fix">Screenings and health education close to home, so an older neighbor can skip the long drive.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Mohawk Valley" hidden>
            <p className="num">36%</p>
            <div>
              <h3><small>Mohawk Valley</small>of adults have high blood pressure, more than in any other region.</h3>
              <p className="why">It can harm the heart for years before anyone feels it.</p>
              <p className="fix">Early screening by licensed providers, in places neighbors already go.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="North Country" hidden>
            <p className="num">1,652</p>
            <div>
              <h3><small>North Country</small>people for each primary care doctor, the most of any region.</h3>
              <p className="why">In Hamilton County, 1 in 3 people is 65 or older.</p>
              <p className="fix">A day of care nearby, and licensed providers from across New York through BYOP.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Central New York" hidden>
            <p className="num">4 of 5</p>
            <div>
              <h3><small>Central New York</small>counties here have fewer primary care doctors for their people than the state does.</h3>
              <p className="why">Nursing programs here also trained 81 fewer new nurses in 2024 than in 2020.</p>
              <p className="fix">Screenings, plain answers about prevention and a clear next step, all in one day.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Southern Tier" hidden>
            <p className="num">18.5%</p>
            <div>
              <h3><small>Southern Tier</small>of people in Broome County live in poverty.</h3>
              <p className="why">In Delaware County, more than 1 in 4 people are 65 or older, often on a fixed income.</p>
              <p className="fix">A screening in the community, and the Primary Care Access Program for people with a chronic illness and financial need.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Finger Lakes" hidden>
            <p className="num">9,830</p>
            <div>
              <h3><small>Finger Lakes</small>people for each primary care doctor in Orleans County, the most in the state.</h3>
              <p className="why">In Yates County, 1 in 5 homes has no internet, so a video visit from home is out of reach.</p>
              <p className="fix">A licensed provider for the day, and a Health Equity Hub with its own secure Wi-Fi.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Western New York" hidden>
            <p className="num">3,590</p>
            <div>
              <h3><small>Western New York</small>people for each primary care doctor in Allegany County. Across the state it is 1,210.</h3>
              <p className="why">All five counties fall behind the state, and distance adds to the wait.</p>
              <p className="fix">Screenings nearby, and a private room to meet a provider after the day ends.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Mid-Hudson" hidden>
            <p className="num">1 in 5</p>
            <div>
              <h3><small>Mid-Hudson</small>people in Rockland County speak limited English.</h3>
              <p className="why">To the northwest, Sullivan County has 3,980 people for each primary care doctor.</p>
              <p className="fix">Interpreters on the day, so no one misses care because of words.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="New York City" hidden>
            <p className="num">698,000</p>
            <div>
              <h3><small>New York City</small>adults do not have a reliable way to get where they need to go.</h3>
              <p className="why">The city also has more diabetes than any other region.</p>
              <p className="fix">Care on a street people know. The Primary Care Access Program also helps with transportation.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
          <div className="region" data-r="Long Island" hidden>
            <p className="num">293,000</p>
            <div>
              <h3><small>Long Island</small>people speak limited English.</h3>
              <p className="why">Suffolk County has 1,380 people for each primary care doctor. Nassau, next door, has 720.</p>
              <p className="fix">Interpreters and health education in words people know.</p>
              <a className="btn w" href="#register" data-want="county">Request a Health Access Day</a>
            </div>
          </div>
        </div>
        <p className="morep"><a href="/health-access-day" className="more">Find your county’s turn<Arrow /></a></p>
        <p className="src">The 2027 schedule is tentative. We will set each date and place with the community that hosts it. All care is delivered by licensed providers. Counties get totals only, never names, to use in their community health plans. Figures: <a href="https://www.countyhealthrankings.org/health-data/new-york" rel="noopener noreferrer">County Health Rankings, 2025</a>; <a href="https://www.cdc.gov/places/" rel="noopener noreferrer">CDC PLACES, 2025 release</a>; Census Bureau, 2020 to 2024; <a href="https://www.chwsny.org/wp-content/uploads/2026/03/NY-RN-Education-Report-FINAL.pdf" rel="noopener noreferrer">Center for Health Workforce Studies</a>, nursing graduates, 2020 and 2024.</p>
      </section>
      <section id="care">
        <figure>
          <img src="/site/i/care.webp" srcSet="/site/i/care-m.webp 720w, /site/i/care.webp 1400w" sizes="(max-width:819px) 95vw, 55vw" alt="A doctor with a clipboard talks with a girl and her mother on a sofa" loading="lazy" width="1400" height="788" />
        </figure>
        <div>
          <h2>A doctor who knows your name and your history.</h2>
          <p>A screening can find a problem, but it takes steady care to keep it from growing. More than 4 in 10 New York adults live with a chronic illness, and the Primary Care Access Program connects people who need it most with primary care, telehealth between visits and help with transportation.</p>
          <p className="who">You may join the list if you live in New York State, are <b>64 or younger</b>, live with a <b>chronic illness</b> such as diabetes or high blood pressure, and have <b>financial need</b>.</p>
          <a className="btn" href="#register" data-want="care">Join the primary care list</a>
          <p className="morep"><a href="/primary-care-access" className="more">See what one year includes<Arrow /></a></p>
          <p className="src">Joining the list does not enroll you or promise a place. The program is not health insurance. Figure: <a href="https://nyhealthfoundation.org/resource/data-brief-the-state-of-primary-care-in-new-york-a-2025-data-update/" rel="noopener noreferrer">New York Health Foundation and Primary Care Development Corporation, 2026</a>.</p>
        </div>
      </section>
      <section id="byop">
        <div className="head">
          <h2>Providers, bring your own platform.</h2>
          <p>Every hub needs licensed providers, and many counties have too few. With BYOP you see patients on the telehealth platform you already use, and we supply the room. There is no cost to you and no agreement to sign.</p>
        </div>
        <div className="join">
          <div className="a">
            <img src="/site/i/doctor.webp" srcSet="/site/i/doctor-m.webp 405w, /site/i/doctor.webp 788w" sizes="(max-width:819px) 45vw, 24vw" alt="A smiling doctor at a laptop" loading="lazy" width="788" height="1400" />
            <p><b>You bring</b>Your license, your platform, your patient records and every clinical decision.</p>
          </div>
          <div className="b">
            <p><b>We bring</b>A private room in a trusted place, a SozoRock secure tablet and secure Wi-Fi.</p>
            <img src="/site/i/tablet.webp" srcSet="/site/i/tablet-m.webp 720w, /site/i/tablet.webp 1400w" sizes="(max-width:819px) 45vw, 24vw" alt="A patient talks with a provider on a tablet" loading="lazy" width="1400" height="738" />
          </div>
        </div>
        <p className="morep two-act"><a className="btn" href="#register" data-want="provider">Register as a provider</a><a href="/providers" className="more">See the six requirements<Arrow /></a></p>
      </section>
      <section id="libraries">
        <div className="film">
          <img src="/site/i/library.webp" srcSet="/site/i/library-m.webp 720w, /site/i/library.webp 1400w" sizes="(max-width:819px) 95vw, 100vw" alt="A large public library with books from floor to ceiling" loading="lazy" width="1400" height="742" />
          <video id="library" muted loop playsInline preload="none" aria-hidden="true" tabIndex={-1} />
        </div>
        <div className="card">
          <h2>One quiet room can bring care to a whole community.</h2>
          <p>Libraries see the need up close. In a survey of western and central New York, 49 of 53 said a telehealth site in the community would help. If your library or community center has a private room, we bring the SozoRock secure tablet and secure Wi-Fi.</p>
          <a className="btn" href="#register" data-want="host">Offer a room</a>
          <p className="morep"><a href="/libraries" className="more">See what a room needs<Arrow /></a></p>
          <p className="src"><a href="https://pmc.ncbi.nlm.nih.gov/articles/PMC12604070/" rel="noopener noreferrer">Journal of the Medical Library Association, October 2025</a></p>
        </div>
        <button className="pause" type="button" data-for="library" aria-label="Pause the film"><span aria-hidden="true" /></button>
      </section>
      <section id="insights">
        <div className="head">
          <h2><span className="ln">New York has set health goals for 2030.</span> <span className="ln">We plan our work around them.</span></h2>
          <p>Every county sets its own goals too. Our map compares all 62 on doctors, age, illness, rides, internet and cost, so county leaders, partners and funders can see where support is needed most.</p>
        </div>
        <ul className="goals">
          <li>
            <div className="dial">
              <svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" strokeWidth="13" transform="rotate(-90 50 50)">
                <circle cx="50" cy="50" r="42" stroke="#A9C7F7" />
                <circle cx="50" cy="50" r="42" stroke="#071D3B" strokeDasharray="217.4 400" />
                <circle cx="50" cy="50" r="42" stroke="#0644AD" strokeDasharray="206.1 400" />
              </g></svg>
              <p><b>78.1%</b>in 2023</p>
            </div>
            <div>
              <h3>Goal: 82.4% by 2030</h3>
              <p>Adults 35 and older who had a blood sugar test in the past year.</p>
              <p className="ours">Health Access Day brings prevention and screenings close to home.</p>
            </div>
          </li>
          <li>
            <div className="dial">
              <svg viewBox="0 0 100 100" aria-hidden="true"><g fill="none" strokeWidth="13" transform="rotate(-90 50 50)">
                <circle cx="50" cy="50" r="42" stroke="#A9C7F7" />
                <circle cx="50" cy="50" r="42" stroke="#071D3B" strokeDasharray="215.6 400" />
                <circle cx="50" cy="50" r="42" stroke="#0644AD" strokeDasharray="203.2 400" />
              </g></svg>
              <p><b>77.0%</b>in 2023</p>
            </div>
            <div>
              <h3>Goal: 81.7% by 2030</h3>
              <p>Adults with high blood pressure who take medicine to control it.</p>
              <p className="ours">The Primary Care Access Program gives people steady care through the year.</p>
            </div>
          </li>
        </ul>
        <p className="morep two-act"><a href="/insights" className="btn">Open the county map</a><a className="more" href="#register" data-want="partner">Partner with us<Arrow /></a></p>
        <p className="src">State goals, not our results: <a href="https://healthweb-back.health.ny.gov/prevention/prevention_agenda/2025-2030/docs/prevention_agenda_plan.pdf" rel="noopener noreferrer">New York State Prevention Agenda, 2025 to 2030</a>.</p>
        <h3 className="res">Research that starts with a real county.</h3>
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
