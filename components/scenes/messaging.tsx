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

function Socket({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={29} bold>
        One ordered byte stream
      </T>
      <Wire d="M25 61H373M25 107H373" width={3} />
      {step === 2 && (
        <path
          d="M190 53l-9 13 12 12-12 13 9 23h20l-9-23 12-13-12-12 9-13Z"
          fill={paper}
          stroke={rust}
        />
      )}
      {step === 0 ? (
        <>
          <Dot x={33} y={83} radius={7} fill={green} />
          <Arrow x={51} y={83} toX={354} toY={83} dashed color={line} />
        </>
      ) : step === 1 ? (
        <>
          {["3", "A", "B", "C", "2", "D", "E"].map((v, i) => (
            <g key={i}>
              <Rect
                x={36 + i * 47}
                y={68}
                w={43}
                h={32}
                fill={i === 0 || i === 4 ? blue : sky}
                stroke={blue}
              />
              <T
                x={57 + i * 47}
                y={89}
                align="middle"
                mono
                color={i === 0 || i === 4 ? paper : blue}
              >
                {v}
              </T>
            </g>
          ))}
          <Wire d="M36 116v5h183v-5m5 0v5h134v-5" color={green} />
        </>
      ) : (
        <>
          <T x={91} y={88} align="middle" mono size={12}>
            old stream
          </T>
          <Arrow x={221} y={82} toX={349} toY={82} color={green} draw />
        </>
      )}
      <T x={24} y={153} size={12} color={step === 2 ? green : muted}>
        {
          [
            "Peers agree on a length prefix before sending data",
            "Each length tells the receiver where its payload ends",
            "New connection · check sequence before resuming",
          ][step]
        }
      </T>
    </>
  );
}

function Batch({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={25} bold>
        Outgoing buffer
      </T>
      <path d="M28 43v73h136V43" fill={fog} stroke={muted} strokeWidth="2" />
      {[0, 1, 2, 3].map((i) => {
        const x = step === 0 ? 37 + i * 31 : step === 1 ? 213 + i * 31 : 228 + (i % 2) * 75;
        const y = step === 2 ? 43 + Math.floor(i / 2) * 42 : 70;
        return (
          <g key={i} className={step === 1 ? "scene-append" : undefined}>
            <Rect
              x={x}
              y={y}
              w={25}
              h={26}
              fill={step === 2 ? mint : sky}
              stroke={step === 2 ? green : blue}
            />
            <T x={x + 12.5} y={y + 18} align="middle" mono>
              {String.fromCharCode(65 + i)}
            </T>
            {step === 2 && <Check x={x + 38} y={y + 12} />}
          </g>
        );
      })}
      {step === 1 && (
        <>
          <Rect x={204} y={56} w={137} h={53} fill="none" stroke={blue} />
          <Arrow x={167} y={84} toX={198} toY={84} draw />
          <T x={273} y={135} align="middle" color={blue}>
            One frame
          </T>
        </>
      )}
      {step === 2 && (
        <T x={282} y={142} align="middle" color={green}>
          Four results
        </T>
      )}
      <T x={29} y={155} size={11} mono color={muted}>
        {["4 queued", "Timer fired", "0 queued"][step]}
      </T>
    </>
  );
}

function Pipeline({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={26} bold>
        In flight on one connection
      </T>
      <T x={375} y={26} align="end" size={11} color={muted}>
        Time →
      </T>
      {["A", "B", "C"].map((name, i) => {
        const x = 68 + i * 48,
          y = 52 + i * 36,
          w = step === 0 ? 77 : step === 1 ? 153 - i * 31 : 150;
        const active = step > 0 || i === 0;
        return (
          <g key={name}>
            <T x={24} y={y + 16} mono>
              {name}
            </T>
            <Wire d={`M50 ${y + 11}H367`} dashed />
            {active && (
              <>
                <Rect
                  x={x}
                  y={y}
                  w={w}
                  h={20}
                  r={10}
                  fill={step === 2 ? mint : sky}
                  stroke={step === 2 ? green : blue}
                />
                <Dot x={x + 8} y={y + 10} radius={3} fill={step === 2 ? green : blue} />
                {step === 2 ? (
                  <Check x={x + w - 10} y={y + 10} />
                ) : (
                  <T x={x + w / 2} y={y + 14} align="middle" size={10}>
                    in flight
                  </T>
                )}
              </>
            )}
          </g>
        );
      })}
      <T x={25} y={166} size={12} color={step === 2 ? green : muted}>
        {
          [
            "A leaves first",
            "B and C depart while A is outstanding",
            "Each reply completes its matching request",
          ][step]
        }
      </T>
    </>
  );
}

