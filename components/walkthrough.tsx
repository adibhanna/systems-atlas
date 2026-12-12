"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import {
  ArrowDownRight,
  ArrowLeftRight,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Expand,
  Images,
  Pause,
  Play,
  RotateCcw,
  Table2,
  Workflow,
  X,
} from "lucide-react";
import type { ExampleStep, Lesson, Section, Track } from "@/lib/types";

type Trace = { labels: string[]; states: string[][] };
type Variation = {
  question: string;
  choices: string[];
  answer: number;
  reason: string;
};

function StateComparison({
  trace,
  index,
  steps,
}: {
  trace: Trace;
  index: number;
  steps: ExampleStep[];
}) {
  return (
    <div className="state-comparison">
      <table>
        <caption>How the state changes at each step</caption>
        <thead>
          <tr>
            <th scope="col">State</th>
            {steps.map((step, i) => (
              <th
                key={step.label}
                aria-current={i === index ? "step" : undefined}
                scope="col"
              >
                Step {i + 1}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {trace.labels.map((label, row) => (
            <tr key={label}>
              <th scope="row">{label}</th>
              {trace.states.map((state, col) => (
                <td
                  key={col}
                  className={col === index ? "is-current" : undefined}
                >
                  {state[row]}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export function Walkthrough({
  scenario,
  steps,
  execution,
  frames,
  track,
  trace,
}: {
  scenario: string;
  steps: ExampleStep[];
  execution?: Lesson["execution"];
  frames: ReactNode[];
  track: Track;
  trace: Trace;
}) {
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [compare, setCompare] = useState(false);
  const [large, setLarge] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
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
  const controls = (
    <div className="walk-controls">
      <button
        type="button"
        className="step-arrow"
        aria-label="Previous step"
        disabled={index === 0}
        onClick={() => stepTo(index - 1)}
      >
        <ChevronLeft size={17} />
      </button>
      <span className="walk-position">
        Step {index + 1} of {steps.length}
      </span>
      <button
        type="button"
        className="step-arrow"
        aria-label="Next step"
        disabled={last}
        onClick={() => stepTo(index + 1)}
      >
        <ChevronRight size={17} />
      </button>
    </div>
  );
  const illustration = (
    <div className="example-illustration">
      <div key={index} className="example-frame">
        {frames[index]}
      </div>
    </div>
  );
  const detail = (
    <div className="walk-detail" aria-live="polite" aria-atomic="true">
      <h4>{steps[index].label}</h4>
      <p>{steps[index].detail}</p>
    </div>
  );
  return (
    <figure className={"walkthrough " + track} aria-label={scenario}>
      <div className="walk-header">
        <span className="eyebrow">
          <Workflow size={14} /> Worked example
        </span>
        <button
          type="button"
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
            <Pause size={14} />
          ) : last ? (
            <RotateCcw size={14} />
          ) : (
            <Play size={14} />
          )}
          {playing ? "Pause" : last ? "Replay" : "Play"}
        </button>
      </div>
      <h3>{scenario}</h3>
      <div className="walk-tools" role="group" aria-label="Example views">
        <button
          type="button"
          aria-pressed={!compare}
          onClick={() => setCompare(false)}
        >
          <Images size={15} /> Diagram
        </button>
        <button
          type="button"
          aria-pressed={compare}
          onClick={() => setCompare(true)}
        >
          <Table2 size={15} /> Compare steps
        </button>
        {!compare && (
          <button
            type="button"
            className="walk-expand"
            aria-label="Enlarge diagram"
            title="Enlarge diagram"
            onClick={() => {
              setPlaying(false);
              setLarge(true);
              dialog.current?.showModal();
            }}
          >
            <Expand size={16} />
          </button>
        )}
      </div>
      {compare ? (
        <StateComparison trace={trace} index={index} steps={steps} />
      ) : large ? (
        <div className="example-illustration" aria-hidden="true">
          <div className="example-frame" style={{ aspectRatio: "400/180" }} />
        </div>
      ) : (
        illustration
      )}
      <div className="step-rail" role="group" aria-label="Example steps">
        {steps.map((step, i) => (
          <button
            type="button"
            key={step.label}
            aria-label={"Step " + (i + 1) + ", " + step.label}
            aria-pressed={index === i}
            onClick={() => stepTo(i)}
          >
            <span>{i + 1}</span>
            {step.label}
          </button>
        ))}
      </div>
      <div className="walk-narrative">
        {detail}
        {controls}
      </div>
      {execution && (
        <div className="walk-code">
          <h4>Follow the pseudocode</h4>
          <div
            role="group"
            aria-label="Select a line to show the corresponding step"
          >
            {execution.lines.map((line, i) => (
              <button
                key={i}
                type="button"
                onClick={() => stepTo(i)}
                aria-pressed={i === index}
              >
                <span>{String(i + 1).padStart(2, "0")}</span>
                <code>{line}</code>
              </button>
            ))}
          </div>
          <p>{execution.principle}</p>
        </div>
      )}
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
        <noscript>
          <StateComparison trace={trace} index={index} steps={steps} />
        </noscript>
      </details>
      <dialog
        className="walk-dialog"
        aria-label={scenario}
        ref={dialog}
        onClose={() => setLarge(false)}
      >
        <div className="dialog-bar">
          <strong>{scenario}</strong>
          <button
            type="button"
            className="step-arrow"
            aria-label="Close enlarged diagram"
            onClick={() => dialog.current?.close()}
          >
            <X size={17} />
          </button>
        </div>
        {large && (
          <>
            <div
              className="scene-viewport"
              tabIndex={0}
              role="region"
              aria-label="Enlarged diagram, scroll to pan"
            >
              {illustration}
            </div>
            <div className="pan-hint">
              <ArrowLeftRight size={16} /> Scroll sideways to see the whole
              diagram
            </div>
            <div className="walk-narrative">
              {detail}
              {controls}
            </div>
          </>
        )}
      </dialog>
    </figure>
  );
}

export function Prediction({ variation }: { variation: Variation }) {
  const [choice, setChoice] = useState<number | null>(null);
  const correct = choice === variation.answer;
  return (
    <section
      className="prediction reading-section"
      id="prediction"
      aria-labelledby="prediction-question"
    >
      <div className="eyebrow">
        <ArrowDownRight size={15} /> Change one condition
      </div>
      <h2 id="prediction-question">{variation.question}</h2>
      <div
        className="prediction-choices"
        role="group"
        aria-labelledby="prediction-question"
      >
        {variation.choices.map((answer, i) => (
          <button
            type="button"
            key={answer}
            onClick={() => setChoice(i)}
            aria-pressed={choice === i}
            className={
              choice === null
                ? undefined
                : i === variation.answer
                  ? "is-answer"
                  : choice === i
                    ? "is-miss"
                    : undefined
            }
          >
            <span>{i === 0 ? "A" : "B"}</span>
            {answer}
          </button>
        ))}
      </div>
      <div role="status" aria-atomic="true">
        {choice !== null && (
          <p className="prediction-answer">
            <strong>
              {correct
                ? "Correct. "
                : "The answer is " +
                  (variation.answer === 0 ? "A" : "B") +
                  ". "}
            </strong>
            {variation.reason}
          </p>
        )}
      </div>
      <noscript>
        <ol type="A">
          {variation.choices.map((answer) => (
            <li key={answer}>{answer}</li>
          ))}
        </ol>
        <details>
          <summary>Check your prediction</summary>
          <p>
            {variation.choices[variation.answer]}. {variation.reason}
          </p>
        </details>
      </noscript>
    </section>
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
              ? "Open source section"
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
