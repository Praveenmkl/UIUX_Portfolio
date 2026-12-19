import { APP_ROUTES } from "../../../utils/router.js";
import "./WadakaruDetail.css";

import hero from "./wadakaru_casestudy/assets/wadakaru thumbail.webp";
import persona from "./wadakaru_casestudy/assets/persona.png";
import onboarding from "./wadakaru_casestudy/assets/onboarding.webp";
import home from "./wadakaru_casestudy/assets/home.webp";
import profile from "./wadakaru_casestudy/assets/profile.webp";
import booking from "./wadakaru_casestudy/assets/booking.webp";
import sent from "./wadakaru_casestudy/assets/sent.webp";

const screens = [
  ["01 / Onboarding", "Introduce the service promise.", onboarding],
  ["02 / Home", "Explore categories and nearby professionals.", home],
  ["03 / Profile", "Review illustrative credibility cues.", profile],
  ["04 / Booking", "Choose a preferred time and describe the issue.", booking],
  ["05 / Request sent", "See a summary while confirmation is pending.", sent],
];
const journey = [
  ["Discover", "Find a nearby professional", "Is help available near me?", "Location and service categories"],
  ["Evaluate", "Judge the provider", "Can I trust this person?", "Profile, experience, sample review"],
  ["Decide", "Check price and choose", "What might it cost?", "Hourly rate beside the action"],
  ["Request", "Describe the job", "Have I included enough?", "Date, slot, location, issue"],
  ["Wait", "Understand next step", "Is it confirmed?", "Sent state and summary"],
];

