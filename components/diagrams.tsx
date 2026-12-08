import { useId, type Ref } from "react";
import type { Illustration, Track } from "@/lib/types";

type Metals = {
  rim: string;
  top: string;
  left: string;
  right: string;
  light: string;
  inset: string;
};
const cobalt: Metals = {
  rim: "#2949a2",
  top: "#cad7fa",
  left: "#7d9bde",
  right: "#476ac0",
  light: "#23489f",
  inset: "#e4ebfb",
};
const steel: Metals = {
  rim: "#536789",
  top: "#e2e9f3",
  left: "#acbed7",
  right: "#8a9fbe",
  light: "#395779",
  inset: "#edf1f6",
};
const jade: Metals = {
  rim: "#266749",
  top: "#c0e2cc",
  left: "#80b99e",
  right: "#4c9277",
  light: "#135c46",
  inset: "#e4f3e9",
};
const copper: Metals = {
  rim: "#9b491e",
  top: "#ffdab5",
  left: "#eaa876",
  right: "#cc8051",
  light: "#973f15",
  inset: "#fff0dc",
};
const trackMetal = {
  patterns: cobalt,
  reliability: jade,
  fundamentals: copper,
};

function Slab({
  x = 0,
  y = 0,
  r,
  h,
  metal,
  ports = false,
  topDetail = false,
}: {
  x?: number;
  y?: number;
  r: number;
  h: number;
  metal: Metals;
  ports?: boolean;
  topDetail?: boolean;
}) {
  const d = r * 0.45;
  return (
    <g
      transform={`translate(${x} ${y})`}
      strokeLinejoin="round"
      strokeWidth=".9"
    >
      <path
        d={`M ${-r} 0 0 ${-d} ${r} 0 0 ${d} Z`}
        fill={metal.top}
        stroke={metal.rim}
      />
      <path
        d={`M ${-r} 0 0 ${d} 0 ${d + h} ${-r} ${h} Z`}
        fill={metal.left}
        stroke={metal.rim}
      />
      <path
        d={`M 0 ${d} ${r} 0 ${r} ${h} 0 ${d + h} Z`}
        fill={metal.right}
        stroke={metal.rim}
      />
      {topDetail && (
        <g transform="matrix(1 .45 -1 .45 0 0)">
          <rect
            x={-r * 0.36}
            y={-r * 0.36}
            width={r * 0.72}
            height={r * 0.72}
            rx={r * 0.08}
            fill="none"
            stroke={metal.light}
            strokeWidth="1.15"
            opacity=".65"
          />
          {Array.from({ length: 6 }, (_, i) => (
            <path
              key={i}
              d={`M ${-r * 0.24 + i * r * 0.085} ${-r * 0.17} v ${r * 0.34}`}
              stroke={metal.inset}
              strokeWidth="1.5"
            />
          ))}
          {[-1, 1].flatMap((a) =>
            [-1, 1].map((b) => (
              <circle
                key={a + "," + b}
                cx={a * r * 0.42}
                cy={b * r * 0.42}
                r=".95"
                fill={metal.light}
                stroke="none"
              />
            )),
          )}
        </g>
      )}
      {ports && (
        <>
          <g transform={`matrix(1 .45 0 1 ${-r} 0)`}>
            <rect
              x={r * 0.12}
              y={h * 0.33}
              width={r * 0.38}
              height={Math.max(1.4, h * 0.26)}
              rx=".6"
              fill={metal.inset}
            />
            {[0.68, 0.79, 0.89].map((v, i) => (
              <circle
                key={i}
                cx={r * v}
                cy={h * 0.53}
                r={Math.max(0.95, r * 0.024)}
                fill={i === 1 ? metal.rim : metal.light}
              />
            ))}
          </g>
          <g transform={`matrix(1 -.45 0 1 0 ${d})`}>
            {Array.from({ length: 7 }, (_, i) => (
              <rect
                key={i}
                x={r * 0.16 + i * r * 0.09}
                y={h * 0.28}
                width={Math.max(1, r * 0.035)}
                height={h * 0.45}
                rx=".4"
                fill={metal.inset}
              />
            ))}
          </g>
        </>
      )}
    </g>
  );
}

