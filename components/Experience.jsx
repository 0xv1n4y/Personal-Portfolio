import data from "../data/data.json";
import Reveal from "./Reveal";

export default function Experience() {
  return <section className="block" id="experience">
    <div className="shell exp-grid">
      <Reveal className="exp-about">
        <p className="eyebrow">Experience</p>
        <h2 className="h2">3+ years shipping full-stack products.</h2>
        {data.about.paragraphs.map((p) => <p key={p}>{p}</p>)}
      </Reveal>
      <Reveal delay={80}>
        <ol className="timeline">{data.experience.map((job) => <li key={job.company}>
          <div className="job-head"><h3>{job.role}</h3><span className="job-period">{job.period}</span></div>
          <p className="job-company">{job.company} <span>· {job.place}</span></p>
          <ul>{job.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
        </li>)}</ol>
      </Reveal>
    </div>
  </section>;
}
