import { principles } from "@/data/principles";

export default function WorkingPrinciples() {
  return (
    <div className="principles-block">
      <div className="principles-head">
        <h3 className="principles-title display">How I Work</h3>
        <p className="principles-note mono">
          {"// the operating principles behind how I think, build, and ship."}
        </p>
      </div>
      <div className="principles-grid">
        {principles.map((p) => (
          <div className="principle-card" key={p.num}>
            <span className="principle-num display">{p.num}</span>
            <div>
              <h4 className="principle-title-sm">{p.title}</h4>
              <p className={`principle-desc${p.isQuote ? " quote" : ""}`}>
                {p.isQuote ? `"${p.desc}"` : p.desc}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
