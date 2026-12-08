import {
  T,
  Rect,
  Wire,
  Arrow,
  MoveFrom,
  Dot,
  Check,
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
  ink,
  type SceneProps,
} from "./drawing";

function SegmentedLog({ step }: SceneProps) {
  function file(x: number, name: string, rows: string[], active: boolean) {
    const stroke = active ? blue : green;
    return (
      <g transform={`translate(${x} 23)`}>
        <path
          d="M0 6Q0 0 6 0H111L132 21V104Q132 110 126 110H6Q0 110 0 104Z"
          fill={paper}
          stroke={stroke}
          strokeWidth="1.8"
        />
        <path d="M111 1V21H131" fill={active ? sky : mint} stroke={stroke} strokeWidth="1.5" />
        <T x={12} y={21} mono bold color={stroke}>
          {name}
        </T>
        <Wire d="M10 31H121" color={line} width={1} />
        {rows.map((row, i) => (
          <g key={row} className={active && i === rows.length - 1 ? "scene-append" : undefined}>
            <Rect
              x={11}
              y={39 + i * 20}
              w={110}
              h={17}
              r={2}
              stroke="none"
              fill={row.startsWith("074") ? mint : active && i === rows.length - 1 ? sky : fog}
            />
            <T x={16} y={51 + i * 20} mono size={11}>
              {row}
            </T>
          </g>
        ))}
      </g>
    );
  }
  return (
    <>
      {file(
        37,
        "001.log",
        ["001   event", step === 2 ? "074   event" : "…", "100   event"],
        step === 0,
      )}
      {step === 0 ? (
        <g>
          <path
            d="M237 29Q237 23 243 23H348L369 44V127Q369 133 363 133H243Q237 133 237 127Z"
            fill="none"
            stroke={line}
            strokeDasharray="5 5"
          />
          <T x={303} y={76} align="middle" color={muted}>
            Next file
          </T>
          <T x={303} y={94} align="middle" size={11} color={muted}>
            opens at offset 101
          </T>
        </g>
      ) : (
        <MoveFrom x={step === 1 ? -12 : 0}>
          {file(
            237,
            "101.log",
            step === 1 ? ["101   event"] : ["101   event", "102   event"],
            true,
          )}
        </MoveFrom>
      )}
      {step === 1 && <Arrow x={179} y={80} toX={226} toY={80} draw />}
      {step === 2 && (
        <g>
          <Wire d="M47 157H23V90h21" color={green} draw />
          <Arrow x={37} y={90} toX={46} toY={90} color={green} />
          <T x={98} y={163} align="middle" color={green} bold>
            Read offset 74
          </T>
        </g>
      )}
      {step !== 2 && (
        <Tag x={56} y={145} w={99} tone={step === 0 ? blue : green}>
          {step === 0 ? "Append here" : "Sealed · 1–100"}
        </Tag>
      )}
      {step > 0 && (
        <Tag x={250} y={145} w={105}>
          Append from 101
        </Tag>
      )}
    </>
  );
}

function ReplicatedLog({ step }: SceneProps) {
  const rows = ["Leader", "Follower"];
  return (
    <>
      <T x={106} y={25} mono size={11} color={muted}>
        INDEX 11
      </T>
      <T x={214} y={25} mono size={11} color={muted}>
        INDEX 12
      </T>
      {rows.map((r, i) => (
        <g key={r}>
          <T x={19} y={56 + i * 44} bold>
            {r}
          </T>
          {["+ mug", "− mug"].map((op, j) => (
            <g key={op}>
              <Rect
                x={98 + j * 108}
                y={36 + i * 44}
                w={98}
                h={30}
                fill={i === 0 ? sky : step > 0 ? mint : fog}
                dashed={i === 1 && step === 0}
              />
              <T
                x={147 + j * 108}
                y={56 + i * 44}
                mono
                align="middle"
                color={i === 0 ? blue : green}
              >
                {i === 1 && step === 0 ? "·" : op}
              </T>
            </g>
          ))}
        </g>
      ))}
      {step > 0 &&
        [147, 255].map((x) => <Arrow key={x} x={x} y={67} toX={x} toY={78} color={green} draw />)}
      <Wire d="M20 125H374" />
      <path
        d="M21 138h8l6 18h25l5-14H32"
        fill={step === 2 ? mint : paper}
        stroke={ink}
        strokeWidth="2"
      />
      <Dot x={39} y={162} radius={2.4} fill={ink} />
      <Dot x={57} y={162} radius={2.4} fill={ink} />
      <T x={81} y={153} color={step === 2 ? green : muted} bold>
        {step === 2 ? "Replay in order    0 → 1 → 0 mugs" : "Cart awaits committed entries"}
      </T>
    </>
  );
}

