import Reveal from "./Reveal";
import { renderInlineBold, type CaseStudySection } from "@/lib/case-study";

export default function CaseStudy({
  sections,
  accent,
}: {
  sections: CaseStudySection[];
  accent: string;
}) {
  return (
    <div className="case-study" style={{ "--project-accent": accent } as React.CSSProperties}>
      {sections.map((s, i) => {
        const reversed = i % 2 === 1;
        return (
        <div key={s.num}>
          {s.groupLabel && (
            <Reveal className="case-group-label">
              <span>{s.groupLabel}</span>
            </Reveal>
          )}
          <Reveal
            className={`case-section${reversed ? " reversed" : ""}`}
            x={reversed ? 90 : -90}
            y={0}
          >
            <div className="case-content">
              <span className="case-num display">{s.num}</span>
              <h3 className="case-title">{s.title}</h3>
              <p className="case-subtitle">{s.subtitle}</p>
              {s.body.map((p, pi) => (
                <p className="case-body" key={pi}>
                  {renderInlineBold(p)}
                </p>
              ))}
              {s.table && (
                <table className="case-table">
                  <thead>
                    <tr>
                      {s.table.headers.map((h) => (
                        <th key={h}>{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody>
                    {s.table.rows.map((row, ri) => (
                      <tr
                        key={ri}
                        className={ri === s.table!.rows.length - 1 ? "case-table-total" : ""}
                      >
                        {row.map((cell, ci) => (
                          <td key={ci} className={ci === row.length - 1 ? "case-table-num" : ""}>
                            {cell}
                          </td>
                        ))}
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
              {s.stat && (
                <div className="case-stat">
                  <span className="case-stat-value display">{s.stat.value}</span>
                  <span className="case-stat-label mono">{s.stat.label}</span>
                </div>
              )}
              {s.quote && (
                <blockquote className="case-quote">{renderInlineBold(s.quote)}</blockquote>
              )}
            </div>
          </Reveal>
        </div>
        );
      })}
    </div>
  );
}
