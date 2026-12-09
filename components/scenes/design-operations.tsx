import {
  T,
  Rect,
  Wire,
  Arrow,
  Dot,
  Check,
  Cross,
  green,
  mint,
  rust,
  peach,
  muted,
  line,
  paper,
  blue,
  sky,
  fog,
  type SceneProps,
} from "./drawing";
import { BoxLabel, Caption, plum, lilac } from "./design-marks";

function Regions({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Promote the surviving region
      </T>
      <T x={23} y={58} size={12}>
        Primary
      </T>
      <T x={23} y={97} size={12}>
        Standby
      </T>
      <Rect x={98} y={43} w={231} h={21} fill={step ? fog : lilac} stroke={step ? line : plum} />
      <Rect
        x={98}
        y={82}
        w={step === 2 ? 231 : 190}
        h={21}
        fill={step ? mint : sky}
        stroke={step ? green : blue}
      />
      <Wire d="M289 35v80" color={muted} dashed />
      <Wire d="M329 35v80" color={rust} dashed />
      {step === 0 ? (
        <>
          <Wire d="M290 116v7h39v-7" color={rust} />
          <T x={309} y={143} size={11} align="middle" color={rust}>
            5 s at risk
          </T>
        </>
      ) : step === 1 ? (
        <>
          <Cross x={349} y={53} />
          <T x={167} y={132} size={11} color={green}>
            New write epoch
          </T>
        </>
      ) : (
        <>
          <Check x={348} y={92} />
          <T x={167} y={132} size={11} color={green}>
            Service validated at 12:07
          </T>
        </>
      )}
      <Caption>
        {
          [
            "12:00:00 on the primary · 11:59:55 on the standby",
            "Fence the former writer before promoting",
            "Customer recovery took seven minutes",
          ][step]
        }
      </Caption>
    </>
  );
}
function ErrorBudget({ step }: SceneProps) {
  return (
    <>
      <T x={22} y={25} bold>
        Checkout error budget
      </T>
      <T x={370} y={25} align="end" size={12} color={plum}>
        99.9% objective
      </T>
      {Array.from({ length: 10 }, (_, i) => (
        <Rect
          key={i}
          x={26 + i * 35}
          y={54}
          w={30}
          h={39}
          fill={i === 0 && step ? peach : mint}
          stroke={i === 0 && step ? rust : green}
        />
      ))}
      <T x={25} y={114} size={11} color={muted}>
        100 bad outcomes per block
      </T>
      {step === 1 && (
        <>
          <Arrow x={41} y={128} toX={41} toY={98} color={rust} draw />
          <T x={57} y={141} size={11} color={rust}>
            100 spent · 900 remain
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Dot x={255} y={125} radius={11} fill={peach} stroke={rust} />
          <T x={255} y={129} align="middle" bold color={rust}>
            !
          </T>
          <T x={276} y={129} size={12} color={rust}>
            10× burn rate
          </T>
        </>
      )}
      <Caption>
        {
          [
            "One million checkouts allow 1,000 bad outcomes",
            "100 failures among the latest 10,000 checkouts",
            "1% observed failure ÷ 0.1% allowed = 10×",
          ][step]
        }
      </Caption>
    </>
  );
}
function TenantDelete({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        One report ID in two tenants
      </T>
      {["Tenant A", "Tenant B"].map((n, i) => (
        <g key={n}>
          <Rect
            x={23 + i * 181}
            y={43}
            w={166}
            h={73}
            fill={i ? sky : lilac}
            stroke={i ? blue : plum}
            dashed
          />
          <T x={34 + i * 181} y={62} size={12} bold>
            {n}
          </T>
          <BoxLabel
            x={37 + i * 181}
            y={75}
            w={123}
            fill={i === 0 && step ? fog : paper}
            stroke={i === 0 && step ? rust : line}
          >
            {i === 0 && step ? "A/9 · deleted" : (i ? "B/9" : "A/9") + " · report"}
          </BoxLabel>
        </g>
      ))}
      {step === 1 && (
        <>
          <Wire d="M101 119v15h69" color={rust} draw />
          <T x={179} y={139} size={11} color={rust}>
            Purge cache + index
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Arrow x={63} y={139} toX={63} toY={119} color={rust} draw />
          <T x={79} y={144} size={11}>
            Restore replays A’s deletion
          </T>
          <Check x={286} y={134} />
        </>
      )}
      <Caption>
        {
          [
            "Scope the record by tenant and report ID",
            "Persist deletion intent and clean derived copies",
            "Tenant B’s independent record survives",
          ][step]
        }
      </Caption>
    </>
  );
}
function SchemaChange({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Profile schema
      </T>
      {["name", "display_name"].map((name, i) => {
        const retired = step === 2 && i === 0;
        return (
          <g key={name}>
            <Rect
              x={24 + i * 176}
              y={44}
              w={158}
              h={83}
              fill={retired ? fog : paper}
              stroke={retired ? line : plum}
              dashed={retired}
            />
            <T
              x={103 + i * 176}
              y={65}
              align="middle"
              mono
              size={12}
              color={retired ? muted : plum}
            >
              {name}
            </T>
            <Wire d={`M${34 + i * 176} 75h138`} />
            {["Ada", "Bo"].map((v, j) => (
              <T key={v} x={42 + i * 176} y={94 + j * 20} size={12} color={retired ? muted : plum}>
                {retired ? (j ? "" : "retired") : i === 1 && step === 0 ? "—" : v}
              </T>
            ))}
          </g>
        );
      })}
      {step === 1 && (
        <>
          <Arrow x={143} y={138} toX={256} toY={138} color={green} draw />
          <Check x={275} y={138} />
        </>
      )}
      {step === 2 && <Check x={331} y={96} />}
      <Caption>
        {
          [
            "Expand so older code still recognizes its field",
            "Backfill with revision checks and compare both reads",
            "Switch readers, wait out rollback, then contract",
          ][step]
        }
      </Caption>
    </>
  );
}
function Cost({ step }: SceneProps) {
  const essential = [400, 600, 600][step],
    optional = [600, 900, 399][step];
  return (
    <>
      <T x={20} y={25} bold>
        Compute units per second
      </T>
      <Wire d="M29 108h345" />
      <Rect x={30} y={64} w={essential * 0.216} h={36} fill={mint} stroke={green} />
      <Rect
        x={30 + essential * 0.216}
        y={64}
        w={optional * 0.216}
        h={36}
        fill={step === 1 ? peach : lilac}
        stroke={step === 1 ? rust : plum}
      />
      <Wire d="M246 44v69" color={rust} dashed />
      <T x={248} y={42} size={11} color={rust}>
        1,000-unit limit
      </T>
      <Dot x={39} y={132} radius={5} fill={green} />
      <T x={50} y={136} size={11}>
        Core · {essential}
      </T>
      <Dot x={167} y={132} radius={5} fill={step === 1 ? rust : plum} />
      <T x={179} y={136} size={11}>
        Optional · {optional}
      </T>
      <Caption>
        {
          [
            "200 checkouts/s × 5 units = 1,000",
            "At 300/s the full path needs 1,500 units",
            "Keep 300 checkouts and up to 133 suggestions/s",
          ][step]
        }
      </Caption>
    </>
  );
}
function LoadTest({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Ten seconds of offered traffic
      </T>
      <Arrow x={40} y={130} toX={40} toY={44} color={line} />
      <Arrow x={40} y={130} toX={316} toY={130} color={line} />
      <T x={47} y={47} size={10}>
        Requests
      </T>
      <T x={313} y={149} size={10}>
        10 s
      </T>
      <Wire
        d={step === 0 ? "M44 128l88-27" : "M44 128l258-80"}
        color={plum}
        width={3}
        draw={step <= 1}
      />
      <Wire d={step === 0 ? "M44 128l88-23" : "M44 128l258-66"} color={green} width={3} />
      {step > 0 && (
        <>
          <T x={311} y={50} size={10} color={plum}>
            1,200 in
          </T>
          <T x={311} y={71} size={10} color={green}>
            1,000 done
          </T>
        </>
      )}
      {step === 1 && <Wire d="M303 49v14" color={rust} width={3} />}
      {step === 2 && (
        <>
          <Cross x={213} y={103} />
          <T x={225} y={107} color={rust} size={11}>
            20/s rejected
          </T>
        </>
      )}
      <Caption>
        {
          [
            "Offer 120/s independently of completions",
            "At 100 completions/s, about 200 requests accumulate",
            "Bound admission and count every rejected request",
          ][step]
        }
      </Caption>
    </>
  );
}
export const designOperations = {
  "design-regions": Regions,
  "design-observability": ErrorBudget,
  "design-isolation": TenantDelete,
  "design-migrations": SchemaChange,
  "design-cost": Cost,
  "design-review": LoadTest,
};