function WriteAhead({ step }: SceneProps) {
  return (
    <>
      <T x={25} y={27} mono size={11} color={muted}>
        DURABLE STORAGE
      </T>
      <T x={266} y={27} mono size={11} color={muted}>
        MEMORY
      </T>
      <path
        d="M25 37h163v66H25l4-6-4-6 4-6-4-6 4-6-4-6 4-6-4-6Z"
        fill={sky}
        stroke={blue}
        strokeWidth="1.6"
      />
      <T x={41} y={61} bold color={blue}>
        Write-ahead journal
      </T>
      <T x={41} y={85} mono size={12}>
        01 counter + 1
      </T>
      <Rect x={265} y={44} w={99} h={53} fill={step ? mint : fog} stroke={step ? green : line} />
      {[279, 300, 321, 342].map((x) => (
        <Wire key={x} d={`M${x} 38v6m0 53v6`} />
      ))}
      <T x={314} y={66} align="middle" size={11}>
        Counter
      </T>
      <T x={314} y={87} align="middle" mono bold>
        {step ? "1" : "0"}
      </T>
      {step > 0 && (
        <Arrow x={198} y={70} toX={252} toY={70} color={step === 2 ? rust : green} draw />
      )}
      <Rect x={25} y={127} w={164} h={29} fill={paper} />
      <T x={37} y={146} size={12}>
        Checkpoint · counter 0
      </T>
      {step === 2 ? (
        <>
          <Wire d="M191 141H315V110" color={rust} dashed />
          <T x={213} y={162} size={11} color={rust}>
            Load baseline, replay journal
          </T>
        </>
      ) : (
        <T x={207} y={146} size={12} color={muted}>
          {step === 0 ? "Journal forced to disk" : "Data page can lag"}
        </T>
      )}
    </>
  );
}

function HighWater({ step }: SceneProps) {
  const edge = step === 2 ? 348 : 280;
  return (
    <>
      <T x={34} y={30} bold>
        Replicated event stream
      </T>
      {[37, 38, 39, 40, 41].map((n, i) => (
        <g key={n}>
          <Rect
            x={34 + i * 65}
            y={57}
            w={59}
            h={45}
            fill={n < 41 || step === 2 ? mint : peach}
            stroke={n < 41 || step === 2 ? green : rust}
          />
          <T x={64 + i * 65} y={85} align="middle" mono bold>
            {n}
          </T>
        </g>
      ))}
      <path d={`M34 113v5H${edge}v-5`} stroke={green} fill="none" strokeWidth="2" />
      <T x={38} y={141} size={12} color={green}>
        Visible to readers
      </T>
      <MoveFrom x={step === 2 ? -68 : 0}>
        <path d={`M${edge + 9} 48v74m-5-74h10l-5 6Z`} stroke={blue} fill={blue} strokeWidth="2" />
      </MoveFrom>
      <T x={367} y={32} align="end" color={blue} mono>
        mark {step === 2 ? 41 : 40}
      </T>
      {step === 1 && (
        <g>
          <Check x={302} y={148} />
          <T x={314} y={152} size={11} color={green}>
            41 copied
          </T>
        </g>
      )}
      {step === 2 && <Arrow x={288} y={151} toX={345} toY={151} color={green} draw />}
    </>
  );
}

