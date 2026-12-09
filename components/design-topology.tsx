import type { DesignTopology } from "@/lib/design-topologies";

type MapNode = DesignTopology["nodes"][number];
type DiagramProps = { graph: DesignTopology; slug: string; title: string };

function position(node: MapNode, portrait: boolean) {
  if (portrait) return { x: 56 + node.row * 115, y: 28 + node.column * 62 };
  return { x: 58 + node.column * 120, y: 26 + node.row * 57 };
}

function NodeSymbol({ node, portrait }: { node: MapNode; portrait: boolean }) {
  const { x, y } = position(node, portrait);
  const split = portrait && node.label.length > 12 ? node.label.indexOf(" ") : -1;
  const lines =
    split === -1 ? [node.label] : [node.label.slice(0, split), node.label.slice(split + 1)];
  const store = node.kind === "store";
  const height = portrait ? 18 : 14;
  const baseline = (store ? 7 : 4) - (lines.length === 2 ? 6 : 0);
  return (
    <g transform={`translate(${x} ${y})`} className={"map-node " + node.kind}>
      {store ? (
        <>
          <path d={`M-51 ${5 - height} c0 -9 102 -9 102 0 V${height - 4} c0 9 -102 9 -102 0 Z`} />
          <path className="map-detail" d={`M-51 ${5 - height} c0 7 102 7 102 0`} />
        </>
      ) : (
        <>
          <rect
            x="-51"
            y={-height}
            width="102"
            height={2 * height}
            rx={node.kind === "queue" ? 1 : 5}
          />
          {node.kind === "queue" && (
            <path
              className="map-detail"
              d={`M-46 ${3 - height} V${height - 3} M46 ${3 - height} V${height - 3}`}
            />
          )}
        </>
      )}
      <text textAnchor="middle">
        {lines.map((line, i) => (
          <tspan key={line} x="0" y={baseline + i * 12}>
            {line}
          </tspan>
        ))}
      </text>
    </g>
  );
}

function TopologyDiagram({
  graph,
  slug,
  title,
  nodes,
  portrait = false,
}: DiagramProps & {
  nodes: Map<string, MapNode>;
  portrait?: boolean;
}) {
  const layout = portrait ? "portrait" : "landscape";
  const id = slug + "-map-" + layout;
  return (
    <svg
      className={"case-map-" + layout}
      viewBox={portrait ? "0 0 342 242" : "0 0 476 166"}
      role="img"
      aria-labelledby={id + "-title"}
      aria-describedby={id + "-description"}
    >
      <title id={id + "-title"}>{title + " architecture"}</title>
      <desc id={id + "-description"}>
        {graph.edges
          .map(
            (edge) =>
              nodes.get(edge.from)!.label +
              " to " +
              nodes.get(edge.to)!.label +
              ". " +
              edge.purpose,
          )
          .join(" ")}
      </desc>
      <defs>
        {["request", "background"].map((kind) => (
          <marker
            key={kind}
            id={id + "-" + kind}
            markerWidth="5"
            markerHeight="5"
            viewBox="0 0 8 8"
            refX="7"
            refY="4"
            orient="auto"
          >
            <path
              d="M1 1 7 4 1 7"
              fill="none"
              stroke={kind === "request" ? "#66517e" : "#36705c"}
              strokeWidth="1.5"
            />
          </marker>
        ))}
      </defs>
      {graph.edges.map((edge) => {
        const from = position(nodes.get(edge.from)!, portrait);
        const to = position(nodes.get(edge.to)!, portrait);
        const dx = to.x - from.x;
        const dy = to.y - from.y;
        const inset = Math.min(
          dx ? 53 / Math.abs(dx) : Infinity,
          dy ? (portrait ? 22 : 17) / Math.abs(dy) : Infinity,
        );
        return (
          <line
            key={edge.from + "-" + edge.to}
            x1={from.x + dx * inset}
            y1={from.y + dy * inset}
            x2={to.x - dx * inset}
            y2={to.y - dy * inset}
            stroke={edge.background ? "#36705c" : "#66517e"}
            strokeWidth="1.7"
            strokeDasharray={edge.background ? "4 3" : undefined}
            markerEnd={"url(#" + id + "-" + (edge.background ? "background" : "request") + ")"}
          >
            <title>{edge.purpose}</title>
          </line>
        );
      })}
      {graph.nodes.map((node) => (
        <NodeSymbol key={node.id} node={node} portrait={portrait} />
      ))}
    </svg>
  );
}

export function DesignTopologyFigure({ graph, slug, title }: DiagramProps) {
  const nodes = new Map(graph.nodes.map((node) => [node.id, node]));
  return (
    <figure className="case-map">
      <TopologyDiagram graph={graph} slug={slug} title={title} nodes={nodes} />
      <TopologyDiagram graph={graph} slug={slug} title={title} nodes={nodes} portrait />
      <figcaption>
        <span>
          <i />
          Request or lookup
        </span>
        <span>
          <i />
          Background work
        </span>
      </figcaption>
      <details>
        <summary>Read the connections</summary>
        <ul>
          {graph.edges.map((edge) => (
            <li key={edge.from + "-" + edge.to}>
              <strong>
                {nodes.get(edge.from)!.label} → {nodes.get(edge.to)!.label}.
              </strong>{" "}
              {edge.purpose}
            </li>
          ))}
        </ul>
      </details>
    </figure>
  );
}
