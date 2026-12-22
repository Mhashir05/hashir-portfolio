"use client";

import { ArrowLeftIcon, ArrowRightIcon } from "lucide-react";
import {
  AnimatePresence,
  m,
  useInView,
  useMotionValue,
  useSpring,
  useTransform,
  type MotionStyle,
  type MotionValue,
} from "motion/react";
import Image from "next/image";
import {
  useEffect,
  useRef,
  useState,
  type FocusEvent,
  type KeyboardEvent,
  type PointerEvent,
} from "react";
import { InkButton } from "@/components/ui/elias-author-hero";
import { projectFilters, type Project, type ProjectFilter } from "@/lib/content-types";
import { EASE, useMediaQuery } from "./motion";

const CYCLE_MS = 5200;

const SWIPE = { distance: 48, ratio: 1.4 };

const TILT = { pitch: 5, turn: 9 };

const POSE = {
  closed: { pitch: 46, turn: -14, lid: -90, rise: -74, shift: 7 },
  open: { pitch: 13, turn: 0, lid: 12, rise: -1, shift: 0 },
  peek: 20,
};

const TURN_SPRING = { stiffness: 150, damping: 20, mass: 0.7 };

const OPEN_SPRING = { stiffness: 85, damping: 17, mass: 0.9 };

const LID_TONES = ["#f4d6c4", "#d3e3d2", "#e0d8ef", "#d2e4ef"];

const SLIDE = {
  enter: (direction: number) => ({ opacity: 0, transform: `translateX(${direction * 55}%)` }),
  center: { opacity: 1, transform: "translateX(0%)" },
  exit: (direction: number) => ({ opacity: 0, transform: `translateX(${direction * -55}%)` }),
};

const pad = (value: number) => String(value).padStart(2, "0");

const mix = (from: number, to: number, amount: number) => from + (to - from) * amount;

type DeviceProps = {
  project: Project;
  tone: string;
  owner: string;
  pitch: MotionValue<number>;
  turn: MotionValue<number>;
  rise: MotionValue<string>;
  shift: MotionValue<string>;
  lid: MotionValue<number>;
};

function Device({ project, tone, owner, pitch, turn, rise, shift, lid }: DeviceProps) {
  const style = { rotateX: pitch, rotateY: turn, x: shift, y: rise, "--ea-tone": tone } as MotionStyle;

  return (
    <m.span className="ea-device" style={style}>
      <span className="ea-device-base">
        <span className="ea-device-keys" />
        <span className="ea-device-pad" />
        <span className="ea-device-edge" />
        <span className="ea-device-side" />
        <span className="ea-device-side is-right" />
      </span>
      <m.span className="ea-device-lid" style={{ rotateX: lid }}>
        <span className="ea-device-lid-edge" />
        <span className="ea-device-side" />
        <span className="ea-device-side is-right" />
        <span className="ea-device-screen">
          <span className="ea-device-display">
            {project.screenshot ? (
              <Image
                src={project.screenshot}
                alt=""
                fill
                sizes="(min-width: 1024px) 66vw, 92vw"
                className="object-cover object-top"
              />
            ) : (
              <span className="ea-screen-placeholder">
                <span className="ea-screen-browser">
                  <span />
                  <span />
                  <span />
                  <span className="ea-screen-url">{`${project.slug}.app`}</span>
                </span>
                <span className="ea-screen-title">{project.title}</span>
              </span>
            )}
          </span>
        </span>
        <span className="ea-device-cover">
          <span className="ea-device-cover-title">{project.title}</span>
          <span className="ea-device-cover-byline">
            <span className="ea-device-cover-dot" />
            {owner}
          </span>
        </span>
      </m.span>
    </m.span>
  );
}

type ProjectShowcaseProps = {
  projects: Project[];
  owner: string;
};

