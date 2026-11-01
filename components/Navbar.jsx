"use client";

import { useState } from "react";
import Link from "next/link";
import { FiDownload, FiMenu, FiX } from "react-icons/fi";
import data from "../data/data.json";

const links = [["Case studies", "/#case-studies"], ["Experience", "/#experience"], ["Skills", "/#skills"], ["Projects", "/#projects"], ["Contact", "/#contact"]];

export default function Navbar() {
  const [open, setOpen] = useState(false);

  return <header className="nav">
    <div className="shell nav-inner">
      <Link href="/" className="nav-brand" aria-label="Vinay Surisetty, home">Vinay Surisetty <small>Full Stack Developer</small></Link>
      <ul className="nav-links">{links.map(([label, href]) => <li key={label}><Link href={href}>{label}</Link></li>)}</ul>
      <a className="btn btn-marigold nav-resume" href={data.links.resume} target="_blank" rel="noreferrer">Resume <FiDownload /></a>
      <button className="nav-menu" onClick={() => setOpen(!open)} aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>{open ? <FiX size={24} /> : <FiMenu size={24} />}</button>
    </div>
    <nav className={`nav-drawer ${open ? "open" : ""}`} aria-label="Mobile">
      {links.map(([label, href]) => <Link key={label} href={href} onClick={() => setOpen(false)}>{label}</Link>)}
      <a href={data.links.resume} target="_blank" rel="noreferrer" onClick={() => setOpen(false)}>Download resume</a>
    </nav>
  </header>;
}
