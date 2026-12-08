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
  fog,
  ink,
  type SceneProps,
} from "./drawing";

function Drill({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={25} bold>
        Regional recovery rehearsal
      </T>
      <path d="M37 98a56 56 0 0 1 112 0" fill={fog} stroke={muted} strokeWidth="2" />
      {[0, 1, 2, 3, 4].map((n) => {
        const a = Math.PI * (1 + n / 4);
        return (
          <Wire
            key={n}
            d={`M${93 + 46 * Math.cos(a)} ${98 + 46 * Math.sin(a)}l${7 * Math.cos(a)} ${7 * Math.sin(a)}`}
            color={muted}
          />
        );
      })}
      <Wire
        d={["M93 98 48 91", "M93 98 112 57", "M93 98 126 70"][step]}
        color={step === 2 ? green : rust}
        width={3}
      />
      <Dot x={93} y={98} radius={5} fill={ink} />
      <T x={93} y={124} align="middle" size={11}>
        Recovery time
      </T>
      {["Set scope and stop rule", "Exercise recovery access", "Assign repeat exercise"].map(
        (r, i) => (
          <g key={r}>
            <Rect
              x={180}
              y={43 + i * 34}
              w={18}
              h={18}
              r={3}
              fill={i <= step ? mint : paper}
              stroke={i <= step ? green : line}
            />
            {i <= step && <Check x={189} y={52 + i * 34} />}
            <T x={207} y={57 + i * 34} size={12} color={i <= step ? ink : muted}>
              {r}
            </T>
          </g>
        ),
      )}
      <T x={22} y={160} size={12} color={muted}>
        {
          [
            "Agree what success looks like before the drill",
            "Measure a small real recovery path",
            "Compare elapsed time with the target",
          ][step]
        }
      </T>
    </>
  );
}

function Crisis({ step }: SceneProps) {
  return (
    <>
      <Rect
        x={119}
        y={17}
        w={162}
        h={35}
        fill={step === 2 ? mint : sky}
        stroke={step === 2 ? green : blue}
      />
      <T x={200} y={39} align="middle" bold>
        {step === 2 ? "Incoming commander" : "Incident commander"}
      </T>
      <Wire
        d="M200 54v20M71 91V74h258v17m-129-17v17"
        color={step ? blue : line}
        dashed={!step}
        draw={step === 1}
      />
      {["Operations", "Investigation", "Comms"].map((v, i) => (
        <g key={v}>
          <Dot
            x={71 + i * 129}
            y={101}
            radius={9}
            fill={step ? sky : paper}
            stroke={step ? blue : line}
          />
          <T x={71 + i * 129} y={130} align="middle" size={12}>
            {v}
          </T>
        </g>
      ))}
      {step === 2 ? (
        <>
          <Check x={65} y={155} />
          <T x={78} y={160} size={12} color={green}>
            Handoff confirmed · risks and next decision
          </T>
        </>
      ) : (
        <T x={24} y={162} size={12} color={muted}>
          {step
            ? "Stabilize service, gather evidence, update users"
            : "Assign a lead and establish a trusted channel"}
        </T>
      )}
    </>
  );
}

function TrustRecovery({ step }: SceneProps) {
  const points = [
    [197, 85],
    [85, 51],
    [83, 122],
    [312, 53],
    [317, 122],
  ];
  return (
    <>
      <T x={22} y={23} bold>
        Service account trust relationships
      </T>
      {points.slice(1).map(([x, y], i) => (
        <g key={x}>
          <Wire
            d={`M197 85L${x} ${y}`}
            color={step === 0 ? rust : step === 1 && i < 2 ? line : green}
            dashed={step === 1 && i < 2}
          />
          <Dot
            x={x}
            y={y}
            radius={10}
            fill={step === 2 ? mint : paper}
            stroke={step === 2 ? green : line}
          />
          {step === 2 && <Check x={x} y={y} />}
        </g>
      ))}
      <Dot
        x={197}
        y={85}
        radius={25}
        fill={step === 2 ? mint : peach}
        stroke={step === 2 ? green : rust}
      />
      {step === 2 ? (
        <Check x={197} y={84} />
      ) : (
        <>
          <Dot x={190} y={85} radius={5} fill="none" stroke={rust} />
          <Wire d="M196 85h13v4m-6-4v3" color={rust} />
        </>
      )}
      {step === 1 && (
        <>
          <Cross x={135} y={66} />
          <Cross x={134} y={106} />
        </>
      )}
      <T x={84} y={40} align="middle" size={11}>
        Credential
      </T>
      <T x={79} y={146} align="middle" size={11}>
        Workload
      </T>
      <T x={313} y={40} align="middle" size={11}>
        Data store
      </T>
      <T x={315} y={146} align="middle" size={11}>
        Downstream
      </T>
      <T x={197} y={172} align="middle" size={11} color={step === 2 ? green : muted}>
        {
          [
            "Map the scope and retain evidence",
            "Isolate affected paths and rotate credentials",
            "Verify behavior and access across the rebuilt service",
          ][step]
        }
      </T>
    </>
  );
}

