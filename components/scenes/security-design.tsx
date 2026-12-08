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

function RecoveryAccess({ step }: SceneProps) {
  return (
    <>
      <Rect
        x={27}
        y={60}
        w={108}
        h={45}
        fill={step === 2 ? mint : peach}
        stroke={step === 2 ? green : rust}
      />
      <T x={81} y={87} align="middle" bold>
        Identity service
      </T>
      <Rect x={255} y={51} w={103} h={66} fill={fog} stroke={muted} />
      <Rect x={265} y={59} w={83} h={49} fill={paper} />
      <Dot x={283} y={84} radius={8} fill={paper} stroke={muted} />
      <Wire d="M278 84h10m-5-5v10" color={muted} />
      <T x={301} y={89} size={12}>
        Vault
      </T>
      <Arrow x={143} y={67} toX={246} toY={67} dashed color={rust} />
      <Arrow x={246} y={99} toX={143} toY={99} dashed color={rust} />
      <T x={191} y={44} align="middle" size={12} color={rust}>
        Circular dependency
      </T>
      {step > 0 && (
        <>
          <Dot x={171} y={143} radius={8} fill={mint} stroke={green} />
          <Wire d="M180 143h25v6m-7-6v5" color={green} width={3} />
          <Wire d="M155 143H81v-29" color={green} draw={step === 1} />
          <T x={213} y={147} size={11} color={green}>
            Independent key · dual control
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Check x={40} y={161} />
          <T x={51} y={165} size={11}>
            Restored and audited
          </T>
        </>
      )}
    </>
  );
}

function AccountRecovery({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={26} bold>
        Change account ownership
      </T>
      <path d="M25 51h114v85H25Z" fill={paper} stroke={muted} strokeWidth="1.5" />
      <Dot x={55} y={78} radius={10} fill={sky} stroke={blue} />
      <path d="M38 104q1-21 17-21t17 21" fill={sky} stroke={blue} strokeWidth="1.5" />
      <Wire d="M84 75h40m-40 11h29" color={line} />
      <T x={82} y={124} align="middle" size={11}>
        Current owner
      </T>
      <Arrow x={146} y={92} toX={208} toY={92} color={step === 1 ? rust : blue} draw={step === 0} />
      <path
        d="M265 42l51 16v32q-1 29-51 49-50-20-51-49V58Z"
        fill={step === 2 ? mint : step === 1 ? peach : fog}
        stroke={step === 2 ? green : step === 1 ? rust : muted}
        strokeWidth="2"
      />
      <T x={265} y={82} align="middle" size={12} bold>
        {step === 2 ? "Independent" : "Recovery"}
      </T>
      <T x={265} y={99} align="middle" size={12} bold>
        {step === 2 ? "review" : "approval"}
      </T>
      {step === 1 && (
        <>
          <Cross x={270} y={117} />
          <Wire d="M340 46l-20 14" color={rust} dashed />
        </>
      )}
      {step === 2 && <Check x={265} y={116} />}
      <T x={23} y={161} size={12} color={step === 1 ? rust : muted}>
        {
          [
            "A false approval can displace the real owner",
            "Compare mistakes, misuse, and fraud",
            "Measure caught errors and delays for real owners",
          ][step]
        }
      </T>
    </>
  );
}

function Proxy({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={26} bold>
        Restart request
      </T>
      <T x={21} y={69} mono size={11} color={blue}>
        service
      </T>
      <T x={21} y={92} mono size={11} color={blue}>
        region
      </T>
      <path d="M91 42l81 18 28 14v16l-28 14-81 18Z" fill={sky} stroke={blue} strokeWidth="2" />
      <T x={135} y={86} align="middle" bold>
        Proxy
      </T>
      <Wire d="M211 42v87" color={step ? green : rust} width={3} />
      {step ? (
        <>
          <Dot x={211} y={82} radius={11} fill={mint} stroke={green} />
          <Check x={211} y={82} />
        </>
      ) : (
        <Cross x={211} y={82} />
      )}
      <Arrow
        x={226}
        y={82}
        toX={277}
        toY={82}
        color={step ? green : line}
        dashed={!step}
        draw={step === 1}
      />
      <Rect x={283} y={58} w={91} h={46} fill={step ? mint : fog} />
      <T x={328} y={86} align="middle" size={12}>
        Backend
      </T>
      {step === 2 ? (
        <>
          <Wire d="M328 108v29h-78" draw color={green} />
          <Tag x={62} y={135} w={182} tone={green}>
            Requester · target · outcome
          </Tag>
        </>
      ) : (
        <T x={21} y={154} size={12} color={muted}>
          {step
            ? "Scope, approval, and rollout limit checked"
            : "Only the named service and region enter"}
        </T>
      )}
    </>
  );
}

