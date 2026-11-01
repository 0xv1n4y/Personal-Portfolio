import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { FiArrowLeft, FiDownload, FiLock } from "react-icons/fi";
import data from "../../../data/data.json";
import { CaseMedia } from "@/components/CaseStudies";

export function generateStaticParams() {
  return data.caseStudies.map((s) => ({ "case-id": s.id }));
}

export async function generateMetadata({ params }) {
  const { "case-id": id } = await params;
  const study = data.caseStudies.find((s) => s.id === id);
  return study ? { title: `${study.short} case study | Vinay Surisetty`, description: study.problem } : {};
}

export default async function CasePage({ params }) {
  const { "case-id": id } = await params;
  const study = data.caseStudies.find((s) => s.id === id);
  if (!study) notFound();

  return <main className="detail notebook" style={{ paddingTop: 110 }}><div className="shell">
    <Link className="detail-back" href="/#case-studies"><FiArrowLeft /> Back to case studies</Link>
    <p className="case-status">{study.status}</p>
    <h1>{study.name}</h1>
    <p className="case-org">{study.org}</p>
    <div className="detail-body" style={{ marginTop: 30 }}>
      <div>
        <div className="case-step"><h4>The problem</h4><p>{study.problem}</p></div>
        <div className="case-step"><h4>What I built</h4><ul>{study.built.map((b) => <li key={b}>{b}</li>)}</ul></div>
        <div className="case-step"><h4>Where it stands</h4><p className="case-result">{study.result}</p></div>
        <div className="case-media" style={{ position: "static", marginTop: 30 }}><CaseMedia study={study} /></div>
        {study.gallery.length > 0 && <div className="gallery">{study.gallery.map((src) => <Image key={src} src={src} alt={`${study.short}: slide from the project overview`} width={1100} height={619} />)}</div>}
      </div>
      <aside className="detail-side">
        <h2>Technology used</h2>
        <ul className="tags">{study.stack.map((s) => <li key={s}>{s}</li>)}</ul>
        <p className="private-note"><FiLock aria-hidden="true" /><span>{study.source}. Happy to walk through the code and architecture in an interview.</span></p>
        <div className="detail-actions"><a className="btn btn-marigold" href={data.links.resume} target="_blank" rel="noreferrer">Resume <FiDownload /></a></div>
      </aside>
    </div>
  </div></main>;
}