function WaitingList({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={27} bold>
        Pending operations
      </T>
      <Rect x={23} y={42} w={205} h={83} stroke={ink} />
      <path d="M24 43h203v26H24Z" fill={fog} />
      <Wire d="M23 69h205m-140-26v82" />
      <T x={34} y={60} mono size={10}>
        ID
      </T>
      <T x={101} y={60} mono size={10}>
        WAITER
      </T>
      {step === 2 ? (
        <T x={124} y={104} align="middle" color={muted}>
          Empty
        </T>
      ) : (
        <>
          <T x={35} y={104} mono bold color={blue}>
            27
          </T>
          <T x={100} y={104} size={12}>
            deadline + rule
          </T>
        </>
      )}
      {step === 1 ? (
        <>
          <Arrow x={348} y={85} toX={238} toY={85} color={blue} draw />
          <T x={298} y={69} align="middle" size={12}>
            Ack for 27
          </T>
        </>
      ) : step === 2 ? (
        <>
          <Arrow x={237} y={85} toX={305} toY={85} color={green} draw />
          <Check x={321} y={85} />
          <T x={303} y={117} align="middle" size={12}>
            Result sent
          </T>
        </>
      ) : (
        <>
          <Wire d="M231 85h80" dashed />
          <Dot x={325} y={85} radius={10} fill={paper} stroke={line} />
        </>
      )}
      <T x={23} y={156} color={muted} size={12}>
        {
          [
            "Register the continuation before collecting replies",
            "Count distinct replicas for this operation",
            "Late acknowledgments find no pending entry",
          ][step]
        }
      </T>
    </>
  );
}

function UpdateQueue({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={27} bold>
        Reservation queue
      </T>
      <Wire d="M24 51h169M24 99h169" />
      {(step === 0 ? ["B", "A"] : step === 1 ? ["B"] : []).map((v, i, a) => (
        <g key={v}>
          <Rect x={145 - (a.length - 1 - i) * 52} y={60} w={38} h={30} fill={sky} stroke={blue} />
          <T x={164 - (a.length - 1 - i) * 52} y={80} align="middle" mono>
            {v}
          </T>
        </g>
      ))}
      <Arrow x={197} y={76} toX={243} toY={76} color={step ? green : line} draw={step > 0} />
      <path
        d="M249 58h120v57H249Zm-4 0 10-19h107l12 19Z"
        fill={step ? fog : mint}
        stroke={step ? muted : green}
        strokeWidth="1.5"
      />
      <T x={309} y={88} align="middle" size={23} bold>
        {step ? 0 : 1}
      </T>
      <T x={309} y={106} align="middle" size={11}>
        units in stock
      </T>
      {step === 0 ? (
        <T x={24} y={146} size={12}>
          A is first in line
        </T>
      ) : (
        <Tag x={24} y={139} w={120} tone={green}>
          A · reserved
        </Tag>
      )}
      {step === 2 && (
        <Tag x={156} y={139} w={145} tone={rust}>
          B · out of stock
        </Tag>
      )}
    </>
  );
}

