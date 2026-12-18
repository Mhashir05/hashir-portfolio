import { FileTextIcon } from "lucide-react";
import Image from "next/image";
import type { ReactNode } from "react";

type PdfThumbnail = {
  src: string;
  width: number;
  height: number;
  sizes: string;
};

type PdfPreviewProps = {
  file: string;
  title?: string;
  meta: string;
  frameTitle: string;
  view?: "FitH" | "Fit";
  thumbnail?: PdfThumbnail;
  actions?: ReactNode;
};

export default function PdfPreview({ file, title, meta, frameTitle, view = "FitH", thumbnail, actions }: PdfPreviewProps) {
  return (
    <>
      {thumbnail ? (
        <Image
          className="ea-pdf-frame"
          src={thumbnail.src}
          alt={frameTitle}
          width={thumbnail.width}
          height={thumbnail.height}
          sizes={thumbnail.sizes}
        />
      ) : (
        <iframe
          className="ea-pdf-frame"
          src={`${file}#toolbar=0&navpanes=0&view=${view}`}
          title={frameTitle}
          loading="lazy"
          tabIndex={-1}
        />
      )}
      <div className="ea-pdf-card">
        <FileTextIcon aria-hidden className="ea-pdf-card-icon" strokeWidth={1.5} />
        <p className="ea-pdf-card-meta">{meta}</p>
        {title && <p className="ea-pdf-card-title">{title}</p>}
        {actions && <div className="ea-pdf-card-actions">{actions}</div>}
      </div>
    </>
  );
}