function Rack({
  x,
  y,
  r = 36,
  units = 3,
  metal = steel,
}: {
  x: number;
  y: number;
  r?: number;
  units?: number;
  metal?: Metals;
}) {
  const h = r * 0.202,
    gap = r * 0.07,
    d = r * 0.45;
  return (
    <g transform={`translate(${x} ${y})`}>
      <path
        d={`M ${-r - 11} 3 0 ${-d - 4} ${r + 11} 3 0 ${d + 10} Z`}
        fill="#7991b2"
        opacity=".22"
      />
      <Slab
        y={-1}
        r={r + 3}
        h={3.4}
        metal={{
          ...metal,
          top: metal.right,
          left: metal.inset,
          right: "#647a9c",
        }}
      />
      {Array.from({ length: units }, (_, i) => (
        <Slab
          key={i}
          y={-h - i * (h + gap) - 3}
          r={r}
          h={h}
          metal={metal}
          ports
          topDetail={i === units - 1}
        />
      ))}
    </g>
  );
}

function Plane({
  id,
  color,
  hero = false,
}: {
  id: string;
  color: string;
  hero?: boolean;
}) {
  return (
    <>
      <defs>
        <pattern
          id={id + "grid"}
          width="42"
          height="19"
          patternUnits="userSpaceOnUse"
        >
          <path
            d="M-21 0 21 19 63 0 M-21 19 21 0 63 19"
            fill="none"
            stroke={color}
            strokeWidth=".7"
            opacity=".23"
          />
        </pattern>
        <radialGradient id={id + "fade"}>
          <stop offset="0" stopColor="white" />
          <stop offset=".63" stopColor="white" stopOpacity=".7" />
          <stop offset="1" stopColor="black" />
        </radialGradient>
        <radialGradient id={id + "halo"}>
          <stop stopColor={color} stopOpacity={hero ? ".12" : ".14"} />
          <stop offset="1" stopColor={color} stopOpacity="0" />
        </radialGradient>
        <mask id={id + "mask"}>
          <rect
            x="0"
            y="0"
            width="100%"
            height="100%"
            fill={`url(#${id}fade)`}
          />
        </mask>
      </defs>
      <ellipse cx="50%" cy="58%" rx="52%" ry="49%" fill={`url(#${id}halo)`} />
      <g mask={`url(#${id}mask)`}>
        <rect width="100%" height="100%" fill={`url(#${id}grid)`} />
      </g>
    </>
  );
}

function Wire({
  d,
  color,
  running = false,
  delay = 0,
}: {
  d: string;
  color: string;
  running?: boolean;
  delay?: number;
}) {
  return (
    <g fill="none" strokeLinejoin="round" strokeLinecap="round">
      <path d={d} stroke={color} strokeOpacity=".12" strokeWidth="5" />
      <path
        d={d}
        stroke={color}
        strokeWidth="1.25"
        strokeDasharray="3 4"
        opacity=".9"
      />
      {running && (
        <circle
          r="3.15"
          fill={color}
          stroke="#ffffff"
          strokeWidth=".6"
          className="travel-packet"
        >
          <animateMotion
            dur="3.3s"
            repeatCount="indefinite"
            path={d}
            begin={delay + "s"}
          />
        </circle>
      )}
    </g>
  );
}

export function BrandMark() {
  return (
    <svg
      aria-hidden="true"
      width="33"
      height="35"
      viewBox="0 0 34 36"
      fill="none"
      strokeLinejoin="round"
      strokeLinecap="round"
    >
      <path
        d="M2 10.3 16.8 3 32 10.3 17 17.8z"
        fill="#354fb2"
        stroke="#253f99"
        strokeWidth="1.4"
      />
      <path
        d="m2 10.3 15 7.5 15-7.5v4.4L17 22.3 2 14.7z"
        fill="#cbd6fc"
        stroke="#29449e"
        strokeWidth="1.5"
      />
      <path
        d="m2.2 18.3 14.8 7.4 14.8-7.4M2.2 22.9 17 30.4l14.8-7.5M2.2 27.7 17 35l14.8-7.3"
        stroke="#29449e"
        strokeWidth="2"
      />
      <path d="m8.4 9.9 8-3.8 8 3.8" stroke="#f7f7ff" strokeWidth="1.4" />
    </svg>
  );
}