function Idempotent({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={25} bold>
        Credit request
      </T>
      <path d="M24 56h83q-5 9 0 17v21H24V74q6-9 0-18Z" fill={sky} stroke={blue} strokeWidth="1.5" />
      <T x={66} y={80} mono bold align="middle">
        #813
      </T>
      <Arrow x={114} y={65} toX={184} toY={65} color={blue} draw={step === 1} />
      {step === 1 && (
        <T x={150} y={51} align="middle" color={blue} size={11}>
          retry
        </T>
      )}
      <path
        d="M193 39h161v95l-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-8 5-8-5-9 5Z"
        fill={paper}
        stroke={green}
        strokeWidth="1.5"
      />
      <T x={207} y={61} bold color={green}>
        Saved receipt
      </T>
      <Wire d="M207 72h130" dashed />
      <T x={207} y={91} mono size={11}>
        813 credit posted
      </T>
      <T x={207} y={113} size={12}>
        Ledger entries · 1
      </T>
      {step === 1 && (
        <>
          <Wire d="M184 105H144" color={rust} dashed />
          <Cross x={134} y={105} />
        </>
      )}
      {step === 2 && <Arrow x={184} y={105} toX={75} toY={105} color={green} draw />}
      <T x={24} y={157} size={12} color={step === 2 ? green : muted}>
        {
          [
            "Record the operation and outcome together",
            "Reply lost · retry carries the original ID",
            "Return the saved outcome · balance credited once",
          ][step]
        }
      </T>
    </>
  );
}

function Watch({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={26} bold>
        Routing table watch
      </T>
      <path d="M24 47h116v82H24Z" fill={sky} stroke={blue} strokeWidth="1.5" />
      <T x={37} y={68} bold>
        Snapshot
      </T>
      <Wire d="M37 80h87" />
      <T x={37} y={106} mono>
        rev {step === 2 ? 32 : 31}
      </T>
      <Wire d="M146 86h219" width={2} />
      {[31, 32, 33].map((n, i) => (
        <g key={n}>
          <Dot
            x={167 + i * 85}
            y={86}
            radius={n === 32 && step ? 8 : 4}
            fill={n === 33 || (n === 32 && !step) ? paper : n === 32 ? green : blue}
            stroke={n === 33 || (n === 32 && !step) ? line : n === 32 ? green : blue}
          />
          <T x={167 + i * 85} y={114} align="middle" mono size={12}>
            {n}
          </T>
        </g>
      ))}
      {step === 1 && (
        <>
          <T x={253} y={51} size={12} align="middle" color={green}>
            Notify
          </T>
          <Arrow x={253} y={56} toX={253} toY={72} color={green} draw />
        </>
      )}
      {step === 2 && <Arrow x={249} y={62} toX={146} toY={62} color={green} draw />}
      <T x={24} y={157} size={12} color={muted}>
        {
          [
            "Subscribe to changes after revision 31",
            "A route changes at revision 32",
            "Resume after 32, or refresh an expired history",
          ][step]
        }
      </T>
    </>
  );
}

function TwoPhase({ step }: SceneProps) {
  return (
    <>
      <T x={201} y={26} bold align="middle">
        Transfer coordinator
      </T>
      <Rect x={144} y={35} w={114} h={28} fill={step ? mint : fog} stroke={step ? green : line} />
      <T x={201} y={54} align="middle" mono size={11}>
        {step ? "COMMIT" : "COLLECT VOTES"}
      </T>
      {["Debit", "Credit"].map((v, i) => {
        const x = 47 + i * 225;
        return (
          <g key={v}>
            {step === 2 ? (
              <Arrow x={172 + i * 56} y={70} toX={x + 43} toY={106} color={green} draw />
            ) : (
              <Arrow
                x={x + 43}
                y={105}
                toX={173 + i * 54}
                toY={69}
                color={step ? green : blue}
                draw={step === 0}
              />
            )}
            <T x={x + 42} y={88} align="middle" size={11} color={step === 2 ? green : blue}>
              {step === 2 ? "apply" : "yes"}
            </T>
            <Rect
              x={x}
              y={110}
              w={85}
              h={33}
              fill={step === 2 ? mint : peach}
              stroke={step === 2 ? green : rust}
            />
            <T x={x + 42} y={131} align="middle" bold>
              {v}
            </T>
            <T x={x + 42} y={162} align="middle" size={11}>
              {step === 2 ? "Applied" : "Funds held"}
            </T>
          </g>
        );
      })}
    </>
  );
}
export const messagingScenes = {
  "single-socket-channel": Socket,
  "request-batch": Batch,
  "request-pipeline": Pipeline,
  "request-waiting-list": WaitingList,
  "singular-update-queue": UpdateQueue,
  "idempotent-receiver": Idempotent,
  "state-watch": Watch,
  "two-phase-commit": TwoPhase,
};
