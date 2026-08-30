export interface CaseStudySection {
  num: string;
  groupLabel?: string;
  title: string;
  subtitle: string;
  body: string[];
  quote?: string;
  table?: { headers: string[]; rows: string[][] };
  stat?: { value: string; label: string };
}

export function renderInlineBold(text: string) {
  const parts = text.split(/\*\*(.+?)\*\*/g);
  return parts.map((part, i) => {
    if (i % 2 === 0) return part;
    // Only the phrase leading the whole text (no preceding text) is a "flow" lead-in.
    const isLeadingFlow = i === 1 && parts[0] === "";
    return (
      <b key={i} className={isLeadingFlow ? "gd-flow" : undefined}>
        {part}
      </b>
    );
  });
}
