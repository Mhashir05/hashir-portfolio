import type { Metadata } from "next";
import Link from "next/link";
import Footer from "@/components/sections/Footer";
import { MotionProvider } from "@/components/sections/motion";
import { Written } from "@/components/sections/reveal";
import PdfPreview from "@/components/sections/PdfPreview";
import SectionHeading from "@/components/sections/SectionHeading";
import { InkButton } from "@/components/ui/elias-author-hero";
import { getCertificates, getProfile } from "@/lib/content";

export const metadata: Metadata = {
  title: "Certificates — Muhammad Hashir",
  description: "Certificates and internship letters earned by Muhammad Hashir.",
};

export default async function CertificatesPage() {
  const [profile, certificates] = await Promise.all([getProfile(), getCertificates()]);

  return (
    <>
      <MotionProvider>
        <main className="bg-ea-page text-ea-ink font-ea-sans min-h-svh">
          <div className="ea-section-wrap ea-page-header">
            <Link
              href="/"
              className="font-ea-display text-ea-accent text-[28px] leading-none font-black tracking-[-0.045em] uppercase"
            >
              {profile.wordmark}
            </Link>
            <Link href="/" className="ea-text-link text-[14px] font-medium tracking-[0.06em] uppercase">
              Back home
            </Link>
          </div>

          <section aria-labelledby="certificates-title" className="ea-section">
            <div className="ea-section-wrap">
              <SectionHeading id="certificates-title" index="05" label="CV" title="Certificates" />

              <ul className="ea-cert-grid">
                {certificates.map((certificate, index) => (
                  <Written key={certificate.file} as="li" delay={0.08 * index}>
                    <article aria-labelledby={`certificate-${index}`}>
                      <div className="ea-cert-preview">
                        <PdfPreview
                          file={certificate.file}
                          meta="PDF certificate"
                          frameTitle={`${certificate.title} preview`}
                          thumbnail={{
                            src: certificate.preview,
                            width: 1080,
                            height: 768,
                            sizes: "(min-width: 1200px) 33vw, (min-width: 768px) 50vw, 100vw",
                          }}
                        />
                      </div>
                      <p className="ea-cert-issuer">{certificate.issuer}</p>
                      <h2 id={`certificate-${index}`} className="ea-cert-title">
                        {certificate.title}
                      </h2>
                      <div className="ea-cert-actions">
                        <InkButton label="Open" href={certificate.file} icon="up-right" external />
                        <a href={certificate.file} download={`${certificate.slug}.pdf`} className="ea-text-link text-[15px]">
                          Download PDF
                        </a>
                      </div>
                    </article>
                  </Written>
                ))}
              </ul>
            </div>
          </section>

          <Footer homeHref="/" />
        </main>
      </MotionProvider>
    </>
  );
}
