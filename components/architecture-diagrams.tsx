import {
  Activity,
  AppWindow,
  ArrowRight,
  Cpu,
  Database,
  Inbox,
  Layers,
  Router,
  SatelliteDish,
  Search,
  Server,
} from "lucide-react";
import { useMemo } from "react";
import type { DesignTopology, DesignTrace, NodeKind } from "@/lib/design-topologies";
import { layoutDiagram } from "@/lib/diagram-layout";
import type { DiagramLayout } from "@/lib/diagram-layout";

const roles = {
  client: [AppWindow, "Client"],
  cache: [Layers, "Cache"],
  service: [Server, "Service"],
  store: [Database, "Store"],
  external: [SatelliteDish, "External"],
  gateway: [Router, "Gateway"],
  worker: [Cpu, "Worker"],
  index: [Search, "Index"],
  queue: [Inbox, "Queue"],
  monitor: [Activity, "Monitor"],
} as const satisfies Record<NodeKind, readonly [typeof Server, string]>;

function labelLines(label: string, width: number) {
  const words = label.split(" ");
  if (label.length * 7.5 <= width || words.length === 1) return [label];
  let cut = 1;
  for (let i = 2; i < words.length; i++) {
    if (
      Math.abs(words.slice(0, i).join(" ").length - label.length / 2) <
      Math.abs(words.slice(0, cut).join(" ").length - label.length / 2)
    )
      cut = i;
  }
  return [words.slice(0, cut).join(" "), words.slice(cut).join(" ")];
}
function Labels({ label, width, y }: { label: string; width: number; y: number }) {
  const lines = labelLines(label, width);
  return (
    <text className="arch-node-label" textAnchor="middle">
      {lines.map((line, i) => (
        <tspan
          key={i}
          x={0}
          y={y + (i - (lines.length - 1) / 2) * 15}
          textLength={line.length * 7.6 > width ? width : undefined}
          lengthAdjust="spacingAndGlyphs"
        >
          {line}
        </tspan>
      ))}
    </text>
  );
}

function MapNode({
  node,
  width,
  height,
  involved,
}: {
  node: DiagramLayout["nodes"][number];
  width: number;
  height: number;
  involved: boolean;
}) {
  const [Icon, role] = roles[node.kind];
  const w = width / 2,
    h = height / 2;
  return (
    <g
      className={"arch-node role-" + node.kind + (involved ? " connected" : "")}
      transform={`translate(${node.x} ${node.y})`}
      data-node={node.id}
    >
      {node.kind === "store" ? (
        <>
          <path
            className="node-body"
            d={`M${-w} ${-h + 6} Q${-w} ${-h - 2} 0 ${-h - 2} T${w} ${-h + 6} V${h - 6} Q${w} ${h + 2} 0 ${h + 2} T${-w} ${h - 6} Z`}
          />
          <path
            className="node-detail"
            d={`M${-w + 1} ${-h + 6} Q0 ${-h + 16} ${w - 1} ${-h + 6}`}
          />
        </>
      ) : (
        <>
          <rect
            className="node-body"
            x={-w}
            y={-h}
            width={width}
            height={height}
            rx={node.kind === "queue" ? 2 : node.kind === "client" ? 9 : 5}
          />
          {node.kind === "queue" && (
            <path
              className="node-detail"
              d={`M${-w + 5} ${-h + 4} v${height - 8} M${w - 5} ${-h + 4} v${height - 8}`}
            />
          )}
          {node.kind === "cache" && (
            <path className="node-detail" d={`M${-w + 6} ${h - 5} H${w - 6}`} />
          )}
        </>
      )}
      <g transform={`translate(${-(role.length * 5 + 16) / 2} -22)`}>
        <Icon x={0} y={0} width={13} height={13} strokeWidth={1.8} className="node-glyph" />
        <text x={17} y={10} className="arch-role-label">
          {role.toUpperCase()}
        </text>
      </g>
      <Labels label={node.label} width={width - 12} y={16} />
    </g>
  );
}

function ArrowMarkers({ id }: { id: string }) {
  return (
    <defs>
      {["regular", "background", "selected"].map((kind) => (
        <marker
          id={id + "-" + kind}
          key={kind}
          viewBox="0 0 8 8"
          refX="7"
          refY="4"
          markerWidth="5.7"
          markerHeight="5.7"
          orient="auto"
        >
          <path
            d="M1 1 7 4 1 7"
            fill="none"
            className={"arch-arrow " + kind}
            strokeWidth="1.55"
            strokeLinejoin="round"
          />
        </marker>
      ))}
    </defs>
  );
}

