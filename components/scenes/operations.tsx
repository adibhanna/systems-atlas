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
  type SceneProps,
} from "./drawing";

function Zones({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={25} bold>
        Checkout traffic
      </T>
      <Wire d="M201 37v12M80 62V49h240v13" color={line} />
      {["Zone A", "Zone B", "Zone C"].map((n, i) => {
        const off = step > 0 && i === 0;
        const x = 25 + i * 120;
        return (
          <g key={n}>
            <Rect
              x={x}
              y={62}
              w={110}
              h={69}
              fill={off ? peach : paper}
              stroke={off ? rust : green}
              dashed={off}
            />
            <T x={x + 55} y={83} align="middle" bold color={off ? rust : green}>
              {n}
            </T>
            {off ? (
              <Cross x={x + 56} y={107} />
            ) : (
              Array.from({ length: step ? 5 : 3 }, (_, j) => (
                <Rect
                  key={j}
                  x={x + 12 + j * 17}
                  y={96}
                  w={13}
                  h={19}
                  r={2}
                  fill={step === 2 && j === 4 ? paper : mint}
                  stroke={green}
                />
              ))
            )}
          </g>
        );
      })}
      {step > 0 && (
        <>
          <Arrow x={200} y={39} toX={200} toY={59} color={green} draw={step === 1} />
          <Arrow x={320} y={49} toX={320} toY={59} color={green} />
        </>
      )}
      <T x={22} y={158} color={step ? green : muted} size={12}>
        {
          [
            "Place replicas across independent zones",
            "Shed recommendations to make room for checkouts",
            "Check completions, queues, and spare capacity",
          ][step]
        }
      </T>
    </>
  );
}

function RestoreConfig({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={25} bold>
        Rebuild a trusted slice
      </T>
      <path d="M28 48h112l14 14v58H28Z" stroke={green} fill={mint} strokeWidth="1.5" />
      <T x={40} y={78} size={12} bold>
        Known-good
      </T>
      <T x={40} y={99} mono size={11}>
        config digest
      </T>
      <Check x={133} y={105} />
      <Wire d="M161 69h79" color={rust} dashed />
      <Cross x={250} y={69} />
      <T x={278} y={73} size={11} color={rust}>
        Normal access
      </T>
      {step > 0 && (
        <>
          <Wire d="M160 100h58v27h44" color={blue} draw={step === 1} />
          <T x={165} y={148} align="middle" size={11} color={blue}>
            Audited emergency access
          </T>
        </>
      )}
      <Rect
        x={271}
        y={98}
        w={96}
        h={52}
        fill={step === 2 ? mint : fog}
        stroke={step === 2 ? green : line}
        dashed={step < 2}
      />
      {step === 2 ? (
        <>
          <Check x={288} y={123} />
          <T x={298} y={128} size={11}>
            Restored
          </T>
        </>
      ) : (
        <T x={319} y={129} align="middle" size={11}>
          Small slice
        </T>
      )}
    </>
  );
}

function LoadShedding({ step }: SceneProps) {
  const amounts = step === 0 ? [6, 6, 6] : step === 1 ? [5, 3, 1] : [3, 2, 1];
  return (
    <>
      <T x={22} y={27} bold>
        Admission at checkout
      </T>
      {amounts.map((n, i) => (
        <g key={i}>
          {Array.from({ length: n }, (_, j) => (
            <Dot key={j} x={31 + j * 20} y={58 + i * 25} radius={5} fill={i === 0 ? green : rust} />
          ))}
        </g>
      ))}
      <path
        d="M154 46l62 23v32l-62 23Z"
        fill={step ? mint : fog}
        stroke={step ? green : line}
        strokeWidth="1.6"
      />
      <Arrow x={223} y={83} toX={272} toY={83} color={green} draw={step > 0} />
      <Rect x={281} y={59} w={95} h={48} fill={mint} stroke={green} />
      <T x={328} y={88} align="middle" bold>
        Checkout
      </T>
      {step === 1 && (
        <>
          <Wire d="M178 116v26h61" color={rust} />
          <Cross x={248} y={142} />
          <T x={263} y={146} size={11} color={rust}>
            Optional work
          </T>
        </>
      )}
      <T x={22} y={163} size={12} color={muted}>
        {
          [
            "Arrivals fill the waiting queue",
            "Reserve a share for checkout",
            "Spaced retries let the queue drain",
          ][step]
        }
      </T>
    </>
  );
}

