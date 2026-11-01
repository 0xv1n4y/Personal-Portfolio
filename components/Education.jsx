import data from "../data/data.json";
import Reveal from "./Reveal";

export default function Education() {
  return <section className="block" id="education">
    <div className="shell">
      <Reveal>
        <p className="eyebrow">Education</p>
        <h2 className="h2">Still learning, formally too.</h2>
      </Reveal>
      <Reveal className="edu-grid" delay={80}>{data.education.map((e) => <div className="edu-card" key={e.degree}>
        <h3>{e.degree}</h3>
        <p className="school">{e.school}</p>
        <p className="meta">{e.period} · {e.note}</p>
      </div>)}</Reveal>
      <Reveal delay={120}><ul className="certs" aria-label="Certifications">{data.certifications.map((c) => <li key={c}>{c}</li>)}</ul></Reveal>
    </div>
  </section>;
}
