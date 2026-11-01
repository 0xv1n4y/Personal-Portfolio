// Illustration of the VTMS matching flow, built in HTML (example data, not a screenshot).
const matches = [
  { name: "Volunteer A", place: "Los Angeles", score: 92, meta: "Maths ✓ · Telugu ✓ · Tue 10:00 IST ✓ · Class 7 ✓" },
  { name: "Volunteer B", place: "London", score: 81, meta: "Maths ✓ · English · Tue 10:00 IST ✓ · Class 6–8 ✓" },
  { name: "Volunteer C", place: "Singapore", score: 64, meta: "Science · Telugu ✓ · Wed only · Class 7 ✓" },
];

export default function VtmsVisual() {
  return <div className="vtms-visual" role="img" aria-label="Illustration: a school requests a Maths teacher and VTMS ranks three volunteers by match score, 92, 81 and 64 out of 100">
    <div className="vv-head"><span>VTMS · School dashboard</span><span>Illustration</span></div>
    <div className="vv-request">Request: <b>Maths, Class 7, Telugu</b> · Tuesdays 10:00 am IST</div>
    {matches.map((m, i) => <div className={`vv-match ${i === 0 ? "top" : ""}`} key={m.name}>
      <span className="vv-name">{m.name} <span style={{ fontWeight: 400, opacity: .7 }}>· {m.place}</span></span>
      <span className="vv-score">{m.score}<span style={{ fontSize: 13, opacity: .7 }}>/100</span></span>
      <span className="vv-bar"><span style={{ width: `${m.score}%` }} /></span>
      <span className="vv-meta">{m.meta}</span>
    </div>)}
    <div className="vv-time"><span>Teacher sees <strong>Mon 9:30 pm PT</strong></span><span>School sees <strong>Tue 10:00 am IST</strong></span></div>
  </div>;
}
