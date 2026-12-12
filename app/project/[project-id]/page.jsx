import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiArrowUpRight, FiGithub } from "react-icons/fi";
import data from "../../../data/data.json";

export function generateStaticParams() {
  return data.projects.map((p) => ({ "project-id": p.id }));
}

export async function generateMetadata({ params }) {
  const { "project-id": id } = await params;
  const project = data.projects.find((p) => p.id === id);
  return project ? { title: `${project.name} | Vinay Surisetty`, description: project.summary } : {};
}

export default async function ProjectPage({ params }) {
  const { "project-id": id } = await params;
  const project = data.projects.find((p) => p.id === id);
  if (!project) notFound();

  return <main className="detail"><div className="shell">
    <Link className="detail-back" href="/#projects"><FiArrowLeft /> Back to projects</Link>
    <h1>{project.name}</h1>
    <p className="lede">{project.summary}</p>
    {project.image && <div className="detail-hero"><Image src={project.image} alt={`${project.name} interface`} fill priority sizes="(max-width: 1160px) 100vw, 1160px" /></div>}
    <div className="detail-body">
      <div>
        <p>{project.desc}</p>
        <div className="detail-actions">
          {project.demo && <a className="btn btn-marigold" href={project.demo} target="_blank" rel="noreferrer">Open live demo <FiArrowUpRight /></a>}
          {project.githubLink && <a className="btn btn-ink" href={project.githubLink} target="_blank" rel="noreferrer"><FiGithub /> View code</a>}
        </div>
      </div>
      <aside className="detail-side"><h2>Technology used</h2><ul className="tags">{project.technologies.map((t) => <li key={t}>{t}</li>)}</ul></aside>
    </div>
  </div></main>;
}
