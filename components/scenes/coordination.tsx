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
  muted,
  line,
  paper,
  fog,
  ink,
  type SceneProps,
} from "./drawing";

function SeatBooking({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={27} bold>
        Reservation desk
      </T>
      {[10, 11, 12].map((seat, i) => (
        <g key={seat} transform={`translate(${24 + i * 39} 48)`}>
          <path
            d="M4 20V6q0-4 4-4h15q4 0 4 4v14m-26-4v10h28V16m-24 10v6m20-6v6"
            fill={seat === 12 ? sky : fog}
            stroke={seat === 12 ? blue : line}
            strokeWidth="2"
          />
          <T x={16} y={16} size={10} mono align="middle">
            {seat}
          </T>
        </g>
      ))}
      <T x={81} y={108} align="middle" color={blue} size={12}>
        Seat 12 logged
      </T>
      <Arrow x={145} y={66} toX={191} toY={66} draw={step === 0} />
      <Dot x={208} y={66} radius={13} fill={blue} />
      <T x={208} y={71} size={12} color={paper} align="middle" bold>
        L
      </T>
      <T x={208} y={99} align="middle" size={11}>
        Leader
      </T>
      {[40, 114].map((y, i) => (
        <g key={y}>
          <Arrow
            x={225}
            y={67 + i * 5}
            toX={292}
            toY={y}
            dashed={i === 1 || !step}
            color={step && i === 0 ? green : line}
            draw={step === 1 && i === 0}
          />
          <Dot
            x={308}
            y={y}
            radius={11}
            fill={step && i === 0 ? mint : paper}
            stroke={step && i === 0 ? green : line}
          />
          {step && i === 0 ? <Check x={308} y={y} /> : null}
          <T x={328} y={y + 4} size={11}>
            Copy {i ? "B" : "A"}
          </T>
        </g>
      ))}
      {step === 2 ? (
        <Tag x={114} y={145} w={169} tone={green}>
          2 of 3 stored · seat confirmed
        </Tag>
      ) : (
        <T x={21} y={159} color={muted} size={12}>
          {step === 0
            ? "One seat, one leader’s log"
            : "Follower A has durably stored the reservation"}
        </T>
      )}
    </>
  );
}

function Heartbeat({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={26} mono size={11} color={muted}>
        WORKER C · SUPERVISOR CLOCK
      </T>
      <Wire d="M23 87H374" color={line} width={1} />
      <Wire
        d="M24 85h21l5-8 6 9 6-32 7 45 7-14h30l5-8 6 9 6-32 7 45 7-14h30l5-8 6 9 6-32 7 45 7-14h12"
        color={blue}
        draw={step === 0}
      />
      <Wire d={step === 0 ? "M212 85h39" : "M212 85h150"} color={step === 0 ? line : rust} dashed />
      <Wire d="M273 46v67" color={step > 0 ? rust : line} dashed />
      <T x={273} y={37} align="middle" color={step > 0 ? rust : muted} size={12}>
        Deadline
      </T>
      <T x={22} y={124} size={11} color={muted}>
        Heartbeat arrivals
      </T>
      {step === 0 ? (
        <Tag x={22} y={142} w={94} tone={green}>
          C owns work
        </Tag>
      ) : step === 1 ? (
        <>
          <Dot x={313} y={85} fill={rust} />
          <Tag x={213} y={141} w={163} tone={rust}>
            Silent · cause unknown
          </Tag>
        </>
      ) : (
        <>
          <Arrow x={100} y={152} toX={178} toY={152} draw />
          <T x={21} y={156}>
            Owner C
          </T>
          <Tag x={188} y={141} w={168} tone={green}>
            Fenced successor owns work
          </Tag>
        </>
      )}
    </>
  );
}

function Quorum({ step }: SceneProps) {
  const points = [
    [96, 60],
    [61, 111],
    [143, 112],
    [279, 65],
    [315, 117],
  ];
  return (
    <>
      <T x={22} y={25} bold>
        Five voting members
      </T>
      <T x={375} y={25} align="end" mono color={blue}>
        {step === 0 ? "0 / 3" : "3 / 3"} votes
      </T>
      {step > 0 && (
        <path
          d="M33 106Q36 72 76 44Q104 28 129 58L166 100Q181 140 130 144H68Q27 144 33 106Z"
          fill={mint}
          stroke={green}
          strokeWidth="1.4"
        />
      )}
      {step === 2 ? (
        <path
          d="M213 43l-10 21 12 12-12 18 12 14-13 30"
          fill="none"
          stroke={rust}
          strokeWidth="3"
        />
      ) : (
        <Wire d="M110 65l150 1m-113 44 152 7" dashed />
      )}
      {points.map(([x, y], i) => (
        <g key={x}>
          <Dot
            x={x}
            y={y}
            radius={15}
            fill={step > 0 && i < 3 ? green : paper}
            stroke={step > 0 && i < 3 ? green : line}
          />
          <T x={x} y={y + 4.5} align="middle" bold color={step > 0 && i < 3 ? paper : muted}>
            {String.fromCharCode(65 + i)}
          </T>
        </g>
      ))}
      <T x={98} y={166} align="middle" color={step ? green : muted} size={12}>
        {["Awaiting replies", "Majority reached", "Can form a quorum"][step]}
      </T>
      {step === 2 && (
        <T x={296} y={166} align="middle" color={rust} size={12}>
          Two votes fall short
        </T>
      )}
    </>
  );
}

