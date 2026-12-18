import { DrawnRule, RiseWords, Written } from "./motion";

type SectionHeadingProps = {
  index: string;
  label: string;
  title: string;
  id?: string;
};

export default function SectionHeading({ index, label, title, id }: SectionHeadingProps) {
  return (
    <header className="ea-section-head">
      <Written as="p" className="ea-eyebrow">
        <span className="text-ea-accent-text">{index}</span>
        <span aria-hidden className="text-ea-accent">/</span>
        <span>{label}</span>
      </Written>
      <h2 id={id} className="ea-section-title">
        <RiseWords text={title} />
      </h2>
      <DrawnRule className="ea-rule" delay={0.25} />
    </header>
  );
}
