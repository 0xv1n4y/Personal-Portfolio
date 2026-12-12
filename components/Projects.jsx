import Image from "next/image";
import Link from "next/link";
import { FiArrowUpRight, FiGithub } from "react-icons/fi";
import data from "../data/data.json";
import Reveal from "./Reveal";

export default function Projects() {
  return <section className="block" id="projects">
    <div className="shell">
      <Reveal>
        <p className="eyebrow">More projects</p>
        <h2 className="h2">Things I&apos;ve built to learn and ship.</h2>
        <p className="lede">Personal and team projects: an AI interview coach, productivity analytics, real-time chat, e-commerce and more. Live links where available.</p>
      </Reveal>
      <div className="work-grid">{data.projects.map((project) => <Reveal key={project.id}><article className="work-card">
        <Link className="thumb" href={project.url} tabIndex={-1} aria-hidden="true">{project.image ? <Image src={project.image} alt="" fill sizes="(max-width: 560px) 100vw, (max-width: 980px) 50vw, 360px" /> : <span className="thumb-text">{project.name}</span>}</Link>
        <div className="work-body">
          <h3><Link href={project.url}>{project.name}</Link></h3>
          <p>{project.summary}</p>
          <ul className="tags">{project.technologies.slice(0, 4).map((t) => <li key={t}>{t}</li>)}</ul>
          <div className="work-links">
            {project.demo && <a href={project.demo} target="_blank" rel="noreferrer">Live demo <FiArrowUpRight /></a>}
            {project.githubLink && <a href={project.githubLink} target="_blank" rel="noreferrer"><FiGithub /> Code</a>}
            <Link href={project.url}>Details</Link>
          </div>
        </div>
      </article></Reveal>)}</div>
    </div>
  </section>;
}