export function ClusterDiagram({ svgRef }: { svgRef: Ref<SVGSVGElement> }) {
  const id = useId().replace(/:/g, "");
  const paths = [
    "M296 143 243 167 215 154 134 191",
    "M296 143 351 168 380 155 467 194",
    "M296 143 327 157 277 180 318 199 276 218 303 231",
  ];
  return (
    <svg
      ref={svgRef}
      className="cluster-art"
      viewBox="0 0 600 282"
      role="img"
      aria-label="One leader sends log entries along three links to replicas A, B, and C."
    >
      <Plane id={id} color="#698acc" hero />
      {paths.map((p, i) => (
        <Wire key={p} d={p} color="#385ac2" running delay={-1.2 * i} />
      ))}
      {[
        [216, 154],
        [380, 155],
        [277, 180],
        [276, 218],
      ].map(([x, y]) => (
        <path
          key={x}
          d={`m${x} ${y - 2.4} 5 2.4 -5 2.4 -5 -2.4Z`}
          fill="#f18842"
        />
      ))}
      <Rack x={296} y={134} r={50} units={4} metal={cobalt} />
      <Rack x={126} y={192} r={37} units={3} />
      <Rack x={471} y={194} r={37} units={3} />
      <Rack x={303} y={239} r={33} units={2} />
      <g
        className="diagram-text"
        fill="#465675"
        fontSize="9.8"
        letterSpacing="1"
      >
        <path
          d="M319 70 341 54h22"
          fill="none"
          stroke="#566d93"
          strokeWidth=".9"
        />
        <circle cx="319" cy="70" r="1.8" fill="#e87a24" />
        <text x="370" y="57" fill="#24469e">
          LEADER
        </text>
        <text x="125" y="230" textAnchor="middle">
          REPLICA A
        </text>
        <text x="472" y="232" textAnchor="middle">
          REPLICA B
        </text>
        <text x="303" y="272" textAnchor="middle">
          REPLICA C
        </text>
      </g>
    </svg>
  );
}

function Replicas({ metal, variant }: { metal: Metals; variant: string }) {
  const quorum = variant === "quorum";
  return (
    <>
      <Wire d="M198 78 148 101 132 94 84 116" color={metal.light} />
      <Wire d="M198 78 246 100 267 91 310 110" color={metal.light} />
      {quorum && <Wire d="M88 119 198 162 304 116" color={metal.rim} />}
      <Rack x={198} y={76} r={35} units={3} metal={metal} />
      <Rack x={88} y={117} r={26} units={2} metal={steel} />
      <Rack x={306} y={114} r={26} units={2} metal={quorum ? metal : steel} />
      <g className="diagram-text mini-label">
        <text x="88" y="144" textAnchor="middle">
          {quorum ? "VOTE 01" : "FOLLOWER 01"}
        </text>
        <text x="306" y="142" textAnchor="middle">
          {quorum ? "VOTE 02" : "FOLLOWER 02"}
        </text>
      </g>
    </>
  );
}

function Shield({ metal }: { metal: Metals }) {
  return (
    <>
      <g
        stroke={metal.rim}
        strokeWidth="1"
        strokeDasharray="3 4"
        fill="none"
        opacity=".5"
      >
        <path d="m178 14 107 48v49l-107 48-105-48V64zM73 64l105 47 107-49M178 111v48" />
      </g>
      <Slab x={178} y={107} r={73} h={7} metal={{ ...metal, top: "#bad8ca" }} />
      <Slab
        x={178}
        y={88}
        r={64}
        h={5.5}
        metal={{ ...metal, top: "#a2c6b8" }}
      />
      <Slab x={178} y={72} r={54} h={6} metal={metal} />
      <g transform="translate(178 64) skewY(-12)">
        <path
          d="M0 -44C10 -38 19 -36 31 -35v24c0 23-16 40-31 48-15-8-31-25-31-48v-24c12-1 21-3 31-9Z"
          fill="#6caa90"
          stroke={metal.rim}
          strokeWidth="2.4"
          transform="translate(5 2)"
        />
        <path
          d="M0 -44C10 -38 19 -36 31 -35v24c0 23-16 40-31 48-15-8-31-25-31-48v-24c12-1 21-3 31-9Z"
          fill="#378463"
          stroke={metal.light}
          strokeWidth="2.1"
        />
        <path
          d="M0 -35c8 4 16 7 23 7v17C23 6 13 20 0 28-13 20-23 6-23-11v-17c8-1 16-3 23-7Z"
          fill="none"
          stroke={metal.rim}
        />
        <path
          d="m-10 -6 7 8 15-19"
          stroke="#f1fff4"
          fill="none"
          strokeWidth="3.3"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <g className="diagram-text mini-label">
        <path d="M237 85h28l8-8h13" fill="none" stroke={metal.rim} />
        <text x="273" y="69">
          BOUNDARY
        </text>
      </g>
    </>
  );
}