export default function ProjectShowcase({ projects, owner }: ProjectShowcaseProps) {
  const [filter, setFilter] = useState<ProjectFilter>("All");
  const [index, setIndex] = useState(0);
  const [direction, setDirection] = useState(1);
  const [open, setOpen] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [focused, setFocused] = useState(false);
  const [announcement, setAnnouncement] = useState("");

  const sectionRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<HTMLButtonElement>(null);
  const swipeRef = useRef<{ x: number; y: number } | null>(null);
  const swipedRef = useRef(false);

  const inView = useInView(sectionRef, { amount: 0.35 });
  const reduceMotion = useMediaQuery("(prefers-reduced-motion: reduce)");
  const finePointer = useMediaQuery("(hover: hover) and (pointer: fine)");
  const tiltActive = finePointer && !reduceMotion;

  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const peek = useMotionValue(0);
  const openness = useMotionValue(0);
  const springX = useSpring(pointerX, TURN_SPRING);
  const springY = useSpring(pointerY, TURN_SPRING);
  const springPeek = useSpring(peek, TURN_SPRING);
  const springOpen = useSpring(openness, OPEN_SPRING);

  const pitch = useTransform(
    [springY, springOpen],
    ([y, o]: number[]) => -(mix(POSE.closed.pitch, POSE.open.pitch, o) + y * TILT.pitch),
  );
  const turn = useTransform(
    [springX, springOpen],
    ([x, o]: number[]) => mix(POSE.closed.turn, POSE.open.turn, o) + x * TILT.turn,
  );
  const rise = useTransform(springOpen, (o) => `${mix(POSE.closed.rise, POSE.open.rise, o)}%`);
  const shift = useTransform(springOpen, (o) => `${mix(POSE.closed.shift, POSE.open.shift, o)}%`);
  const lid = useTransform(
    [springPeek, springOpen],
    ([p, o]: number[]) => mix(POSE.closed.lid + p * POSE.peek, POSE.open.lid, o),
  );

  const visible = filter === "All" ? projects : projects.filter((item) => item.categories.includes(filter));
  const total = visible.length;
  const current = Math.min(index, total - 1);
  const project = visible[current];
  const tone = LID_TONES[projects.indexOf(project) % LID_TONES.length];
  const paused = !inView || hovered || focused || open || reduceMotion || total < 2;

  const setOpenness = (value: number) => {
    openness.set(value);

    if (reduceMotion) springOpen.jump(value);
  };

  const close = () => {
    setOpen(false);
    setOpenness(0);
  };

  const show = (next: number, step: number, announce: boolean) => {
    const target = (next + total) % total;

    close();
    setDirection(step);
    setIndex(target);

    if (announce) setAnnouncement(`${visible[target].title}, project ${target + 1} of ${total}`);
  };

  const goNext = () => show(current + 1, 1, true);

  const goPrevious = () => show(current - 1, -1, true);

  useEffect(() => {
    if (paused) return;

    const timer = window.setTimeout(() => {
      setDirection(1);
      setIndex((value) => (value + 1) % total);
    }, CYCLE_MS);

    return () => window.clearTimeout(timer);
  }, [paused, current, total]);

  useEffect(() => {
    if (!open) return;

    const handleKey = (event: globalThis.KeyboardEvent) => {
      if (event.key !== "Escape") return;

      setOpen(false);
      openness.set(0);
      setAnnouncement("Laptop closed");
    };

    window.addEventListener("keydown", handleKey);

    return () => window.removeEventListener("keydown", handleKey);
  }, [open, openness]);

  const handleFilter = (next: ProjectFilter) => {
    if (next === filter) return;

    const count = next === "All" ? projects.length : projects.filter((item) => item.categories.includes(next)).length;

    close();
    setFilter(next);
    setDirection(1);
    setIndex(0);
    setAnnouncement(`${count} ${count === 1 ? "project" : "projects"} in ${next}`);
  };

  const handleToggle = () => {
    peek.set(0);

    if (swipedRef.current) {
      swipedRef.current = false;

      return;
    }

    if (open) {
      close();
      setAnnouncement("Laptop closed");

      return;
    }

    setOpen(true);
    setOpenness(1);
    setAnnouncement(`${project.title} opened. ${project.summary}`);
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (total < 2) return;

    if (event.key === "ArrowRight") {
      event.preventDefault();
      goNext();
    }

    if (event.key === "ArrowLeft") {
      event.preventDefault();
      goPrevious();
    }
  };

  const handleBlur = (event: FocusEvent<HTMLDivElement>) => {
    if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setFocused(false);
  };

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (!tiltActive || !viewRef.current) return;

    const rect = viewRef.current.getBoundingClientRect();

    pointerX.set(Math.max(-1, Math.min(1, ((event.clientX - rect.left) / rect.width) * 2 - 1)));
    pointerY.set(Math.max(-1, Math.min(1, ((event.clientY - rect.top) / rect.height) * 2 - 1)));
  };

  const handlePointerDown = (event: PointerEvent<HTMLDivElement>) => {
    swipedRef.current = false;
    swipeRef.current = event.pointerType === "mouse" ? null : { x: event.clientX, y: event.clientY };
  };

  const handlePointerUp = (event: PointerEvent<HTMLDivElement>) => {
    const start = swipeRef.current;

    swipeRef.current = null;

    if (!start || total < 2) return;

    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;

    if (Math.abs(dx) < SWIPE.distance || Math.abs(dx) < Math.abs(dy) * SWIPE.ratio) return;

    swipedRef.current = true;

    if (dx < 0) goNext();
    else goPrevious();

    window.setTimeout(() => {
      swipedRef.current = false;
    }, 400);
  };

  const handlePointerLeave = () => {
    setHovered(false);
    pointerX.set(0);
    pointerY.set(0);
    peek.set(0);
  };

  const action = finePointer ? "Click" : "Tap";
  const hint = total > 1 && !finePointer ? `${action} to ${open ? "close" : "open"}, swipe for more` : `${action} the laptop to ${open ? "close it" : "open it"}`;

  return (
    <div
      ref={sectionRef}
      className="ea-showcase"
      onKeyDown={handleKeyDown}
      onFocus={() => setFocused(true)}
      onBlur={handleBlur}
    >
      <div className="ea-section-wrap ea-showcase-bar">
        <div className="ea-filter" role="group" aria-label="Filter projects by category">
          {projectFilters.map((item) => (
            <button
              key={item}
              type="button"
              aria-pressed={filter === item}
              className="ea-filter-button"
              onClick={() => handleFilter(item)}
            >
              {item}
            </button>
          ))}
        </div>
        <p className="ea-showcase-count" aria-hidden>
          {`${pad(current + 1)} / ${pad(total)}`}
        </p>
      </div>

      <m.div
        className="ea-showcase-band"
        initial={{ opacity: 0, transform: "translateY(40px)" }}
        whileInView={{ opacity: 1, transform: "translateY(0px)" }}
        viewport={{ once: true, amount: 0.2 }}
        transition={reduceMotion ? { duration: 0 } : { duration: 1.1, ease: EASE }}
        onPointerEnter={() => setHovered(true)}
        onPointerMove={handlePointerMove}
        onPointerLeave={handlePointerLeave}
        onPointerDown={handlePointerDown}
        onPointerUp={handlePointerUp}
        onPointerCancel={() => {
          swipeRef.current = null;
        }}
      >
        <button
          ref={viewRef}
          type="button"
          aria-expanded={open}
          className="ea-device-view"
          onPointerEnter={() => {
            if (tiltActive && !open) peek.set(1);
          }}
          onPointerLeave={() => peek.set(0)}
          onClick={handleToggle}
        >
          <span className="sr-only">{`${project.title}: ${open ? "close" : "open"} the laptop`}</span>
          <AnimatePresence initial={false} custom={direction}>
            <m.span
              key={`${filter}-${project.slug}`}
              aria-hidden
              className="ea-device-slot"
              custom={direction}
              variants={SLIDE}
              initial="enter"
              animate="center"
              exit="exit"
              transition={reduceMotion ? { duration: 0 } : { duration: 0.85, ease: [0.65, 0, 0.35, 1] }}
            >
              <Device
                project={project}
                tone={tone}
                owner={owner}
                pitch={pitch}
                turn={turn}
                rise={rise}
                shift={shift}
                lid={lid}
              />
            </m.span>
          </AnimatePresence>
        </button>

        <div className="ea-showcase-controls">
          {total > 1 && (
            <button type="button" className="ea-round-button" aria-label="Previous project" onClick={goPrevious}>
              <ArrowLeftIcon aria-hidden strokeWidth={1.75} />
            </button>
          )}
          <p className="ea-showcase-hint">{hint}</p>
          {total > 1 && (
            <button type="button" className="ea-round-button" aria-label="Next project" onClick={goNext}>
              <ArrowRightIcon aria-hidden strokeWidth={1.75} />
            </button>
          )}
        </div>

        {total > 1 && (
          <ul className="ea-dots">
            {visible.map((item, position) => (
              <li key={item.slug}>
                <button
                  type="button"
                  className="ea-dot"
                  aria-label={`Show ${item.title}`}
                  aria-current={position === current ? "true" : undefined}
                  onClick={() => show(position, position >= current ? 1 : -1, true)}
                />
              </li>
            ))}
          </ul>
        )}
      </m.div>

      <p className="sr-only" aria-live="polite">
        {announcement}
      </p>

      <div className="ea-section-wrap">
        <AnimatePresence mode="wait" initial={false}>
          <m.article
            key={`${filter}-${project.slug}`}
            aria-labelledby={`project-${project.slug}`}
            className="ea-showcase-detail"
            initial={{ opacity: 0, transform: "translateY(16px)" }}
            animate={{ opacity: 1, transform: "translateY(0px)" }}
            exit={{ opacity: 0, transform: "translateY(-10px)" }}
            transition={reduceMotion ? { duration: 0 } : { duration: 0.5, ease: EASE }}
          >
            <div>
              <p className="ea-project-meta">
                <span className="ea-mono-index">{pad(projects.indexOf(project) + 1)}</span>
                <span>{project.label}</span>
                {project.year && <span className="ea-project-year">{project.year}</span>}
                {project.status && <span className="ea-project-status">{project.status}</span>}
              </p>
              <h3 id={`project-${project.slug}`} className="ea-project-title">
                {project.title}
              </h3>
              {project.role && (
                <p className="ea-project-role">
                  <span>My role</span> {project.role}
                </p>
              )}
              <p className="ea-project-summary">{project.summary}</p>
              {project.highlights.length > 0 && (
                <ul className="ea-project-highlights">
                  {project.highlights.map((highlight) => (
                    <li key={highlight}>{highlight}</li>
                  ))}
                </ul>
              )}
            </div>
            <div className="ea-showcase-side">
              <ul className="ea-chip-list" aria-label={`${project.title} stack`}>
                {project.stack.map((item) => (
                  <li key={item} className="ea-chip ea-chip-small">
                    {item}
                  </li>
                ))}
              </ul>
              {(project.liveUrl || project.githubUrl || project.privateRepo) && (
                <div className="ea-project-links">
                  {project.liveUrl && <InkButton label="Live site" href={project.liveUrl} icon="up-right" external />}
                  {project.githubUrl && (
                    <InkButton label="GitHub" href={project.githubUrl} icon="up-right" external />
                  )}
                  {project.privateRepo && <p className="ea-project-private">Private repository</p>}
                </div>
              )}
            </div>
          </m.article>
        </AnimatePresence>
      </div>
    </div>
  );
}
