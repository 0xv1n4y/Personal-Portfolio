import data from "../data/data.json";
import Reveal from "./Reveal";

export default function Skills() {
  return <section className="block skills" id="skills">
    <div className="shell">
      <Reveal>
        <p className="eyebrow">Skills</p>
        <h2 className="h2">The stack I use every day.</h2>
      </Reveal>
      <Reveal className="skill-grid" delay={80}>{data.skills.map((group) => <div className="skill-card" key={group.group}>
        <h3>{group.group}</h3>
        <ul className="tags">{group.items.map((item) => <li key={item}>{item}</li>)}</ul>
      </div>)}</Reveal>
    </div>
  </section>;
}
