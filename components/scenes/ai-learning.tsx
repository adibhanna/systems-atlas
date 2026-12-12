import type { SceneProps } from "./drawing";
import {
  Dot,
  Rect,
  Wire,
  ink,
  paper,
  line,
  blue,
  muted,
  mint,
  sky,
  rust,
  green,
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
  cursor,
  axis,
  bars,
  tint,
} from "./course-marks";
export const learningScenes = {
  "ai-framing": ({ step: s }: SceneProps) => {
    const pair = [
      [0, 1],
      [1, 2],
      [3, 1],
    ][s];
    return (
      <>
        {label(200, 22, "Arrival order · urgent tickets marked !")}
        {["A", "B !", "C", "D !"].map((v, i) => (
          <g key={i}>{box(68 + i * 88, 54, 65, v, i % 2 ? rose : muted)}</g>
        ))}
        {pair.map((i, j) => (
          <g key={i}>
            {arrow(68 + i * 88, 71, 143 + j * 114, 105, i % 2 ? green : rust)}
            {box(
              143 + j * 114,
              124,
              104,
              String.fromCharCode(i + 65) + (i % 2 ? " · urgent" : " · ordinary"),
              i % 2 ? green : rust,
            )}
          </g>
        ))}
        {caption(
          [
            "Arrival order finds one urgent ticket",
            "Keywords still find one urgent ticket",
            "Ranking brings both urgent tickets forward",
          ][s],
        )}
      </>
    );
  },
  "ai-splits": ({ step: s }: SceneProps) => (
    <>
      {["Train", "Validate", "Test"].map((v, i) => (
        <g key={v}>
          {label(75 + i * 125, 22, v)}
          <Rect
            x={20 + i * 125}
            y={33}
            w={110}
            h={85}
            fill={s === 2 && i === 0 ? blush : paper}
            stroke={s === 2 && i === 0 ? rose : line}
            dashed={s === 0}
          />
          {(s ? ["A1", "A2", "B1", "B2", "C1", "C2"] : ["A1", "B1", "A2", "C1", "B2", "C2"])
            .slice(2 * i, 2 * i + 2)
            .map((v, j) => (
              <g key={j}>
                {box(
                  75 + i * 125,
                  56 + j * 38,
                  80,
                  v,
                  ({ A: rose, B: blue, C: teal } as Record<string, string>)[v[0]],
                )}
              </g>
            ))}
        </g>
      ))}
      {s === 2 && (
        <>
          {arrow(73, 121, 196, 133)}
          {arrow(73, 121, 322, 133)}
        </>
      )}
      {caption(
        [
          "Related pages leak across splits",
          "One whole report per split",
          "Fit on A, reuse on B and C",
        ][s],
      )}
    </>
  ),
  "ai-loss": ({ step: s }: SceneProps) => {
    const x = [59, 132.5, 169.25][s],
      y = [29, 104, 122.75][s];
    return (
      <>
        {axis(43, 145, 333, 130)}
        <Wire d="M59 29Q206 229 353 29" color={rose} width={3} />
        <Wire d={`M${x} ${y}V145`} dashed color={teal} />
        <Dot x={206} y={129} radius={4} fill={green} />
        <Dot x={x} y={y} radius={7} fill={rose} />
        {label(205, 26, "Squared error")}
        {label(205, 49, ["9", "2.25", "0.5625"][s], rose, 17)}
        {label(297, 121, "Minimum", green)}
        {label(206, 164, "3")}
        {label(59, 164, "0")}
        {label(353, 164, "6")}
        {label(205, 74, "w = " + ["0", "1.5", "2.25"][s], teal)}
      </>
    );
  },
  "ai-generalization": ({ step: s }: SceneProps) => (
    <>
      {axis(47, 131, 319, 112)}
      {label(72, 17, "Loss")}
      {label(263, 22, "Validation", rose)}
      {label(347, 22, "Train", teal)}
      <Wire
        d={["M65 50h2", "M65 50L133 82L201 100", "M65 50L133 82L201 100L269 112L337 120"][s]}
        color={teal}
        width={3}
        draw
      />
      <Wire
        d={["M65 46h2", "M65 46L133 76L201 90", "M65 46L133 76L201 90L269 82L337 68"][s]}
        color={rose}
        width={3}
        draw
      />
      {[0, 1, 2].slice(0, s + 1).map((i) => (
        <g key={i}>
          <Dot x={65 + i * 136} y={[50, 100, 120][i]} fill={teal} />
          <Dot x={65 + i * 136} y={[46, 90, 68][i]} fill={rose} />
          {label(65 + i * 136, 147, "Epoch " + (i * 2 + 1))}
        </g>
      ))}
      {cursor(s ? 201 : 65, s ? 70 : 25, green)}
      {caption(
        [
          "Validation 0.84",
          "Best validation so far · 0.40",
          "Restore epoch 3 · validation rose to 0.62",
        ][s],
      )}
    </>
  ),
  "ai-thresholds": ({ step: s }: SceneProps) => {
    const limit = [1, 3, 4][s];
    return (
      <>
        {label(200, 24, "Observed labels · positive (+) or negative (−)")}
        <Rect x={19} y={41} h={56} w={limit * 60} fill={ice} stroke={teal} />
        {[9, 8, 7, 4, 3, 1].map((v, i) => (
          <g key={v}>
            {circle(
              49 + i * 60,
              63,
              14,
              [9, 7, 4].includes(v) ? "+" : "−",
              [9, 7, 4].includes(v) ? green : rust,
            )}
            {label(49 + i * 60, 89, "0." + v)}
          </g>
        ))}
        {cursor(19 + 60 * limit, 30)}
        {box(105, 124, 155, "Precision " + ["1/1", "2/3", "3/4"][s], teal)}
        {box(295, 124, 155, "Recall " + ["1/3", "2/3", "3/3"][s], rose)}
        {caption("Shaded scores meet cutoff " + ["0.9", "0.7", "0.4"][s])}
      </>
    );
  },
  "ai-tokens": ({ step: s }: SceneProps) => (
    <>
      {strip(["b", "a", "n", "a", "n", "a"], 20, 30, 360, [ink, rose, rose, blue, blue, teal])}
      {s > 0 && (
        <>
          <Wire d="M110 48L140 71L170 48M230 48L260 71L290 48" color={rose} draw />
          {box(50, 88, 53, "b")}
          {box(140, 88, 112, "an", rose)}
          {box(260, 88, 112, "an", blue)}
          {box(350, 88, 53, "a", teal)}
        </>
      )}
      {s === 2 && (
        <>
          {arrow(260, 105, 292, 116)}
          {arrow(350, 105, 311, 116)}
          {box(300, 134, 155, "ana", teal)}
        </>
      )}
      {caption(
        [
          "Six single-letter tokens",
          "Two merges give four tokens",
          "Final encoding · b   an   ana",
        ][s],
      )}
    </>
  ),
  "ai-embeddings": ({ step: s }: SceneProps) => (
    <>
      {axis(45, 135, 304, 118)}
      {s === 2 && arrow(45, 135, 99, 135, blue)}
      {arrow(45, 135, 72, 135, rose)}
      {label(71, 154, "Query (1, 0)", rose)}
      {s > 0 && (
        <>
          {arrow(45, 135, 126, 27, teal)}
          {label(164, 27, "A (3, 4)", teal)}
          <path d="M75 135 A30 30 0 0 0 63 111" stroke={teal} strokeWidth="2" fill="none" />
          {label(296, 60, "cos A = 0.60", teal)}
        </>
      )}
      {s === 2 && (
        <>
          {label(126, 124, "B (2, 0)", blue)}
          {label(296, 83, "cos B = 1.00", blue)}
        </>
      )}
      {label(299, 153, "First coordinate", muted, 11)}
      {label(77, 25, "Second", muted, 11)}
    </>
  ),
  "ai-attention": ({ step: s }: SceneProps) => (
    <>
      {strip(["Value 2", "Value 6", "Future"], 15, 28, 370, [blue, rose, muted])}
      {label(323, 66, "Masked · 0", rust)}
      {s ? (
        <>
          {label(77, 66, "¼", blue, 17)}
          {label(200, 66, "¾", rose, 17)}
          <Wire d="M77 76L155 118" color={blue} width={4} draw />
          <Wire d="M200 76v40" color={rose} width={12} draw />
        </>
      ) : (
        <>
          {arrow(168, 109, 77, 48, blue)}
          {arrow(200, 109, 200, 48, rose)}
        </>
      )}
      {box(200, 125, 135, s === 2 ? "Output = 5" : "Query at 2", s === 2 ? green : teal)}
      {caption(
        [
          "Only positions 1 and 2 are visible",
          "Normalize 1 and 3 by their sum of 4",
          "¼ × 2 + ¾ × 6 = 5",
        ][s],
      )}
    </>
  ),
  "ai-transformers": ({ step: s }: SceneProps) => (
    <>
      {box(69, 125, 83, "the", blue)}
      {box(201, 125, 83, "sky", rose)}
      {[0, 1].map((i) => (
        <g key={i}>
          {[0, 1, 2, 3].map((j) => (
            <Rect
              key={j}
              x={34 + i * 132 + j * 18}
              y={83}
              w={14}
              h={19}
              fill={[sky, ice, blush, mint][(i + j) % 4]}
              stroke={line}
            />
          ))}
        </g>
      ))}
      {s > 0 && (
        <>
          {arrow(69, 79, 69, 52)}
          {arrow(87, 79, 177, 52)}
          {arrow(201, 79, 201, 52)}
          {box(69, 34, 93, "Position 1", blue)}
          {box(201, 34, 93, "Position 2", rose)}
        </>
      )}
      {s === 2 && (
        <>
          {arrow(248, 34, 322, 34, green)}
          {label(334, 59, "Scores", green)}
          {arrow(335, 66, 335, 106, green)}
          {box(335, 125, 82, "is", green)}
        </>
      )}
      {caption(
        [
          "Embed the prefix",
          "Later positions can read earlier ones",
          "Append the selected token and repeat",
        ][s],
      )}
    </>
  ),
  "ai-decoding": ({ step: s }: SceneProps) => (
    <>
      {bars(
        ["Token A", "Token B", "Token C"],
        s === 2 ? [2 / 3, 1 / 3, 0] : [0.6, 0.3, 0.1],
        s === 2 ? ["66.7%", "33.3%", "0%"] : ["60%", "30%", "10%"],
        [teal, blue, s ? muted : rose],
      )}
      {s === 1 && <Wire d="M28 118H365" color={rust} width={2.5} />}
      {caption(
        [
          "Full distribution · mass 1.00",
          "At p = 0.85, retain A and B · mass 0.90",
          "Divide both probabilities by 0.90",
        ][s],
      )}
    </>
  ),
  "ai-selection": ({ step: s }: SceneProps) => (
    <>
      <Rect x={43} y={27} w={185} h={107} stroke={ice} fill={ice} />
      {axis(43, 134, 315, 110)}
      {label(91, 17, "Quality ↑")}
      {label(228, 17, "1 s limit", teal)}
      <Wire d="M228 24v110" color={teal} dashed />
      {["A · 82%", "B · 91%", "C · 89%"].slice(0, s + 1).map((v, i) => (
        <g key={i}>
          <Dot
            x={[117, 302, 191][i]}
            y={[105, 44, 58][i]}
            fill={[blue, rust, green][i]}
            radius={7}
          />
          {label([117, 302, 162][i], [91, 67, 46][i], v)}
        </g>
      ))}
      {caption(
        [
          "A meets the limit at 0.4 s",
          "B takes 1.4 s and misses the limit",
          "C wins on quality among feasible options",
        ][s],
      )}
    </>
  ),
  "ai-prompts": ({ step: s }: SceneProps) => (
    <>
      {box(
        200,
        28,
        353,
        s === 2 ? "Signed in, found a duplicate charge" : "Cannot sign in to see my bill",
        rose,
      )}
      {s ? (
        <>
          {arrow(200, 45, 200, 64)}
          {box(200, 81, 202, "Blocked from signing in?", teal)}
        </>
      ) : (
        label(200, 76, "Two plausible labels", muted)
      )}
      {arrow(174, s ? 97 : 86, 107, 108, s === 2 ? green : muted)}
      {arrow(226, s ? 97 : 86, 293, 108, s === 1 ? green : muted)}
      {box(107, 126, 130, "Billing", s === 2 ? green : muted)}
      {box(293, 126, 130, "Access", s === 1 ? green : muted)}
      {caption(
        [
          "Topic words alone leave a tie",
          "A blocked sign-in takes priority",
          "A working sign-in changes the route",
        ][s],
      )}
    </>
  ),
  "ai-schema": ({ step: s }: SceneProps) => (
    <>
      {label(200, 25, "Requested units · order limit 6")}
      {circle(48, 85, 26, ["“4”", "40", "4"][s], rose)}
      {arrow(75, 85, 110, 85)}
      {box(163, 85, 97, "Integer?", s ? green : rust, 44)}
      {s > 0 && (
        <>
          {arrow(213, 85, 251, 85)}
          {box(315, 85, 117, "Within limit?", s === 2 ? green : rust, 44)}
        </>
      )}
      {label(163, 130, s ? "Pass" : "Type error", s ? green : rust)}
      {s > 0 && label(315, 130, s === 2 ? "Pass" : "Too many", s === 2 ? green : rust)}
      {caption(["String rejected", "Valid shape, invalid quantity", "Both checks pass for 4"][s])}
    </>
  ),
  "ai-context": ({ step: s }: SceneProps) => (
    <>
      {label(200, 27, "4,000 positions · shared limit")}
      <Rect x={20} y={49} w={360} h={52} fill={paper} />
      <Rect x={308} y={49} w={72} h={52} fill={blush} stroke={rose} />
      {label(344, 80, "Reply", rose)}
      {s > 0 && box(92, 75, 142, "Fixed · 1,600", blue, 50)}
      {s === 2 && (
        <>
          {box(196, 75, 60, "700", teal, 50)}
          {box(259, 75, 60, "700", teal, 50)}
        </>
      )}
      <Wire d={`M${[20, 164, 290][s]} 107v12H308v-12`} color={green} />
      {label(200, 141, ["3,200 free", "1,600 free", "200 free"][s], green)}
      {caption("Reserve 800 positions for output")}
    </>
  ),
  "ai-vision": ({ step: s }: SceneProps) => (
    <>
      {["Blue mug", "Red mug", "Blue bowl"].map((v, i) => (
        <g key={i} transform={`translate(${78 + i * 121} 66)`}>
          <Rect
            x={-50}
            y={-49}
            w={100}
            h={88}
            fill={s && i === 0 ? mint : paper}
            stroke={s && i === 0 ? green : line}
          />
          {i !== 2 && <Wire d="M16 -22C44 -26 44 4 17 2" color={i ? rust : blue} width={5} />}
          <path
            d={
              i === 2
                ? "M-33 -10H33Q27 17 0 17T-33 -10"
                : "M-23 -30H20V5Q20 14 10 14H-13Q-23 14-23 5Z"
            }
            fill={i === 1 ? rust : blue}
          />
          {label(0, 31, v)}
          {label(0, 60, s ? ["0.86", "0.51", "0.72"][i] : "Indexed", muted)}
        </g>
      ))}
      {s === 2 && box(78, 150, 94, "300 mL", green, 22)}
      {label(
        254,
        155,
        ["Catalog vectors", "Query · blue mug", "Verify the capacity field"][s],
        teal,
      )}
    </>
  ),
  "ai-tuning": ({ step: s }: SceneProps) => {
    function matrix(x: number, y: number, m: number, n: number, tone: string) {
      return (
        <g>
          {Array.from({ length: m * n }, (_, i) => (
            <Rect
              key={i}
              x={x + (i % n) * 12}
              y={y + Math.floor(i / n) * 12}
              w={9}
              h={9}
              r={1}
              stroke={tone}
              fill={tint(tone)}
            />
          ))}
        </g>
      );
    }
    return (
      <>
        {matrix(31, 23, 8, 6, s ? muted : rose)}
        {label(66, 138, s ? "Frozen" : "8 × 6")}
        {s > 0 && (
          <>
            {label(125, 78, "+", teal, 19)}
            {matrix(150, 23, 8, 2, teal)}
            {label(161, 138, "8 × 2")}
            {label(198, 78, "×", ink, 18)}
            {matrix(220, 60, 2, 6, blue)}
            {label(255, 138, "2 × 6")}
          </>
        )}
        {s === 2 && (
          <>
            {arrow(300, 73, 324, 73)}
            {circle(354, 73, 25, "28", green)}
          </>
        )}
        {caption(
          [
            "48 weights in the original map",
            "Add a low-rank product to the base",
            "16 + 12 trainable entries",
          ][s],
        )}
      </>
    );
  },
};
