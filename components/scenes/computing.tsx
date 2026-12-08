import {
  T,
  Rect,
  Wire,
  Arrow,
  Dot,
  Check,
  Cross,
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
  type SceneProps,
} from "./drawing";

function Heap({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={27} bold>
        Contiguous heap memory
      </T>
      {Array.from({ length: 10 }, (_, i) => {
        const middle = i >= 3 && i <= 6,
          free = step > 0 && !middle;
        return (
          <g key={i}>
            <Rect
              x={25 + i * 35}
              y={65}
              w={33}
              h={39}
              r={1}
              fill={free ? paper : middle ? sky : i < 3 ? mint : peach}
              stroke={free ? line : middle ? blue : i < 3 ? green : rust}
              dashed={free}
            />
            <T
              x={41 + i * 35}
              y={90}
              align="middle"
              mono
              size={13}
              color={free ? muted : middle ? blue : i < 3 ? green : rust}
            >
              {free ? "·" : middle ? "B" : i < 3 ? "A" : "C"}
            </T>
          </g>
        );
      })}
      <path
        d="M26 113v6h101v-6m4 0v6h137v-6m3 0v6h101v-6"
        stroke={line}
        fill="none"
        strokeWidth="1.6"
      />
      <T x={76} y={139} align="middle" size={11}>
        {step ? "3 free" : "3 cells"}
      </T>
      <T x={199} y={139} align="middle" size={11}>
        4 occupied
      </T>
      <T x={322} y={139} align="middle" size={11}>
        {step ? "3 free" : "3 cells"}
      </T>
      {step === 2 ? (
        <>
          <path d="M25 59v-9h136v9" fill="none" stroke={rust} strokeWidth="2" />
          <Cross x={146} y={42} />
          <T x={175} y={49} size={11} color={rust}>
            Request needs 4 together
          </T>
        </>
      ) : (
        <T x={23} y={164} size={12} color={muted}>
          {step
            ? "Free A and C · B keeps the gaps apart"
            : "Three allocated blocks fill all ten cells"}
        </T>
      )}
    </>
  );
}

function Queueing({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={26} bold>
        Request deadlines
      </T>
      <T x={371} y={26} align="end" size={11} color={muted}>
        Elapsed time →
      </T>
      {["A", "B", "C", "D"].map((s, i) => {
        const y = 49 + i * 24,
          deadline = [232, 151, 329, 292][i];
        return (
          <g key={s}>
            <T x={26} y={y + 5} size={12} mono>
              {s}
            </T>
            <Wire
              d={`M${65 + i * 10} ${y}H${deadline}`}
              color={step === 2 && i === 1 ? rust : line}
              width={3}
            />
            <Dot x={65 + i * 10} y={y} radius={4} fill={blue} />
            <Wire d={`M${deadline} ${y - 5}v10`} color={rust} />
            {step === 2 && i === 1 && <Cross x={deadline + 13} y={y} />}
          </g>
        );
      })}
      <Wire d={`M${[120, 148, 181][step]} 35v99`} color={blue} dashed />
      <T
        x={step === 2 ? 181 : step === 1 ? 148 : 120}
        y={148}
        align="middle"
        size={10}
        color={blue}
      >
        now
      </T>
      <T x={23} y={168} size={11} color={muted}>
        {step === 0
          ? "Worker busy for 50 ms · 4 more requests arrive"
          : step === 1
            ? "Choose the next request under the queue policy"
            : "B has expired · spend capacity on useful work"}
      </T>
    </>
  );
}

function Retry({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={26} bold>
        Retry budget
      </T>
      <T x={370} y={26} align="end" color={muted} mono size={11}>
        operation #1
      </T>
      <Wire d="M27 97h347" width={2} />
      <Arrow x={42} y={98} toX={88} toY={58} color={blue} />
      <Wire d="M90 60l33 32" color={rust} dashed />
      <Cross x={129} y={97} />
      <T x={84} y={127} align="middle" size={12}>
        Timeout
      </T>
      {step > 0 && (
        <>
          <Rect x={149} y={83} w={85} h={27} fill={sky} stroke={blue} />
          <Dot x={202} y={96} radius={5} />
          <T x={190} y={130} size={11} align="middle">
            Backoff window
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Arrow x={204} y={81} toX={249} toY={48} draw />
          <Arrow x={254} y={50} toX={294} toY={90} color={green} draw />
          <Check x={301} y={97} />
          <T x={299} y={128} size={12} color={green} align="middle">
            Success
          </T>
        </>
      )}
      <Wire d="M356 68v47" color={rust} dashed />
      <T x={356} y={151} align="middle" size={10} color={rust}>
        Deadline
      </T>
      <T x={23} y={167} size={11} color={muted}>
        {
          [
            "Check remaining time before another attempt",
            "Sample a bounded delay",
            "Stop on a terminal outcome",
          ][step]
        }
      </T>
    </>
  );
}

