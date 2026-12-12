// Illustration of the EMR "Visit Steps" flow, built in HTML (example data, not a screenshot).
const steps = [
  { name: "Reception", meta: "Patient registered · visit type chosen", state: "done" },
  { name: "Nurse: vitals", meta: "BP graded with separate rules for children", state: "done" },
  { name: "Nurse: questions", meta: "Tap-based form in Telugu, Hindi, Marathi or English", state: "next" },
  { name: "Doctor", meta: "AI-drafted SOAP note from de-identified data · doctor reviews and saves", state: "" },
  { name: "Prescription & case sheet", meta: "Prescription in English · case sheet in the patient's language", state: "" },
];

export default function EmrVisual() {
  return <div className="vtms-visual" role="img" aria-label="Illustration: the Visit Steps bar moves a patient from reception to nurse to doctor, with the next step highlighted in green">
    <div className="vv-head"><span>OpenEMR · Visit Steps</span><span>Illustration</span></div>
    <div className="vv-request">Patient visit · <b>next step lights up green</b></div>
    {steps.map((s) => <div className={`vv-match ${s.state === "next" ? "go" : ""}`} key={s.name}>
      <span className="vv-name">{s.name}</span>
      <span className="vv-score" style={{ fontSize: 13 }}>{s.state === "done" ? "Done" : s.state === "next" ? "Next" : ""}</span>
      <span className="vv-meta">{s.meta}</span>
    </div>)}
    <div className="vv-time"><span>4 add-on modules</span><span>No changes to OpenEMR core</span></div>
  </div>;
}