function MapDrawing({
  graph,
  layout,
  id,
  portrait,
  active,
  select,
}: {
  graph: DesignTopology;
  layout: DiagramLayout;
  id: string;
  portrait?: boolean;
  active: number;
  select: (i: number) => void;
}) {
  const { width, height, nodeWidth, nodeHeight, nodes, routes, boundary, labels } = layout;
  const selected = graph.edges[active];
  const activePath = "M" + routes[active].points.map((p) => p.x + " " + p.y).join(" L");
  return (
    <div className={"arch-map-canvas " + (portrait ? "arch-portrait" : "arch-landscape")}>
      <svg
        viewBox={`0 0 ${width} ${height}`}
        role="img"
        aria-labelledby={id + "-name"}
        aria-describedby={id + "-description"}
      >
        <title id={id + "-name"}>{graph.heading}</title>
        <desc id={id + "-description"}>
          {graph.edges
            .map(
              (e, i) =>
                i +
                1 +
                ". " +
                nodes.find((n) => n.id === e.from)!.label +
                " to " +
                nodes.find((n) => n.id === e.to)!.label +
                ". " +
                e.purpose,
            )
            .join(" ")}
        </desc>
        <ArrowMarkers id={id} />
        <g className="arch-boundary">
          <rect x={boundary.x} y={boundary.y} width={boundary.w} height={boundary.h} rx={6} />
          <text
            x={boundary.x + 6}
            y={boundary.y + 2}
            textLength={Math.min(boundary.w - 12, graph.boundary.label.length * 6.2)}
            lengthAdjust="spacingAndGlyphs"
          >
            {graph.boundary.label.toUpperCase()}
          </text>
        </g>
        {routes.map((r, i) => {
          const mode =
            i === active ? "selected" : graph.edges[i].background ? "background" : "regular";
          return (
            <polyline
              key={i}
              data-edge={i}
              className={"arch-wire " + mode + (graph.edges[i].background ? " async" : "")}
              points={r.points.map((p) => p.x + "," + p.y).join(" ")}
              markerEnd={"url(#" + id + "-" + mode + ")"}
            />
          );
        })}
        <circle
          key={active}
          className="arch-packet"
          r="4.4"
          aria-hidden="true"
          style={{ offsetPath: 'path("' + activePath + '")' }}
        />
        {nodes.map((n) => (
          <MapNode
            key={n.id}
            node={n}
            width={nodeWidth}
            height={nodeHeight}
            involved={n.id === selected.from || n.id === selected.to}
          />
        ))}
        {labels.map(
          (box, i) =>
            box && (
              <g key={i} className={"arch-wire-label" + (i === active ? " current" : "")}>
                <text x={box.x + box.w / 2} y={box.y + box.h / 2 + 3.6} textAnchor="middle">
                  {graph.edges[i].label}
                </text>
              </g>
            ),
        )}
      </svg>
      {routes.map((r, i) => (
        <button
          key={i}
          type="button"
          className="arch-pin"
          aria-pressed={i === active}
          aria-label={"Connection " + (i + 1) + ", " + graph.edges[i].label}
          title={graph.edges[i].label}
          style={{ left: (100 * r.badge.x) / width + "%", top: (100 * r.badge.y) / height + "%" }}
          onClick={() => select(i)}
        >
          <span>{i + 1}</span>
        </button>
      ))}
    </div>
  );
}

export function ArchitectureMap({
  graph,
  slug,
  active,
  select,
}: {
  graph: DesignTopology;
  slug: string;
  active: number;
  select: (i: number) => void;
}) {
  const layouts = useMemo(() => [layoutDiagram(graph, false), layoutDiagram(graph, true)], [graph]);
  return (
    <>
      {layouts.map((layout, i) => (
        <MapDrawing
          key={i}
          graph={graph}
          layout={layout}
          id={slug + "-map-" + i}
          portrait={i === 1}
          active={active}
          select={select}
        />
      ))}
    </>
  );
}

