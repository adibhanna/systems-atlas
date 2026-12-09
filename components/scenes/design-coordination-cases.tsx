import {
  T,
  Rect,
  Wire,
  Arrow,
  Check,
  Cross,
  green,
  mint,
  rust,
  peach,
  line,
  fog,
  type SceneProps,
} from "./drawing";
import { BoxLabel, Caption, plum, lilac } from "./design-marks";

function SeatHold({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Seat B12
      </T>
      <g transform="translate(27 43)">
        <path
          d="M10 47V12q0-7 7-7h63q7 0 7 7v36M4 39v21h90V39m-79 20v18m69-18v18"
          fill={step ? mint : lilac}
          stroke={step ? green : plum}
          strokeWidth={3}
        />
        <T x={49} y={34} align="middle" mono size={16} bold>
          B12
        </T>
      </g>
      <Wire d="M153 88H374" />
      <Wire d="M249 55v61" dashed color={rust} />
      <T x={249} y={45} align="middle" size={11} color={rust}>
        10:02 expiry
      </T>
      <BoxLabel x={151} y={73} w={91} fill={step ? fog : lilac} stroke={step ? line : plum}>
        Ava · H1
      </BoxLabel>
      {step > 0 && (
        <BoxLabel x={257} y={73} w={104} fill={mint} stroke={green}>
          Bo · H2
        </BoxLabel>
      )}
      {step === 2 && (
        <>
          <Wire d="M172 114q42 27 101 8" dashed color={rust} />
          <Cross x={284} y={120} />
          <T x={299} y={127} size={11} color={rust}>
            late H1
          </T>
        </>
      )}
      <Caption>
        {
          [
            "H1 grants Ava a short exclusive hold",
            "Bo takes a new hold after H1 expires",
            "Reject the old callback and reconcile its payment",
          ][step]
        }
      </Caption>
    </>
  );
}
function Ledger({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Journal transfer T9
      </T>
      {["Account A", "Account B"].map((a, i) => (
        <g key={a}>
          <T x={82 + i * 207} y={58} align="middle" size={12}>
            {a}
          </T>
          <Wire d={`M${27 + i * 207} 68h111m-56 0v48`} color={plum} />
          <T x={68 + i * 207} y={96} mono bold align="end">
            {i ? (step ? 50 : 20) : step ? 70 : 100}
          </T>
        </g>
      ))}
      {step > 0 && (
        <>
          <Arrow x={129} y={90} toX={221} toY={90} color={green} draw={step === 1} />
          <T x={177} y={77} align="middle" mono size={11} color={green}>
            30
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Check x={118} y={134} />
          <T x={132} y={138} color={green} size={12}>
            T9 · existing receipt
          </T>
        </>
      )}
      <Caption>
        {
          [
            "100 + 20 = 120 units in the two accounts",
            "Post −30 and +30 in one durable transaction",
            "A retry returns the receipt with balances 70 and 50",
          ][step]
        }
      </Caption>
    </>
  );
}
function SyncFile({ step }: SceneProps) {
  const rows =
    step === 0
      ? [["Base", "ABC"]]
      : step === 1
        ? [
            ["Base", "ABC"],
            ["Laptop", "ADC"],
          ]
        : [
            ["Base", "ABC"],
            ["Laptop", "ADC"],
            ["Phone", "ABE"],
          ];
  return (
    <>
      <T x={20} y={25} bold>
        Manifest ancestry
      </T>
      {rows.map(([name, blocks], i) => (
        <g key={name}>
          <T x={25} y={59 + i * 38} size={12}>
            {name}
          </T>
          {blocks.split("").map((b, j) => (
            <g key={j}>
              <Rect
                x={116 + j * 63}
                y={42 + i * 38}
                w={55}
                h={25}
                fill={b === "D" ? mint : b === "E" ? peach : lilac}
                stroke={b === "D" ? green : b === "E" ? rust : plum}
              />
              <T x={143 + j * 63} y={59 + i * 38} align="middle" mono>
                {b}
              </T>
            </g>
          ))}
          <T x={314} y={59 + i * 38} size={11}>
            {["rev 6", "rev 7", "conflict"][i]}
          </T>
        </g>
      ))}
      {step > 0 && (
        <Wire
          d={step === 1 ? "M103 55h-9v38h9" : "M103 55h-9v76h9m-9-38h9"}
          color={step === 1 ? green : rust}
        />
      )}
      <Caption>
        {
          [
            "Both devices start with blocks A, B, C",
            "Upload D and publish a manifest based on revision 6",
            "Preserve A, B, E when the phone’s base is stale",
          ][step]
        }
      </Caption>
    </>
  );
}
function AlertExpiry({ step }: SceneProps) {
  const x = [48, 129, 345][step];
  return (
    <>
      <T x={21} y={25} bold>
        Pickup alert N7
      </T>
      <Rect x={43} y={67} w={272} h={35} fill={mint} stroke={green} />
      <Rect x={315} y={67} w={54} h={35} fill={peach} stroke={rust} />
      <T x={175} y={89} align="middle" size={12}>
        Eligible delivery window
      </T>
      <Wire d="M315 48v63" dashed color={rust} />
      <T x={312} y={42} align="middle" color={rust} size={11}>
        Expires at 14:10
      </T>
      <path d={`M${x} 105l-6 12h12Z`} fill={step === 2 ? rust : plum} />
      <T x={x} y={138} align="middle" mono size={11}>
        {["14:00", "14:03", "14:11"][step]}
      </T>
      {step === 1 && <Arrow x={139} y={120} toX={196} toY={120} color={plum} dashed draw />}
      {step === 2 && <Cross x={344} y={83} />}
      <Caption>
        {
          [
            "An enabled recipient has a useful pickup window",
            "Record backoff without extending the original expiry",
            "The late worker records expiry and skips dispatch",
          ][step]
        }
      </Caption>
    </>
  );
}
function SeriesBudget({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Metric label combinations
      </T>
      {Array.from({ length: 40 }, (_, i) => (
        <g key={i}>
          <Rect
            x={27 + (i % 10) * 18}
            y={49 + Math.floor(i / 10) * 17}
            w={15}
            h={14}
            r={1}
            fill={lilac}
            stroke={plum}
          />
          {step > 0 && (
            <>
              <rect
                x={33 + (i % 10) * 18}
                y={50 + Math.floor(i / 10) * 17}
                width={4}
                height={12}
                fill={green}
              />
              <rect
                x={37 + (i % 10) * 18}
                y={50 + Math.floor(i / 10) * 17}
                width={4}
                height={12}
                fill={rust}
              />
            </>
          )}
        </g>
      ))}
      <T x={114} y={139} align="middle" size={11}>
        10 services × 4 regions
      </T>
      <T x={292} y={65} align="middle" size={22} mono bold color={plum}>
        {step ? 120 : 40}
      </T>
      <T x={292} y={86} size={12} align="middle">
        active series
      </T>
      {step === 2 && (
        <>
          <Arrow x={291} y={94} toX={291} toY={112} color={green} draw />
          <T x={292} y={136} align="middle" size={13} color={green} bold>
            12 samples/s
          </T>
        </>
      )}
      <Caption>
        {
          [
            "With one outcome, 40 label sets are possible",
            "Three bounded outcomes give 120 label sets",
            "One sample per series every ten seconds",
          ][step]
        }
      </Caption>
    </>
  );
}
export const designCoordinationCases = {
  "design-ticketing": SeatHold,
  "design-ledger": Ledger,
  "design-file-sync": SyncFile,
  "design-notifications": AlertExpiry,
  "design-metrics": SeriesBudget,
};