function Balance({ metal }: { metal: Metals }) {
  return (
    <>
      {[37, 83, 129].map((y, i) => (
        <g key={y}>
          <path
            d={`M43 ${61 + i * 22}H98Q108 ${61 + i * 22} 120 83H169`}
            fill="none"
            stroke={metal.rim}
            strokeWidth="1"
            strokeDasharray="3 4"
          />
          <circle cx={45 + i * 9} cy={61 + i * 22} r="3.4" fill={metal.light} />
          <path
            d={`M187 83h33q14 0 25 ${(y - 83) * 0.5}t24 ${(y - 83) * 0.5}h21`}
            fill="none"
            stroke={metal.light}
            strokeOpacity=".73"
            strokeWidth="1.4"
          />
          <Rack x={304} y={y + 5} r={21} units={1} metal={metal} />
        </g>
      ))}
      <Slab x={176} y={84} r={42} h={9} metal={metal} ports />
      <Slab x={176} y={75} r={37} h={6.5} metal={metal} />
      <g
        transform="matrix(1 .45 -1 .45 176 75)"
        stroke={metal.light}
        strokeWidth="2"
        fill="none"
        strokeLinejoin="round"
      >
        <path d="M-16 0H0l10-10h6M0 0l10 10h6M0 0h18" />
      </g>
      <g className="diagram-text mini-label">
        <text x="41" y="130">
          IN
        </text>
        <text x="177" y="127" textAnchor="middle">
          ROUTER
        </text>
        <text x="340" y="88">
          OUT
        </text>
      </g>
    </>
  );
}

function Blocks({ kind, metal }: { kind: string; metal: Metals }) {
  const columns = kind === "partition" ? 5 : kind === "tape" ? 8 : 7;
  const rows = kind === "tape" ? 1 : kind === "partition" ? 3 : 4;
  const scale = kind === "tape" ? 1.24 : 1;
  return (
    <g
      transform={`translate(${198 - (columns - rows) * 13 * scale},${87 - (columns + rows) * 5 * scale}) scale(${scale})`}
    >
      {Array.from({ length: columns + rows - 1 }, (_, diag) =>
        Array.from({ length: columns }, (_, col) => {
          const row = diag - col;
          if (row < 0 || row >= rows) return null;
          const on =
            kind === "partition"
              ? col === 2 || col === 3
              : kind === "tape"
                ? col >= 2 && col <= 5
                : (col * 3 + row * 7) % 5 < 2;
          return (
            <Slab
              key={col + "," + row}
              x={(col - row) * 14.5}
              y={(col + row) * 6.5 - (on ? 4 : 0)}
              r={13.6}
              h={on ? 11 : 7}
              metal={on ? metal : steel}
            />
          );
        }),
      )}
    </g>
  );
}

function Layers({ metal, kind }: { metal: Metals; kind: string }) {
  return (
    <>
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          <Slab
            x={192 + (kind === "log" ? i * 8 : 0)}
            y={116 - i * 21}
            r={67 - i * 1.2}
            h={7}
            metal={
              i === 3
                ? metal
                : {
                    ...metal,
                    top: i === 2 ? metal.right : "#bbc8d4",
                    left: "#a2aec0",
                    right: "#8998b0",
                    rim: "#60748b",
                  }
            }
            ports
            topDetail={i === 3}
          />
        </g>
      ))}
      <path
        d="M264 75h20l12-11h21M119 113H94l-9 9H63"
        fill="none"
        stroke={metal.rim}
        strokeDasharray="3 4"
      />
      <g className="diagram-text mini-label">
        <text x="294" y="56">
          {kind === "log" ? "APPEND" : "LAYER"}
        </text>
      </g>
    </>
  );
}

