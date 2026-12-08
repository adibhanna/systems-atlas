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
  peach,
  muted,
  line,
  paper,
  fog,
  type SceneProps,
} from "./drawing";

function Balance({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={25} bold>
        Work already in flight
      </T>
      <Dot x={69} y={87} radius={22} fill={sky} stroke={blue} />
      <T x={69} y={92} align="middle" mono bold>
        LB
      </T>
      {[3, 1, step === 2 ? 1 : 0].map((count, i) => {
        const y = 44 + i * 39,
          selected = i === 2 && step > 0;
        return (
          <g key={i}>
            <Arrow
              x={94}
              y={87}
              toX={162}
              toY={y + 11}
              color={selected ? green : line}
              draw={selected && step === 1}
            />
            <T x={174} y={y + 16} mono size={12}>
              {String.fromCharCode(65 + i)}
            </T>
            <Rect x={198} y={y} w={127} h={24} fill={paper} stroke={selected ? green : line} />
            {Array.from({ length: count }, (_, j) => (
              <Rect
                key={j}
                x={202 + j * 27}
                y={y + 4}
                w={23}
                h={16}
                r={2}
                fill={selected ? mint : sky}
                stroke={selected ? green : blue}
              />
            ))}
            <T x={340} y={y + 17} mono size={12}>
              {count}
            </T>
          </g>
        );
      })}
      <T x={23} y={167} color={step ? green : muted} size={12}>
        {
          [
            "A new request reaches the balancer",
            "Least connections selects idle worker C",
            "C now serves one request · measure completions",
          ][step]
        }
      </T>
    </>
  );
}

function Search({ step }: SceneProps) {
  const total = step === 2 ? 128 : 64;
  const spacing = 336 / total;
  return (
    <>
      <T x={23} y={25} bold>
        {step === 2 ? "Double the shelf size" : "Sorted bookshelf"}
      </T>
      {Array.from({ length: total }, (_, i) => {
        const group = Math.floor(i / (total / 8));
        const kept = step !== 1 || i >= total / 2;
        const height = 34 + ((i * 7 + group) % 18);
        return (
          <rect
            key={i}
            x={31 + i * spacing}
            y={97 - height}
            width={spacing - 0.65}
            height={height}
            rx={0.6}
            fill={kept ? (group % 2 ? blue : green) : line}
          />
        );
      })}
      <Wire d="M23 99h354" color={muted} width={4} />
      {step === 1 && (
        <>
          <path d="M196 109v7h171v-7" stroke={green} fill="none" strokeWidth="2" />
          <T x={282} y={135} align="middle" color={green} size={11}>
            Keep one half · 32 titles
          </T>
        </>
      )}
      <T x={22} y={158} mono size={12}>
        {step === 2 ? "128 titles" : "64 titles"}
      </T>
      <T x={372} y={158} align="end" size={12} color={blue}>
        {step === 2
          ? "Scan ≤ 128 · binary search ≤ 8"
          : step === 1
            ? "One middle comparison"
            : "Scan ≤ 64 · binary search ≤ 7"}
      </T>
    </>
  );
}

function Reservoir({ step }: SceneProps) {
  const n = step + 1,
    colors = [blue, green, rust];
  const polar = (a: number) => [116 + 48 * Math.cos(a), 88 + 48 * Math.sin(a)];
  return (
    <>
      <T x={23} y={24} bold>
        Chance of occupying one slot
      </T>
      {n === 1 ? (
        <Dot x={116} y={88} radius={48} fill={blue} />
      ) : (
        Array.from({ length: n }, (_, i) => {
          const a = -Math.PI / 2 + (2 * Math.PI * i) / n,
            b = a + (2 * Math.PI) / n;
          return (
            <path
              key={i}
              d={`M116 88 L${polar(a).join(" ")} A48 48 0 0 1 ${polar(b).join(" ")} Z`}
              fill={colors[i]}
              stroke={paper}
              strokeWidth="1.5"
            />
          );
        })
      )}
      {Array.from({ length: n }, (_, i) => (
        <g key={i}>
          <Dot x={217} y={59 + i * 31} radius={5} fill={colors[i]} />
          <T x={230} y={64 + i * 31} size={13}>
            Event {String.fromCharCode(65 + i)}
          </T>
          <T x={337} y={64 + i * 31} align="end" mono bold>
            {["1", "½", "⅓"][step]}
          </T>
        </g>
      ))}
      <T x={22} y={160} size={12} color={muted}>
        {
          [
            "A fills the empty reservoir",
            "B replaces A with probability one half",
            "C replaces the current sample with probability one third",
          ][step]
        }
      </T>
    </>
  );
}

