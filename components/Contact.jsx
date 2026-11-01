"use client";

import { useState } from "react";
import emailjs from "emailjs-com";
import { FaGithub, FaLinkedinIn } from "react-icons/fa";
import { FiDownload, FiMail, FiPhone } from "react-icons/fi";
import data from "../data/data.json";

const emptyForm = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const [form, setForm] = useState(emptyForm);
  const [status, setStatus] = useState({ type: "", message: "" });
  const { links } = data;

  const handleChange = ({ target }) => setForm((current) => ({ ...current, [target.name]: target.value }));
  const handleSubmit = async (event) => {
    event.preventDefault();
    const serviceId = process.env.NEXT_PUBLIC_SERVICEIID;
    const templateId = process.env.NEXT_PUBLIC_TEMPLEATEID;
    const publicKey = process.env.NEXT_PUBLIC_PUBLICKEY;
    if (!serviceId || !templateId || !publicKey) {
      window.location.href = `mailto:${links.mail}?subject=${encodeURIComponent(form.subject)}&body=${encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`)}`;
      return;
    }
    setStatus({ type: "", message: "Sending…" });
    try {
      await emailjs.send(serviceId, templateId, form, publicKey);
      setStatus({ type: "success", message: "Message sent. I'll reply within a day." });
      setForm(emptyForm);
    } catch {
      setStatus({ type: "error", message: `The message didn't send. Email me at ${links.mail} instead.` });
    }
  };

  return <section className="contact" id="contact">
    <div className="shell">
      <div className="contact-grid">
        <div>
          <p className="eyebrow">Contact</p>
          <h2 className="h2">Hiring a full stack developer? Let&apos;s talk.</h2>
          <p className="contact-copy">I&apos;m looking for full-stack and MERN roles in Hyderabad, Bengaluru, Chennai or remote. The quickest way to reach me is email or phone.</p>
          <ul className="contact-list">
            <li><a href={`mailto:${links.mail}`}><FiMail /> {links.mail}</a></li>
            <li><a href={`tel:${links.phone}`}><FiPhone /> {links.phoneLabel}</a></li>
            <li><a href={links.linkedin} target="_blank" rel="noreferrer"><FaLinkedinIn /> linkedin.com/in/vinaysurisetty</a></li>
            <li><a href={links.github} target="_blank" rel="noreferrer"><FaGithub /> github.com/0xv1n4y</a></li>
          </ul>
          <a className="btn btn-marigold" href={links.resume} target="_blank" rel="noreferrer">Download resume <FiDownload /></a>
        </div>
        <form className="contact-form" onSubmit={handleSubmit}>
          <div className="field"><label htmlFor="name">Your name</label><input id="name" name="name" value={form.name} onChange={handleChange} autoComplete="name" required /></div>
          <div className="field"><label htmlFor="email">Your email</label><input id="email" type="email" name="email" value={form.email} onChange={handleChange} autoComplete="email" required /></div>
          <div className="field full"><label htmlFor="subject">Role or subject</label><input id="subject" name="subject" value={form.subject} onChange={handleChange} required /></div>
          <div className="field full"><label htmlFor="message">Message</label><textarea id="message" name="message" value={form.message} onChange={handleChange} required /></div>
          <button className="btn btn-marigold" type="submit">Send message</button>
          {status.message && <p className={`form-status ${status.type}`} role="status">{status.message}</p>}
        </form>
      </div>
      <footer className="footer"><span>© {new Date().getFullYear()} Vinay Surisetty</span><span>Built with Next.js and Tailwind</span><a href="#home">Back to top ↑</a></footer>
    </div>
  </section>;
}