function LowWater({ step }: SceneProps) {
  const xs = [328, 294, 265];
  return (
    <>
      {["Snapshot", "Reader A", "Reader B"].map((r, i) => (
        <g key={r}>
          <T x={20} y={39 + i * 27} size={12}>
            {r}
          </T>
          <Wire d={`M95 ${35 + i * 27}H342`} color={fog} width={7} />
          <Wire
            d={`M95 ${35 + i * 27}H${xs[i]}`}
            color={i === 2 && step > 0 ? rust : blue}
            width={7}
          />
          <T x={xs[i] + 9} y={39 + i * 27} mono size={11}>
            {[100, 92, 85][i]}
          </T>
        </g>
      ))}
      {step > 0 && <Wire d="M265 97v38" color={rust} dashed />}
      <Rect
        x={95}
        y={119}
        w={133}
        h={29}
        fill={step === 2 ? "none" : mint}
        stroke={step === 2 ? line : green}
        dashed={step === 2}
      />
      <T x={162} y={138} align="middle" color={step === 2 ? muted : green} size={12}>
        {step === 2 ? "Removed · ≤80" : "Sealed · through 80"}
      </T>
      <Rect x={234} y={119} w={92} h={29} fill={peach} stroke={rust} />
      <T x={280} y={138} align="middle" size={12}>
        81–90
      </T>
      <T x={95} y={168} color={muted} size={12}>
        {
          [
            "Compare the durable positions",
            "Safe prefix ends inside the next file",
            "Keep the whole file containing 86–90",
          ][step]
        }
      </T>
    </>
  );
}

function FollowerReads({ step }: SceneProps) {
  return (
    <>
      <Tag x={22} y={18} w={97}>
        Client token 82
      </Tag>
      <T x={375} y={34} align="end" size={12} color={muted}>
        Minimum revision for this read
      </T>
      <Wire d="M112 86H347" width={4} />
      {[80, 81, 82].map((n, i) => (
        <g key={n}>
          <Dot x={124 + 96 * i} y={86} radius={6} fill={paper} stroke={line} />
          <T x={124 + 96 * i} y={111} mono align="middle">
            {n}
          </T>
        </g>
      ))}
      <T x={24} y={89} bold>
        Replica
      </T>
      <path d={`M${step === 2 ? 316 : 124} 81l-8-16h16Z`} fill={step === 2 ? green : blue} />
      <Wire d="M316 45v18" color={blue} dashed />
      {step === 1 && (
        <>
          <Wire d="M137 68h157" dashed color={rust} />
          <T x={215} y={59} align="middle" color={rust} size={11}>
            2 entries behind
          </T>
        </>
      )}
      {step === 2 && <Arrow x={134} y={66} toX={299} toY={66} color={green} draw />}
      <T x={200} y={152} align="middle" bold color={step === 1 ? rust : green}>
        {
          [
            "Edit committed on the leader",
            "Freshness check holds the read",
            "Position 82 reached · release the read",
          ][step]
        }
      </T>
    </>
  );
}

function VersionedValue({ step }: SceneProps) {
  return (
    <>
      <T x={24} y={29} bold>
        Catalog history
      </T>
      <Wire d="M35 85H358" width={3} />
      <Dot x={111} y={85} radius={8} fill={blue} />
      <T x={111} y={67} align="middle" size={23} bold color={blue}>
        20
      </T>
      <T x={111} y={112} align="middle" mono size={12}>
        revision 4
      </T>
      {step > 0 && (
        <g className="scene-append">
          <Dot x={276} y={85} radius={8} fill={rust} />
          <T x={276} y={67} align="middle" size={23} bold color={rust}>
            22
          </T>
          <T x={276} y={112} align="middle" mono size={12}>
            later revision
          </T>
        </g>
      )}
      <Tag x={49} y={143} w={123} tone={step === 2 ? green : blue}>
        Checkout snapshot 4
      </Tag>
      <Arrow
        x={111}
        y={139}
        toX={111}
        toY={119}
        color={step === 2 ? green : blue}
        draw={step === 2}
      />
      {step === 2 && (
        <>
          <Check x={201} y={154} />
          <T x={214} y={158} bold color={green}>
            Read price 20
          </T>
        </>
      )}
    </>
  );
}

export const storageScenes = {
  "segmented-log": SegmentedLog,
  "replicated-log": ReplicatedLog,
  "write-ahead-log": WriteAhead,
  "high-water-mark": HighWater,
  "low-water-mark": LowWater,
  "follower-reads": FollowerReads,
  "versioned-value": VersionedValue,
};