export function MessageSequence({
  trace,
  graph,
  id,
  active,
  select,
}: {
  trace: DesignTrace;
  graph: DesignTopology;
  id: string;
  active: number;
  select: (i: number) => void;
}) {
  const byId = new Map(graph.nodes.map((n) => [n.id, n]));
  const lanes = Array.from(new Set(trace.events.flatMap((e) => [e.from, e.to]))).map((id) =>
    byId.get(id)!,
  );
  const width = 760,
    rowHeight = 57,
    top = 78,
    height = top + trace.events.length * rowHeight + 10;
  const laneWidth = Math.min(141, (width - 72) / lanes.length - 8);
  const x = (id: string) =>
    45 +
    laneWidth / 2 +
    (lanes.findIndex((n) => n.id === id) * (width - 64 - laneWidth)) / (lanes.length - 1);
  return (
    <>
      <div className="arch-sequence arch-landscape">
        <svg
          role="img"
          viewBox={`0 0 ${width} ${height}`}
          aria-labelledby={id + "-name"}
          aria-describedby={id + "-description"}
        >
          <title id={id + "-name"}>{trace.name}</title>
          <desc id={id + "-description"}>
            {trace.events
              .map(
                (e, i) =>
                  i +
                  1 +
                  ". " +
                  byId.get(e.from)!.label +
                  " to " +
                  byId.get(e.to)!.label +
                  ". " +
                  e.label +
                  ". " +
                  e.detail,
              )
              .join(" ")}
          </desc>
          <ArrowMarkers id={id} />
          {lanes.map((n) => (
            <g
              key={n.id}
              className={"arch-node role-" + n.kind}
              data-lane={n.id}
              transform={`translate(${x(n.id)} 34)`}
            >
              <path d={`M0 22 V${height - 49}`} className="arch-lifeline" />
              <rect
                className="node-body"
                x={-laneWidth / 2}
                y={-20}
                width={laneWidth}
                height={40}
                rx="5"
              />
              <Labels label={n.label} width={laneWidth - 12} y={4} />
            </g>
          ))}
          {trace.events.map((e, i) => {
            const y = top + i * rowHeight + 27,
              start = x(e.from),
              end = x(e.to),
              dir = Math.sign(end - start);
            const mode = i === active ? "selected" : "regular";
            const labelWidth = Math.min(265, e.label.length * 8 + 14);
            const middle = Math.min(
              width - labelWidth / 2 - 6,
              Math.max(labelWidth / 2 + 31, (start + end) / 2),
            );
            return (
              <g key={i} className={"arch-message " + mode} data-message={i}>
                {i === active && (
                  <rect
                    className="message-band"
                    x={4}
                    y={y - 31}
                    width={width - 8}
                    height={rowHeight - 3}
                    rx={5}
                  />
                )}
                <text className="arch-order" x={13} y={y + 4}>
                  {String(i + 1).padStart(2, "0")}
                </text>
                <path
                  className={"arch-wire " + mode}
                  d={`M${start + dir * 4} ${y} H${end - dir * 4}`}
                  markerEnd={"url(#" + id + "-" + mode + ")"}
                />
                <circle cx={start} cy={y} r={3} className="arch-origin" />
                <rect
                  className="message-label-bg"
                  x={middle - labelWidth / 2}
                  y={y - 22}
                  width={labelWidth}
                  height={18}
                  rx={3}
                />
                <text className="arch-payload" textAnchor="middle" x={middle} y={y - 9}>
                  {e.label}
                </text>
              </g>
            );
          })}
        </svg>
        {trace.events.map((e, i) => (
          <button
            type="button"
            key={i}
            className="arch-message-button"
            aria-pressed={active === i}
            aria-label={"Message " + (i + 1) + ", " + e.label}
            onClick={() => select(i)}
            style={{
              top: ((top + i * rowHeight - 4) / height) * 100 + "%",
              height: (rowHeight / height) * 100 + "%",
            }}
          />
        ))}
      </div>
      <ol className="arch-mobile-messages arch-portrait">
        {trace.events.map((e, i) => (
          <li key={i}>
            <button type="button" aria-pressed={active === i} onClick={() => select(i)}>
              <span className="mobile-event-no">{i + 1}</span>
              <span>
                <span className="mobile-participants">
                  {byId.get(e.from)!.label} <ArrowRight size={12} /> {byId.get(e.to)!.label}
                </span>
                <strong>{e.label}</strong>
              </span>
            </button>
          </li>
        ))}
      </ol>
    </>
  );
}
