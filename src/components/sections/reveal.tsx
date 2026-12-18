import type { CSSProperties, ReactNode } from "react";

const delayStyle = (delay: number) => (delay ? ({ "--ea-reveal-delay": `${delay}s` } as CSSProperties) : undefined);

type RiseWordsProps = {
  text: string;
  className?: string;
  delay?: number;
};

export function RiseWords({ text, className, delay = 0 }: RiseWordsProps) {
  const words = text.split(" ");

  return (
    <span className={className} data-reveal="rise">
      <span className="sr-only">{text}</span>
      <span aria-hidden className="inline">
        {words.map((word, index) => (
          <span key={`${word}-${index}`} className="ea-rise-mask">
            <span className="inline-block" style={delayStyle(delay + index * 0.06)}>
              {word}
            </span>
            {index < words.length - 1 ? " " : null}
          </span>
        ))}
      </span>
    </span>
  );
}

type WrittenProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  as?: "div" | "p" | "li";
};

export function Written({ children, className, delay = 0, as: Component = "div" }: WrittenProps) {
  return (
    <Component className={className} data-reveal="written" style={delayStyle(delay)}>
      {children}
    </Component>
  );
}

export function DrawnRule({ className, delay = 0 }: { className?: string; delay?: number }) {
  return <hr aria-hidden className={className} data-reveal="rule" style={delayStyle(delay)} />;
}
