import type { SceneProps } from "./drawing";
import {
  Rect,
  Wire,
  T,
  ink,
  paper,
  line,
  blue,
  muted,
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
  cursor,
  bars,
} from "./course-marks";
export const systemScenes = {
  "ai-chunking": ({ step: s }: SceneProps) => (
    <>
      {strip(
        Array.from({ length: 12 }, (_, i) => String(i + 1)),
        14,
        30,
        372,
        Array.from({ length: 12 }, (_, i) => (i === 4 || i === 8 ? rose : ink)),
      )}
      {[0, 1, 2].slice(0, s + 1).map((i) => (
        <g key={i}>
          {box(
            [91, 215, 324][i],
            65 + i * 32,
            i === 2 ? 119 : 150,
            ["Window 1 · 1–5", "Window 2 · 5–9", "Window 3 · 9–12"][i],
            [blue, teal, rose][i],
            24,
          )}
        </g>
      ))}
      {s > 0 && <Wire d="M154 45v7M154 78v6" color={rose} width={3} />}
      {s === 2 && <Wire d="M278 46v38M278 111v6" color={rose} width={3} />}
      {caption(
        [
          "Five unique positions",
          "Token 5 belongs to both windows",
          "12 positions · 14 stored occurrences",
        ][s],
      )}
    </>
  ),
  "ai-hybrid": ({ step: s }: SceneProps) => (
    <>
      {label(77, 22, "Keyword")}
      {label(205, 22, "Vector")}
      {label(332, 22, "Fused")}
      {box(77, 59, 98, "1 · A", teal)}
      {box(77, 112, 98, "2 · B", rose)}
      {s > 0 && (
        <>
          {box(205, 59, 92, "1 · B", rose)}
          {label(205, 112, "B · +½", rose)}
        </>
      )}
      {s === 2 && (
        <>
          {arrow(251, 59, 279, 59, rose)}
          {box(333, 59, 99, "B · 0.833", rose)}
          <Wire d="M77 74v11h182v27" color={teal} dashed />
          {arrow(259, 112, 279, 112)}
          {box(333, 112, 99, "A · 0.500", teal)}
        </>
      )}
      {caption(
        [
          "k = 1 · A adds ½, B adds ⅓",
          "B adds another ½ from vector search",
          "B leads with ⅓ + ½ = ⅚",
        ][s],
      )}
    </>
  ),
  "ai-reranking": ({ step: s }: SceneProps) => (
    <>
      {strip(["A", "B", "C", "D"], 20, 28, 360, [muted, green, muted, green])}
      {s > 0 ? (
        [3, 1, 0, 2].map((v, i) => (
          <g key={i} opacity={s === 2 && i > 1 ? 0.25 : 1}>
            {arrow(65 + v * 90, 45, 65 + i * 90, 103, i < 2 ? green : muted)}
            {box(65 + 90 * i, 122, 72, "DBAC"[i], i < 2 ? green : muted)}
          </g>
        ))
      ) : (
        <>
          <Wire d="M20 54v13h180V54" color={blue} />
          {label(110, 87, "First two · A and B")}
        </>
      )}
      {s === 2 && <Rect x={22} y={102} w={174} h={40} stroke={green} fill="none" dashed />}
      {caption(
        [
          "Only B is relevant in the first two",
          "Pair scoring moves D to first place",
          "D and B fill the context",
        ][s],
      )}
    </>
  ),
  "ai-grounding": ({ step: s }: SceneProps) => (
    <>
      {box(200, 24, 209, "Custom item · return window", rose)}
      {arrow(160, 41, 100, 63, s === 2 ? muted : blue)}
      {box(100, 84, 150, "P1 · standard", s === 2 ? muted : blue)}
      {label(100, 123, "30 days", muted, 17)}
      {s > 0 && (
        <>
          {arrow(240, 41, 300, 63, green)}
          {box(300, 84, 150, "P2 · custom", green)}
          {label(300, 123, "7 days", green, 17)}
        </>
      )}
      {s === 2 && <Wire d="M255 132h90" color={green} width={3} draw />}
      {caption(
        [
          "General rule · wrong scope",
          "P2 covers the requested category",
          "Publish seven days with citation P2",
        ][s],
      )}
    </>
  ),
  "ai-tools": ({ step: s }: SceneProps) => (
    <>
      <Rect x={146} y={13} w={241} h={127} fill={ice} stroke={teal} dashed r={8} />
      {label(266, 35, "Host-controlled boundary", teal)}
      {box(71, 79, 115, "Read S7", rose)}
      {arrow(128, 79, 159, 79)}
      {box(211, 79, 96, s ? "Allowed" : "Check", s ? green : muted)}
      {s > 0 && (
        <>
          {arrow(260, 79, 286, 79)}
          {box(333, 79, 85, "Shipping", teal)}
        </>
      )}
      {s === 2 && (
        <>
          <Wire d="M333 95v26H105" color={green} />
          {arrow(105, 121, 72, 121, green)}
          {label(212, 115, "Dispatched", green)}
        </>
      )}
      {caption(
        [
          "A proposal cannot run itself",
          "The gateway checks ownership",
          "Only the needed status returns",
        ][s],
      )}
    </>
  ),
  "ai-agents": ({ step: s }: SceneProps) => (
    <>
      {circle(67, 75, 39, "Order", blue)}
      {arrow(106, 75, 157, 75)}
      {circle(200, 75, 40, "Carrier", s ? rose : muted)}
      {s > 0 && (
        <>
          {arrow(241, 75, 292, 75, green)}
          {circle(333, 75, 39, s === 2 ? "Done" : "Verify", green)}
        </>
      )}
      {s === 2 && <Wire d="M323 91l7 6 14-12" color={green} draw />}
      {label(67, 134, "Shipped", blue)}
      {label(200, 134, s ? "Exception" : "Next lookup", rose)}
      {caption(
        [
          "Two calls remain",
          "Exception found · one call left",
          "Goal met · stop with one call unused",
        ][s],
      )}
    </>
  ),
  "ai-evaluations": ({ step: s }: SceneProps) => (
    <>
      {Array.from({ length: 100 }, (_, i) => (
        <Rect
          key={i}
          x={35 + (i % 10) * 13}
          y={13 + Math.floor(i / 10) * 13}
          w={10}
          h={10}
          fill={i < 72 ? teal : i < 80 ? muted : !s ? paper : i < 94 ? green : rust}
          stroke={i >= 80 && !s ? line : paper}
          r={2}
        />
      ))}
      {label(275, 30, "72 both pass", teal)}
      {label(275, 53, "8 both fail", muted)}
      {s > 0 && (
        <>
          {label(275, 76, "14 new wins", green)}
          {label(275, 99, "6 regressions", rust)}
        </>
      )}
      {s === 2 && box(275, 129, 150, "78% → 86%", green)}
      {caption(["One square per task", "20 outcomes changed", "Gain of 8 percentage points"][s])}
    </>
  ),
  "ai-safety": ({ step: s }: SceneProps) => (
    <>
      {["Title", "Status", "Private notes"].map((v, i) => (
        <g key={i}>
          {box(80, 29 + i * 46, 126, v, i === 2 ? rust : teal)}
          {i < 2 ? (
            arrow(144, 29 + i * 46, 192, 51 + i * 25, teal)
          ) : (
            <Wire d="M47 121h66" color={rust} />
          )}
        </g>
      ))}
      <Rect x={196} y={20} w={92} h={91} fill={ice} stroke={teal} dashed />
      {label(242, 54, "Read only", teal)}
      {label(242, 79, "2 fields", teal)}
      {s > 0 && (
        <>
          {arrow(289, 63, 312, 63)}
          {circle(350, 63, 34, "Model", rose)}
        </>
      )}
      {s === 2 && (
        <>
          {arrow(350, 98, 350, 112)}
          {box(313, 130, 151, "Metadata only", green)}
        </>
      )}
      {caption(
        [
          "Filter before the model boundary",
          "No write capability is available",
          "Keep raw content out of the trace",
        ][s],
      )}
    </>
  ),
  "ai-serving": ({ step: s }: SceneProps) => (
    <>
      {label(200, 21, "Remaining decode work · one tile per token")}
      {[
        [2, 4],
        [0, 2],
        [2, 1],
      ][s].map((v, i) => (
        <g key={i}>
          {label(51, 57 + i * 43, "Slot " + (i + 1))}
          <Rect x={91} y={35 + i * 43} w={274} h={36} fill={fog} dashed={!v} />
          {v
            ? Array.from({ length: v }, (_, j) => (
                <g key={j}>
                  {box(
                    128 + j * 65,
                    53 + i * 43,
                    57,
                    i ? "B" : s === 2 ? "C" : "A",
                    i ? blue : s === 2 ? green : rose,
                    25,
                  )}
                </g>
              ))
            : label(228, 57, "Free", muted)}
        </g>
      ))}
      {s < 2
        ? box(201, 136, 125, "C waiting", green, 22)
        : label(201, 139, "No waiting job", green)}
      {caption(
        ["Start two jobs", "A finishes after two steps", "One step with C and B together"][s],
      )}
    </>
  ),
  "ai-cost": ({ step: s }: SceneProps) => (
    <>
      {label(200, 23, "Spend across 100 attempted tasks")}
      {box(127, 61, 203, "Model calls · $6", blue, 44)}
      {s > 0 && box(303, 61, 138, "Review · $4", rose, 44)}
      {s === 2 && (
        <>
          <Wire d="M28 91v10h344V91" color={teal} />
          {label(200, 132, "$10 ÷ 80 = 12.5¢", green, 20)}
        </>
      )}
      {caption(
        ["120 calls at 5¢ each", "Ten reviews at 40¢ each", "Count every attempt in the cost"][s],
      )}
    </>
  ),
  "ai-monitoring": ({ step: s }: SceneProps) => (
    <>
      {label(200, 24, "Language field · 100 requests")}
      {bars(
        ["Raw", "Parsed"],
        [0.96, s === 1 ? 0.6 : 0.96],
        ["96%", s === 1 ? "60%" : "96%"],
        [blue, s === 1 ? rust : s ? green : teal],
        60,
        44,
      )}
      {s === 1 && <Wire d="M222 119v9h73v-9" color={rust} />}
      {s === 2 && <Wire d="M266 104l6 5 12-11" color={paper} width={2} />}
      {caption(
        [
          "No gap in the reference sample",
          "36 fields lost during parsing",
          "Corrected parser recovers 36 fields",
        ][s],
      )}
    </>
  ),
  "ai-rollouts": ({ step: s }: SceneProps) => (
    <>
      {box(73, 78, 117, "2,000 calls")}
      {arrow(133, 76, 207, 40, teal)}
      {box(295, 39, 165, "Prior · " + (s === 2 ? "100%" : "95%"), teal, 43)}
      {s !== 2 ? arrow(133, 83, 207, 116, rose) : <Wire d="M133 83L207 116" color={muted} dashed />}
      {box(
        295,
        117,
        165,
        "Candidate · " + (s === 2 ? "0%" : "5%"),
        s === 1 ? rust : s === 2 ? muted : rose,
        43,
      )}
      {s === 1 && label(108, 132, "4 invalid", rust)}
      {caption(
        [
          "100 calls reach the candidate",
          "Stop rule · more than two invalid",
          "New traffic returns to the prior release",
        ][s],
      )}
    </>
  ),
  "ai-orchestration": ({ step: s }: SceneProps) => (
    <>
      {box(78, 41, 104, "Propose", s === 0 ? rose : muted)}
      {arrow(131, 41, 261, 41)}
      {box(318, 41, 106, "Execute", teal)}
      {arrow(318, 57, 318, 103)}
      {box(318, 121, 106, "Observe", s === 1 ? rose : muted)}
      {arrow(264, 121, 133, 121)}
      {box(78, 121, 104, "Verify", s === 2 ? green : teal)}
      {s === 2 ? (
        <Wire d="M53 75l14 14 26-26" color={green} width={4} draw />
      ) : (
        arrow(78, 105, 78, 59, rose, true)
      )}
      {label(198, 84, 2 - s + " calls left", rose, 16)}
      {caption(
        [
          "Goal accepted · search proposed",
          "An ID alone sends the run around again",
          "Passage verified · finish",
        ][s],
      )}
    </>
  ),
  "ai-run-state": ({ step: s }: SceneProps) => (
    <>
      {label(76, 26, "Worker A")}
      {label(322, 26, "Worker B")}
      {box(76, 55, 112, s ? "Interrupted" : "Read v4", s ? rust : teal)}
      {s === 2 && box(322, 55, 112, "Resume v4", green)}
      {arrow(76, 72, 145, 103, s ? rust : teal, !!s)}
      {s === 2 && arrow(322, 72, 254, 103, green)}
      {box(200, 122, 207, s === 2 ? "v5 · Summarize" : "v4 · Read", s === 2 ? green : blue, 39)}
      {caption(
        [
          "Checkpoint follows the search",
          "A crash leaves revision 4 intact",
          "One version check wins the commit",
        ][s],
      )}
    </>
  ),
  "ai-agent-memory": ({ step: s }: SceneProps) => (
    <>
      {label(200, 20, "User U · units")}
      {box(90, 53, 145, s ? "Imperial · v3" : "Metric · v2", blue)}
      {box(
        310,
        53,
        140,
        s === 1 ? "Summary · v2" : s ? "Summary · v3" : "Summary · v2",
        s === 1 ? rust : teal,
      )}
      {arrow(164, 53, 236, 53, s === 1 ? rust : blue, s === 1)}
      {arrow(310, 70, 243, 106, s === 1 ? rust : teal, s === 1)}
      {box(
        200,
        124,
        185,
        ["Metric prompt", "Rebuild summary", "Imperial prompt"][s],
        s === 1 ? rust : s ? green : blue,
      )}
      {caption(
        [
          "Reuse a matching record",
          "Reject a stale source revision",
          "Only corrected units reach the model",
        ][s],
      )}
    </>
  ),
  "ai-authority": ({ step: s }: SceneProps) => (
    <>
      {label(200, 25, "Delegated grant · read issue 42")}
      {box(68, 83, 112, ["Read 42", "Close 42", "Draft"][s], rose)}
      {arrow(126, 83, 151, 83)}
      <path
        d="M199 40L243 55V86Q243 121 199 135Q155 121 155 86V55Z"
        fill={s === 1 ? peach : ice}
        stroke={s === 1 ? rust : teal}
        strokeWidth="2"
      />
      {label(199, 88, s === 1 ? "Deny" : s === 2 ? "Local" : "Allow", s === 1 ? rust : teal)}
      {s === 0 ? arrow(245, 83, 283, 83) : <Wire d="M245 83h38" color={muted} dashed />}
      {box(336, 83, 99, s === 0 ? "Read OK" : "Unchanged", s ? muted : green)}
      {caption(
        [
          "Object and action both match",
          "No write reaches the issue service",
          "A draft stays in the host",
        ][s],
      )}
    </>
  ),
  "ai-approvals": ({ step: s }: SceneProps) => (
    <>
      {label(96, 24, "Proposal")}
      {label(304, 24, "Active draft")}
      {box(
        96,
        74,
        126,
        s === 2 ? "Approved v8" : s ? "Approved v7" : "Waiting v7",
        s === 1 ? rust : teal,
        58,
      )}
      {box(304, 74, 126, s ? "Draft v8" : "Draft v7", blue, 58)}
      {label(200, 81, s === 1 ? "≠" : "=", s === 1 ? rust : green, 22)}
      {box(
        200,
        132,
        171,
        ["Pause", "Version conflict", "Eligible to publish"][s],
        s === 1 ? rust : s === 2 ? green : muted,
        25,
      )}
      {caption(
        [
          "Wait for the reviewer",
          "Old approval cannot cross revisions",
          "Proceed only if v8 still matches",
        ][s],
      )}
    </>
  ),
  "ai-recovery": ({ step: s }: SceneProps) => (
    <>
      {label(78, 23, "Controller")}
      {label(320, 23, "Task API")}
      <Wire d="M78 32v106M320 32v106" dashed />
      {arrow(78, 51, 320, 51, blue)}
      {label(200, 43, "Create · K9", blue)}
      {s > 0 && (
        <>
          <Wire d="M320 90H119" color={rust} dashed />
          <Wire d="M104 85l10 10m0-10-10 10" color={rust} />
          {label(203, 82, "51 · reply lost", rust)}
        </>
      )}
      {s === 2 && (
        <>
          {arrow(320, 128, 78, 128, green)}
          {label(200, 120, "Lookup K9 → 51", green)}
        </>
      )}
      {caption(
        [
          "Persist intent before the first attempt",
          "Task exists · local outcome unknown",
          "Reconciliation recovers the same task",
        ][s],
      )}
    </>
  ),
  "ai-multi-agent": ({ step: s }: SceneProps) => (
    <>
      {circle(51, 81, 34, "Lead", teal)}
      {[0, 1].map((i) => (
        <g key={i}>
          {arrow(82, 74 + 14 * i, 135, 40 + i * 82)}
          {box(199, 40 + i * 82, 121, i ? "Release notes" : "Docs", s > i ? green : blue)}
          {arrow(262, 40 + i * 82, 313, 75 + 12 * i, s > i ? green : muted, s <= i)}
        </g>
      ))}
      {circle(349, 81, 33, s + "/2", s === 2 ? green : muted)}
      {caption(
        [
          "Independent scopes · shared deadline",
          "One citation cannot satisfy both branches",
          "Join both sources and reconcile versions",
        ][s],
      )}
    </>
  ),
  "ai-agent-evals": ({ step: s }: SceneProps) => (
    <>
      {strip(["Trial", "Record", "Policy", "Pass"], 12, 22, 376, [ink, ink, ink, ink], 23)}
      {["A", "B", "C"].slice(0, s + 1).map((v, i) => (
        <g key={i}>
          {strip(
            [v, i === 1 ? "Missing" : "Correct", i === 2 ? "Denied" : "OK", i ? "No" : "Yes"],
            12,
            55 + 35 * i,
            376,
            [muted, i === 1 ? rust : green, i === 2 ? rust : green, i ? rust : green],
          )}
        </g>
      ))}
      {caption("Trials passing every gate · 1 of " + (s + 1))}
    </>
  ),
  "ai-handbook": ({ step: s }: SceneProps) => (
    <>
      {box(88, 66, 134, s === 2 ? "P5 · 14 days" : "P4 · 30 days", s === 1 ? rust : blue, 63)}
      {label(88, 21, "Index")}
      {arrow(159, 65, 238, 65, s === 1 ? rust : green)}
      {box(311, 66, 135, s ? "Revision 5" : "Check version", s ? teal : muted, 63)}
      {label(311, 21, "Policy store")}
      {s > 0 &&
        box(
          200,
          127,
          192,
          s === 1 ? "Block stale claim" : "Cite P5 · 14 days",
          s === 1 ? rust : green,
        )}
      {caption(
        [
          "Source validation pending",
          "Index and policy disagree",
          "Both reads now refer to revision 5",
        ][s],
      )}
    </>
  ),
  "ai-triage": ({ step: s }: SceneProps) => (
    <>
      {bars(
        ["Arrivals", "Review", "Capacity"],
        [s === 1 ? 1 : 0.5, s === 1 ? 0.2 : 0.1, 0.125],
        [s === 1 ? "200/h" : "100/h", s === 1 ? "40/h" : "20/h", "25/h"],
        [blue, s === 1 ? rust : rose, teal],
        28,
        35,
      )}
      {s !== 0 && (
        <>
          {strip(
            Array.from({ length: 15 }, () => " "),
            66,
            134,
            267,
            Array.from({ length: 15 }, () => (s === 1 ? rust : muted)),
            14,
          )}
        </>
      )}
      {caption(
        [
          "Five spare reviews per hour",
          "15 waiting after the peak hour",
          "Three hours at five extra reviews per hour",
        ][s],
      )}
    </>
  ),
  "ai-catalog": ({ step: s }: SceneProps) => (
    <>
      <ellipse cx="147" cy="84" rx="119" ry="56" stroke={teal} fill={ice} />
      <ellipse cx="253" cy="84" rx="119" ry="56" stroke={rose} fill={blush} fillOpacity=".73" />
      {label(102, 19, "Text", teal)}
      {label(295, 19, "Visual", rose)}
      {circle(98, 82, 22, "A", teal)}
      {circle(200, 82, 22, "B", s ? rust : ink)}
      {circle(302, 82, 22, "C", s === 2 ? green : rose)}
      {s > 0 && <Wire d="M182 64l36 36" color={rust} width={3} />}
      {s === 2 && (
        <>
          {label(97, 123, "0.70")}
          {label(302, 123, "0.82", green)}
          {cursor(302, 45, green)}
        </>
      )}
      {caption(
        [
          "Three unique items across both lists",
          "B is out of stock",
          "C ranks first among available products",
        ][s],
      )}
    </>
  ),
  "ai-extraction": ({ step: s }: SceneProps) => (
    <>
      <Rect x={30} y={10} w={164} h={134} fill={paper} stroke={muted} />
      {[
        "Items       12.00",
        "             8.00",
        s ? "Tax          2.00" : "Tax             ?",
        "Total       22.00",
      ].map((v, i) => (
        <T key={i} x={47} y={36 + i * 30} mono size={12} color={i === 2 ? (s ? green : rust) : ink}>
          <tspan style={{ whiteSpace: "pre" }}>{v}</tspan>
        </T>
      ))}
      <Wire d="M37 106h147" />
      {arrow(195, 72, 229, 72)}
      {box(305, 72, 142, s ? "22.00 = 22.00" : "20.00 ≠ 22.00", s ? green : rust, 44)}
      {s === 2 && box(305, 124, 122, "Saved once", teal)}
      {caption(
        ["Find the missing 2.00", "The source crop confirms tax", "Approve and store one record"][
          s
        ],
      )}
    </>
  ),
};