function Instrument({ kind, metal }: { kind: string; metal: Metals }) {
  const c = metal.light;
  if (kind === "clock")
    return (
      <g transform="translate(190 84)" fill="none" stroke={metal.rim}>
        {[65, 51, 43].map((r) => (
          <ellipse
            key={r}
            rx={r}
            ry={r * 0.83}
            fill={r === 65 ? metal.inset : "none"}
            strokeWidth="1.5"
          />
        ))}
        {Array.from({ length: 12 }, (_, i) => (
          <path
            key={i}
            d="M0-49v6"
            transform={`rotate(${i * 30}) scale(1 .9)`}
          />
        ))}
        <path d="M-23 8 0 0 18-28" stroke={c} strokeWidth="3.3" />
        <circle r="4" fill={c} />
      </g>
    );
  if (kind === "signal" || kind === "curve")
    return (
      <g transform="translate(68 35)" fill="none">
        <path d="M0 0v94h245" stroke={metal.rim} />
        {[25, 50, 75].map((y) => (
          <path
            key={y}
            d={`M0 ${y}h245`}
            stroke={metal.rim}
            opacity=".3"
            strokeDasharray="3 5"
          />
        ))}
        <path
          d={
            kind === "signal"
              ? "M0 66h37l8-8 7 10 12-41 10 60 8-23h32l9-9 8 10 12-41 9 61 8-22h66"
              : "M0 90C62 84 156 66 236 3"
          }
          stroke={c}
          strokeWidth="2.9"
        />
        {kind === "curve" && (
          <path
            d="m0 90 230-45M0 90q75-39 230-45"
            stroke={metal.rim}
            strokeWidth="1.6"
          />
        )}
      </g>
    );
  if (kind === "flow" || kind === "sample")
    return (
      <g>
        <Wire d="M55 85H332" color={c} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Slab
            key={i}
            x={74 + i * 54}
            y={81}
            r={19}
            h={9}
            metal={i === 2 ? metal : steel}
            topDetail={i === 2}
          />
        ))}
        <path d="M179 108v14h32" stroke={metal.rim} fill="none" />
        <text className="diagram-text mini-label" x="218" y="125">
          {kind === "sample" ? "SAMPLE" : "IN FLIGHT"}
        </text>
      </g>
    );
  return (
    <g transform="translate(193 81)" fill="none" stroke={metal.rim}>
      <ellipse rx="77" ry="47" fill={metal.inset} />
      <ellipse rx="52" ry="31" />
      <ellipse rx="24" ry="15" />
      <path d="M-95 0H93M0-59V59" strokeDasharray="3 4" />
      <path d="M0 0 57-32" stroke={c} strokeWidth="2" />
      {[
        [26, -17],
        [-38, 12],
        [53, 18],
      ].map(([x, y]) => (
        <circle key={x} cx={x} cy={y} r="3" fill={c} />
      ))}
    </g>
  );
}

export function TopicDiagram({
  kind,
  track,
}: {
  kind: Illustration;
  track: Track;
}) {
  const id = useId().replace(/:/g, "");
  const metal = trackMetal[track];
  let drawing;
  if (["cluster", "quorum", "replication"].includes(kind))
    drawing = <Replicas metal={metal} variant={kind} />;
  else if (kind === "shield") drawing = <Shield metal={metal} />;
  else if (kind === "balance") drawing = <Balance metal={metal} />;
  else if (["memory", "hash", "partition", "tape"].includes(kind))
    drawing = <Blocks metal={metal} kind={kind} />;
  else if (kind === "layers" || kind === "log")
    drawing = <Layers metal={metal} kind={kind} />;
  else drawing = <Instrument metal={metal} kind={kind} />;
  return (
    <svg
      className="topic-art"
      viewBox="0 0 386 164"
      aria-hidden="true"
      focusable="false"
    >
      <Plane id={id} color={metal.rim} />
      {drawing}
    </svg>
  );
}

export function TraceGlyph({
  kind,
  track,
  index,
}: {
  kind: Illustration;
  track: Track;
  index: number;
}) {
  const m = trackMetal[track];
  return (
    <svg viewBox="0 0 76 58" className="trace-glyph" aria-hidden="true">
      {["cluster", "replication", "quorum", "balance"].includes(kind) ? (
        <Rack x={38} y={40} r={23} units={index === 0 ? 3 : 2} metal={m} />
      ) : [
          "partition",
          "hash",
          "memory",
          "tape",
          "log",
          "flow",
          "sample",
          "layers",
        ].includes(kind) ? (
        <g>
          {[0, 1, 2].slice(0, index + 1).map((i) => (
            <Slab
              key={i}
              x={38}
              y={36 - i * 7}
              r={24}
              h={4}
              metal={m}
              topDetail={i === index}
            />
          ))}
        </g>
      ) : kind === "clock" ? (
        <g fill={m.inset} stroke={m.light}>
          <circle cx="38" cy="28" r="19" />
          <circle cx="38" cy="28" r="15" stroke={m.rim} />
          <path
            d={`M38 16v12l${4 + index * 2} ${5 - index * 3}`}
            strokeWidth="2"
            fill="none"
          />
        </g>
      ) : kind === "shield" ? (
        <g fill={m.right} stroke={m.light} strokeLinejoin="round">
          <path d="m38 7 18 6v13q0 15-18 25-18-10-18-25V13Z" />
          <path d="m31 28 5 5 10-12" strokeWidth="2.2" fill="none" />
        </g>
      ) : (
        <g fill="none" stroke={m.rim}>
          <circle cx="38" cy="28" r="20" />
          <circle cx="38" cy="28" r="12" strokeDasharray="2 3" />
          <path
            d="M18 29h11l5-8 7 15 5-9h12"
            stroke={m.light}
            strokeWidth="2"
          />
        </g>
      )}
    </svg>
  );
}
