import { ArrowRight } from "lucide-react";
import type { ConceptModel } from "@/lib/design-curriculum";
import { PrincipleDiagram } from "./scenes/principles";

export function ConceptFigure({
  model,
  slug,
}: {
  model: ConceptModel;
  slug: string;
}) {
  return (
    <figure className={"concept-figure concept-" + model.kind}>
      <figcaption>{model.title}</figcaption>
      <PrincipleDiagram slug={slug} />
      {model.kind === "path" ? (
        <ol>
          {model.items.map(({ term, detail }, i) => (
            <li key={term}>
              <div className="concept-stop">
                <b>{term}</b>
                {i + 1 < model.items.length && (
                  <ArrowRight size={16} aria-hidden="true" />
                )}
              </div>
              <p>{detail}</p>
            </li>
          ))}
        </ol>
      ) : (
        <dl>
          {model.items.map(({ term, detail }) => (
            <div key={term}>
              <dt>{term}</dt>
              <dd>{detail}</dd>
            </div>
          ))}
        </dl>
      )}
    </figure>
  );
}
