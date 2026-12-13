import type { SceneProps } from "./drawing";
import {
  Dot,
  Rect,
  Wire,
  paper,
  line,
  blue,
  muted,
  mint,
  sky,
  peach,
  rust,
  green,
  fog,
  rose,
  teal,
  blush,
  ice,
  label,
  box,
  arrow,
  caption,
  circle,
  strip,
  axis,
  bars,
} from "./course-marks";
function urgencyY(x: number) {
  const contacts = (x - 104) / 79;
  return 133 - 110 / (1 + Math.exp(2 - 1.5 * contacts));
}
const sigmoid = Array.from({ length: 111 }, (_, i) => {
  const x = 43 + 3 * i;
  return (i ? "L" : "M") + x + " " + urgencyY(x).toFixed(2);
}).join(" ");

export const appliedAiScenes = {
  "ai-labels": ({ step: s }: SceneProps) => (
    <>
      {label(200, 19, "Availability timeline")}
      <Wire d="M22 85H378" color={muted} />
      <Wire d="M125 30V58 M125 76V136" color={rose} dashed />
      {label(88, 44, "Cutoff", rose)}
      {[
        ["10:00", "Subject", 125],
        ["10:03", "Late text", 218],
        ["15:00", "Urgent", 340],
      ].map(
        ([t, n, x], i) =>
          i <= s && (
            <g key={i}>
              <Dot x={+x} y={85} radius={6} fill={[blue, rust, green][i]} />
              {label(+x, 72, t)}
              {box(+x, 117, 86, n, [blue, rust, green][i])}
            </g>
          ),
      )}
      {caption(
        [
          "Freeze the input at 10:00",
          "The later message stays out",
          "Use urgency only as the target",
        ][s],
      )}
    </>
  ),
  "ai-baselines": ({ step: s }: SceneProps) => (
    <>
      {axis(40, 133, 336, 111)}
      {label(200, 18, "Probability of urgency")}
      <Wire d="M40 78H374" dashed color={rust} />
      {label(344, 94, "0.5 cutoff", rust, 11)}
      <Wire d={sigmoid} color={teal} width={3} />
      {[104, 183, 262].map((x, i) => (
        <g key={i}>
          <Dot
            x={x}
            y={urgencyY(x)}
            radius={s === i ? 7 : 4}
            fill={s === i ? rose : teal}
          />
          {label(x, 149, String(i))}
        </g>
      ))}
      {box(100, 49, 92, ["0.119", "0.378", "0.731"][s], rose)}
      {caption("Prior contacts · " + s)}
    </>
  ),
  "ai-backprop": ({ step: s }: SceneProps) => (
    <>
      {label(68, 26, "z = 2w")}
      {label(202, 26, "sigmoid(z)")}
      {label(333, 26, "−log(p)")}
      {strip(
        [
          s === 2 ? "w = 0.1" : "w = 0",
          s === 2 ? "p ≈ 0.55" : "p = 0.5",
          s === 2 ? "0.598" : "0.693",
        ],
        6,
        57,
        388,
        [teal, blue, rose],
        36,
      )}
      {s === 0 ? (
        <>
          {arrow(45, 100, 183, 100)}
          {arrow(213, 100, 353, 100)}
        </>
      ) : s === 1 ? (
        <>
          <Wire d="M332 80v42H68v-32" color={rose} />
          {arrow(68, 92, 68, 79, rose)}
          {label(196, 109, "Gradient = −0.5 × 2", rose)}
        </>
      ) : (
        <>
          {arrow(68, 106, 68, 79, green)}
          {box(200, 109, 205, "w ← 0 − 0.1 × (−1)", green)}
        </>
      )}
      {caption(
        [
          "Forward · compute the loss",
          "Backward · find the slope",
          "Update · predict again",
        ][s],
      )}
    </>
  ),
  "ai-training": ({ step: s }: SceneProps) => (
    <>
      {label(147, 20, "Microbatches · 2 sequences each")}
      {[0, 1, 2, 3].map((i) => (
        <g key={i}>
          {label(43, 47 + 27 * i, "GPU " + i)}
          {Array.from({ length: s ? 4 : 1 }, (_, j) => (
            <Rect
              key={j}
              x={82 + 39 * j}
              y={32 + 27 * i}
              w={34}
              h={20}
              fill={i % 2 ? ice : blush}
              stroke={i % 2 ? teal : rose}
            />
          ))}
          {s === 2 && arrow(238, 42 + 27 * i, 289, 81, green)}
        </g>
      ))}
      {s === 2 && circle(333, 81, 41, "Step 1", green)}
      {caption(
        [
          "One round · 8 sequences",
          "Four rounds · 32 sequences",
          "Average gradients · one update",
        ][s],
      )}
    </>
  ),
  "ai-post-training": ({ step: s }: SceneProps) => (
    <>
      {label(200, 20, "Change in log probability")}
      <Wire d="M202 31v104" color={muted} />
      {label(73, 61, "Chosen", green)}
      {label(330, 111, "Rejected", rust)}
      {s ? (
        <>
          <Rect x={202} y={45} w={100} h={24} fill={mint} stroke={green} />
          {label(249, 61, "+0.4", green)}
          <Rect x={152} y={95} w={50} h={24} fill={peach} stroke={rust} />
          {label(177, 111, "−0.2", rust)}
        </>
      ) : (
        <>
          <Dot x={202} y={57} radius={5} fill={green} />
          <Dot x={202} y={107} radius={5} fill={rust} />
        </>
      )}
      {s === 2 && <Wire d="M152 128v10h150v-10" color={rose} />}
      {caption(
        [
          "At the reference · loss 0.693",
          "Margin = 0.4 − (−0.2)",
          "Margin 0.6 · loss ≈ 0.437",
        ][s],
      )}
    </>
  ),
  "ai-rl": ({ step: s }: SceneProps) => (
    <>
      {strip(
        ["Action", "Now", "Next", "Return"],
        7,
        27,
        386,
        [muted, muted, muted, muted],
        23,
      )}
      {strip(["Close", "+2", "−4", s ? "−1" : "?"], 7, 73, 386, [
        blue,
        green,
        rust,
        s ? rust : muted,
      ])}
      {s === 2 &&
        strip(["Clarify", "0", "+2", "+1.5"], 7, 118, 386, [
          blue,
          teal,
          green,
          green,
        ])}
      {caption(
        [
          "What happens after closure?",
          "2 + 0.75 × (−4) = −1",
          "0 + 0.75 × 2 = 1.5",
        ][s],
      )}
    </>
  ),
  "ai-reasoning": ({ step: s }: SceneProps) => (
    <>
      {label(200, 22, "Invoice · 12 + 8 + 2 · USD")}
      {["20 USD", "22 EUR", "22 USD"].map((v, i) => (
        <g key={i}>
          {box(74 + i * 126, 65, 103, v, i < s ? rust : teal, 46)}
          {i < s ? (
            <>
              <Wire
                d={`M${67 + i * 126} 100l14 14m0-14-14 14`}
                width={3}
                color={rust}
              />
              {label(74 + i * 126, 136, i ? "Currency" : "Total", rust)}
            </>
          ) : s === 2 ? (
            <Wire d="M314 109l8 8 16-18" color={green} width={3} />
          ) : null}
        </g>
      ))}
      {caption(
        ["Generate three candidates", "Verify the sum", "Verify the currency"][
          s
        ],
      )}
    </>
  ),
  "ai-vector-search": ({ step: s }: SceneProps) => (
    <>
      {label(200, 20, "Index links · query Q")}
      <Wire d="M44 103L117 53L195 117L277 55L355 104" dashed />
      {s > 0 && <Wire d="M44 103L117 53L195 117" color={rose} width={3} draw />}
      {s === 2 && arrow(214, 103, 257, 70, green)}
      {circle(44, 103, 21, "B")}
      {circle(117, 53, 21, "A")}
      {circle(195, 117, 20, "D", s === 1 ? rose : muted)}
      {circle(277, 55, 21, "C", s === 1 ? muted : green)}
      {circle(355, 104, 19, "E", muted)}
      {caption(
        [
          "Exact set for Q · A B C",
          "Narrow search misses C",
          "Wider search finds C",
        ][s],
      )}
    </>
  ),
  "ai-context-engineering": ({ step: s }: SceneProps) => (
    <>
      {label(200, 21, "4,096 tokens · width shows allocation")}
      <Rect x={24} y={51} w={352} h={39} fill={fog} stroke={line} />
      <Rect x={24} y={51} w={110} h={39} fill={sky} stroke={blue} />
      {label(79, 75, "Fixed", blue)}
      <Rect x={310} y={51} w={66} h={39} fill={blush} stroke={rose} />
      {label(343, 75, "Reply", rose)}
      {s > 0 && (
        <Rect
          x={134}
          y={51}
          w={s === 1 ? 132 : 33}
          h={39}
          fill={ice}
          stroke={teal}
        />
      )}
      {s === 1 && (
        <>
          {label(200, 75, "Transcript", teal)}
          <Wire d="M266 100v10h44v-10" color={rust} />
          {label(287, 132, "512 free", rust)}
        </>
      )}
      {s === 2 && (
        <>
          <Rect x={167} y={51} w={55} h={39} fill={mint} stroke={green} />
          {label(194, 75, "640", green)}
          {label(118, 121, "384 state", teal)}
          {label(258, 121, "1,024 free", muted)}
        </>
      )}
      {caption(
        [
          "Reserve the reply first",
          "640 tokens of evidence will not fit",
          "Compact history · keep both clauses",
        ][s],
      )}
    </>
  ),
  "ai-rag": ({ step: s }: SceneProps) => (
    <>
      {label(71, 20, "Candidates")}
      {label(210, 20, "Context")}
      {label(337, 20, "Answer")}
      {["A · rule", "B · other", "C · exception"].map((v, i) => (
        <g key={v}>{box(70, 48 + 40 * i, 118, v, i === 1 ? muted : teal)}</g>
      ))}
      {s > 0 && (
        <>
          {arrow(132, 48, 171, 55)}
          {box(211, 55, 69, "A", teal)}
          {arrow(132, s === 1 ? 88 : 128, 171, 106, s === 1 ? rust : green)}
          {box(211, 106, 69, s === 1 ? "B" : "C", s === 1 ? rust : green)}
          {arrow(250, 81, 285, 81)}
          {box(
            337,
            81,
            93,
            s === 1 ? "30 days" : "7 days",
            s === 1 ? rust : green,
            50,
          )}
        </>
      )}
      {caption(
        [
          "Evidence required · A and C",
          "C was retrieved, then dropped",
          "C overrides A for custom items",
        ][s],
      )}
    </>
  ),
  "ai-mcp": ({ step: s }: SceneProps) => (
    <>
      {box(72, 23, 118, "MCP client", blue)}
      {box(327, 23, 118, "MCP server", teal)}
      <Wire d="M72 39V147M327 39V147" dashed />
      {["initialize", "tools/list", "tools/call · S7"].map(
        (v, i) =>
          i <= s && (
            <g key={v}>
              {label(200, 54 + 35 * i, v, blue)}
              {arrow(72, 59 + 35 * i, 327, 59 + 35 * i, blue)}
              {arrow(327, 68 + 35 * i, 72, 68 + 35 * i, teal)}
            </g>
          ),
      )}
      {caption(
        [
          "Agree on capabilities",
          "Receive a schema",
          "Receive the permitted status",
        ][s],
      )}
    </>
  ),
  "ai-guardrails": ({ step: s }: SceneProps) => (
    <>
      {label(83, 26, "Preview")}
      {label(316, 26, "Live record")}
      {box(83, 74, 125, s === 2 ? "Revision 8" : "Revision 7", blue, 56)}
      {box(316, 74, 125, s ? "Revision 8" : "Revision 7", teal, 56)}
      {s === 1 ? (
        <>
          <Wire d="M179 55l42 38m0-38-42 38" color={rust} width={3} />
          {label(200, 127, "Expired", rust)}
        </>
      ) : s === 0 ? (
        <>
          {circle(200, 74, 25, "?", muted)}
          {label(200, 127, "Pending")}
        </>
      ) : (
        <>
          {arrow(150, 74, 250, 74, green)}
          {box(200, 127, 132, "Write once", green)}
        </>
      )}
      {caption(
        [
          "Await the reviewer",
          "Review the current version",
          "Apply the approved change",
        ][s],
      )}
    </>
  ),
  "ai-harness": ({ step: s }: SceneProps) => (
    <>
      <Rect
        x={10}
        y={12}
        w={380}
        h={130}
        fill={fog}
        stroke={muted}
        dashed
        r={10}
      />
      {label(
        202,
        32,
        "Run R8 · " + (2 - s) + (s === 1 ? " call left" : " calls left"),
      )}
      {box(
        78,
        79,
        104,
        s === 2 ? "Worker B" : "Worker A",
        s === 2 ? teal : blue,
        39,
      )}
      {arrow(132, 79, 164, 79)}
      {box(219, 79, 100, "Store v" + (s + 1), rose, 58)}
      {[0, 1].map((i) => (
        <g key={i}>
          {box(
            328,
            61 + i * 37,
            94,
            i ? "Reference" : "Total",
            i < s ? green : muted,
          )}
        </g>
      ))}
      {s === 1 && <Wire d="M36 110l78-64" width={3} color={rust} />}
      {caption(
        [
          "Two required checks",
          "Worker stops · one check persisted",
          "Reload v2 · finish at v3",
        ][s],
      )}
    </>
  ),
  "ai-judge": ({ step: s }: SceneProps) => (
    <>
      {label(107, 19, "Human pass · 12")}
      {label(297, 19, "Human fail · 8")}
      {Array.from({ length: 20 }, (_, i) => (
        <g key={i}>
          <Rect
            x={i < 12 ? 21 + (i % 6) * 30 : 222 + (i % 4) * 39}
            y={42 + Math.floor((i < 12 ? i : i - 12) / (i < 12 ? 6 : 4)) * 43}
            w={25}
            h={31}
            fill={
              s === 0 ? (i < 12 ? ice : fog) : i < 10 || i > 14 ? mint : peach
            }
            stroke={s === 0 ? muted : i < 10 || i > 14 ? green : rust}
          />
          {s > 0 &&
            label(
              i < 12 ? 33 + (i % 6) * 30 : 234 + (i % 4) * 39,
              63 + Math.floor((i < 12 ? i : i - 12) / (i < 12 ? 6 : 4)) * 43,
              i < 10 || (i >= 12 && i <= 14) ? "Y" : "N",
            )}
        </g>
      ))}
      {s === 2 && (
        <Rect x={217} y={36} w={113} h={43} fill="none" stroke={rust} />
      )}
      {caption(
        [
          "Lock the human labels",
          "Y = judge accepts · N = rejects",
          "Three false passes among eight failures",
        ][s],
      )}
    </>
  ),
  "ai-evals": ({ step: s }: SceneProps) => (
    <>
      {label(200, 18, "100 paired requests")}
      {Array.from({ length: 100 }, (_, i) => (
        <Rect
          key={i}
          x={20 + (i % 10) * 13}
          y={28 + Math.floor(i / 10) * 12}
          w={9}
          h={8}
          r={1}
          fill={
            i < 72 ? teal : i < 80 ? muted : !s ? paper : i < 94 ? green : rust
          }
          stroke={i < 80 || s ? "none" : muted}
        />
      ))}
      {label(267, 44, "72 both pass · 8 both fail")}
      {s > 0 && (
        <>
          {label(267, 74, "14 wins", green)}
          {label(267, 96, "6 regressions", rust)}
        </>
      )}
      {s === 2 && box(267, 126, 170, "Exact p ≈ 0.115", blue)}
      {caption(
        [
          "20 cases differ",
          "Net change · +8 points",
          "Review the losses before release",
        ][s],
      )}
    </>
  ),
  "ai-inference": ({ step: s }: SceneProps) => (
    <>
      {label(200, 24, "24 GiB on one device")}
      <Rect x={23} y={40} w={353} h={60} r={5} fill={sky} stroke={blue} />
      {label(200, 74, "Weights and runtime · 16 GiB", blue)}
      {Array.from({ length: 8 }, (_, i) => (
        <Rect
          key={i}
          x={23 + i * 45}
          y={108}
          w={38}
          h={30}
          r={4}
          fill={i < (s === 2 ? 8 : s) ? mint : paper}
          stroke={green}
        />
      ))}
      {caption(
        [
          "One token · 128 KiB of KV",
          "One session · 1 GiB",
          "Eight sessions fill the KV budget",
        ][s],
      )}
    </>
  ),
  "ai-forecasting": ({ step: s }: SceneProps) => (
    <>
      {axis(30, 133, 343, 111)}
      {label(119, 21, "Forecast", blue)}
      {label(242, 21, "Actual", teal)}
      {[80, 120, 100].map(
        (v, i) =>
          i <= s && (
            <g key={i}>
              <Rect
                x={57 + i * 112}
                y={133 - v * 0.7}
                w={35}
                h={v * 0.7}
                fill={sky}
                stroke={blue}
              />
              <Rect
                x={95 + i * 112}
                y={133 - [100, 110, 100][i] * 0.7}
                w={35}
                h={[100, 110, 100][i] * 0.7}
                fill={ice}
                stroke={teal}
              />
              {label(74 + i * 112, 125, v, blue)}
              {label(112 + i * 112, 125, [100, 110, 100][i], teal)}
            </g>
          ),
      )}
      {caption(
        ["Short 20 slots", "10 spare slots", "Mean absolute error · 10"][s],
      )}
    </>
  ),
  "ai-mlops": ({ step: s }: SceneProps) => (
    <>
      {label(198, 22, ["Release 1", "Partial migration", "Rollback"][s])}
      {box(
        86,
        66,
        133,
        "Encoder " + (s === 1 ? "B" : "A"),
        s === 1 ? rust : blue,
        51,
      )}
      {arrow(158, 66, 239, 66, s === 1 ? rust : blue)}
      {box(313, 66, 132, "Index A", blue, 51)}
      {s === 2 && (
        <>
          <Wire d="M311 99v28H87v-13" color={green} />
          {arrow(87, 114, 87, 96, green)}
        </>
      )}
      {s === 1 && <Wire d="M185 96l30 30m0-30-30 30" color={rust} width={3} />}
      {caption(
        [
          "Known-good pair",
          "Same length · different spaces",
          "Restore and replay the known pair",
        ][s],
      )}
    </>
  ),
  "ai-multimodal": ({ step: s }: SceneProps) => (
    <>
      {Array.from({ length: 42 }, (_, i) => {
        const v = 4 + Math.abs(Math.sin(i * 0.53) * Math.cos(i * 0.17)) * 25;
        return (
          <Wire
            key={i}
            d={`M${27 + i * 8.4} ${52 - v}v${2 * v}`}
            color={i < 23 ? teal : s ? blue : line}
            width={4}
          />
        );
      })}
      {box(
        115,
        112,
        174,
        s ? "Final · fifty" : "Partial · fifteen",
        s ? teal : rust,
        40,
      )}
      {s === 2 && (
        <>
          {arrow(207, 112, 244, 112, green)}
          {box(310, 112, 123, "Photo · 50", green, 40)}
        </>
      )}
      {caption(
        [
          "Provisional · wait for the rest",
          "Revise the identifier",
          "Confirm with the customer",
        ][s],
      )}
    </>
  ),
  "ai-ranking": ({ step: s }: SceneProps) => (
    <>
      {bars(
        ["A", "B", "C"],
        [0.94, 0.89, 0.81],
        ["0.94", "0.89", "0.81"],
        [s ? muted : blue, teal, rose],
        39,
        39,
      )}
      {s > 0 && <Wire d="M55 39H351" color={rust} width={2} />}
      {s === 2 && (
        <Rect x={55} y={57} w={310} h={81} stroke={green} fill="none" dashed />
      )}
      {caption(
        [
          "Retrieve three candidates",
          "A is unavailable",
          "Filter first · display B and C",
        ][s],
      )}
    </>
  ),
};