function Generation({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={28} bold>
        Leader epochs
      </T>
      <T x={371} y={28} align="end" color={muted} size={11}>
        Time →
      </T>
      <Rect
        x={25}
        y={46}
        w={150}
        h={35}
        r={0}
        fill={step ? fog : sky}
        stroke={step ? line : blue}
      />
      <T x={100} y={68} align="middle" bold>
        A · term 6
      </T>
      <Rect
        x={176}
        y={46}
        w={197}
        h={35}
        r={0}
        fill={step ? mint : "none"}
        dashed={!step}
        stroke={step ? green : line}
      />
      <T x={274} y={68} align="middle" bold color={step ? green : muted}>
        {step ? "B · term 7" : "Next election"}
      </T>
      <T x={25} y={140} size={12}>
        Replica
      </T>
      <Wire d="M82 136h283" width={2} />
      <Arrow x={106} y={85} toX={128} toY={130} color={step === 2 ? line : blue} />
      <Dot x={131} y={136} radius={5} />
      {step > 0 && (
        <>
          <Arrow x={242} y={85} toX={264} toY={130} color={green} draw={step === 1} />
          <Dot x={267} y={136} fill={green} />
          <T x={267} y={161} mono size={11} align="middle" color={green}>
            stores 7
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <path
            d="M156 86Q202 107 315 109"
            stroke={rust}
            strokeWidth="2"
            fill="none"
            strokeDasharray="4 3"
          />
          <Cross x={324} y={109} />
          <T x={334} y={113} size={11} color={rust}>
            stale 6
          </T>
        </>
      )}
    </>
  );
}

function Paxos({ step }: SceneProps) {
  return (
    <>
      <T x={24} y={29} bold>
        Ballot 12
      </T>
      <T x={372} y={29} align="end" size={12} color={muted}>
        Five acceptors
      </T>
      {[0, 1, 2, 3, 4].map((i) => (
        <g key={i} transform={`translate(${30 + i * 70} 49)`}>
          <path
            d="M0 14 8 0h35l8 14v44H0Z"
            fill={i < 3 ? (step === 2 ? sky : mint) : fog}
            stroke={i < 3 ? (step === 2 ? blue : green) : line}
            strokeWidth="1.4"
          />
          <Wire d="M10 14h31" color={i < 3 ? ink : line} />
          {step === 1 && i === 1 ? (
            <Dot x={25} y={32} radius={8} />
          ) : step === 2 && i < 3 ? (
            <Dot x={25} y={32} radius={8} />
          ) : i < 3 ? (
            <Check x={25} y={33} />
          ) : (
            <Wire d="M19 33h12" />
          )}
          <T x={25} y={76} mono align="middle" size={11}>
            {String.fromCharCode(65 + i)}
          </T>
        </g>
      ))}
      {step === 0 ? (
        <T x={200} y={158} align="middle" color={green} bold>
          Three promise to reject earlier ballots
        </T>
      ) : step === 1 ? (
        <>
          <Arrow x={124} y={132} toX={124} toY={149} draw />
          <T x={140} y={159} size={12} color={blue}>
            Prior accepted value · blue
          </T>
        </>
      ) : (
        <Tag x={121} y={145} w={158}>
          3 accept blue · chosen
        </Tag>
      )}
    </>
  );
}

function Core({ step }: SceneProps) {
  return (
    <>
      <path d="M42 90l38-49 40 49z" fill={sky} stroke={blue} strokeWidth="2" />
      {[
        [42, 90],
        [80, 41],
        [120, 90],
      ].map(([x, y]) => (
        <Dot key={x} x={x} y={y} radius={9} fill={step ? blue : paper} stroke={blue} />
      ))}
      <T x={80} y={120} align="middle" bold>
        Consensus core
      </T>
      <T x={80} y={140} align="middle" mono size={11}>
        {step ? "revision 19" : "move proposed"}
      </T>
      <Arrow x={140} y={79} toX={205} toY={79} color={step ? blue : line} draw={step === 1} />
      <T x={267} y={30} align="middle" bold>
        Shard 7 owner
      </T>
      {["A", "B"].map((name, i) => {
        const owns = step === 2 ? i === 1 : i === 0;
        return (
          <g key={name}>
            <Rect
              x={211 + i * 80}
              y={55}
              w={65}
              h={58}
              fill={owns ? mint : fog}
              stroke={owns ? green : line}
            />
            <T x={244 + i * 80} y={79} align="middle" bold>
              Worker
            </T>
            <T x={244 + i * 80} y={100} align="middle" mono>
              {name}
            </T>
            {owns && <Check x={244 + i * 80} y={126} />}
          </g>
        );
      })}
      {step === 2 && (
        <>
          <Cross x={219} y={153} />
          <T x={230} y={157} size={11} color={rust}>
            Fence obsolete ownership
          </T>
        </>
      )}
    </>
  );
}