export default function WadakaruDetail({ onRouteClick }) {
  const route = (event, path) => onRouteClick?.(event, path);
  return <article className="shell page-section work-detail wad-ux" aria-labelledby="wad-title">
    <div className="page-divider" />
    <div className="work-detail-topbar"><a href={APP_ROUTES.WORK} className="work-detail-back" onClick={e => route(e, APP_ROUTES.WORK)}>← Back to Work</a></div>
    <header className="wad-hero" id="top">
      <p className="wad-eyebrow">Wadakaru.lk · UX/UI case study · Sri Lanka</p>
      <h1 id="wad-title">Find trusted help for your home.</h1>
      <p>A mobile experience concept for finding local service professionals and sending a booking request.</p>
      <span className="wad-badge">Self-initiated concept · Not a live product</span>
      <div className="wad-meta">{[["ROLE","UI/UX Designer"],["PLATFORM","Mobile app"],["TOOLS","Figma"],["DELIVERABLE","5 screens"]].map(([a,b])=><div key={a}><b>{a}</b>{b}</div>)}</div>
      <img className="wad-cover" src={hero} alt="Wadakaru app overview showing home, provider profile and onboarding screens" />
    </header>

    <section className="wad-section" id="overview"><p className="wad-eyebrow">01 / Project overview</p><div className="wad-two"><h2>Finding a pro shouldn’t feel like a project.</h2><div><h3>One focused journey. Five screens.</h3><p>Wadakaru.lk explores how people in Sri Lanka might find a nearby plumber or other home-service professional, review illustrative trust cues and hourly pricing, and send a service request.</p><aside>Scope boundary: the journey ends when a request is sent and awaits the professional’s confirmation — not when a booking is confirmed.</aside></div></div><div className="wad-cards">{[["THE CONTEXT","Finding help","Word of mouth and phone calls may make comparing providers inconvenient. This is an initial assumption, not a validated finding."],["THE CHALLENGE","Making a decision","Show proximity, experience, sample ratings and hourly price without overloading the interface."],["THE INTENTION","Clear next steps","Collect date, time, location and issue details, then make the pending status unmistakable."]].map(([a,b,c])=><div key={a}><small>{a}</small><h3>{b}</h3><p>{c}</p></div>)}</div></section>

    <section className="wad-section" id="process"><p className="wad-eyebrow">02 / Design process</p><h2>From an assumption to a tangible flow.</h2><p>This process visualization does not imply interviews or usability testing took place.</p><div className="wad-process">{[["FRAME","Define the problem","Initial hypothesis & scope"],["MODEL","Illustrative persona","Assumed user needs"],["STRUCTURE","Map the journey","Task flow & sitemap"],["DESIGN","Build the screens","Five high-fidelity views"],["REVIEW","Self-audit","Copy & consistency issues"]].map(([a,b,c],i)=><div key={a}><b>0{i+1}</b><small>{a}</small><strong>{b}</strong><p>{c}</p></div>)}</div><h3 className="wad-question">How might we help someone evaluate a nearby home-service professional and send a clear booking request with minimal effort?</h3></section>

    <section className="wad-section" id="persona"><p className="wad-eyebrow">03 / Illustrative persona</p><h2>Meet Nimali.</h2><p>A scenario-based persona for design exploration, not derived from interviews. The AI-generated portrait is not a research participant.</p><div className="wad-persona"><img src={persona} alt="AI-generated illustrative portrait of Nimali"/><div><span className="wad-badge">Illustrative · Not research-derived</span><h3>Nimali, 34</h3><p>Teacher & parent · Galle, Sri Lanka</p><blockquote>“I want to know who is coming to my home before I request a service.”</blockquote><div className="wad-two"><div><h4>Goals</h4><ul><li>Find help nearby</li><li>Compare credibility cues</li><li>Understand the hourly rate</li></ul></div><div><h4>Assumed frustrations</h4><ul><li>Unclear costs</li><li>Repeated calls</li><li>Uncertainty about the provider</li></ul></div></div><small>Scenario: a leaking kitchen sink; Nimali wants a plumber for a preferred morning slot. Illustrative, not interview evidence.</small></div></div></section>

    <section className="wad-section" id="journey"><p className="wad-eyebrow">04 / Assumed customer journey</p><h2>Five moments. One clear outcome.</h2><p>Proposed journey based on the screens, not observed behavior.</p><div className="wad-journey">{journey.map(([title,goal,question,response],i)=><article key={title}><b>0{i+1}</b><h3>{title}</h3><small>USER GOAL</small><p>{goal}</p><small>ASSUMED QUESTION</small><p>{question}</p><small>DESIGN RESPONSE</small><p>{response}</p></article>)}</div></section>

    <section className="wad-section"><p className="wad-eyebrow">05 / Information architecture</p><h2>A focused request flow.</h2><p>The endpoint is a request sent, not a completed appointment.</p><div className="wad-flow">{["Onboarding","Home","Worker Profile","Booking Details","Request Sent"].map((x,i)=><div key={x}><b>0{i+1}</b>{x}</div>)}</div><p>Other tabs and “View Booking” are visible in the concept, but their destinations are outside this flow.</p></section>

    <section className="wad-section" id="solution"><p className="wad-eyebrow">06 / The solution</p><h2>Five screens, one continuous story.</h2><div className="wad-screens">{screens.map(([title,copy,img])=><article key={title}><img src={img} alt={`Wadakaru ${title.toLowerCase()} screen`} loading="lazy"/><h3>{title}</h3><p>{copy}</p></article>)}</div><div className="wad-decisions">{[[home,"01","Local discovery, up front.","Location, categories and nearby providers help people compare options in one place.","Copy audit: clarify “Near on you” and whether search finds places or services."],[profile,"02","Credibility before commitment.","Work photo, experience, review and hourly rate appear before the request action. These trust cues are illustrative and need verification.","Resolve inconsistent review pronouns and rating labels; don’t present “Licensed” as verified fact."],[booking,"03","Only the details needed.","The request form focuses on preferred date, time, location and issue, with an estimate and price caveat.","Consider “Send Booking Request” instead of “Continue”. A selected slot is a preference, not confirmed availability."],[sent,"04","Sent is not booked.","A summary distinguishes a sent request from a confirmed appointment.","Make awaiting professional confirmation explicit; the “View Booking” destination is outside scope."]].map(([img,n,title,copy,note])=><article key={n}><img src={img} alt={title} loading="lazy"/><div><span className="wad-badge">Design decision / {n}</span><h3>{title}</h3><p>{copy}</p><aside>{note}</aside></div></article>)}</div></section>

    <section className="wad-section"><p className="wad-eyebrow">07 / Visual language</p><h2>Warm, clear, recognizable.</h2><p>Approximate colors sampled from screenshots; these are documentation references, not verified Figma tokens.</p><div className="wad-swatches">{[["#FFBE0C","#ffbe0c"],["#FFC245","#ffc245"],["#FFF5D9","#fff5d9"],["#111111","#111"],["#6B7280","#6b7280"]].map(([x,c])=><div style={{background:c,color:c==="#111"||c==="#6b7280"?"white":"#171717"}} key={x}>{x}</div>)}</div><p>Next iteration: consolidate CTA yellows and verify typography, spacing and component styles in Figma.</p></section>

    <section className="wad-section" id="reflection"><p className="wad-eyebrow">08 / Reflection & next steps</p><h2>A concept designed. Not yet validated.</h2><div className="wad-two"><div><h3>What was completed</h3><p>Initial problem framing, illustrative persona, assumed journey, sitemap, task flow, five high-fidelity screens and a self-audit.</p></div><div><h3>What has not been demonstrated</h3><p>No user interviews, moderated usability tests, validated insights or measured outcomes are presented. This is a self-initiated concept.</p></div></div><div className="wad-test"><div><small>PLANNED · NOT YET TESTED</small><h3>Usability test: send a plumber request</h3><p>When a clickable prototype is ready, ask potential users to try the core task. This is proposed; no test results are available.</p></div><div><h3>Task to try</h3><p>“Your kitchen sink is leaking. Find a plumber you would consider and send a request for a morning time.” Observe how people compare providers, understand price, choose a preferred slot and interpret the sent state.</p><ul><li>Where do they hesitate or need more information?</li><li>Do they understand the time is a preference?</li><li>Can they tell if the service is booked or awaiting confirmation?</li></ul></div></div><div className="wad-next">{[["01 / Validate","Interview representative users to test assumptions."],["02 / Test","Observe people attempting the request task."],["03 / Refine","Fix microcopy, rating consistency and visual tokens."],["04 / Extend","Design empty, error, loading and pending states."]].map(([a,b])=><div key={a}><h3>{a}</h3><p>{b}</p></div>)}</div></section>

    <footer className="wad-footer"><p className="wad-eyebrow">Wadakaru.lk / UX/UI Case Study</p><h2>Good service starts with a clear request.</h2><p>A self-initiated mobile concept for Sri Lanka, designed for exploration and awaiting research validation.</p><a className="wad-back-top" href="#top">Back to top ↑</a></footer>
  </article>;
}
