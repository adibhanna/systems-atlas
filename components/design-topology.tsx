"use client";

import { useState } from "react";
import {
  ArrowRight,
  BookOpen,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  GitBranch,
  ListOrdered,
  Network,
} from "lucide-react";
import type { DesignTopology } from "@/lib/design-topologies";
import { ArchitectureMap, MessageSequence } from "./architecture-diagrams";

export function DesignTopologyFigure({ graph, slug }: { graph: DesignTopology; slug: string }) {
  const [view, setView] = useState(0);
  const [step, setStep] = useState(0);
  const trace = view ? graph.traces[view - 1] : undefined;
  const connections = trace ? trace.events : graph.edges;
  const current = connections[step];
  const names = new Map(graph.nodes.map((n) => [n.id, n.label]));
  function changeView(index: number) {
    if (index === view) return;
    setStep(0);
    setView(index);
  }
  return (
    <section
      className="architecture-section"
      id="architecture"
      aria-labelledby={slug + "-architecture"}
    >
      <header className="arch-heading">
        <div className="eyebrow">
          <GitBranch size={15} aria-hidden="true" /> Architecture
        </div>
        <h2 id={slug + "-architecture"}>{graph.heading}</h2>
        <p>{graph.intro}</p>
      </header>
      <div className="architecture-figure">
        <figure aria-labelledby={slug + "-architecture"}>
          <div className="arch-view-list" role="group" aria-label="Choose an architecture diagram">
            {["System map", ...graph.traces.map((t) => t.name)].map((title, i) => {
              const Icon = i ? ListOrdered : Network;
              return (
                <button
                  type="button"
                  key={title}
                  aria-pressed={view === i}
                  onClick={() => changeView(i)}
                >
                  <Icon size={15} aria-hidden="true" />
                  {title}
                </button>
              );
            })}
          </div>
          <div className="arch-workspace">
            <div className="arch-board">
              <div className="arch-board-heading">
                <strong>{trace ? "Message sequence" : "System topology"}</strong>
                {trace ? (
                  <span className="arch-time-label">Time runs down ↓</span>
                ) : (
                  <span className="arch-legend">
                    <span>Direct</span>
                    {graph.edges.some((e) => e.background) && (
                      <span className="is-async">Background</span>
                    )}
                  </span>
                )}
              </div>
              {trace ? (
                <MessageSequence
                  key={view}
                  trace={trace}
                  graph={graph}
                  id={slug + "-sequence-" + view}
                  active={step}
                  select={setStep}
                />
              ) : (
                <ArchitectureMap graph={graph} slug={slug} active={step} select={setStep} />
              )}
            </div>
            <div className="arch-inspector">
              <div className="arch-inspector-tools">
                <span>
                  {trace ? "Message" : "Connection"} {step + 1} of {connections.length}
                </span>
                <div>
                  <button
                    type="button"
                    aria-label={trace ? "Previous message" : "Previous connection"}
                    disabled={!step}
                    onClick={() => setStep(step - 1)}
                  >
                    <ChevronLeft size={17} />
                  </button>
                  <button
                    type="button"
                    aria-label={trace ? "Next message" : "Next connection"}
                    disabled={step === connections.length - 1}
                    onClick={() => setStep(step + 1)}
                  >
                    <ChevronRight size={17} />
                  </button>
                </div>
              </div>
              <div className="arch-inspector-copy" aria-live="polite" aria-atomic="true">
                <div className="arch-endpoints">
                  {names.get(current.from)} <ArrowRight size={13} aria-hidden="true" />
                  <span className="sr-only">to</span> {names.get(current.to)}
                </div>
                <h3>{current.label}</h3>
                <p>{"detail" in current ? current.detail : current.purpose}</p>
              </div>
              {!trace && (
                <div className="arch-scope">
                  <strong>{graph.boundary.label}</strong>
                  <p>{graph.boundary.note}</p>
                </div>
              )}
            </div>
          </div>
          <figcaption className="arch-decision">
            <strong>
              <BookOpen size={15} aria-hidden="true" />
              {trace ? "What this shows" : "Design decision"}
            </strong>
            <span>{trace ? trace.outcome : graph.decision}</span>
          </figcaption>
        </figure>
        <details className="arch-transcript">
          <summary>
            Read the diagram as text <ChevronDown size={15} />
          </summary>
          <div>
            <h3>System connections</h3>
            <p>
              <strong>{graph.boundary.label}.</strong> {graph.boundary.note}
            </p>
            <ol>
              {graph.edges.map((e) => (
                <li key={e.from + e.to}>
                  <strong>
                    {names.get(e.from)} → {names.get(e.to)}.
                  </strong>{" "}
                  {e.purpose}
                </li>
              ))}
            </ol>
            {graph.traces.map((t) => (
              <div key={t.name}>
                <h3>{t.name}</h3>
                <ol>
                  {t.events.map((e, i) => (
                    <li key={i}>
                      <strong>
                        {names.get(e.from)} → {names.get(e.to)} · {e.label}.
                      </strong>{" "}
                      {e.detail}
                    </li>
                  ))}
                </ol>
                <p>{t.outcome}</p>
              </div>
            ))}
          </div>
        </details>
      </div>
    </section>
  );
}