function Lease({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={29} bold>
        Job lease
      </T>
      <T x={376} y={29} align="end" size={12} color={muted}>
        Time →
      </T>
      <T x={22} y={68}>
        A
      </T>
      <Rect x={51} y={47} w={140} h={30} fill={step ? fog : sky} stroke={step ? line : blue} />
      <T x={121} y={67} align="middle" mono>
        token 14
      </T>
      <T x={22} y={107}>
        B
      </T>
      <Wire d="M51 102h317" dashed />
      <Rect
        x={198}
        y={86}
        w={168}
        h={30}
        stroke={step ? green : line}
        fill={step ? mint : paper}
        dashed={!step}
      />
      <T x={282} y={106} align="middle" mono color={step ? green : muted}>
        {step ? "token 15" : "unassigned"}
      </T>
      <Wire d="M194 37v86" dashed color={rust} />
      <T x={194} y={140} align="middle" size={11} color={rust}>
        Lease expires
      </T>
      {step === 2 && (
        <>
          <Arrow x={87} y={81} toX={110} toY={149} color={rust} dashed />
          <Cross x={114} y={157} />
          <T x={127} y={162} size={12} bold color={rust}>
            Storage refuses delayed token 14
          </T>
        </>
      )}
    </>
  );
}

function Seniority({ step }: SceneProps) {
  const members = step === 0 ? ["Cedar", "Elm", "Ash"] : ["Elm", "Ash"];
  return (
    <>
      <T x={25} y={25} bold>
        Membership view
      </T>
      <T x={372} y={25} color={muted} align="end" size={11}>
        Earlier join → later join
      </T>
      <Arrow x={46} y={93} toX={354} toY={93} color={line} />
      {members.map((m, i) => (
        <g key={m}>
          <Dot
            x={78 + i * 107}
            y={93}
            radius={i === 0 ? 15 : 9}
            fill={i === 0 ? (step === 2 ? green : blue) : paper}
            stroke={i === 0 ? (step === 2 ? green : blue) : line}
          />
          <T x={78 + i * 107} y={66} align="middle" bold>
            {m}
          </T>
          <T x={78 + i * 107} y={125} align="middle" size={11} color={muted}>
            #{i + 1} in view
          </T>
        </g>
      ))}
      {step === 1 && (
        <g>
          <Cross x={283} y={145} />
          <T x={296} y={149} size={11} color={rust}>
            Cedar left
          </T>
        </g>
      )}
      {step !== 1 && (
        <Tag x={23} y={145} w={112} tone={step === 2 ? green : blue}>
          {members[0]} coordinates
        </Tag>
      )}
    </>
  );
}

function Gossip({ step }: SceneProps) {
  const nodes = [
    [40, 86],
    [153, 49],
    [153, 128],
    [252, 30],
    [278, 84],
    [248, 151],
    [355, 125],
  ];
  const links = [
    [0, 1],
    [0, 2],
    [1, 3],
    [1, 4],
    [2, 5],
    [4, 6],
    [5, 6],
  ];
  return (
    <>
      <T x={21} y={23} bold>
        Spread of one address update
      </T>
      {links.map(([a, b], i) => {
        const known = step === 2 || (step === 1 && i < 2);
        return (
          <Wire
            key={i}
            d={`M${nodes[a].join(" ")}L${nodes[b].join(" ")}`}
            color={known ? green : line}
            dashed={!known}
            draw={known && (step === 1 || i >= 2)}
          />
        );
      })}
      {nodes.map(([x, y], i) => {
        const seen = step === 2 || i === 0 || (step === 1 && i <= 2);
        return (
          <g key={i}>
            <Dot
              x={x}
              y={y}
              radius={i === 0 ? 13 : 10}
              fill={seen ? mint : paper}
              stroke={seen ? green : line}
            />
            {seen && <Check x={x} y={y} />}
          </g>
        );
      })}
      <T x={21} y={162} color={green} mono size={12}>
        {[1, 3, 7][step]} of 7 informed
      </T>
    </>
  );
}
export const coordinationScenes = {
  "leader-and-followers": SeatBooking,
  heartbeat: Heartbeat,
  "majority-quorum": Quorum,
  "generation-clock": Generation,
  paxos: Paxos,
  "consistent-core": Core,
  lease: Lease,
  "emergent-leader": Seniority,
  "gossip-dissemination": Gossip,
};
