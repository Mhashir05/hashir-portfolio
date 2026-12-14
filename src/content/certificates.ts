export interface Certificate {
  title: string;
  issuer: string;
  file: string;
}

export const certificates: Certificate[] = [
  {
    title: "Cloud Computing",
    issuer: "NED UET — PITP",
    file: "/certificates/ned-cloud-computing.pdf",
  },
  {
    title: "Technology Audit Internship",
    issuer: "Bank Alfalah",
    file: "/certificates/bank-alfalah-internship.pdf",
  },
  {
    title: "Web Development Internship",
    issuer: "Code Alpha",
    file: "/certificates/codealpha-internship.pdf",
  },
];
