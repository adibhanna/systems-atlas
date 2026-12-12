import type { SceneProps } from "./drawing";
import {
  Dot,
  Rect,
  Wire,
  ink,
  line,
  blue,
  muted,
  mint,
  peach,
  rust,
  green,
  fog,
  rose,
  teal,
  ice,
  label,
  box,
  arrow,
  caption,
  circle,
  strip,
  cursor,
} from "./course-marks";
export function GateDrawing({
  locked,
  event,
}: {
  locked: boolean;
  event: "admit" | "deny" | "release" | "return" | "start";
}) {
  const coin = event === "release",
    push = event === "admit";
  return (
    <>
      {[99, 296].map((x, i) => {
        const active = event === (i ? "return" : "deny");
        const color = active ? rust : muted;
        return (
          <g key={x} transform={`translate(${x} 0)`}>
            <Wire d="M-19 54C-76 -8 76 -8 19 54" color={color} width={active ? 3 : 1.5} />
            <path d="M19 54l3 -10 6 5Z" fill={color} />
            {label(0, 33, i ? "Coin" : "Push", color, 11)}
          </g>
        );
      })}
      {circle(99, 91, 42, "Locked", locked ? teal : muted)}
      {circle(296, 91, 42, "Unlocked", locked ? muted : green)}
      <Dot x={22} y={91} radius={5} fill={ink} />
      {arrow(31, 91, 53, 91, ink)}
      {arrow(141, 76, 252, 76, coin ? green : muted)}
      {label(197, 65, "Coin", coin ? green : muted)}
      {arrow(252, 106, 141, 106, push ? teal : muted)}
      {label(197, 126, "Push", push ? teal : muted)}
      {label(locked ? 99 : 296, 115, "Active", locked ? teal : green, 10)}
      {caption(
        {
          start: "Ready · insert a coin",
          admit: "Push · admit one visitor and lock",
          deny: "Push · passage denied",
          release: "Coin · release latch",
          return: "Extra coin · return it and stay unlocked",
        }[event],
        locked ? teal : green,
      )}
    </>
  );
}
export const behaviorScenes = {
  "pattern-state-machines": ({ step: s }: SceneProps) => (
    <GateDrawing event={s === 0 ? "deny" : s === 1 ? "release" : "admit"} locked={s !== 1} />
  ),
  "pattern-guards": ({ step: s }: SceneProps) => (
    <>
      {box(58, 83, 89, "Draft v3", s === 2 ? muted : teal)}
      {arrow(103, 83, 134, 83)}
      <path
        d="M200 32L263 83L200 134L137 83Z"
        fill={s ? mint : peach}
        stroke={s ? green : rust}
        strokeWidth="2"
      />
      {label(200, 78, "v3 review?")}
      {label(200, 96, s ? "Yes" : "No", s ? green : rust)}
      {s === 2 ? arrow(266, 83, 289, 83, green) : <Wire d="M266 83h23" dashed />}
      {box(340, 83, 96, "Published", s === 2 ? green : muted)}
      {s === 0 && (
        <>
          <Wire d="M171 55V22H58v32" color={rust} />
          {arrow(58, 52, 58, 66, rust)}
        </>
      )}
      {caption(
        [
          "Rejected · draft remains editable",
          "Guard true · waiting for Publish",
          "Publish records the transition",
        ][s],
      )}
    </>
  ),
  "pattern-hierarchy": ({ step: s }: SceneProps) => (
    <>
      <Rect
        x={13}
        y={26}
        w={245}
        h={110}
        fill={s === 2 ? fog : ice}
        stroke={s === 2 ? muted : teal}
        r={12}
      />
      {label(135, 46, "Active", teal)}
      {box(77, 81, 95, "Sending", s === 0 ? teal : muted)}
      {arrow(127, 81, 151, 81, s === 1 ? teal : muted)}
      {box(201, 81, 88, "Paused", s === 1 ? teal : muted)}
      {label(138, 114, "Pause", muted)}
      {arrow(260, 73, 292, 73, s === 2 ? rust : muted)}
      {box(344, 73, 97, "Cancelled", s === 2 ? rust : muted)}
      {label(324, 45, "Cancel", rust)}
      {caption(
        [
          "Active enters its default child",
          "Paused is still inside Active",
          "Parent transition exits both levels",
        ][s],
      )}
    </>
  ),
  "pattern-parallel": ({ step: s }: SceneProps) => (
    <>
      <Rect x={16} y={10} w={367} h={133} r={9} stroke={teal} />
      <Wire d="M18 76h363" dashed color={teal} />
      {["Playback", "Sound"].map((v, i) => (
        <g key={i}>
          {label(65, 48 + 65 * i, v)}
          {box(161, 43 + i * 65, 100, i ? "Audible" : "Playing", s < 2 - i ? teal : muted)}
          {arrow(214, 43 + i * 65, 254, 43 + i * 65, s === 2 - i ? rose : line)}
          {box(315, 43 + i * 65, 110, i ? "Muted" : "Paused", s >= 2 - i ? rose : muted)}
        </g>
      ))}
      {caption(
        ["Two active regions", "Mute changes sound alone", "Pause preserves the muted setting"][s],
      )}
    </>
  ),
  "pattern-state": ({ step: s }: SceneProps) => (
    <>
      {box(66, 73, 96, s === 1 ? "Submit" : "Edit", blue)}
      {arrow(115, 73, 139, 73)}
      {box(198, 73, 108, "Document D", teal, 60)}
      {arrow(254, 73, 289, s ? 112 : 35, s === 2 ? rust : teal)}
      {box(340, 35, 92, "Draft", s ? muted : teal)}
      {box(340, 112, 92, "Review", s ? teal : muted)}
      {s === 1 && arrow(340, 52, 340, 94, rose)}
      {s === 2 && label(196, 128, "Edit rejected", rust)}
      {caption(
        ["Delegate to Draft", "Replace the state, keep D", "Same method, different handler"][s],
      )}
    </>
  ),
  "pattern-strategy": ({ step: s }: SceneProps) => (
    <>
      {box(84, 74, 124, "Parcel · 3 kg", teal, 47)}
      {[0, 1].map((i) => (
        <g key={i}>
          {arrow(148, 74, 222, 42 + i * 67, (s ? 1 : 0) === i ? blue : line, (s ? 1 : 0) !== i)}
          {box(
            302,
            42 + i * 67,
            145,
            i ? "Express · 5 + 2×" : "Standard · 2×",
            (s ? 1 : 0) === i ? blue : muted,
          )}
        </g>
      ))}
      {box(85, 128, 112, ["Quote · 6", "Switch", "Quote · 11"][s], s === 2 ? green : rose, 24)}
      {caption(["3 × 2 = 6", "Change the pricing function", "5 + 3 × 2 = 11"][s])}
    </>
  ),
  "pattern-command": ({ step: s }: SceneProps) => (
    <>
      {box(97, 33, 150, "Insert X at 1", s === 2 ? muted : teal)}
      {arrow(174, 33, 238, 33, s ? green : line)}
      {box(312, 33, 136, s === 1 ? "1 undo record" : "History empty", s === 1 ? green : muted)}
      {strip(
        s === 1 ? ["A", "X", "B"] : ["A", "B"],
        90,
        107,
        220,
        s === 1 ? [ink, teal, ink] : [ink, ink],
        43,
      )}
      {s === 0 && cursor(200, 73)}
      {s === 2 && (
        <>
          {arrow(289, 51, 231, 78, rose)}
          {label(309, 72, "Undo", rose)}
        </>
      )}
      {caption(
        ["Capture the edit", "Execute and remember the inverse", "Remove the inserted character"][
          s
        ],
      )}
    </>
  ),
  "pattern-observer": ({ step: s }: SceneProps) => (
    <>
      {circle(94, 82, 53, "Editor v" + (s + 1), teal)}
      {[0, 1].map((i) => (
        <g key={i}>
          {s !== 2 || i === 0 ? (
            arrow(143, 75 + i * 14, 254, 40 + i * 84, s ? green : muted, !s)
          ) : (
            <Wire d="M152 90l29 10m15 5 52 17" dashed />
          )}
          {box(
            319,
            40 + i * 84,
            119,
            i ? "Preview" : "Counter",
            s === 2 && i === 1 ? muted : s ? green : teal,
          )}
        </g>
      ))}
      {s === 2 && <Wire d="M183 96l11 12m0-12-11 12" color={rust} />}
      {caption(
        [
          "Subscribe both listeners",
          "One change reaches two views",
          "Preview unsubscribed · only Counter updates",
        ][s],
      )}
    </>
  ),
  "pattern-mediator": ({ step: s }: SceneProps) => (
    <>
      {box(70, 40, 112, s ? "Valid email" : "No email", s ? green : muted)}
      {box(70, 121, 112, s === 2 ? "Consent ✓" : "No consent", s === 2 ? green : muted)}
      {arrow(127, 40, 169, 65, s ? green : line)}
      {arrow(127, 121, 169, 96, s === 2 ? green : line)}
      {circle(210, 80, 43, "Mediator", teal)}
      {arrow(254, 80, 288, 80, s === 2 ? green : line)}
      {box(340, 80, 94, s === 2 ? "Enabled" : "Disabled", s === 2 ? green : muted)}
      {label(339, 49, "Submit")}
      {caption(["Neither input passes", "One condition still missing", "Both conditions hold"][s])}
    </>
  ),
  "pattern-chain": ({ step: s }: SceneProps) => (
    <>
      {label(202, 22, "First handler to accept owns the request")}
      {box(65, 82, 93, "Local", s ? muted : teal)}
      {arrow(115, 82, 145, 82)}
      {box(202, 82, 104, "Billing", s ? green : ink)}
      {arrow(256, 82, 287, 82, muted, true)}
      {box(338, 82, 92, "Intake", muted)}
      {label(65, 126, "Pass")}
      {s > 0 && label(202, 126, "Accept", green)}
      {s === 2 && (
        <>
          <Wire d="M266 72l12 20m0-20-12 20" color={rust} />
          {label(338, 126, "Skip", rust)}
        </>
      )}
      {cursor(s === 0 ? 65 : 202, 52, teal)}
      {caption(
        [
          "Password rule does not apply",
          "Billing takes responsibility",
          "The fallback receives no request",
        ][s],
      )}
    </>
  ),
  "pattern-iterator": ({ step: s }: SceneProps) => (
    <>
      {strip(["Red", "Green", "Blue"], 40, 84, 320, [rust, green, blue], 39)}
      {arrow(s ? 307 : 200, 36, s ? 307 : 200, 61, teal)}
      {label(s ? 307 : 200, 26, "A · next", teal)}
      {arrow(s === 2 ? 200 : 93, 129, s === 2 ? 200 : 93, 108, rose)}
      {label(s === 2 ? 200 : 93, 146, "B · next", rose)}
      {caption(["A consumed red", "A consumed green", "B consumed red independently"][s])}
    </>
  ),
  "pattern-visitor": ({ step: s }: SceneProps) => (
    <>
      {["Title · 2", "Image · 0", "Body · 3"].map((v, i) => (
        <g key={v}>{box(70 + i * 130, 33, 111, v, i === s ? teal : muted)}</g>
      ))}
      {arrow(70 + s * 130, 50, 200, 83, teal)}
      {box(200, 102, 179, s === 1 ? "visitImage" : "visitText", teal)}
      {label(200, 140, "Running count · " + (s === 2 ? 5 : 2), green, 15)}
      {caption(["Two title words", "Skip image metadata", "Add the three body words"][s])}
    </>
  ),
  "pattern-template-method": ({ step: s }: SceneProps) => (
    <>
      <Rect x={12} y={13} w={376} h={76} fill={ice} stroke={teal} />
      {label(200, 32, "Base importer")}
      {strip(["Open", "Parse hook", "Validate", "Commit"], 20, 60, 360, [
        !s ? teal : ink,
        s === 1 ? rose : ink,
        s === 2 ? teal : ink,
        s === 2 ? green : ink,
      ])}
      {arrow(154, 77, 154, 107, rose)}
      {box(154, 125, 112, "CSV parser", s === 1 ? rose : muted)}
      {s > 0 && (
        <>
          <Wire d="M210 126h35v-26" color={rose} />
          {arrow(245, 100, 245, 77, rose)}
          {label(285, 122, "2 rows", rose)}
        </>
      )}
      {caption(
        [
          "Open the source once",
          "Delegate one parsing step",
          "Return to shared validation and commit",
        ][s],
      )}
    </>
  ),
  "pattern-memento": ({ step: s }: SceneProps) => (
    <>
      <Rect x={15} y={20} w={161} h={115} stroke={teal} fill={ice} />
      {label(95, 42, "Live document", teal)}
      {label(95, 84, s === 1 ? "ABC▏" : "AB▏", ink, 22)}
      {label(95, 118, "Cursor " + (s === 1 ? 3 : 2))}
      {box(313, 76, 129, "Snapshot · AB", blue, 58)}
      {s === 2 ? arrow(246, 76, 180, 76, green) : arrow(178, 76, 243, 76, s ? line : blue, !!s)}
      {label(311, 123, "Cursor 2")}
      {caption(
        [
          "Capture both text and cursor",
          "Only the live buffer changes",
          "Restore both fields together",
        ][s],
      )}
    </>
  ),
  "pattern-interpreter": ({ step: s }: SceneProps) => (
    <>
      <Wire d="M177 33L88 92M177 33L267 84M267 84L220 130M267 84L328 130" />
      {circle(177, 33, 22, s === 2 ? "10" : "+", s === 2 ? green : ink)}
      {circle(88, 92, 26, "x = 4", s === 0 ? teal : blue)}
      {circle(267, 84, 22, s ? "6" : "×", s === 1 ? teal : ink)}
      {circle(220, 130, 17, "2", blue)}
      {circle(328, 130, 17, "3", blue)}
      {label(306, 27, "x + (2 × 3)")}
      {caption(
        ["Resolve x from the environment", "Evaluate the nested product", "The root adds 4 and 6"][
          s
        ],
      )}
    </>
  ),
};
