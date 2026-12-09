import {
  T,
  Rect,
  Wire,
  Arrow,
  Dot,
  Check,
  Cross,
  MoveFrom,
  green,
  mint,
  rust,
  peach,
  muted,
  line,
  paper,
  blue,
  sky,
  fog,
  type SceneProps,
} from "./drawing";
import { BoxLabel, Caption, plum, lilac } from "./design-marks";

function BikeClaim({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Claiming bike 42
      </T>
      {["Ava", "Bo"].map((name, i) => (
        <g key={name}>
          <Dot x={42} y={61 + i * 52} radius={11} fill={i ? sky : lilac} stroke={i ? blue : plum} />
          <T x={62} y={66 + i * 52}>
            {name}
          </T>
          <Arrow
            x={90}
            y={61 + i * 52}
            toX={165}
            toY={79 + i * 12}
            color={i && step ? rust : plum}
            dashed={step === 0}
            draw={step === 1}
          />
        </g>
      ))}
      <Rect x={176} y={63} w={40} h={58} fill={step ? mint : fog} stroke={step ? green : line} />
      <T x={196} y={85} align="middle" mono bold>
        42
      </T>
      {step === 0 ? <Dot x={196} y={104} radius={4} fill={green} /> : <Check x={196} y={103} />}
      <g transform="translate(247 54)">
        <circle cx={20} cy={53} r={18} fill="none" stroke={plum} strokeWidth={2.5} />
        <circle cx={91} cy={53} r={18} fill="none" stroke={plum} strokeWidth={2.5} />
        <Wire
          d="M20 53 40 21 57 53H20l19-32 38 1 14 31M57 53l20-31-5-13h-9m-31 10h15"
          color={plum}
          width={2.4}
        />
      </g>
      {step > 0 && <Cross x={154} y={109} />}{" "}
      {step === 2 && <Arrow x={221} y={94} toX={250} toY={94} color={green} draw />}
      <Caption>
        {
          [
            "Two map views can show the same available bike",
            "One transaction grants Ava the claim",
            "The dock confirms the customer-visible unlock",
          ][step]
        }
      </Caption>
    </>
  );
}
function Fleet({ step }: SceneProps) {
  const bars = step === 0 ? [1, 1, 1, 1, 1, 1] : [1, 2, 4, 6, 3, 1];
  return (
    <>
      <T x={21} y={25} bold>
        Lookup traffic
      </T>
      <T x={379} y={25} align="end" mono size={11}>
        {step ? "600/s peak" : "100/s average"}
      </T>
      <Wire d="M25 119h158" />
      {bars.map((v, i) => (
        <rect
          key={i}
          x={32 + i * 24}
          y={118 - v * 12}
          width={17}
          height={v * 12}
          fill={v === 6 ? rust : plum}
        />
      ))}
      <T x={102} y={140} align="middle" size={11}>
        Arrival rate
      </T>
      <Wire d="M201 42v96" dashed />
      <T x={287} y={52} align="middle" size={12} bold>
        {step === 2 ? "Four serving + one spare" : "Instance capacity"}
      </T>
      {Array.from({ length: step === 2 ? 5 : 1 }, (_, i) => (
        <g key={i}>
          <Rect
            x={220 + i * 30}
            y={70}
            w={23}
            h={36}
            fill={i === 4 ? paper : step === 2 ? mint : lilac}
            stroke={i === 4 ? green : plum}
            dashed={i === 4}
          />
          <Wire d={`M${224 + i * 30} 80h13m-13 7h13`} color={i === 4 ? green : plum} width={1.4} />
        </g>
      ))}
      <T x={221} y={128} size={11}>
        {step === 2 ? "150/s usable per instance" : "200/s tested · 75% usable"}
      </T>
      <Caption>
        {
          [
            "8.64 million requests ÷ 86,400 seconds",
            "600/s × 0.2 s mean time = 120 in flight",
            "One instance may fail at peak load",
          ][step]
        }
      </Caption>
    </>
  );
}
function CriticalPath({ step }: SceneProps) {
  const scale = 0.98,
    start = 102,
    rec = [140, 230, 150][step];
  const end = start + (20 + rec) * scale;
  return (
    <>
      <T x={21} y={25} bold>
        Parallel product-page reads
      </T>
      {["Gateway", "Inventory", "Suggestions", "Assemble"].map((r, i) => (
        <T key={r} x={20} y={55 + i * 24} size={11}>
          {r}
        </T>
      ))}
      <Rect x={start} y={42} w={20 * scale} h={16} fill={lilac} stroke={plum} />
      <Rect x={start + 20 * scale} y={66} w={60 * scale} h={16} fill={mint} stroke={green} />
      <Rect
        x={start + 20 * scale}
        y={90}
        w={rec * scale}
        h={16}
        fill={step === 1 ? peach : sky}
        stroke={step === 1 ? rust : blue}
      />
      <Rect x={end} y={114} w={20 * scale} h={16} fill={lilac} stroke={plum} />
      <Wire d="M298 34v102" color={rust} dashed />
      <T x={302} y={40} size={10} color={rust}>
        200 ms
      </T>
      {step === 2 && <Check x={end + 33} y={121} />}
      <Caption>
        {
          [
            "20 + max(60, 140) + 20 = 180 ms",
            "The slower branch pushes the page to 270 ms",
            "150 ms cutoff and a saved list give a 190 ms page",
          ][step]
        }
      </Caption>
    </>
  );
}
function Boundary({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Order acceptance
      </T>
      <Rect x={24} y={48} w={step ? 191 : 345} h={78} fill={lilac} stroke={plum} dashed />
      <T x={35} y={66} size={10} color={plum}>
        LOCAL TRANSACTION
      </T>
      <BoxLabel x={35} y={80} w={66}>
        Order
      </BoxLabel>
      <BoxLabel x={108} y={80} w={85}>
        Stock hold
      </BoxLabel>
      {step === 0 ? (
        <BoxLabel x={250} y={80} w={97} fill={peach} stroke={rust}>
          Email wait
        </BoxLabel>
      ) : (
        <>
          <Rect x={29} y={112} w={178} h={8} fill={mint} stroke={green} />
          <T x={243} y={61} size={11} color={green}>
            Committed outbox
          </T>
          <Arrow x={218} y={93} toX={249} toY={93} color={green} draw={step === 1} />
          <BoxLabel
            x={255}
            y={78}
            w={103}
            fill={step === 2 ? mint : fog}
            stroke={step === 2 ? green : line}
          >
            {step === 2 ? "Mail worker" : "Event E9"}
          </BoxLabel>
        </>
      )}
      {step === 2 && <Wire d="M306 110v19h46" color={rust} dashed />}
      <Caption>
        {
          [
            "A slow mail call can delay checkout",
            "Persist the order, stock, and receipt intent together",
            "Mail can build a backlog while orders keep committing",
          ][step]
        }
      </Caption>
    </>
  );
}
function Pages({ step }: SceneProps) {
  const ids = step === 0 ? [90, 80, 70, 60] : [95, 90, 80, 70, 60];
  return (
    <>
      <T x={21} y={25} bold>
        Descending order IDs
      </T>
      {ids.map((v, i) => {
        const visible = step === 2 ? v < 80 : v === 90 || v === 80;
        return (
          <g key={v}>
            <Rect
              x={29 + i * 68}
              y={57}
              w={59}
              h={43}
              fill={visible ? mint : v === 95 ? lilac : paper}
              stroke={visible ? green : v === 95 ? plum : line}
            />
            <T x={58 + i * 68} y={84} mono bold align="middle">
              {v}
            </T>
          </g>
        );
      })}
      <path d={`M${step === 0 ? 160 : 228} 48v64m-4-63h8l-4 5Z`} fill={plum} stroke={plum} />
      <T x={step === 0 ? 160 : 228} y={132} align="middle" color={plum} size={12}>
        Cursor after 80
      </T>
      {step === 2 && <Arrow x={238} y={117} toX={343} toY={117} color={green} draw />}
      <Caption>
        {
          [
            "Page one returns 90 and 80",
            "95 arrives ahead of the cursor",
            "Continue below 80 to return 70 and 60",
          ][step]
        }
      </Caption>
    </>
  );
}
function Routing({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        One hostname, two backends
      </T>
      <BoxLabel x={20} y={81} w={72}>
        Client
      </BoxLabel>
      <BoxLabel x={151} y={81} w={66} fill={lilac} stroke={plum}>
        Edge
      </BoxLabel>
      <T x={45} y={59} size={11} color={muted}>
        DNS answer
      </T>
      <Wire d="M60 61v13" dashed />
      <Arrow x={99} y={95} toX={142} toY={95} color={plum} draw={step === 0} />
      {["A", "B"].map((v, i) => {
        const y = 48 + i * 63;
        return (
          <g key={v}>
            <Arrow
              x={223}
              y={93}
              toX={286}
              toY={y + 14}
              dashed={i === 0 && step > 0}
              color={i === 0 && step ? line : i === 1 && step ? green : plum}
            />
            <BoxLabel
              x={293}
              y={y}
              w={74}
              fill={i === 0 && step === 2 ? fog : i === 1 && step ? mint : paper}
            >
              {v +
                (i === 0 && step === 2
                  ? " · off"
                  : i === 0 && step === 1
                    ? " · drain"
                    : " · ready")}
            </BoxLabel>
          </g>
        );
      })}
      {step < 2 &&
        [0, 1].map((i) => (
          <Dot key={i} x={316 + i * 20} y={88} radius={3.5} fill={step ? rust : plum} />
        ))}
      <Caption>
        {
          [
            "The client resolves the edge and opens a connection",
            "Drain A’s two requests and route new work to B",
            "A stops after its admitted requests finish",
          ][step]
        }
      </Caption>
    </>
  );
}
function CacheRace({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        A late cache fill
      </T>
      {["Reader", "Origin", "Cache"].map((s, i) => (
        <g key={s}>
          <T x={65 + i * 133} y={50} align="middle" size={12} bold>
            {s}
          </T>
          <Wire d={`M${65 + i * 133} 58v75`} dashed />
        </g>
      ))}
      <Arrow x={194} y={66} toX={73} toY={82} color={plum} draw={step === 0} />
      <T x={131} y={66} align="middle" size={10} color={plum}>
        20 · v7
      </T>
      {step > 0 && (
        <>
          <Arrow x={202} y={85} toX={324} toY={99} color={green} draw={step === 1} />
          <T x={268} y={84} align="middle" size={10} color={green}>
            minimum v8
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Arrow x={69} y={113} toX={311} toY={124} color={rust} draw />
          <Cross x={327} y={125} />
          <T x={188} y={140} align="middle" size={11} color={rust}>
            Reject stale fill v7
          </T>
        </>
      )}
      <Caption>
        {
          [
            "An earlier reader still holds price 20",
            "A writer commits price 22 at revision 8",
            "The cache guard prevents the older price returning",
          ][step]
        }
      </Caption>
    </>
  );
}
function BucketLimit({ step }: SceneProps) {
  const n = [5, 0, 1][step];
  return (
    <>
      <T x={21} y={25} bold>
        Tenant token bucket
      </T>
      <path d="M41 48l15 84h115l15-84" fill={fog} stroke={plum} strokeWidth={2.8} />
      {Array.from({ length: n }, (_, i) => (
        <Dot
          key={i}
          x={76 + (i % 3) * 30}
          y={111 - Math.floor(i / 3) * 29}
          radius={10}
          fill={lilac}
          stroke={plum}
        />
      ))}
      <T x={111} y={148} align="middle" mono size={11}>
        {n} of 5 tokens
      </T>
      <T x={221} y={61} size={12}>
        Refill · 2 tokens/s
      </T>
      {step === 1 ? (
        <>
          <Wire d="M211 81h129" color={rust} />
          <Cross x={352} y={81} />
          <T x={221} y={110} size={12} color={rust}>
            Sixth request waits
          </T>
        </>
      ) : step === 2 ? (
        <>
          <MoveFrom y={-22}>
            <Dot x={231} y={91} radius={7} fill={mint} stroke={green} />
          </MoveFrom>
          <T x={247} y={96} color={green}>
            +1 after 0.5 s
          </T>
        </>
      ) : (
        <T x={221} y={94} color={plum}>
          Burst allowance · 5
        </T>
      )}
      <Caption>
        {
          [
            "An idle tenant can save a bounded burst",
            "Five simultaneous requests spend the balance",
            "One new token can now admit the retry",
          ][step]
        }
      </Caption>
    </>
  );
}
export const designFoundations = {
  "design-requirements": BikeClaim,
  "design-capacity": Fleet,
  "design-latency": CriticalPath,
  "design-boundaries": Boundary,
  "design-api-contracts": Pages,
  "design-request-routing": Routing,
  "design-caching": CacheRace,
  "design-rate-limiting": BucketLimit,
};
