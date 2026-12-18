export interface Certificate {
  title: string;
  issuer: string;
  file: string;
  preview: string;
}

export const certificates: Certificate[] = [
  {
    title: "Cloud Computing",
    issuer: "NED UET — PITP",
    file: "/certificates/ned-cloud-computing.pdf",
    preview: "/certificates/previews/ned-cloud-computing.webp",
  },
  {
    title: "Technology Audit Internship",
    issuer: "Bank Alfalah",
    file: "/certificates/bank-alfalah-internship.pdf",
    preview: "/certificates/previews/bank-alfalah-internship.webp",
  },
  {
    title: "Web Development Internship",
    issuer: "Code Alpha",
    file: "/certificates/codealpha-internship.pdf",
    preview: "/certificates/previews/codealpha-internship.webp",
  },
];
