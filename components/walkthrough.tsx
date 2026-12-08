"use client";

import { useEffect, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  RotateCcw,
  Workflow,
} from "lucide-react";
import { TraceGlyph } from "./diagrams";
import type { ExampleStep, Illustration, Section, Track } from "@/lib/types";

export type Trace = { labels: string[]; states: string[][] };

export function Walkthrough({
  scenario,
  steps,
  trace,
  kind,
  track,
}: {
  scenario: string;
  steps: ExampleStep[];
  trace: Trace;
  kind: Illustration;
  track: Track;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const last = index === steps.length - 1;
  useEffect(() => {
    if (!playing) return;
    const timer = window.setTimeout(() => {
      if (index + 1 >= steps.length - 1) setPlaying(false);
      setIndex(Math.min(index + 1, steps.length - 1));
    }, 3600);
    return () => window.clearTimeout(timer);
  }, [playing, index, steps.length]);
  function stepTo(n: number) {
    setPlaying(false);
    setIndex(n);
  }
  function play() {
    if (playing) {
      setPlaying(false);
      return;
    }
    if (last) setIndex(0);
    setPlaying(true);
  }
  return (
    <figure className={"walkthrough " + track} aria-label={scenario}>
      <div className="walk-header">
        <span className="eyebrow">
          <Workflow size={14} /> Worked example
        </span>
        <button
          className="walk-play"
          onClick={play}
          aria-label={
            playing
              ? "Pause walkthrough"
              : last
                ? "Replay walkthrough"
                : "Play walkthrough"
          }
        >
          {playing ? (
            <Pause size={13} />
          ) : last ? (
            <RotateCcw size={13} />
          ) : (
            <Play size={13} />
          )}{" "}
          {playing ? "Pause" : last ? "Replay" : "Play"}
        </button>
      </div>
      <h3>{scenario}</h3>
      <div
        className="trace-diagram"
        aria-label={"Model at step " + (index + 1)}
      >
        {trace.labels.map((label, i) => {
          const value = trace.states[index][i],
            changed = index === 0 || value !== trace.states[index - 1][i];
          return (
            <div
              className={"trace-node " + (changed ? "changed" : "")}
              key={label}
            >
              <TraceGlyph track={track} kind={kind} index={i} />
              <span>{label}</span>
              <strong key={value}>{value}</strong>
            </div>
          );
        })}
      </div>
      <div className="walk-detail" aria-live="polite" aria-atomic="true">
        <span className="step-no">0{index + 1}</span>
        <div>
          <h4>{steps[index].label}</h4>
          <p>{steps[index].detail}</p>
        </div>
      </div>
      <div className="walk-controls">
        <div className="step-dots" aria-label="Example steps">
          {steps.map((s, i) => (
            <button
              key={s.label}
              aria-label={"Step " + (i + 1) + ", " + s.label}
              aria-pressed={index === i}
              onClick={() => stepTo(i)}
            >
              <span />
            </button>
          ))}
        </div>
        <span className="walk-position">
          Step {index + 1} of {steps.length}
        </span>
        <button
          className="step-arrow"
          aria-label="Previous step"
          disabled={index === 0}
          onClick={() => stepTo(index - 1)}
        >
          <ChevronLeft size={17} />
        </button>
        <button
          className="step-arrow"
          aria-label="Next step"
          disabled={last}
          onClick={() => stepTo(index + 1)}
        >
          <ChevronRight size={17} />
        </button>
      </div>
      <details className="walk-transcript">
        <summary>
          Read all three steps <ChevronDown size={14} />
        </summary>
        <ol>
          {steps.map((step) => (
            <li key={step.label}>
              <strong>{step.label}. </strong>
              {step.detail}
            </li>
          ))}
        </ol>
      </details>
    </figure>
  );
}

export function SourceOutline({ sections }: { sections: Section[] }) {
  useEffect(() => {
    const openTarget = () => {
      const id = window.location.hash.slice(1);
      if (!id.startsWith("section-")) return;
      const target = document.getElementById(id);
      if (!target) return;
      let parent: HTMLElement | null = target;
      while (parent) {
        if (parent instanceof HTMLDetailsElement) parent.open = true;
        parent = parent.parentElement;
      }
      requestAnimationFrame(() =>
        target.scrollIntoView({ block: "start", behavior: "instant" }),
      );
    };
    openTarget();
    window.addEventListener("hashchange", openTarget);
    return () => window.removeEventListener("hashchange", openTarget);
  }, [sections]);
  function render(section: Section, id: string) {
    // A native fragment navigation can expand this disclosure before hydration.
    return (
      <details
        key={id}
        id={id}
        suppressHydrationWarning
        className="outline-section"
      >
        <summary>
          <ChevronRight size={14} />
          <span>{section.title}</span>
        </summary>
        <div className="outline-content">
          {section.note && <p>{section.note}</p>}
          <a
            href={section.url}
            target="_blank"
            rel="noreferrer"
            className="small-source"
          >
            {section.url.includes("#")
              ? "Read this section in the source"
              : "Read the original article"}{" "}
            ↗
          </a>
          {section.children?.length ? (
            <div className="nested-sections">
              {section.children.map((child, i) => render(child, id + "-" + i))}
            </div>
          ) : null}
        </div>
      </details>
    );
  }
  return (
    <div className="outline">
      {sections.map((s, i) => render(s, "section-" + i))}
    </div>
  );
}
