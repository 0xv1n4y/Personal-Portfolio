import Image from "next/image";
import Link from "next/link";
import { FiArrowDown, FiDownload } from "react-icons/fi";
import data from "../data/data.json";

export default function Main() {
  const { home, about, links } = data;
  return <section className="hero" id="home">
    <div className="shell hero-grid">
      <div>
        <p className="hero-role"><strong>{home.role}</strong><span>{home.years}</span><span>{home.stack}</span></p>
        <h1>I find problems in the field and <span className="chalk-mark">build the software</span> that fixes them.</h1>
        <p className="hero-intro">{home.intro}</p>
        <div className="hero-actions">
          <Link className="btn btn-marigold" href="/#case-studies">See my case studies <FiArrowDown /></Link>
          <a className="btn btn-chalk" href={links.resume} target="_blank" rel="noreferrer">Download resume <FiDownload /></a>
        </div>
        <p className="hero-open">{home.openTo}</p>
      </div>
      <figure className="hero-photo">
        <div className="frame"><Image src={about.profile} alt="Vinay Surisetty" width={560} height={700} priority /></div>
        <figcaption>{home.name}<br />{home.role}, {home.location}</figcaption>
      </figure>
    </div>
  </section>;
}
