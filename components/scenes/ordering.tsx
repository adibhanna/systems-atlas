import {
  T,
  Rect,
  Wire,
  Arrow,
  MoveFrom,
  Dot,
  Tag,
  blue,
  sky,
  green,
  mint,
  rust,
  muted,
  line,
  paper,
  fog,
  type SceneProps,
} from "./drawing";

function FixedPartitions({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={27} bold>
        Account 58
      </T>
      <Arrow x={105} y={22} toX={143} toY={22} />
      <T x={151} y={27} mono color={blue}>
        hash → bucket 12
      </T>
      {Array.from({ length: 64 }, (_, i) => (
        <Rect
          key={i}
          x={22 + (i % 8) * 12}
          y={50 + Math.floor(i / 8) * 12}
          w={9}
          h={9}
          r={1}
          fill={i === 12 ? blue : fog}
          stroke={i === 12 ? blue : line}
        />
      ))}
      <T x={21} y={165} size={11} color={muted}>
        64 fixed buckets
      </T>
      {["A", "D"].map((s, i) => {
        const owns = step === 2 ? i === 1 : i === 0;
        return (
          <g key={s}>
            <Rect
              x={246}
              y={41 + i * 69}
              w={116}
              h={43}
              fill={owns ? mint : paper}
              stroke={owns ? green : line}
            />
            <Dot x={258} y={54 + i * 69} radius={2.5} fill={owns ? green : line} />
            <T x={275} y={67 + i * 69} size={13}>
              Server {s}
            </T>
          </g>
        );
      })}
      <Arrow x={126} y={84} toX={239} toY={step === 2 ? 132 : 61} color={green} draw={step === 2} />
      {step === 1 && (
        <>
          <Arrow x={305} y={86} toX={305} toY={108} dashed />
          <T x={173} y={155} color={blue} size={11}>
            Copying bucket 12
          </T>
        </>
      )}
    </>
  );
}

function KeyRanges({ step }: SceneProps) {
  const bounds = [24, 100, 251, 376],
    ranges = ["A–F", "G–P", "Q–Z"];
  return (
    <>
      <T x={24} y={30} bold>
        Dictionary by first letter
      </T>
      {ranges.map((r, i) => (
        <g key={r}>
          <Rect
            x={bounds[i]}
            y={53}
            w={bounds[i + 1] - bounds[i] - 3}
            h={39}
            r={2}
            fill={step && i > 0 ? sky : fog}
            stroke={step && i > 0 ? blue : line}
          />
          <T x={(bounds[i] + bounds[i + 1]) / 2} y={77} align="middle" mono bold>
            {r}
          </T>
          <T x={(bounds[i] + bounds[i + 1]) / 2} y={112} align="middle" size={11}>
            Owner {String.fromCharCode(65 + i)}
          </T>
        </g>
      ))}
      {step > 0 && (
        <>
          <path d="M176 51V41h100v10" stroke={rust} fill="none" strokeWidth="2" />
          <T x={344} y={43} size={11} color={rust}>
            Scan L–R
          </T>
        </>
      )}
      {step === 2 ? (
        <>
          <Arrow x={177} y={118} toX={177} toY={136} draw />
          <Arrow x={288} y={118} toX={250} toY={137} draw />
          <Rect x={123} y={140} w={174} h={25} fill={mint} stroke={green} />
          <T x={210} y={157} align="middle" mono size={12}>
            L … P | Q R
          </T>
        </>
      ) : (
        <T x={24} y={151} size={12} color={muted}>
          {step ? "Only two ranges overlap the scan" : "Each owner keeps its slice in order"}
        </T>
      )}
    </>
  );
}

function Lamport({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={25} bold>
        Logical time
      </T>
      {["A", "B"].map((v, i) => (
        <g key={v}>
          <T x={23} y={66 + i * 64} bold>
            {v}
          </T>
          <Arrow x={49} y={61 + i * 64} toX={372} toY={61 + i * 64} color={line} />
        </g>
      ))}
      <Dot x={109} y={61} radius={7} />
      <T x={109} y={48} align="middle" mono>
        6
      </T>
      <Dot x={83} y={125} radius={5} fill={muted} />
      <T x={83} y={150} align="middle" mono>
        3
      </T>
      <Arrow
        x={115}
        y={66}
        toX={step ? 218 : 162}
        toY={step ? 119 : 89}
        color={blue}
        draw={step <= 1}
      />
      <T x={175} y={76} size={11} color={blue}>
        stamp 6
      </T>
      {step > 0 && (
        <>
          <Dot x={225} y={125} radius={7} fill={green} />
          <T x={223} y={149} align="middle" mono color={green}>
            max(3,6)+1 = 7
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Dot x={335} y={125} radius={7} fill={green} />
          <T x={335} y={150} align="middle" mono color={green}>
            8
          </T>
        </>
      )}
    </>
  );
}

