import type { ReactNode } from "react";
import {
  Arrow,
  Cross,
  Dot,
  Rect,
  T,
  Wire,
  blue,
  sky,
  green,
  mint,
  rust,
  peach,
  ink,
  muted,
  paper,
  fog,
} from "./drawing";
import { BoxLabel, lilac, plum } from "./design-marks";

const positive = { fill: mint, stroke: green, color: green };
const primary = { fill: lilac, stroke: plum, color: plum };
const info = { fill: sky, stroke: blue, color: blue };
const warning = { fill: peach, stroke: rust, color: rust };

function Label({
  x,
  y,
  children,
  color = muted,
}: {
  x: number;
  y: number;
  children: ReactNode;
  color?: string;
}) {
  return (
    <T x={x} y={y} size={12} align="middle" color={color} bold>
      {children}
    </T>
  );
}

type Principle = { caption: string; draw: () => ReactNode };
type Concept = keyof typeof import("@/data/design-fundamentals.json");

// Keep one coordinate system for legibility at phone widths. Each figure
// illustrates the general rule before the separate applied example.
const principles = {
  "design-requirements": {
    caption:
      "A valid change must preserve the invariant. Measure the response time across both accepted and rejected requests if both count toward the objective.",
    draw: () => (
      <>
        <BoxLabel x={12} y={59} w={82}>
          Request
        </BoxLabel>
        <Arrow x={94} y={73} toX={124} toY={73} />
        <path d="M128 73 185 29 242 73 185 117Z" fill={lilac} stroke={plum} strokeWidth={1.5} />
        <Label x={185} y={70} color={plum}>
          Rule
        </Label>
        <Label x={185} y={85} color={plum}>
          holds?
        </Label>
        <Wire d="M214 51 L251 25 H284" color={green} />
        <Arrow x={284} y={25} toX={301} toY={25} color={green} />
        <Wire d="M214 95 L251 121 H284" color={rust} />
        <Arrow x={284} y={121} toX={301} toY={121} color={rust} />
        <Label x={268} y={44} color={green}>
          Yes
        </Label>
        <Label x={268} y={110} color={rust}>
          No
        </Label>
        <BoxLabel x={305} y={11} w={83} {...positive}>
          Apply
        </BoxLabel>
        <BoxLabel x={305} y={107} w={83} {...warning}>
          Reject
        </BoxLabel>
        <Wire d="M13 107v36h376v-4" color={muted} width={1.2} dashed />
        <Label x={106} y={136}>
          Time to response
        </Label>
      </>
    ),
  },
  "design-capacity": {
    caption:
      "Four requests are waiting and two are running, so six are in flight at this instant. Little’s law uses the average of that count over time. Measure time and throughput across the same boundary.",
    draw: () => (
      <>
        <Rect x={86} y={13} w={228} h={122} dashed stroke={plum} fill={lilac} r={12} />
        <Label x={200} y={34} color={plum}>
          In flight
        </Label>
        <Wire d="M99 55h85M99 99h85" color={plum} />
        {[111, 131, 151, 171].map((x) => (
          <Dot x={x} y={77} key={x} radius={7} fill={paper} stroke={plum} />
        ))}
        <Arrow x={187} y={77} toX={214} toY={77} color={plum} />
        {[61, 93].map((y) => (
          <g key={y}>
            <Rect x={224} y={y - 13} h={26} w={67} fill={mint} stroke={green} />
            <Dot x={238} y={y} radius={6} fill={green} />
            <Wire d={`M252 ${y}h29`} color={green} width={4} />
          </g>
        ))}
        <Label x={141} y={122} color={plum}>
          Waiting
        </Label>
        <Label x={256} y={122} color={green}>
          Running
        </Label>
        <Label x={44} y={59}>
          Arrivals
        </Label>
        <Arrow x={15} y={77} toX={81} toY={77} />
        <Label x={356} y={59}>
          Finished
        </Label>
        <Arrow x={318} y={77} toX={385} toY={77} color={green} />
      </>
    ),
  },
  "design-latency": {
    caption:
      "Both branches start after setup. The short branch finishes early, but the join waits for the longer branch before the reply can start.",
    draw: () => (
      <>
        <Wire d="M92 12v113M306 12v113" dashed color={muted} />
        <Label x={72} y={22}>
          Fork
        </Label>
        <Label x={326} y={22}>
          Join
        </Label>
        <BoxLabel x={11} y={62} w={72} {...info}>
          Setup
        </BoxLabel>
        <Wire d="M83 76h9V40h9M92 76v34h9" color={blue} />
        <BoxLabel x={101} y={26} w={100}>
          Short branch
        </BoxLabel>
        <Wire d="M201 40h105v36" dashed color={muted} />
        <Label x={254} y={31}>
          Idle
        </Label>
        <BoxLabel x={101} y={96} w={196} {...primary}>
          Longest branch
        </BoxLabel>
        <Wire d="M297 110h9V76h9" color={plum} />
        <BoxLabel x={315} y={62} w={73} {...positive}>
          Reply
        </BoxLabel>
        <Arrow x={13} y={139} toX={386} toY={139} color={muted} />
        <Label x={202} y={80}>
          Time runs to the right
        </Label>
      </>
    ),
  },
  "design-boundaries": {
    caption:
      "The caller can request a change through the owner’s interface. Direct writes would bypass the rules the owner enforces.",
    draw: () => (
      <>
        <Rect x={12} y={13} w={120} h={120} stroke={plum} dashed fill={lilac} r={9} />
        <Rect x={222} y={13} w={166} h={120} stroke={green} dashed fill={mint} r={9} />
        <Label x={72} y={36} color={plum}>
          Caller
        </Label>
        <Label x={305} y={36} color={green}>
          State owner
        </Label>
        <BoxLabel x={26} y={50} w={92}>
          Module
        </BoxLabel>
        <Arrow x={118} y={64} toX={234} toY={64} color={plum} />
        <Label x={175} y={55} color={plum}>
          API
        </Label>
        <BoxLabel x={238} y={50} w={134}>
          Validate change
        </BoxLabel>
        <Arrow x={305} y={78} toX={305} toY={93} color={green} />
        <BoxLabel x={238} y={96} h={24} w={134} {...positive}>
          Private state
        </BoxLabel>
        <Wire d="M72 78v30h92M188 108h49" dashed color={rust} />
        <Cross x={176} y={108} />
        <Label x={176} y={94} color={rust}>
          No bypass
        </Label>
      </>
    ),
  },
  "design-api-contracts": {
    caption:
      "Records b and c both arrived at 10:02. Sort by time and then by ID. Carry both values in the cursor so a page ending at b can resume at c without skipping the tie.",
    draw: () => (
      <>
        <Label x={147} y={25} color={plum}>
          Page 1
        </Label>
        <Label x={311} y={25} color={green}>
          Page 2
        </Label>
        <T x={13} y={57} bold>
          Time
        </T>
        <T x={13} y={87} bold>
          ID
        </T>
        {["10:01", "10:02", "10:02", "10:03"].map((t, i) => (
          <g key={i}>
            <Rect
              x={71 + i * 82}
              y={36}
              h={64}
              w={70}
              fill={i < 2 ? lilac : mint}
              stroke={i < 2 ? plum : green}
            />
            <Label x={106 + i * 82} y={57} color={ink}>
              {t}
            </Label>
            <Wire d={`M${79 + i * 82} 67h54`} width={1} />
            <Label x={106 + i * 82} y={87} color={ink}>
              {["a", "b", "c", "d"][i]}
            </Label>
          </g>
        ))}
        <Wire d="M229 14v104" dashed color={rust} />
        <Dot x={229} y={118} fill={rust} radius={3} />
        <Label x={229} y={137} color={rust}>
          Cursor (10:02, b)
        </Label>
      </>
    ),
  },
  "design-request-routing": {
    caption:
      "Name resolution supplies an address. The proxy terminates TLS in this layout and selects a backend that is accepting work.",
    draw: () => (
      <>
        <BoxLabel x={12} y={15} w={95} {...primary}>
          Resolver
        </BoxLabel>
        <Arrow x={36} y={90} toX={36} toY={46} color={plum} />
        <Arrow x={82} y={46} toX={82} toY={90} color={plum} />
        <Label x={59} y={72} color={plum}>
          DNS
        </Label>
        <BoxLabel x={12} y={94} w={95}>
          Client
        </BoxLabel>
        <Arrow x={108} y={108} toX={165} toY={108} />
        <Label x={136} y={99} color={blue}>
          TLS
        </Label>
        <BoxLabel x={169} y={94} w={78} {...info}>
          Proxy
        </BoxLabel>
        <Wire d="M208 94V29H266" color={green} />
        <Arrow x={266} y={29} toX={290} toY={29} color={green} />
        <BoxLabel x={294} y={15} w={94} {...positive}>
          Ready
        </BoxLabel>
        <Wire d="M247 108h16m15 0h16" dashed color={rust} />
        <Cross x={271} y={108} />
        <BoxLabel x={294} y={94} w={94} {...warning}>
          Draining
        </BoxLabel>
      </>
    ),
  },
  "design-caching": {
    caption:
      "A fresh hit can return at once. A miss adds a source read. Filling the cache lets later reads reuse that result until it expires or is invalidated.",
    draw: () => (
      <>
        <BoxLabel x={12} y={61} w={74}>
          Read
        </BoxLabel>
        <Arrow x={86} y={75} toX={119} toY={75} />
        <Rect x={123} y={39} w={91} h={72} stroke={plum} fill={lilac} r={7} />
        <Label x={168} y={60} color={plum}>
          Cache
        </Label>
        {[0, 1, 2].map((i) => (
          <Rect
            x={134 + 24 * i}
            y={71}
            w={20}
            h={26}
            fill={i === 2 ? paper : plum}
            stroke={plum}
            dashed={i === 2}
            key={i}
          />
        ))}
        <Wire d="M168 39V17H288" color={green} />
        <Arrow x={288} y={17} toX={303} toY={17} color={green} />
        <Label x={249} y={33} color={green}>
          Hit
        </Label>
        <BoxLabel x={307} y={3} w={81} {...positive}>
          Return
        </BoxLabel>
        <Arrow x={214} y={75} toX={303} toY={75} color={rust} />
        <Label x={260} y={65} color={rust}>
          Miss
        </Label>
        <BoxLabel x={307} y={61} w={81} {...warning}>
          Source
        </BoxLabel>
        <Wire d="M347 89v41H168" color={blue} />
        <Arrow x={168} y={130} toX={168} toY={114} />
        <Label x={260} y={121} color={blue}>
          Fill on read
        </Label>
      </>
    ),
  },
  "design-rate-limiting": {
    caption:
      "A full bucket discards extra refill. Each accepted request spends one token here. When the bucket is empty, the next request must wait or be rejected.",
    draw: () => (
      <>
        <Label x={56} y={31} color={blue}>
          Refill
        </Label>
        {[20, 43, 66].map((x) => (
          <Dot x={x} y={52} radius={8} key={x} fill={sky} stroke={blue} />
        ))}
        <Arrow x={83} y={52} toX={138} toY={52} />
        <Wire d="M145 11v123h92V11" color={plum} width={3} />
        {[0, 1, 2, 3, 4].map((i) => (
          <Rect
            key={i}
            x={154}
            y={18 + i * 23}
            w={74}
            h={18}
            r={7}
            fill={i < 2 ? paper : lilac}
            stroke={plum}
            dashed={i < 2}
          />
        ))}
        <Label x={78} y={102} color={plum}>
          3 available
        </Label>
        <Label x={78} y={118} color={plum}>
          5 maximum
        </Label>
        <Wire d="M238 16h142" dashed color={muted} />
        <Label x={310} y={35}>
          Capacity
        </Label>
        <Arrow x={244} y={119} toX={302} toY={119} color={green} />
        <Label x={276} y={105} color={green}>
          Spend
        </Label>
        <BoxLabel x={306} y={105} w={82} {...positive}>
          Admit
        </BoxLabel>
      </>
    ),
  },
  "design-data-models": {
    caption:
      "A relationship can be stored as a key in each child row or as children embedded inside a parent. The layout changes how much data a read or update touches.",
    draw: () => (
      <>
        <Label x={99} y={21} color={blue}>
          Linked rows
        </Label>
        <Label x={302} y={21} color={plum}>
          One document
        </Label>
        <BoxLabel x={13} y={33} w={174} {...info}>
          Parent 7
        </BoxLabel>
        <Wire d="M38 61v59h19M38 84h19" color={blue} />
        {[0, 1].map((i) => (
          <g key={i}>
            <Dot x={38} y={84 + i * 36} radius={3} />
            <BoxLabel x={57} y={70 + i * 36} w={130}>
              Child {i + 1} · ref 7
            </BoxLabel>
          </g>
        ))}
        <Rect x={214} y={33} w={174} h={105} stroke={plum} fill={lilac} r={8} />
        <Label x={301} y={54} color={plum}>
          Parent 7
        </Label>
        {[0, 1].map((i) => (
          <BoxLabel x={230} y={64 + i * 34} w={142} key={i}>
            Child {i + 1}
          </BoxLabel>
        ))}
      </>
    ),
  },
  "design-indexes": {
    caption:
      "Seek to key 5, then follow neighboring leaf entries. This inclusive scan crosses a leaf boundary to reach 7 and skips the rest of the index.",
    draw: () => (
      <>
        <Label x={62} y={31} color={green}>
          Find 5 to 7
        </Label>
        <BoxLabel x={147} y={13} w={106} {...primary}>
          Split at 4, 7
        </BoxLabel>
        <Wire d="M170 41 72 86" dashed />
        <Arrow x={200} y={41} toX={200} toY={82} color={green} />
        <Wire d="M230 41 328 86" dashed />
        <Label x={232} y={65} color={green}>
          Seek
        </Label>
        {Array.from({ length: 9 }, (_, i) => {
          const n = i + 1;
          return (
            <BoxLabel
              key={n}
              x={16 + i * 38 + Math.floor(i / 3) * 20}
              y={86}
              w={34}
              h={30}
              {...(n >= 5 && n <= 7 ? positive : {})}
            >
              {n}
            </BoxLabel>
          );
        })}
        <Arrow x={199} y={130} toX={295} toY={130} color={green} />
        <Label x={167} y={134} color={green}>
          Scan
        </Label>
      </>
    ),
  },
  "design-sharding": {
    caption:
      "Letters identify shard owners. A read of keys 3 through 5 visits three owners in this hash layout and one in this range layout. A single hot key still has one owner in either layout.",
    draw: () => (
      <>
        <T x={12} y={27} bold>
          Key
        </T>
        <T x={12} y={66} bold>
          Hash
        </T>
        <T x={12} y={111} bold>
          Range
        </T>
        {Array.from({ length: 9 }, (_, i) => (
          <g key={i}>
            <Label x={94 + i * 34} y={27}>
              {i}
            </Label>
            {[["C", "B", "A", "B", "C", "A", "B", "A", "C"][i], "AAABBBCCC"[i]].map((v, j) => (
              <BoxLabel
                x={79 + i * 34}
                y={46 + j * 45}
                h={30}
                w={30}
                key={j}
                {...(v === "A" ? primary : v === "B" ? positive : info)}
              >
                {v}
              </BoxLabel>
            ))}
          </g>
        ))}
        <rect
          x="178"
          y="6"
          width="104"
          height="125"
          rx="7"
          fill="none"
          stroke={rust}
          strokeWidth="1.7"
          strokeDasharray="4 3"
        />
      </>
    ),
  },
  "design-consistency": {
    caption:
      "A write has completed on the leader. Until the replica applies it, a later read from the writer’s session must wait or use a sufficiently up-to-date copy to preserve read-your-writes.",
    draw: () => (
      <>
        <T x={13} y={48} bold>
          Leader
        </T>
        <T x={13} y={114} bold>
          Replica
        </T>
        <Arrow x={80} y={44} toX={384} toY={44} color={muted} />
        <Arrow x={80} y={110} toX={384} toY={110} color={muted} />
        <Wire d="M131 44 302 110" color={plum} dashed />
        <Dot x={131} y={44} fill={plum} radius={7} />
        <Label x={131} y={27} color={plum}>
          Write v2
        </Label>
        <Dot x={199} y={110} fill={rust} radius={7} />
        <Label x={174} y={134} color={rust}>
          Still v1
        </Label>
        <Dot x={302} y={110} fill={green} radius={7} />
        <Label x={302} y={134} color={green}>
          Apply v2
        </Label>
        <Label x={291} y={72} color={plum}>
          Replication lag
        </Label>
      </>
    ),
  },
  "design-transactions": {
    caption:
      "Two clients read the same version. With an atomic check at write time, only the first update can change version 4 to 5. The other client must reconsider its change.",
    draw: () => (
      <>
        <Label x={54} y={24}>
          Both read
        </Label>
        <Label x={201} y={24} color={plum}>
          Store checks
        </Label>
        <Label x={340} y={24}>
          Result
        </Label>
        {["A", "B"].map((client, i) => (
          <g key={client}>
            <BoxLabel x={12} y={40 + i * 58} w={84}>
              {client} reads 4
            </BoxLabel>
            <Arrow x={96} y={54 + i * 58} toX={134} toY={54 + i * 58} />
            <BoxLabel x={138} y={40 + i * 58} w={126} {...primary}>
              Is {4 + i} equal to 4?
            </BoxLabel>
            <Arrow x={264} y={54 + i * 58} toX={290} toY={54 + i * 58} color={i ? rust : green} />
          </g>
        ))}
        <BoxLabel x={294} y={40} w={94} {...positive}>
          Write v5
        </BoxLabel>
        <BoxLabel x={294} y={98} w={94} {...warning}>
          Conflict
        </BoxLabel>
        <Wire d="M341 68v14H201" color={muted} dashed />
        <Arrow x={201} y={82} toX={201} toY={94} color={muted} />
      </>
    ),
  },
  "design-messaging": {
    caption:
      "Group A will read offset 15 next. Group B is three records behind at offset 12. Both read the same partition and advance independently. The slower group can catch up while the records are retained.",
    draw: () => (
      <>
        <Label x={195} y={22} color={green}>
          Group A · next 15
        </Label>
        <Arrow x={281} y={16} toX={281} toY={54} color={green} />
        {Array.from({ length: 8 }, (_, i) => (
          <BoxLabel
            x={31 + 46 * i}
            y={58}
            w={40}
            h={34}
            key={i}
            {...(i === 5 ? positive : i === 2 ? primary : {})}
          >
            {10 + i}
          </BoxLabel>
        ))}
        <Arrow x={143} y={133} toX={143} toY={96} color={plum} />
        <Label x={229} y={137} color={plum}>
          Group B · next 12
        </Label>
        <Wire d="M13 59h9m-9 32h9" dashed color={muted} />
      </>
    ),
  },
  "design-workflows": {
    caption:
      "The local transaction commits both records together. A relay can retry publication after a crash, so the receiver needs a stable message ID to recognize a repeat.",
    draw: () => (
      <>
        <Rect x={11} y={10} w={151} h={130} r={9} fill={lilac} stroke={plum} dashed />
        <Label x={87} y={30} color={plum}>
          One commit
        </Label>
        <BoxLabel x={24} y={42} w={125}>
          State change
        </BoxLabel>
        <BoxLabel x={24} y={93} w={125}>
          Outbox row
        </BoxLabel>
        <Wire d="M86 70v23" color={plum} />
        <Dot x={86} y={81} radius={3} fill={plum} />
        <Arrow x={149} y={107} toX={193} toY={107} color={plum} />
        <BoxLabel x={197} y={93} w={67} {...info}>
          Relay
        </BoxLabel>
        <Arrow x={264} y={107} toX={298} toY={107} color={green} />
        <BoxLabel x={302} y={93} w={86} {...positive}>
          Receiver
        </BoxLabel>
        <Wire d="M230 93V41H345V75" dashed color={rust} />
        <Arrow x={345} y={75} toX={345} toY={89} color={rust} />
        <Label x={287} y={29} color={rust}>
          Possible retry
        </Label>
      </>
    ),
  },
  "design-stream-processing": {
    caption:
      "An event from the first window reaches the pipeline after the watermark has passed that window’s end. The lateness policy determines whether the first result can be revised.",
    draw: () => (
      <>
        <T x={12} y={33} bold>
          Event time
        </T>
        <Rect x={111} y={13} w={133} h={31} fill={lilac} stroke={plum} />
        <Rect x={250} y={13} w={137} h={31} fill={fog} />
        <Label x={178} y={33} color={plum}>
          Window 1
        </Label>
        <Label x={318} y={33}>
          Window 2
        </Label>
        <Wire d="M247 8v112" dashed color={green} />
        <Dot x={152} y={52} fill={plum} />
        <Label x={138} y={73} color={plum}>
          Occurs
        </Label>
        <Arrow x={158} y={53} toX={299} toY={105} color={rust} dashed />
        <T x={12} y={115} bold>
          Pipeline
        </T>
        <Arrow x={111} y={110} toX={387} toY={110} color={muted} />
        <Dot x={247} y={110} fill={green} />
        <Dot x={305} y={110} fill={rust} />
        <Label x={188} y={136} color={green}>
          Watermark passes end
        </Label>
        <Label x={299} y={136} color={rust}>
          Arrives
        </Label>
        <Dot x={361} y={110} fill={blue} />
        <Label x={360} y={96} color={blue}>
          Process
        </Label>
      </>
    ),
  },
  "design-regions": {
    caption:
      "Place the recovered data point and the return of service on opposite sides of the outage. Compare the measured gaps from a drill with the RPO and RTO targets.",
    draw: () => (
      <>
        <Arrow x={11} y={75} toX={388} toY={75} color={muted} />
        <Wire d="M55 66V28H186V66" color={plum} />
        <Wire d="M207 66V28H344V66" color={green} />
        <Label x={120} y={19} color={plum}>
          Data loss window
        </Label>
        <Label x={276} y={19} color={green}>
          Downtime
        </Label>
        <Label x={119} y={55} color={plum}>
          Check RPO
        </Label>
        <Label x={277} y={55} color={green}>
          Check RTO
        </Label>
        <Dot x={55} y={75} fill={plum} radius={7} />
        <Dot x={197} y={75} fill={rust} radius={7} />
        <Dot x={344} y={75} fill={green} radius={7} />
        <Label x={55} y={104} color={plum}>
          Last restored
        </Label>
        <Label x={55} y={120} color={plum}>
          data
        </Label>
        <Label x={197} y={104} color={rust}>
          Outage
        </Label>
        <Label x={197} y={120} color={rust}>
          begins
        </Label>
        <Label x={344} y={104} color={green}>
          Service
        </Label>
        <Label x={344} y={120} color={green}>
          restored
        </Label>
      </>
    ),
  },
  "design-observability": {
    caption:
      "This strip represents only the allowed failures in a fixed window. If four of ten equal parts are spent, 60% of the error budget remains. The strip does not show the success rate.",
    draw: () => (
      <>
        <Wire d="M16 42V33h365v9" color={muted} />
        <Label x={198} y={22}>
          100% of the error budget
        </Label>
        {Array.from({ length: 10 }, (_, i) => (
          <g key={i}>
            <Rect
              x={16 + i * 37}
              y={50}
              w={32}
              h={42}
              stroke={i < 4 ? rust : green}
              fill={i < 4 ? peach : mint}
              r={4}
            />
            {i < 4 ? (
              <Cross x={32 + i * 37} y={71} />
            ) : (
              <Dot x={32 + i * 37} y={71} radius={4} stroke={green} fill={paper} />
            )}
          </g>
        ))}
        <Wire d="M16 100v9h143v-9" color={rust} />
        <Wire d="M164 100v9h217v-9" color={green} />
        <Label x={87} y={131} color={rust}>
          40% spent
        </Label>
        <Label x={273} y={131} color={green}>
          60% left
        </Label>
      </>
    ),
  },
  "design-isolation": {
    caption:
      "Two tenants can use the same resource ID. Verify the caller’s permission for the requested tenant and carry that scope into the cache key and every downstream read.",
    draw: () => (
      <>
        <Label x={52} y={21}>
          Identity
        </Label>
        <Label x={190} y={21} color={plum}>
          Authorization
        </Label>
        <Label x={333} y={21}>
          Scoped key
        </Label>
        {["A", "B"].map((v, i) => (
          <g key={v}>
            <BoxLabel x={11} y={37 + i * 65} w={83} {...(i ? info : positive)}>
              Tenant {v}
            </BoxLabel>
            <Arrow x={94} y={51 + i * 65} toX={135} toY={51 + i * 65} color={i ? blue : green} />
            <BoxLabel x={139} y={37 + i * 65} w={102} {...primary}>
              Check {v}
            </BoxLabel>
            <Arrow x={241} y={51 + i * 65} toX={274} toY={51 + i * 65} color={i ? blue : green} />
            <BoxLabel x={278} y={37 + i * 65} w={110} {...(i ? info : positive)}>
              {v} / item 7
            </BoxLabel>
          </g>
        ))}
        <Wire d="M190 65v18h75m20 0h48v19" dashed color={rust} />
        <Cross x={275} y={83} />
        <Label x={134} y={87} color={rust}>
          Denied
        </Label>
      </>
    ),
  },
  "design-migrations": {
    caption:
      "Overlap the two representations while copying data and checking parity. Keep the old form current until the last reader and the rollback window are both gone.",
    draw: () => (
      <>
        {["Expand", "Migrate", "Contract"].map((v, i) => (
          <g key={v}>
            <Label x={113 + i * 109} y={22} color={plum}>
              {v}
            </Label>
            <Wire d={`M${60 + i * 109} 30v91`} dashed />
          </g>
        ))}
        <T x={14} y={56} bold>
          Old
        </T>
        <T x={14} y={99} bold>
          New
        </T>
        <BoxLabel x={61} y={38} w={213} {...info}>
          Serve and keep current
        </BoxLabel>
        <BoxLabel x={281} y={38} w={102} dashed>
          Remove
        </BoxLabel>
        <BoxLabel x={99} y={81} w={127} {...primary}>
          Copy and verify
        </BoxLabel>
        <BoxLabel x={232} y={81} w={151} {...positive}>
          Serve from new
        </BoxLabel>
        <Arrow x={60} y={132} toX={384} toY={132} color={muted} />
      </>
    ),
  },
  "design-cost": {
    caption:
      "Both windows deliver the same number of successful operations. Failed attempts and retries add work in the second window, so each success costs more.",
    draw: () => (
      <>
        <Label x={198} y={19}>
          Spend per equal batch of successes
        </Label>
        <T x={10} y={52} bold>
          Clean run
        </T>
        <T x={10} y={95} bold>
          With retries
        </T>
        {[0, 1].map((i) => (
          <g key={i}>
            <Rect x={101} y={34 + 43 * i} w={86} h={27} fill={lilac} stroke={plum} />
            <Rect x={191} y={34 + 43 * i} w={115} h={27} fill={mint} stroke={green} />
          </g>
        ))}
        <Rect x={310} y={77} w={74} h={27} stroke={rust} fill={peach} />
        <Wire d="M144 106v11M248 106v11M347 106v11" color={muted} />
        <Label x={144} y={134} color={plum}>
          Fixed
        </Label>
        <Label x={248} y={134} color={green}>
          Useful work
        </Label>
        <Label x={347} y={134} color={rust}>
          Extra
        </Label>
      </>
    ),
  },
  "design-review": {
    caption:
      "Each bar runs from send to response. With fixed arrivals, a slowdown creates overlap. A single closed-loop client waits, so it sends fewer requests over the same interval.",
    draw: () => (
      <>
        <T x={13} y={40} bold>
          Open
        </T>
        <T x={13} y={107} bold>
          Closed
        </T>
        {[86, 149, 212, 275].map((x, i) => (
          <g key={x}>
            <Wire d={`M${x} 10v51`} dashed width={1.2} />
            <Rect x={x} y={15 + (i % 2) * 25} w={97} h={14} r={6} stroke={plum} fill={lilac} />
            <Dot x={x} y={22 + (i % 2) * 25} radius={4} fill={plum} />
          </g>
        ))}
        <Wire d="M13 72h371" width={1} />
        {[86, 202].map((x) => (
          <g key={x}>
            <Rect x={x} y={95} w={97} h={14} r={6} stroke={green} fill={mint} />
            <Dot x={x} y={102} radius={4} fill={green} />
          </g>
        ))}
        <Arrow x={183} y={102} toX={194} toY={102} color={green} />
        <Label x={341} y={106} color={green}>
          Idle
        </Label>
        <Arrow x={85} y={134} toX={384} toY={134} color={muted} />
        <Label x={44} y={138}>
          Time
        </Label>
      </>
    ),
  },
} satisfies Record<Concept, Principle>;

export function PrincipleSketch({ slug }: { slug: string }) {
  return (
    <svg viewBox="0 0 400 150" aria-hidden="true">
      {principles[slug as Concept].draw()}
    </svg>
  );
}

export function PrincipleDiagram({ slug }: { slug: string }) {
  return (
    <div className="principle">
      <PrincipleSketch slug={slug} />
      <p>{principles[slug as Concept].caption}</p>
    </div>
  );
}
