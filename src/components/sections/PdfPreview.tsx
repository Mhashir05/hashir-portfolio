import { FileTextIcon } from "lucide-react";
import type { ReactNode } from "react";

type PdfPreviewProps = {
  file: string;
  title?: string;
  meta: string;
  frameTitle: string;
  view?: "FitH" | "Fit";
  actions?: ReactNode;
};

export default function PdfPreview({ file, title, meta, frameTitle, view = "FitH", actions }: PdfPreviewProps) {
  return (
    <>
      <iframe
        className="ea-pdf-frame"
        src={`${file}#toolbar=0&navpanes=0&view=${view}`}
        title={frameTitle}
        loading="lazy"
        tabIndex={-1}
      />
      <div className="ea-pdf-card">
        <FileTextIcon aria-hidden className="ea-pdf-card-icon" strokeWidth={1.5} />
        <p className="ea-pdf-card-meta">{meta}</p>
        {title && <p className="ea-pdf-card-title">{title}</p>}
        {actions && <div className="ea-pdf-card-actions">{actions}</div>}
      </div>
    </>
  );
}