function Tape({ step }: SceneProps) {
  const head = step === 0 ? 104 : 248;
  return (
    <>
      <T x={23} y={25} bold>
        Unary increment
      </T>
      <Tag x={283} y={12} w={82} tone={step === 2 ? green : blue}>
        {step === 2 ? "HALT" : "SCAN →"}
      </Tag>
      <Wire d="M21 81h357M21 124h357" color={line} />
      {["□", "1", "1", "1", step === 2 ? "1" : "□", "□", "□"].map((v, i) => {
        const x = 32 + i * 48,
          active = x + 24 === head;
        return (
          <g key={i}>
            <Rect
              x={x}
              y={81}
              w={48}
              h={43}
              r={0}
              fill={active ? (step === 2 ? mint : sky) : paper}
              stroke={line}
            />
            <T x={x + 24} y={109} align="middle" mono size={19} color={active ? blue : muted}>
              {v}
            </T>
          </g>
        );
      })}
      <MoveFrom x={step === 1 ? -144 : 0} cells={3}>
        <path d={`M${head - 13} 50h26v14l-13 13-13-13Z`} fill={step === 2 ? green : blue} />
      </MoveFrom>
      {step === 1 && <Arrow x={105} y={58} toX={226} toY={58} dashed draw />}
      <T x={22} y={157} size={12} color={muted}>
        {
          [
            "Read a mark and move one cell right",
            "The head reaches the first blank after three marks",
            "Write the fourth mark and stop",
          ][step]
        }
      </T>
    </>
  );
}

function Bloom({ step }: SceneProps) {
  const hits = step === 0 ? [1, 5] : step === 1 ? [3, 5] : [1, 3];
  return (
    <>
      <Tag x={130} y={16} w={140} tone={step === 2 ? rust : blue}>
        {["Insert fern", "Insert moss", "Query a new key"][step]}
      </Tag>
      {hits.map((i) => (
        <Arrow
          key={i}
          x={200}
          y={42}
          toX={47 + i * 44}
          toY={78}
          color={step === 2 ? rust : blue}
          draw
        />
      ))}
      {Array.from({ length: 8 }, (_, i) => {
        const set = i === 1 || i === 5 || (step > 0 && i === 3);
        return (
          <g key={i}>
            <Rect
              x={27 + i * 44}
              y={83}
              w={40}
              h={37}
              fill={set ? mint : paper}
              stroke={step === 2 && hits.includes(i) ? rust : set ? green : line}
            />
            <T x={47 + i * 44} y={107} align="middle" mono bold color={set ? green : muted}>
              {set ? 1 : 0}
            </T>
            <T x={47 + i * 44} y={137} align="middle" mono size={10} color={muted}>
              {i}
            </T>
          </g>
        );
      })}
      <T x={200} y={163} align="middle" size={12} color={step === 2 ? rust : muted}>
        {
          [
            "Set positions 1 and 5",
            "Position 5 is shared by both keys",
            "Both bits are set · confirm in the exact store",
          ][step]
        }
      </T>
    </>
  );
}

function HashTable({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={25} bold>
        Key → bucket
      </T>
      <Tag x={22} y={48} w={80}>
        Key A
      </Tag>
      <T x={30} y={92} mono size={11} color={muted}>
        bytes: 41
      </T>
      {step > 0 && <Arrow x={107} y={69} toX={182} toY={105} draw={step === 1} />}
      {step === 2 && (
        <>
          <Tag x={22} y={120} w={80} tone={rust}>
            Key B
          </Tag>
          <Arrow x={107} y={132} toX={182} toY={109} color={rust} draw />
        </>
      )}
      {[0, 1, 2, 3].map((n) => (
        <g key={n}>
          <T x={197} y={50 + n * 28} align="end" mono size={11}>
            {n}
          </T>
          <Rect
            x={209}
            y={32 + n * 28}
            w={57}
            h={26}
            r={1}
            fill={n === 2 && step ? sky : fog}
            stroke={n === 2 && step ? blue : line}
          />
          {n === 2 && step ? (
            <T x={237} y={50 + n * 28} align="middle" mono>
              A
            </T>
          ) : null}
        </g>
      ))}
      {step === 2 && (
        <>
          <Arrow x={271} y={101} toX={296} toY={101} color={rust} />
          <Rect x={302} y={88} w={42} h={26} fill={peach} stroke={rust} />
          <T x={323} y={106} align="middle" mono>
            B
          </T>
        </>
      )}
      <T x={22} y={162} size={12} color={muted}>
        {
          [
            "Encode the key consistently",
            "Store the original key with its value in bucket 2",
            "A collision requires comparing the actual keys",
          ][step]
        }
      </T>
    </>
  );
}
export const algorithmScenes = {
  "load-balancing": Balance,
  "big-o": Search,
  "reservoir-sampling": Reservoir,
  "turing-machines": Tape,
  "bloom-filters": Bloom,
  hashing: HashTable,
};