function HybridClock({ step }: SceneProps) {
  const dials = [
    { x: 80, value: "700", hands: "M80 73V52m0 21 17 9" },
    { x: 219, value: "699", hands: "M219 73l-2-20m2 20 16 10" },
  ];
  return (
    <>
      <T x={20} y={25} bold>
        Wall clocks
      </T>
      {dials.map(({ x, value, hands }, i) => (
        <g key={x}>
          <Dot
            x={x}
            y={73}
            radius={29}
            fill={i === 0 ? sky : paper}
            stroke={i === 0 ? blue : line}
          />
          <Wire d={hands} color={i === 0 ? blue : muted} />
          <Dot x={x} y={73} radius={2.5} />
          <T x={x} y={122} align="middle" mono>
            {value}
          </T>
        </g>
      ))}
      {step > 0 && <Arrow x={116} y={74} toX={181} toY={74} draw={step === 1} />}
      <T x={370} y={54} align="end" size={11} color={muted}>
        Physical
      </T>
      <T x={370} y={82} align="end" size={24} mono bold color={blue}>
        700
      </T>
      <T x={370} y={107} align="end" size={11} color={muted}>
        Logical
      </T>
      <T x={370} y={131} align="end" size={21} mono bold color={step === 2 ? green : blue}>
        {step === 2 ? "1" : "0"}
      </T>
      <Tag x={27} y={145} w={234} tone={step === 2 ? green : blue}>
        {
          [
            "Writer stamps the event (700, 0)",
            "Carry the larger physical value, 700",
            "Receiver advances to (700, 1)",
          ][step]
        }
      </Tag>
    </>
  );
}

function ClockBound({ step }: SceneProps) {
  const left = [61, 155, 246][step],
    right = [206, 300, 357][step];
  return (
    <>
      <T x={24} y={28} bold>
        Possible current time
      </T>
      <MoveFrom x={[0, -94, -91][step]}>
        <Rect
          x={left}
          y={57}
          w={right - left}
          h={31}
          r={15}
          fill={step === 2 ? mint : sky}
          stroke={step === 2 ? green : blue}
        />
        <T x={(left + right) / 2} y={77} align="middle" size={11} bold>
          {step === 2 ? "after 104" : "uncertainty"}
        </T>
      </MoveFrom>
      <Wire d="M42 104h325" />
      {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => (
        <g key={i}>
          <Wire d={`M${62 + i * 36} 100v9`} />
          {i % 2 === 0 && (
            <T x={62 + i * 36} y={128} align="middle" mono size={11}>
              {100 + i}
            </T>
          )}
        </g>
      ))}
      <Wire d="M206 42v75" color={rust} dashed />
      <T x={206} y={42} align="middle" size={11} color={rust}>
        commit
      </T>
      {step === 2 ? (
        <>
          <Arrow x={207} y={145} toX={244} toY={145} color={green} draw />
          <T x={253} y={149} size={12} color={green}>
            Safe to reply
          </T>
        </>
      ) : (
        <T x={24} y={158} size={12} color={muted}>
          Earliest possible time ≤ 104 ms · wait
        </T>
      )}
    </>
  );
}

function VersionVector({ step }: SceneProps) {
  const X = (n: number) => 50 + n * 62,
    Y = (n: number) => 147 - n * 40;
  return (
    <>
      <Arrow x={50} y={147} toX={263} toY={147} color={muted} />
      <Arrow x={50} y={147} toX={50} toY={28} color={muted} />
      <T x={25} y={22} size={11}>
        B edits
      </T>
      <T x={278} y={153} size={11}>
        A edits
      </T>
      {[1, 2, 3].map((n) => (
        <T key={n} x={X(n)} y={164} mono size={10} align="middle">
          {n}
        </T>
      ))}
      {[1, 2].map((n) => (
        <T key={n} x={38} y={Y(n) + 4} mono size={10} align="end">
          {n}
        </T>
      ))}
      <Dot x={X(2)} y={Y(1)} radius={7} fill={step ? paper : blue} stroke={blue} />
      <T x={162} y={129} align="end" mono size={11}>
        (2,1)
      </T>
      {step > 0 && (
        <>
          <Arrow x={184} y={107} toX={227} toY={107} draw={step === 1} />
          <Arrow x={174} y={97} toX={174} toY={75} color={rust} draw={step === 1} />
          <Dot x={X(3)} y={Y(1)} fill={blue} />
          <Dot x={X(2)} y={Y(2)} fill={rust} />
          <T x={248} y={112} mono size={11} color={blue}>
            (3,1)
          </T>
          <T x={185} y={64} mono size={11} color={rust}>
            (2,2)
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Wire d="M174 67h62v40" dashed />
          <Tag x={255} y={29} w={122} tone={rust}>
            Concurrent edits
          </Tag>
        </>
      )}
    </>
  );
}
export const orderingScenes = {
  "fixed-partitions": FixedPartitions,
  "key-range-partitions": KeyRanges,
  "lamport-clock": Lamport,
  "hybrid-clock": HybridClock,
  "clock-bound-wait": ClockBound,
  "version-vector": VersionVector,
};
