"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowDown, ArrowRight, BookOpen, ChevronRight } from "lucide-react";

const annotations = [
  {
    name: "Compute",
    detail: "A worker receives the request and runs the application.",
    left: "28%",
    top: "41%",
    slug: "load-balancing",
  },
  {
    name: "Storage",
    detail: "A durable log keeps the write through a restart.",
    left: "58%",
    top: "52%",
    slug: "write-ahead-log",
  },
  {
    name: "Network",
    detail: "A link carries changes to the machines that keep copies.",
    left: "85%",
    top: "35%",
    slug: "leader-and-followers",
  },
];

export default function Hero() {
  const [selected, setSelected] = useState(0);
  const current = annotations[selected];
  return (
    <section className="hero shell" aria-labelledby="hero-title">
      <div className="hero-intro">
        <div className="eyebrow hero-kicker">
          <span aria-hidden="true" /> Illustrated engineering handbook
        </div>
        <h1 id="hero-title">
          How systems
          <br />
          <em>work.</em>
        </h1>
        <p>
          Build a search engine, replicate a notebook or design an AI agent.
          Follow seven courses from first principles to working designs with
          interactive diagrams, experiments and case studies.
        </p>
        <div className="hero-actions">
          <Link href="/collections/fundamentals" className="btn btn-primary">
            <BookOpen size={17} /> Start with fundamentals{" "}
            <ArrowRight size={16} />
          </Link>
          <Link href="#collections" className="hero-secondary">
            Browse courses <ArrowDown size={15} />
          </Link>
        </div>
      </div>
      <figure
        className="campus-figure"
        aria-label="Interactive illustration of a distributed computing campus"
      >
        <div className="campus-art">
          <Image
            src="/plates/campus.webp"
            alt="A cutaway server building connects to a storage silo and a distant relay station."
            width={1440}
            height={960}
            sizes="(max-width: 690px) 92vw, (max-width: 999px) 50vw, (max-width: 1500px) 41vw, 680px"
            preload
          />
          {annotations.map((item, i) => (
            <button
              key={item.name}
              type="button"
              className="figure-pin"
              style={{ left: item.left, top: item.top }}
              aria-pressed={selected === i}
              aria-label={"Explore " + item.name.toLowerCase()}
              onClick={() => setSelected(i)}
            >
              {i + 1}
            </button>
          ))}
        </div>
        <figcaption className="campus-caption">
          <span className="plate-count" aria-hidden="true">
            0{selected + 1} / 03
          </span>
          <span aria-live="polite" aria-atomic="true">
            <span className="plate-annotation" key={current.name}>
              <strong>{current.name}</strong> {current.detail}
            </span>
          </span>
          <Link
            href={"/learn/" + current.slug}
            aria-label={"Read the " + current.name.toLowerCase() + " example"}
          >
            <ChevronRight size={17} />
          </Link>
        </figcaption>
      </figure>
    </section>
  );
}