function Certificate({ step }: SceneProps) {
  return (
    <>
      <path d="M33 24h197v124H33Z" fill={paper} stroke={muted} strokeWidth="1.6" />
      <path d="M39 30h185v112H39Z" fill="none" stroke={line} />
      <T x={53} y={54} size={17} bold>
        Service certificate
      </T>
      <Wire d="M52 65h150" />
      <T x={53} y={84} mono size={11}>
        Name
      </T>
      <T x={105} y={84} size={12}>
        checkout
      </T>
      <T x={53} y={106} mono size={11}>
        Issuer
      </T>
      <T x={105} y={106} size={12}>
        {step ? "Service CA" : "Pending"}
      </T>
      <Wire d="M53 126h84" dashed />
      {step > 0 && (
        <g className="scene-enter">
          <path d="M183 112l-7 37 12-6 7 9 7-37" fill={mint} stroke={green} />
          <Dot x={192} y={108} radius={16} fill={mint} stroke={green} />
          <Check x={192} y={108} />
        </g>
      )}
      {step === 2 ? (
        <>
          <Dot x={302} y={53} radius={8} fill={paper} stroke={green} />
          <Wire d="M302 62v42" color={green} />
          <Dot x={302} y={113} radius={8} fill={green} />
          <T x={316} y={56} size={11}>
            Root
          </T>
          <T x={316} y={117} size={11}>
            Service
          </T>
        </>
      ) : (
        <T x={257} y={83} color={step ? green : muted} size={12}>
          {step ? "Issuer signs" : "Check names"}
        </T>
      )}
      <T x={34} y={170} size={11} color={muted}>
        {
          [
            "Validate requester authority and issuing policy",
            "Keep signing keys inside the controlled tier",
            "Verify the chain and track certificate expiry",
          ][step]
        }
      </T>
    </>
  );
}

function SafeText({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={26} bold>
        Customer comment
      </T>
      <Rect x={22} y={42} w={138} h={40} fill={sky} stroke={blue} />
      <T x={91} y={67} align="middle" mono size={12}>
        {"<3 & thanks"}
      </T>
      <path d="M210 41h165v91H210Z" fill={paper} stroke={muted} strokeWidth="1.5" />
      <path d="M210 41h165v18H210Z" fill={fog} stroke={line} />
      {[219, 227, 235].map((x) => (
        <Dot key={x} x={x} y={50} radius={1.8} fill={muted} />
      ))}
      {step ? (
        <>
          <Arrow x={164} y={75} toX={203} toY={88} color={green} draw={step === 1} />
          <T x={225} y={86} size={11} color={muted}>
            Comment
          </T>
          <T x={225} y={109} size={14}>
            {"<3 & thanks"}
          </T>
        </>
      ) : (
        <>
          <Wire d="M227 84h98m-98 15h68" dashed />
          <T x={24} y={112} color={blue} size={11}>
            Plain-text value
          </T>
        </>
      )}
      {step === 2 ? (
        <>
          <Check x={34} y={153} />
          <T x={47} y={157} size={12} color={green}>
            Verified output contains the original characters
          </T>
        </>
      ) : (
        <T x={23} y={157} size={12} color={muted}>
          {step
            ? "Render the value through a text API"
            : "Template and customer input have separate roles"}
        </T>
      )}
    </>
  );
}