function BrowserIsolation({ step }: SceneProps) {
  return (
    <>
      <Rect x={24} y={18} w={352} h={124} fill={paper} stroke={muted} r={6} />
      <path d="M25 26q0-7 7-7h336q7 0 7 7v15H25Z" fill={fog} />
      {[37, 46, 55].map((x) => (
        <Dot key={x} x={x} y={30} radius={2.4} fill={muted} />
      ))}
      <T x={74} y={34} size={10}>
        Browser processes
      </T>
      {step > 0 && <Rect x={38} y={50} w={140} h={78} fill={mint} stroke={green} dashed />}
      <T x={105} y={77} align="middle" bold>
        Renderer
      </T>
      <T x={105} y={99} align="middle" size={11}>
        Page content
      </T>
      <Arrow x={183} y={88} toX={253} toY={88} color={step ? green : rust} draw={step === 1} />
      {step > 0 && (
        <>
          <Wire d="M217 58v17m0 27v17" color={green} width={3} />
          <T x={217} y={55} size={10} align="middle" color={green}>
            IPC
          </T>
        </>
      )}
      <Rect x={261} y={64} w={97} h={48} fill={sky} stroke={blue} />
      <T x={309} y={85} align="middle" bold>
        Broker
      </T>
      <T x={309} y={102} align="middle" size={10}>
        Privileged
      </T>
      {step === 2 ? (
        <>
          <Check x={37} y={159} />
          <T x={50} y={163} size={12} color={green}>
            Canary passes · roll out the update
          </T>
        </>
      ) : (
        <T x={25} y={163} size={12} color={muted}>
          {step
            ? "Constrain the renderer to a narrow interface"
            : "Identify where untrusted page content runs"}
        </T>
      )}
    </>
  );
}

function Roles({ step }: SceneProps) {
  const roles = ["Service team", "Security", "Reliability"];
  return (
    <>
      <T x={22} y={24} bold>
        Review assignments
      </T>
      <T x={172} y={48} align="middle" size={11}>
        Operate
      </T>
      <T x={251} y={48} align="middle" size={11}>
        Review
      </T>
      <T x={332} y={48} align="middle" size={11}>
        Follow up
      </T>
      {roles.map((r, i) => (
        <g key={r}>
          <T x={22} y={71 + i * 29} size={12}>
            {r}
          </T>
          <Wire d={`M20 ${78 + i * 29}h350`} width={1} />
          {[0, 1, 2].map((j) => {
            const owns = j === 0 ? i === 0 : j === 1 ? step > 0 && i > 0 : step === 2 && i === 0;
            return owns ? (
              <g key={j}>
                <Dot
                  x={172 + j * 80}
                  y={67 + i * 29}
                  radius={8}
                  fill={j === 1 ? sky : mint}
                  stroke={j === 1 ? blue : green}
                />
                <Check x={172 + j * 80} y={67 + i * 29} color={j === 1 ? blue : green} />
              </g>
            ) : (
              <Wire key={j} d={`M${169 + j * 80} ${67 + i * 29}h6`} />
            );
          })}
        </g>
      ))}
      <T x={22} y={161} color={muted} size={11}>
        {
          [
            "Name the team accountable for the running service",
            "Specialists help review risky interfaces",
            "Assign each finding to someone who can act",
          ][step]
        }
      </T>
    </>
  );
}

function Culture({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={26} bold>
        Configuration review
      </T>
      <Dot x={55} y={92} radius={9} fill={peach} stroke={rust} />
      <T x={55} y={122} align="middle" size={11}>
        Change
      </T>
      <Wire d="M65 92h41q17 0 28-14l17-22q7-8 18-8h164" color={green} />
      <Wire d="M107 92q15 0 27 13l16 18q7 8 19 8h164" color={step ? blue : rust} dashed={!step} />
      <T x={178} y={40} size={11} color={green}>
        Routine scope
      </T>
      <T x={177} y={152} size={11} color={step ? blue : rust}>
        Broad scope
      </T>
      {step === 0 ? (
        <>
          <Cross x={264} y={131} />
          <T x={282} y={118} size={11} color={rust}>
            Near miss
          </T>
        </>
      ) : (
        <>
          <Rect x={179} y={115} w={105} h={27} fill={sky} stroke={blue} />
          <T x={231} y={133} align="middle" size={11}>
            Preview + peer
          </T>
        </>
      )}
      {step === 2 ? (
        <>
          <path d="M341 131q26 0 26-25 0-21-26-21H214" fill="none" stroke={green} strokeWidth="2" />
          <Arrow x={228} y={85} toX={204} toY={85} color={green} draw />
          <T x={250} y={77} size={11} color={green}>
            Measure friction
          </T>
        </>
      ) : (
        <Dot x={337} y={48} radius={5} fill={green} />
      )}
    </>
  );
}