function Receipt({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={27} bold>
        Checkout timeline
      </T>
      <T x={373} y={27} align="end" size={11} color={muted}>
        Time →
      </T>
      <Dot x={45} y={68} radius={7} />
      <Wire d="M53 68h291" color={step ? line : blue} dashed={step > 0} />
      <Dot x={step ? 154 : 344} y={68} radius={7} fill={step ? green : rust} />
      <T x={25} y={96} size={11}>
        Pay
      </T>
      <T x={step ? 152 : 342} y={96} size={11} align="middle">
        {step ? "Checkout done" : "Mail returns"}
      </T>
      {step > 0 && (
        <>
          <Wire d="M111 70v53h199" color={blue} draw={step === 1} />
          <Rect x={117} y={111} w={96} h={23} fill={sky} stroke={blue} />
          <T x={165} y={127} align="middle" size={11}>
            Durable event
          </T>
          <path
            d="M310 111h43v25h-43Zm0 0 21 16 22-16"
            fill={mint}
            stroke={green}
            strokeWidth="1.6"
          />
        </>
      )}
      {step === 2 ? (
        <>
          <Wire d="M155 145v6h198v-6" color={rust} />
          <T x={253} y={169} align="middle" size={11} color={rust}>
            Monitor receipt delivery delay
          </T>
        </>
      ) : (
        <T x={23} y={157} color={muted} size={12}>
          {step
            ? "Mail delivery can finish after checkout"
            : "A synchronous receipt keeps the customer waiting"}
        </T>
      )}
    </>
  );
}

function LeastPrivilege({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={25} bold>
        Publisher permissions
      </T>
      <T x={213} y={48} size={11} align="middle">
        Target region
      </T>
      <T x={315} y={48} size={11} align="middle">
        Other regions
      </T>
      {["Named service", "Other services"].map((r, i) => (
        <g key={r}>
          <T x={22} y={77 + i * 39} size={12}>
            {r}
          </T>
          {[0, 1].map((j) => {
            const target = i === 0 && j === 0;
            return (
              <g key={j}>
                <Rect
                  x={164 + j * 102}
                  y={56 + i * 39}
                  w={96}
                  h={33}
                  fill={target ? (step === 1 ? mint : step === 2 ? fog : sky) : fog}
                  stroke={target ? (step === 1 ? green : step === 2 ? line : blue) : line}
                />
                <T
                  x={212 + j * 102}
                  y={77 + i * 39}
                  align="middle"
                  size={11}
                  color={target && step === 1 ? green : muted}
                >
                  {target ? ["requested", "allowed", "expired"][step] : "denied"}
                </T>
              </g>
            );
          })}
        </g>
      ))}
      {step === 1 && <path d="M163 91h99" stroke={green} strokeWidth="3" />}
      {step === 2 && <Check x={31} y={151} />}
      <T x={step === 2 ? 45 : 22} y={155} size={12} color={step === 2 ? green : muted}>
        {
          [
            "One versioned setting, one target",
            "Sensitive grant includes independent approval",
            "Setting published · audit record kept",
          ][step]
        }
      </T>
    </>
  );
}

function Tenant({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={25} bold>
        Report ownership
      </T>
      <Rect x={24} y={40} w={351} h={78} fill={mint} stroke={green} dashed />
      <T x={37} y={59} color={green} mono size={11}>
        TENANT A
      </T>
      <Dot x={54} y={86} radius={10} fill={paper} stroke={green} />
      <T x={75} y={90} size={12}>
        User A
      </T>
      <Arrow x={127} y={85} toX={step ? 278 : 192} toY={85} color={green} draw={step === 1} />
      {step > 0 && (
        <>
          <Rect x={152} y={69} w={85} h={29} fill={paper} stroke={green} />
          <T x={194} y={88} align="middle" size={11}>
            tenant = A
          </T>
        </>
      )}
      <path d="M291 61h43l12 12v32h-55Z" fill={paper} stroke={green} />
      <T x={319} y={91} align="middle" size={11}>
        Report A
      </T>
      {step === 2 ? (
        ["Cache key", "Job", "Link"].map((n, i) => (
          <g key={n}>
            <Check x={46 + i * 115} y={149} />
            <T x={59 + i * 115} y={153} size={12}>
              {n}
            </T>
          </g>
        ))
      ) : (
        <T x={24} y={153} size={12} color={muted}>
          {step
            ? "Carry tenant identity from gateway to storage"
            : "Every download must belong to the authenticated tenant"}
        </T>
      )}
    </>
  );
}

function Change({ step }: SceneProps) {
  return (
    <>
      <T x={23} y={25} bold>
        Library versions in running services
      </T>
      {[0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((i) => {
        const updated = step === 2 || (step === 1 && i === 0);
        const x = 26 + (i % 6) * 59,
          y = 46 + Math.floor(i / 6) * 44;
        return (
          <g key={i}>
            <Rect
              x={x}
              y={y}
              w={48}
              h={31}
              fill={updated ? mint : fog}
              stroke={updated ? green : line}
            />
            <Dot x={x + 8} y={y + 8} radius={2} fill={updated ? green : muted} />
            <T x={x + 25} y={y + 22} mono size={12} align="middle">
              {updated ? "v2" : "v1"}
            </T>
          </g>
        );
      })}
      {step === 1 ? (
        <>
          <Wire d="M62 150H17V62h4" color={green} draw />
          <Arrow x={15} y={62} toX={24} toY={62} color={green} />
          <T x={69} y={154} size={12} color={green}>
            One canary runs beside older peers
          </T>
        </>
      ) : (
        <T x={24} y={156} size={12} color={step === 2 ? green : muted}>
          {step === 2
            ? "Verify the fleet, including long-lived copies"
            : "Inventory the versions actually deployed"}
        </T>
      )}
    </>
  );
}
export const securityDesignScenes = {
  "security-and-reliability": RecoveryAccess,
  "understanding-adversaries": AccountRecovery,
  "safe-proxies": Proxy,
  "design-tradeoffs": Receipt,
  "least-privilege": LeastPrivilege,
  "understandable-systems": Tenant,
  "designing-for-change": Change,
};