function Decoder({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={27} bold>
        Declared payload length · 4 bytes
      </T>
      {["Full record", "Truncated"].slice(0, step ? 2 : 1).map((r, i) => (
        <g key={r}>
          <T x={23} y={69 + i * 43} size={12}>
            {r}
          </T>
          {[0, 1, 2, 3].map((j) => (
            <Rect
              key={j}
              x={113 + j * 40}
              y={48 + i * 43}
              w={35}
              h={30}
              fill={i && j === 3 ? paper : i ? peach : sky}
              stroke={i && j === 3 ? rust : i ? rust : blue}
              dashed={i === 1 && j === 3}
            />
          ))}
          {i === 0 ? <Check x={288} y={63} /> : <Cross x={288} y={106} />}
          <T x={305} y={68 + i * 43} size={11} color={i ? rust : green}>
            {i ? "Error" : "Accept"}
          </T>
        </g>
      ))}
      {step === 2 ? (
        <>
          <Wire d="M160 128v17h35" color={rust} draw />
          <Tag x={206} y={135} w={153} tone={rust}>
            Keep regression fixture
          </Tag>
        </>
      ) : (
        <T x={23} y={154} color={muted} size={12}>
          {step
            ? "Return a controlled error when a byte is missing"
            : "Only accept a complete, bounded record"}
        </T>
      )}
    </>
  );
}

function Provenance({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Release fingerprint
      </T>
      <T x={375} y={25} align="end" size={11} color={muted}>
        Illustrative digest
      </T>
      {["Built artifact", "Target policy", "Running release"].map((v, i) => {
        const ready = i <= step;
        return (
          <g key={v}>
            <T x={24} y={61 + i * 40} size={12}>
              {v}
            </T>
            <Rect
              x={145}
              y={42 + i * 40}
              w={140}
              h={27}
              fill={ready ? paper : fog}
              dashed={!ready}
            />
            {ready ? (
              [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map((j) => (
                <rect
                  key={j}
                  x={153 + j * 12}
                  y={47 + i * 40}
                  width={[4, 9, 3, 7, 4, 8, 5, 3, 9, 6][j]}
                  height={17}
                  fill={i === 0 ? blue : green}
                />
              ))
            ) : (
              <Wire d={`M157 ${56 + i * 40}h81`} dashed />
            )}
            {ready && <Check x={303} y={56 + i * 40} />}
          </g>
        );
      })}
      <T x={24} y={166} size={11} color={muted}>
        {
          [
            "Builder signs evidence linking source to bytes",
            "Verify digest, provenance, and target policy",
            "Read the digest from the running release",
          ][step]
        }
      </T>
    </>
  );
}

function Investigation({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={26} bold>
        Compare request duration
      </T>
      <T x={373} y={26} align="end" size={11} color={muted}>
        Time →
      </T>
      {["Healthy region", "Affected region"].map((r, i) => (
        <g key={r}>
          <T x={23} y={65 + i * 46} size={12}>
            {r}
          </T>
          <Rect
            x={137}
            y={47 + i * 46}
            w={i === 0 ? 77 : step === 2 ? 109 : 206}
            h={23}
            fill={i === 0 ? mint : i && step === 2 ? sky : peach}
            stroke={i === 0 ? green : i && step === 2 ? blue : rust}
          />
          <Wire d={`M155 ${59 + i * 46}h29`} color={i ? rust : green} />
        </g>
      ))}
      {step > 0 && (
        <>
          <Wire d="M194 35v90" color={blue} dashed />
          <T x={198} y={139} size={11} color={blue}>
            {step === 1 ? "Config change" : "Rollback observed"}
          </T>
        </>
      )}
      <T x={22} y={164} size={11} color={muted}>
        {
          [
            "Record the affected cohort and incident window",
            "Test the suspected cause with a bounded rollback",
            "Retain the timeline and remaining uncertainty",
          ][step]
        }
      </T>
    </>
  );
}
export const operationsScenes = {
  "design-for-resilience": Zones,
  "design-for-recovery": RestoreConfig,
  "denial-of-service-defense": LoadShedding,
  "operating-a-certificate-authority": Certificate,
  "writing-secure-code": SafeText,
  "testing-code": Decoder,
  "deploying-code": Provenance,
  "investigating-systems": Investigation,
};