function RiskMatrix({ step }: SceneProps) {
  const left = 58,
    top = 31,
    cell = 23;
  return (
    <>
      <T x={20} y={20} size={11}>
        Impact ↑
      </T>
      {Array.from({ length: 25 }, (_, i) => {
        const col = i % 5,
          row = Math.floor(i / 5),
          risk = (col + 1) * (5 - row);
        return (
          <Rect
            key={i}
            x={left + col * cell}
            y={top + row * cell}
            w={22}
            h={22}
            r={1}
            stroke={paper}
            fill={risk <= 4 ? fog : risk <= 9 ? mint : risk <= 15 ? "#efd9b2" : "#e6b497"}
          />
        );
      })}
      {[1, 2, 3, 4, 5].map((n) => (
        <g key={n}>
          <T x={46} y={top + (5 - n) * cell + 15} mono size={10} align="middle">
            {n}
          </T>
          <T x={left + (n - 1) * cell + 11} y={160} mono size={10} align="middle">
            {n}
          </T>
        </g>
      ))}
      <T x={194} y={169} size={11} color={muted}>
        Likelihood →
      </T>
      {step > 0 && (
        <>
          <Dot x={138} y={111} radius={7} fill={blue} />
          <Dot x={92} y={42} radius={7} fill={rust} />
          <Dot x={209} y={55} radius={4} fill={blue} />
          <T x={221} y={59} size={12}>
            Local · 4 × 2 = 8
          </T>
          <Dot x={209} y={84} radius={4} fill={rust} />
          <T x={221} y={88} size={12}>
            Regional · 2 × 5 = 10
          </T>
        </>
      )}
      {step === 0 && (
        <>
          <T x={198} y={68} bold>
            Calibrate the axes
          </T>
          <T x={198} y={91} size={12} color={muted}>
            1 is low · 5 is high
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <circle cx={92} cy={42} r={11} fill="none" stroke={rust} strokeWidth="2" />
          <Tag x={199} y={113} w={175} tone={rust}>
            Rehearse regional recovery
          </Tag>
        </>
      )}
    </>
  );
}

function LearningLoop({ step }: SceneProps) {
  return (
    <>
      <path d="M104 79Q117 22 183 42" fill="none" stroke={step ? blue : line} strokeWidth="2" />
      <Arrow x={171} y={38} toX={184} toY={42} color={step ? blue : line} />
      <path d="M247 48Q310 55 311 103" fill="none" stroke={step ? blue : line} strokeWidth="2" />
      <Arrow x={310} y={91} toX={311} toY={103} color={step ? blue : line} />
      <path
        d="M265 131Q184 180 113 112"
        fill="none"
        stroke={step === 2 ? green : line}
        strokeDasharray={step === 2 ? undefined : "5 4"}
        strokeWidth="2"
      />
      <Arrow
        x={125}
        y={124}
        toX={113}
        toY={112}
        color={step === 2 ? green : line}
        draw={step === 2}
      />
      <Tag x={40} y={82} w={117} tone={step === 2 ? green : blue}>
        {step === 2 ? "Revised design" : "Design outcome"}
      </Tag>
      <Tag x={182} y={29} w={91} tone={step ? blue : muted}>
        Rehearsal
      </Tag>
      <Tag x={252} y={108} w={114} tone={step ? green : muted}>
        Observations
      </Tag>
      <T x={199} y={86} align="middle" size={12} bold>
        {["Agree", "Test", "Repeat"][step]}
      </T>
      <T x={203} y={172} align="middle" size={11} color={muted}>
        {
          [
            "Product, operations, and security share a target",
            "Inspect assumptions against the failure drill",
            "Change the design and run the check again",
          ][step]
        }
      </T>
    </>
  );
}
export const responseScenes = {
  "disaster-planning": Drill,
  "crisis-management": Crisis,
  "recovery-and-aftermath": TrustRecovery,
  "the-chrome-security-team": BrowserIsolation,
  "roles-and-responsibilities": Roles,
  "a-culture-of-security-and-reliability": Culture,
  "disaster-risk-assessment-matrix": RiskMatrix,
  "bringing-security-and-reliability-together": LearningLoop,
};
