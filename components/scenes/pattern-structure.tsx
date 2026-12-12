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
  cursor,
} from "./course-marks";
export const structuralScenes = {
  "pattern-factory-method": ({ step: s }: SceneProps) => (
    <>
      <Rect x={13} y={13} w={375} h={73} fill={ice} stroke={teal} />
      {label(200, 32, "Shared export operation")}
      {box(93, 60, 125, "createWriter()", s ? teal : ink)}
      {arrow(158, 60, 239, 60, s === 2 ? green : line)}
      {box(312, 60, 127, s === 2 ? "2 rows written" : "Row loop", s === 2 ? green : ink)}
      {arrow(93, 77, 93, 107, rose)}
      {box(93, 125, 146, "HTML exporter", rose)}
      {s > 0 && (
        <>
          {arrow(168, 125, 238, 125, rose)}
          {box(312, 125, 131, "HTML writer", blue)}
        </>
      )}
      {s === 2 && arrow(312, 108, 312, 78, green)}
      {caption(
        [
          "Choose the concrete exporter",
          "Override creates the HTML writer",
          "Use the returned writer through its interface",
        ][s],
      )}
    </>
  ),
  "pattern-abstract-factory": ({ step: s }: SceneProps) => (
    <>
      {label(176, 25, "Button")}
      {label(313, 25, "Menu")}
      {label(53, 62, "Light", muted)}
      {label(53, 119, "Dark", teal)}
      <Rect x={91} y={87} w={292} h={53} fill={ice} stroke={teal} />
      {[0, 1].map((i) => (
        <g key={i}>
          {box(176, 58 + i * 55, 106, i ? "Dark" : "Light", i && s ? teal : muted)}
          <Rect
            x={262}
            y={41 + i * 55}
            w={103}
            h={34}
            fill={i && s === 2 ? teal : paper}
            stroke={i && s === 2 ? teal : line}
          />
          {[0, 1, 2].map((n) => (
            <Wire
              key={n}
              d={`M282 ${51 + i * 55 + 8 * n}h63`}
              color={i && s === 2 ? paper : line}
            />
          ))}
        </g>
      ))}
      {s > 0 && cursor(s === 1 ? 176 : 313, 84)}
      {caption(["Select a family row", "Request its button", "Pair it with the matching menu"][s])}
    </>
  ),
  "pattern-builder": ({ step: s }: SceneProps) => (
    <>
      <Rect
        x={91}
        y={10}
        w={218}
        h={133}
        stroke={s === 2 ? green : muted}
        fill={paper}
        dashed={s !== 2}
      />
      {box(200, 36, 178, "May", teal)}
      {[0, 1].map((i) => (
        <g key={i}>
          {box(200, 77 + i * 37, 178, s ? ["Sales", "Returns"][i] : "Empty", s ? blue : muted, 26)}
        </g>
      ))}
      {s === 2 && (
        <>
          <circle cx="331" cy="75" r="21" stroke={green} fill={mint} />
          <Wire d="M320 75l7 7 14-15" color={green} width={3} draw />
        </>
      )}
      {caption(
        ["Title alone cannot be published", "Add two sections", "Validate and freeze the result"][
          s
        ],
      )}
    </>
  ),
  "pattern-prototype": ({ step: s }: SceneProps) => (
    <>
      {box(103, 45, 88, "A · 10", teal, 47)}
      {s > 0 && (
        <>
          {arrow(149, 45, 223, 45, blue)}
          {box(296, 45, s === 2 ? 141 : 88, s === 2 ? "B · 16" : "B · 10", blue, 47)}
          {arrow(296, 71, 231, 108, muted, true)}
        </>
      )}
      {arrow(103, 71, 165, 108, muted, true)}
      {box(200, 126, 154, "Shared font F", rose)}
      {caption(
        [
          "Prototype with editable width",
          "Copy geometry, share the font",
          "Resizing B leaves A at width 10",
        ][s],
      )}
    </>
  ),
  "pattern-singleton": ({ step: s }: SceneProps) => (
    <>
      {[0, 1].map((i) => (
        <g key={i}>
          <Rect
            x={12 + 193 * i}
            y={13}
            w={181}
            h={129}
            r={8}
            dashed
            fill={i ? blush : ice}
            stroke={i ? rose : teal}
          />
          {label(103 + i * 193, 34, "Process " + (i ? "B" : "A"))}
          {(i === 0 || s === 2) && (
            <>
              {circle(103 + i * 193, 104, 26, "R" + (i + 1), i ? rose : teal)}
              <Dot x={72 + i * 193} y={53} fill={i ? rose : teal} />
              {arrow(76 + i * 193, 60, 88 + i * 193, 78, i ? rose : teal)}
            </>
          )}
        </g>
      ))}
      {s > 0 && (
        <>
          <Dot x={136} y={53} fill={teal} />
          {arrow(132, 60, 117, 78)}
        </>
      )}
      {caption(
        [
          "One caller initializes R1",
          "Two callers share R1 in process A",
          "Process B initializes a separate R2",
        ][s],
      )}
    </>
  ),
  "pattern-adapter": ({ step: s }: SceneProps) => (
    <>
      {box(66, 79, 98, "68 °F", rose, 62)}
      {arrow(117, 79, 146, 79, s ? teal : line)}
      <path
        d="M150 36H214L255 79L214 122H150Z"
        stroke={teal}
        fill={s ? ice : paper}
        strokeWidth="1.6"
      />
      {label(190, 73, "− 32", teal)}
      {label(190, 93, "× 5/9", teal)}
      {arrow(257, 79, 284, 79, s === 2 ? green : line)}
      {box(339, 79, 99, s === 2 ? "20 °C" : "Waiting", s === 2 ? green : muted, 62)}
      {label(66, 33, "Sensor")}
      {label(340, 33, "Panel")}
      {caption(
        [
          "Source contract uses Fahrenheit",
          "Convert 36 × 5/9 to twenty",
          "Client receives Celsius",
        ][s],
      )}
    </>
  ),
  "pattern-facade": ({ step: s }: SceneProps) => (
    <>
      {box(200, 30, 222, "thumbnail(source, 200)", teal)}
      <Rect x={16} y={62} w={368} h={80} dashed stroke={teal} fill={ice} />
      {["Decode", "Resize", "Encode"].map((v, i) => (
        <g key={v}>
          {box(80 + i * 120, 87, 102, v, i === s ? teal : muted)}
          {i <= s && label(80 + 120 * i, 126, ["800 px", "200 px", "Bytes"][i])}
        </g>
      ))}
      {arrow(200, 46, 200, 62)}
      {caption(
        [
          "One client request",
          "The facade coordinates resizing",
          "Return encoded bytes and release buffers",
        ][s],
      )}
    </>
  ),
  "pattern-decorator": ({ step: s }: SceneProps) => (
    <>
      {["Compress · 100 bytes", "Count · 40 bytes", "Store · 40 bytes"].map((v, i) => (
        <g key={v}>
          <Rect
            x={27 + i * 35}
            y={13 + i * 37}
            w={346 - i * 70}
            h={129 - i * 43}
            r={8}
            stroke={[blue, teal, green][i]}
            fill={i === s ? [sky, ice, mint][i] : paper}
            dashed={i > s}
          />
          {label(
            200,
            37 + i * 37,
            i <= s ? v : ["Compress", "Counter", "Storage"][i],
            i <= s ? [blue, teal, green][i] : muted,
          )}
        </g>
      ))}
      {caption(
        [
          "Outer writer receives the input",
          "Inner counter sees compressed data",
          "The destination stores 40 bytes",
        ][s],
      )}
    </>
  ),
  "pattern-proxy": ({ step: s }: SceneProps) => (
    <>
      {box(58, 75, 86, s ? "Draw" : "Layout", blue)}
      {arrow(102, 75, 138, 75)}
      <Rect x={141} y={19} w={115} h={114} r={7} stroke={teal} fill={ice} />
      {label(199, 39, "Proxy", teal)}
      <Rect x={161} y={54} w={75} h={57} dashed={!s} stroke={teal} />
      {s > 0 && (
        <>
          <Dot x={216} y={69} fill={rose} />
          <Wire d="M166 104l19-30 19 20 8-10 18 20" color={teal} />
        </>
      )}
      {s === 1 && arrow(297, 75, 260, 75, rose)}
      {circle(346, 75, 38, "Image", s === 1 ? rose : muted)}
      {s === 2 && arrow(138, 106, 66, 106, green)}
      {caption(
        [
          "Dimensions available without pixels",
          "First draw loads the real image",
          "Draw again using the cached pixels",
        ][s],
      )}
    </>
  ),
  "pattern-composite": ({ step: s }: SceneProps) => (
    <>
      <Wire d="M198 29L94 88M198 29L287 88M287 88L230 132M287 88L342 132" />
      {box(198, 29, 111, s === 2 ? "Root · 9 MB" : "Root", s === 2 ? green : ink)}
      {box(94, 88, 98, "A · 4 MB", blue)}
      {box(287, 88, 101, s ? "B · 5 MB" : "Folder B", s ? teal : ink)}
      {box(230, 132, 74, "2 MB", rose)}
      {box(342, 132, 74, "3 MB", rose)}
      {caption(
        [
          "Leaf A answers directly",
          "Folder B combines two children",
          "The root adds 4 MB and 5 MB",
        ][s],
      )}
    </>
  ),
  "pattern-bridge": ({ step: s }: SceneProps) => (
    <>
      {label(74, 20, "Shapes")}
      {label(321, 20, "Renderers")}
      {[0, 1, 2].slice(0, s === 2 ? 3 : 2).map((i) => (
        <g key={i}>
          {arrow(126, 47 + i * 41, 161, 85, teal)}
          {box(72, 47 + i * 41, 105, ["Circle", "Square", "Triangle"][i], teal)}
        </g>
      ))}
      {box(200, 85, 71, "Draw", blue, 66)}
      {arrow(238, 72, 263, 54, rose)}
      {box(323, 53, 109, "Raster", rose)}
      {s > 0 && (
        <>
          {arrow(238, 97, 263, 116, rose)}
          {box(323, 117, 109, "Vector", rose)}
        </>
      )}
      {caption(
        [
          "2 shapes × 1 renderer",
          "2 shapes × 2 renderers",
          "3 shapes × 2 renderers = 6 combinations",
        ][s],
      )}
    </>
  ),
  "pattern-flyweight": ({ step: s }: SceneProps) => (
    <>
      {label(200, 19, "Shared outlines")}
      {["L", "E", "V"].slice(0, s ? 3 : 2).map((v, i) => (
        <g key={i}>{circle(102 + i * 98, 49, 22, v, [teal, rose, blue][i])}</g>
      ))}
      {["L", "E", "V", "E", "L"].slice(0, [2, 3, 5][s]).map((v, i) => {
        const j = [0, 1, 2, 1, 0][i];
        return (
          <g key={i}>
            {arrow(61 + 69 * i, 111, 102 + j * 98, 72, [teal, rose, blue][j])}
            {box(61 + i * 69, 128, 57, v, [teal, rose, blue][j])}
          </g>
        );
      })}
      {caption(
        [
          "2 positions · 2 outlines",
          "3 positions · 3 outlines",
          "5 positions · still only 3 outlines",
        ][s],
      )}
    </>
  ),
};
