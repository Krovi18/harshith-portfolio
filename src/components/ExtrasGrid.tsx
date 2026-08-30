import { extras } from "@/data/extras";

export default function ExtrasGrid() {
  return (
    <div className="pit-grid">
      {extras.map((e) => (
        <div className="pit-card" key={e.title}>
          <div className="pit-icon">{e.icon}</div>
          <h4>{e.title}</h4>
          <p>{e.sub}</p>
        </div>
      ))}
    </div>
  );
}
