import "server-only";

import { createReader } from "@keystatic/core/reader";
import { cache } from "react";
import keystaticConfig from "../../keystatic.config";
import type { Certificate, Profile, Project, ProjectCategory, TimelineEntry } from "./content-types";

const reader = createReader(process.cwd(), keystaticConfig);

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

const byOrder = <T extends { entry: { order: number | null }; slug: string }>(items: T[]) =>
  [...items].sort((a, b) => (a.entry.order ?? 0) - (b.entry.order ?? 0) || a.slug.localeCompare(b.slug));

const parts = (date: string) => ({ year: date.slice(0, 4), month: MONTHS[Number(date.slice(5, 7)) - 1] });

const formatPeriod = (start: string, end: string | null, style: "month" | "year") => {
  const from = parts(start);

  if (style === "year") return `${from.year} – ${end ? parts(end).year : "Present"}`;

  if (!end) return `${from.month} ${from.year} – Present`;

  const to = parts(end);

  return from.year === to.year ? `${from.month} – ${to.month} ${to.year}` : `${from.month} ${from.year} – ${to.month} ${to.year}`;
};

export const getProfile = cache(async (): Promise<Profile> => {
  const [profile, cv] = await Promise.all([reader.singletons.profile.readOrThrow(), reader.singletons.cv.readOrThrow()]);

  return {
    name: { first: profile.firstName, last: profile.lastName },
    wordmark: profile.wordmark,
    title: profile.title,
    location: profile.location,
    phone: profile.phone,
    email: profile.email,
    linkedin: profile.linkedin,
    github: profile.github,
    resume: cv.resume,
    resumeDownloadName: cv.downloadName,
  };
});

export const getHero = cache(() => reader.singletons.hero.readOrThrow());

export const getAbout = cache(() => reader.singletons.about.readOrThrow());

export const getSkillGroups = cache(async () => (await reader.singletons.skills.readOrThrow()).groups);

export const getProjects = cache(async (): Promise<Project[]> =>
  byOrder(await reader.collections.projects.all()).map(({ slug, entry }) => ({
    slug,
    label: entry.label,
    title: entry.title,
    year: entry.year || undefined,
    role: entry.role || undefined,
    summary: entry.summary,
    highlights: [...entry.highlights],
    stack: [...entry.stack],
    categories: [...entry.categories] as ProjectCategory[],
    screenshot: entry.screenshot ?? undefined,
    liveUrl: entry.liveUrl ?? undefined,
    githubUrl: entry.privateRepo ? undefined : (entry.githubUrl ?? undefined),
    privateRepo: entry.privateRepo,
    status: entry.status || undefined,
  })),
);

export const getServices = cache(async () =>
  byOrder(await reader.collections.services.all()).map(({ entry }) => ({
    title: entry.title,
    description: entry.description,
    tags: [...entry.tags],
  })),
);

const getTimeline = async (collection: "experience" | "education", style: "month" | "year"): Promise<TimelineEntry[]> =>
  byOrder(await reader.collections[collection].all()).map(({ entry }) => ({
    period: formatPeriod(entry.startDate, entry.endDate, style),
    title: entry.title,
    place: entry.place,
    location: entry.location || undefined,
    points: [...entry.highlights],
  }));

export const getExperience = cache(() => getTimeline("experience", "month"));

export const getEducation = cache(() => getTimeline("education", "year"));

export const getTraining = cache(async (): Promise<TimelineEntry[]> =>
  (await reader.singletons.cv.readOrThrow()).training.map((item) => ({
    title: item.title,
    place: item.provider,
    points: item.detail ? [item.detail] : [],
  })),
);

export const getCertificates = cache(async (): Promise<Certificate[]> =>
  byOrder(await reader.collections.certificates.all()).map(({ slug, entry }) => ({
    slug,
    title: entry.title,
    issuer: entry.issuer,
    file: entry.certificate,
    preview: entry.preview,
  })),
);