function Prefix({ step }: SceneProps) {
  return (
    <>
      <T x={24} y={26} bold>
        Prompt tokens
      </T>
      {["A", "B"].slice(0, step ? 2 : 1).map((v, i) => (
        <g key={v}>
          <T x={24} y={69 + i * 42} bold>
            {v}
          </T>
          {["You", " are", " a", " tutor"].map((word, j) => (
            <g key={j}>
              <Rect
                x={53 + j * 49}
                y={49 + i * 42}
                w={47}
                h={29}
                fill={i && step === 2 ? mint : sky}
                stroke={i && step === 2 ? green : blue}
              />
              <T x={76 + j * 49} y={68 + i * 42} align="middle" mono size={11}>
                {word.trim()}
              </T>
            </g>
          ))}
          <Rect x={254} y={49 + i * 42} w={113} h={29} fill={peach} stroke={rust} />
          <T x={310} y={68 + i * 42} align="middle" size={12}>
            Question {v}
          </T>
        </g>
      ))}
      <path
        d={step ? "M54 128v7h192v-7" : "M54 86v7h192v-7"}
        fill="none"
        stroke={step === 2 ? green : blue}
        strokeWidth="1.7"
      />
      <T x={150} y={step ? 155 : 114} size={11} align="middle" color={step === 2 ? green : blue}>
        {step === 2 ? "Reuse cached prefix state" : "Shared instruction prefix"}
      </T>
      {step === 2 && (
        <>
          <Arrow x={308} y={145} toX={308} toY={123} color={rust} draw />
          <T x={308} y={163} align="middle" size={11} color={rust}>
            Compute new suffix
          </T>
        </>
      )}
    </>
  );
}

function Quantize({ step }: SceneProps) {
  const X = (v: number) => 38 + (v + 1) * 160;
  return (
    <>
      <T x={22} y={25} bold>
        Weight on a fixed scale
      </T>
      <Wire d="M37 97h324" width={2} />
      {Array.from({ length: 9 }, (_, i) => (
        <g key={i}>
          <Wire d={`M${38 + i * 40} 91v12`} color={muted} />
          {i % 2 === 0 && (
            <T x={38 + i * 40} y={121} mono align="middle" size={11}>
              {[-1, -0.5, 0, 0.5, 1][i / 2].toFixed(1)}
            </T>
          )}
        </g>
      ))}
      <Dot x={X(0.62)} y={92} radius={5} fill={rust} />
      <Wire d={`M${X(0.62)} 86V53`} color={rust} />
      <T x={X(0.62)} y={46} align="middle" size={13} color={rust} mono>
        0.62
      </T>
      {step > 0 && (
        <>
          <Arrow x={X(0.62) - 2} y={72} toX={X(0.5)} toY={86} color={blue} draw={step === 1} />
          <Dot x={X(0.5)} y={97} radius={6} />
          <T x={110} y={70} mono size={11} color={blue}>
            2 × 0.25 = 0.50
          </T>
        </>
      )}
      {step === 2 ? (
        <>
          <path d={`M${X(0.5)} 130v7h${X(0.62) - X(0.5)}v-7`} stroke={rust} fill="none" />
          <T x={285} y={158} align="middle" color={rust} size={12}>
            Error · 0.12
          </T>
        </>
      ) : (
        <T x={23} y={158} size={12} color={muted}>
          {step ? "Round to integer level 2" : "Choose the range and the spacing between levels"}
        </T>
      )}
    </>
  );
}

function Probes({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={25} bold>
        Container checks
      </T>
      {["Startup", "Readiness", "Liveness"].map((v, i) => {
        const status =
          i === 0
            ? step
              ? "Passed"
              : "Probing"
            : step === 0
              ? "Gated"
              : step === 1
                ? i === 1
                  ? "Ready"
                  : "Monitoring"
                : i === 1
                  ? "If unready"
                  : "If stuck";
        const tone = step === 0 && i > 0 ? muted : step === 2 && i > 0 ? rust : green;
        return (
          <g key={v}>
            <T x={22} y={60 + i * 37} size={12}>
              {v}
            </T>
            <Wire
              d={`M105 ${55 + i * 37}h129`}
              dashed={step === 0 && i > 0}
              color={step === 0 && i > 0 ? line : tone}
            />
            {Array.from({ length: step === 0 && i > 0 ? 0 : i === 0 ? 1 : 3 }, (_, j) => (
              <Dot key={j} x={120 + j * 37} y={55 + i * 37} radius={4.5} fill={tone} />
            ))}
            <Tag x={242} y={44 + i * 37} w={114} tone={tone}>
              {status}
            </Tag>
          </g>
        );
      })}
      <T x={22} y={164} size={11} color={muted}>
        {
          [
            "Startup gates the other two probes",
            "Ready pods can receive normal Service traffic",
            "Readiness removes traffic · repeated liveness failures restart",
          ][step]
        }
      </T>
    </>
  );
}
export const computingScenes = {
  "memory-allocation": Heap,
  queueing: Queueing,
  retries: Retry,
  "prompt-caching": Prefix,
  quantization: Quantize,
  "kubernetes-probes": Probes,
};
