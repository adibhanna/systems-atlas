"use client";

import { useEffect } from "react";
import type { Section } from "@/lib/types";

function outlineTargets(
  sections: Section[],
  prefix = "section",
): { id: string; label: string }[] {
  return sections.flatMap((section, i) => {
    const id = prefix + "-" + i;
    return [
      { id, label: section.title },
      ...outlineTargets(section.children ?? [], id),
    ];
  });
}

// The server never receives a fragment. Retain readable destinations for old
// bookmarks and offer a regular link to the new page when JavaScript is off.
export function LegacyExampleLinks({
  slug,
  href,
  sections,
  hasExperiment,
}: {
  slug: string;
  href: string;
  sections: Section[];
  hasExperiment: boolean;
}) {
  const targets = [
    { id: "architecture", label: "Architecture diagrams" },
    { id: slug + "-architecture", label: "Architecture diagrams" },
    { id: "example", label: "Worked example" },
    { id: "prediction", label: "Change one condition" },
    ...(hasExperiment
      ? [{ id: "experiment", label: "Interactive experiment" }]
      : []),
    { id: "outline", label: "Explore the concepts" },
    ...outlineTargets(sections),
  ];
  useEffect(() => {
    function followFragment() {
      const hash = window.location.hash;
      if (
        window.location.pathname === "/learn/" + slug &&
        hash &&
        document
          .getElementById(hash.slice(1))
          ?.classList.contains("legacy-example-link")
      ) {
        window.location.replace(href + hash);
      }
    }
    followFragment();
    window.addEventListener("hashchange", followFragment);
    return () => window.removeEventListener("hashchange", followFragment);
  }, [href, slug]);
  return targets.map(({ id, label }) => (
    <a className="legacy-example-link" id={id} key={id} href={href + "#" + id}>
      {label} · Open in the worked example →
    </a>
  ));
}
