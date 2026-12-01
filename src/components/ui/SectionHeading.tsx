import type { ReactNode } from "react";
export function SectionHeading({ eyebrow, title, children }: { eyebrow: string; title: string; children?: ReactNode }) {
  return <header className="section-heading">
    <div><p className="eyebrow">{eyebrow}</p><h2>{title}</h2></div>
    {children && <div className="section-heading-aside">{children}</div>}
  </header>;
}
