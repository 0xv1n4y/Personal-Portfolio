import Image from "next/image";
import Link from "next/link";
import { FiArrowRight, FiLock } from "react-icons/fi";
import data from "../data/data.json";
import Reveal from "./Reveal";
import VtmsVisual from "./VtmsVisual";
import EmrVisual from "./EmrVisual";

export function CaseMedia({ study }) {
  if (study.visual === "emr") return <><EmrVisual /><p className="caption">How Visit Steps guides a patient from reception to the doctor.</p></>;
  if (study.visual === "vtms") return <><VtmsVisual /><p className="caption">How a school request becomes a ranked list of volunteer teachers.</p></>;
  return <><div className="shot"><Image src={study.image} alt={`${study.short}: system overview slide`} width={1100} height={619} /></div><p className="caption">The three parts: classroom app, cloud server, Trust dashboard.</p></>;
}

export default function CaseStudies() {
  return <section className="notebook" id="case-studies">
    <div className="shell">
      <Reveal className="notebook-head">
        <p className="eyebrow">Case studies · Swashodhan Trust</p>
        <h2 className="h2">Three real problems, and what I built.</h2>
        <p className="lede">Each one started with a problem in the Trust's hospital or classrooms. I designed, built and tested them end to end.</p>
      </Reveal>
      {data.caseStudies.map((study) => <Reveal key={study.id}><article className="case">
        <div>
          <p className="case-status">{study.status}</p>
          <h3>{study.name}</h3>
          <p className="case-org">{study.org}</p>
          <div className="case-step"><h4>The problem</h4><p>{study.problem}</p></div>
          <div className="case-step"><h4>What I built</h4><ul>{study.built.map((b) => <li key={b}>{b}</li>)}</ul></div>
          <div className="case-step"><h4>Where it stands</h4><p className="case-result">{study.result}</p></div>
          <ul className="tags" aria-label="Technology used">{study.stack.map((s) => <li key={s}>{s}</li>)}</ul>
          <div className="case-links">
            <Link className="btn btn-ink" href={`/case/${study.id}`}>Read the full case study <FiArrowRight /></Link>
            <span className="private"><FiLock aria-hidden="true" /> {study.source}</span>
          </div>
        </div>
        <div className="case-media"><CaseMedia study={study} /></div>
      </article></Reveal>)}
    </div>
  </section>;
}
