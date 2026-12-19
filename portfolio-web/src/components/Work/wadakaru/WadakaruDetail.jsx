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
  ["01 / Onboarding", "Introduce the service and communicate its purpose.", onboarding],
  ["02 / Home", "Explore service categories and nearby professionals.", home],
  ["03 / Worker Profile", "Review illustrative experience, ratings, and hourly pricing.", profile],
  ["04 / Booking Details", "Choose a preferred date and time, provide a location, and describe the issue.", booking],
  ["05 / Request Sent", "Review submitted details and understand that confirmation is pending.", sent],
];

const priorities = [
  ["Discover with ease.", "Help users explore relevant services and nearby professionals."],
  ["Evaluate with confidence.", "Present experience, sample ratings, and pricing in an understandable format."],
  ["Request with clarity.", "Collect essential details and communicate that professional confirmation is still pending."],
];

const decisions = [
  [home, "01", "Local discovery, up front.", "Location-based discovery and service categories provide a starting point for finding relevant professionals."],
  [profile, "02", "Credibility before commitment.", "Profiles present sample credibility cues and pricing before a request is submitted. These details are illustrative, not verified provider information."],
  [booking, "03", "A focused request form.", "The booking screen concentrates on the information needed to communicate a service request without unnecessary steps."],
  [sent, "04", "Sent doesn't mean confirmed.", "The final screen distinguishes a submitted request from a confirmed appointment and communicates the next step accurately."],
];

export default function WadakaruDetail({ onRouteClick }) {
  const route = (event, path) => onRouteClick?.(event, path);
  return <article className="shell page-section work-detail wad-ux" aria-labelledby="wad-title">
    <div className="page-divider" />
    <div className="work-detail-topbar"><a href={APP_ROUTES.WORK} className="work-detail-back" onClick={e => route(e, APP_ROUTES.WORK)}>← Back to Work</a></div>
    <header className="wad-hero" id="top">
      <p className="wad-eyebrow">Wadakaru.lk · UX/UI Case Study · Sri Lanka</p>
      <h1 id="wad-title">Finding trusted help, made simpler.</h1>
      <p>A self-initiated mobile app concept exploring how people in Sri Lanka can discover local home-service professionals, evaluate provider information, and send a service request with greater clarity.</p>
      <div className="wad-meta">{[["ROLE", "UI/UX Designer"], ["TOOLS", "Figma"], ["DELIVERABLE", "Five high-fidelity mobile screens"], ["PROJECT TYPE", "Self-initiated concept"]].map(([label, value]) => <div key={label}><b>{label}</b>{value}</div>)}</div>
      <img className="wad-cover" src={hero} alt="Wadakaru app overview showing home, provider profile and onboarding screens" />
    </header>

    <section className="wad-section" id="opportunity"><p className="wad-eyebrow">01 / The Opportunity</p><h2>Finding home-service help should feel straightforward.</h2><div className="wad-two"><p>Finding a suitable professional may involve recommendations, phone calls, and uncertainty about pricing or availability.</p><p>Wadakaru.lk explores a more structured mobile experience where users can discover professionals, review illustrative credibility information, and submit a request in one continuous journey.</p></div><p className="wad-note">These challenges are initial design assumptions, not validated research findings.</p></section>

    <section className="wad-section" id="challenge"><p className="wad-eyebrow">02 / The Design Challenge</p><h2>How might we simplify the journey from finding a professional to sending a clear service request?</h2><div className="wad-cards">{priorities.map(([title, copy]) => <article key={title}><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section className="wad-section" id="approach"><p className="wad-eyebrow">03 / Design Approach</p><h2>From an initial assumption to a tangible experience.</h2><p>The project followed a focused concept-design process:</p><div className="wad-process">{["Problem Framing", "Illustrative Persona", "User Flow", "Interface Design", "Self-Review"].map((step, i) => <div key={step}><b>0{i + 1}</b><strong>{step}</strong></div>)}</div><p>The process helped organize the proposed experience around a single task: finding a professional and sending a booking request.</p></section>

    <section className="wad-section" id="scenario"><p className="wad-eyebrow">04 / User Scenario</p><h2>Meet Nimali.</h2><p>Nimali is a fictional, scenario-based persona representing a potential home-service customer.</p><div className="wad-persona"><img src={persona} alt="Illustrative portrait representing fictional persona Nimali" loading="lazy"/><div><h3>Nimali, 34</h3><p><strong>Occupation:</strong> Teacher<br/><strong>Location:</strong> Galle, Sri Lanka</p><blockquote>“I want to know who is coming to my home before I request a service.”</blockquote><h4>Scenario</h4><p>Nimali discovers a leaking kitchen sink and wants to find a nearby plumber, review provider details, and request a preferred morning appointment.</p><p className="wad-note">The persona is illustrative and was not developed from user interviews.</p></div></div></section>

    <section className="wad-section" id="solution"><p className="wad-eyebrow">05 / The Proposed Solution</p><h2>One focused journey. Five screens.</h2><div className="wad-screens">{screens.map(([title, copy, img]) => <article key={title}><img src={img} alt={`Wadakaru ${title.toLowerCase()} screen`} loading="lazy"/><h3>{title}</h3><p>{copy}</p></article>)}</div></section>

    <section className="wad-section" id="decisions"><p className="wad-eyebrow">06 / Key Design Decisions</p><h2>Designed around a clear request.</h2><div className="wad-decisions">{decisions.map(([img, number, title, copy]) => <article key={number}><img src={img} alt={`${title} interface example`} loading="lazy"/><div><span className="wad-badge">Design decision / {number}</span><h3>{title}</h3><p>{copy}</p></div></article>)}</div></section>

    <section className="wad-section" id="visual-direction"><p className="wad-eyebrow">07 / Visual Direction</p><h2>Warm, simple, and approachable.</h2><p>The interface explores a warm yellow accent, neutral backgrounds, readable typography, and familiar mobile interaction patterns.</p><p>The visual system aims to keep important actions noticeable while maintaining a clear information hierarchy.</p></section>

    <section className="wad-section" id="reflection"><p className="wad-eyebrow">08 / Reflection</p><h2>A designed concept, ready for validation.</h2><p>Wadakaru.lk helped me explore how a focused mobile journey can connect service discovery, provider evaluation, and booking requests.</p><p>The project includes problem framing, an illustrative persona, an assumed journey, information architecture, five high-fidelity screens, and a self-review.</p><div className="wad-test"><div><h3>Next steps</h3><ul><li>Validate the assumptions through user interviews.</li><li>Test the request flow with a clickable prototype.</li><li>Refine interface copy.</li><li>Design additional interaction states.</li></ul></div></div><p className="wad-note">No user research findings, usability metrics, or measured improvements are claimed for this concept.</p></section>

    <footer className="wad-footer"><p className="wad-eyebrow">Wadakaru.lk · A self-initiated UX/UI concept for Sri Lanka</p><h2>Good service starts with a clear request.</h2><a className="wad-back-top" href="#top">Back to top ↑</a></footer>
  </article>;
}
