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
  line,
  paper,
  blue,
  sky,
  fog,
  type SceneProps,
} from "./drawing";
import { BoxLabel, Caption, plum, lilac } from "./design-marks";

function DataModel({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={25} bold>
        Order 12
      </T>
      <Rect x={23} y={42} w={145} h={86} fill={paper} stroke={plum} />
      <path d="M23 42h145v24H23Z" fill={lilac} />
      <T x={34} y={58} size={11} bold>
        Order lines
      </T>
      {["Mug   × 1", "Tea   × 2"].map((r, i) => (
        <g key={r}>
          <Wire d={`M31 ${73 + i * 24}h129`} width={1} />
          <T x={36} y={89 + i * 24} mono size={12}>
            {r}
          </T>
        </g>
      ))}
      {step > 0 && (
        <>
          <Arrow x={176} y={68} toX={225} toY={65} draw={step === 1} />
          <Rect x={234} y={40} w={100} h={48} fill={sky} stroke={blue} />
          <Dot x={252} y={54} radius={4} fill={blue} />
          <path d="m241 79 17-15 14 11 13-18 32 22Z" fill={blue} />
          <T x={344} y={68} size={10}>
            Blob
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Wire d="M172 114h57" color={green} draw />
          {[20, 29, 40, 33].map((h, i) => (
            <rect key={i} x={244 + i * 19} y={137 - h} width={13} height={h} fill={green} />
          ))}
          <T x={327} y={132} size={10}>
            Report
          </T>
        </>
      )}
      <Caption>
        {
          [
            "One purchase transaction creates both lines",
            "The image bytes live behind an object reference",
            "A separate projection answers reporting queries",
          ][step]
        }
      </Caption>
    </>
  );
}
function IndexScan({ step }: SceneProps) {
  const vals = ["A · open", "B · closed", "B · open"];
  return (
    <>
      <T x={21} y={25} bold>
        Invoice index
      </T>
      {vals.map((v, i) => (
        <g key={v}>
          <Rect
            x={25 + i * 122}
            y={45}
            w={110}
            h={31}
            fill={i === 2 && step > 0 ? mint : i > 0 ? lilac : fog}
            stroke={i === 2 && step > 0 ? green : line}
          />
          <T x={80 + i * 122} y={65} align="middle" size={12}>
            {v}
          </T>
        </g>
      ))}
      {step === 0 ? (
        <>
          <Wire d="M149 86v7h227v-7" color={plum} />
          <T x={258} y={119} align="middle" color={plum}>
            Tenant B range
          </T>
        </>
      ) : (
        <>
          <Wire d="M318 79v12h-95v13m95-13v13m0-13h44v13" color={green} />
          {[19, 17, 12].map((n, i) => (
            <BoxLabel
              key={n}
              x={204 + i * 63}
              y={107}
              w={51}
              fill={step === 2 && i < 2 ? mint : paper}
              stroke={step === 2 && i < 2 ? green : line}
            >
              {n}
            </BoxLabel>
          ))}
        </>
      )}
      {step === 2 && <Wire d="M207 140v5h108v-5" color={green} draw />}
      <Caption>
        {
          [
            "Seek to the tenant prefix",
            "Open invoices already descend by the page key",
            "Stop after invoices 19 and 17",
          ][step]
        }
      </Caption>
    </>
  );
}
function HotShard({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Writes from one stadium
      </T>
      <path d="M24 55q46-28 92 0v45q-46 28-92 0Z" fill={lilac} stroke={plum} strokeWidth={1.8} />
      <T x={70} y={78} align="middle" size={14} bold>
        900/s
      </T>
      <T x={70} y={96} align="middle" size={10}>
        events
      </T>
      {Array.from({ length: step ? 3 : 1 }, (_, i) => {
        const y = step ? 44 + i * 34 : 73;
        return (
          <g key={i}>
            <Arrow
              x={122}
              y={80}
              toX={191}
              toY={y + 10}
              color={step ? green : rust}
              draw={step === 1}
            />
            <BoxLabel
              x={198}
              y={y}
              w={87}
              h={23}
              fill={step ? mint : peach}
              stroke={step ? green : rust}
            >
              {step ? "300/s" : "900/s"}
            </BoxLabel>
            {step === 2 && <Arrow x={289} y={y + 10} toX={338} toY={88} color={plum} draw />}
          </g>
        );
      })}
      {step === 2 && (
        <>
          <Wire d="M345 78h25m-25 8h17m-17 8h23" color={plum} width={3} />
          <T x={348} y={126} align="middle" size={10}>
            Merge
          </T>
        </>
      )}
      <Caption>
        {
          [
            "One owner sustains 400 writes/s and receives 900",
            "Split by event ID across three independent lanes",
            "A timeline read merges three sorted slices",
          ][step]
        }
      </Caption>
    </>
  );
}
function SessionRead({ step }: SceneProps) {
  return (
    <>
      <T x={20} y={25} bold>
        What the editor may read
      </T>
      <BoxLabel x={23} y={54} w={102} fill={lilac} stroke={plum}>
        Session ≥ 18
      </BoxLabel>
      {["Primary", "Local copy"].map((s, i) => (
        <g key={s}>
          <T x={224} y={50 + i * 61} size={12} bold>
            {s}
          </T>
          <Rect x={224} y={58 + i * 61} w={111} h={11} fill={fog} />
          <Rect
            x={224}
            y={58 + i * 61}
            w={i ? 66 : 108}
            h={11}
            fill={i ? peach : mint}
            stroke={i ? rust : green}
          />
          <T x={344} y={68 + i * 61} size={11} mono>
            v{i ? 16 : 18}
          </T>
        </g>
      ))}
      {step === 0 ? (
        <Arrow x={218} y={62} toX={132} toY={66} color={plum} draw />
      ) : step === 1 ? (
        <>
          <Arrow x={128} y={75} toX={197} toY={116} color={rust} draw />
          <Cross x={208} y={122} />
        </>
      ) : (
        <>
          <Arrow x={131} y={66} toX={216} toY={62} color={green} draw />
          <Check x={156} y={100} />
        </>
      )}
      <Caption>
        {
          [
            "The write returns revision 18 to this session",
            "A replica at 16 cannot satisfy this read",
            "Use a copy that has applied revision 18",
          ][step]
        }
      </Caption>
    </>
  );
}
function GuardedStock({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={26} bold>
        Conditional stock update
      </T>
      <Rect x={149} y={49} w={105} h={78} fill={step ? fog : mint} stroke={step ? line : green} />
      <T x={202} y={75} size={12} align="middle">
        Available
      </T>
      <T x={202} y={109} mono size={25} align="middle" bold>
        {step ? 0 : 1}
      </T>
      <T x={33} y={63}>
        Ava
      </T>
      <T x={33} y={114}>
        Bo
      </T>
      <Arrow x={65} y={59} toX={140} toY={73} color={step ? green : plum} draw={step === 1} />
      <Arrow x={65} y={109} toX={140} toY={98} color={step === 2 ? rust : line} dashed={step < 2} />
      {step > 0 && (
        <>
          <Check x={276} y={65} />
          <T x={288} y={69} color={green} size={11}>
            Receipt A
          </T>
        </>
      )}
      {step === 2 && (
        <>
          <Cross x={275} y={111} />
          <T x={288} y={115} color={rust} size={11}>
            Sold out
          </T>
        </>
      )}
      <Caption>
        {
          [
            "Both requests target one remaining unit",
            "One transaction changes 1 to 0 and records A",
            "Bo’s guard fails. Ava can recover her receipt.",
          ][step]
        }
      </Caption>
    </>
  );
}
function JobDelivery({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Deliver thumbnail job 31
      </T>
      <Wire d="M23 55h103m-103 38h103" color={plum} />
      <BoxLabel x={62} y={61} w={48} h={26} fill={lilac} stroke={plum}>
        31
      </BoxLabel>
      <Arrow x={131} y={76} toX={179} toY={76} color={step === 2 ? green : plum} draw />
      <BoxLabel
        x={185}
        y={60}
        w={76}
        fill={step === 2 ? mint : sky}
        stroke={step === 2 ? green : blue}
      >
        {step === 2 ? "Worker B" : "Worker A"}
      </BoxLabel>
      {step > 0 && (
        <>
          <Rect x={308} y={46} w={58} h={51} fill={mint} stroke={green} />
          <path d="m314 87 14-18 12 12 7-9 11 15Z" fill={green} />
          <Dot x={351} y={59} radius={4} fill={green} />
          <T x={337} y={116} size={10} align="middle">
            thumb/31
          </T>
        </>
      )}
      {step === 1 ? (
        <>
          <Wire d="M217 94v32h-56" dashed color={rust} />
          <Cross x={151} y={126} />
        </>
      ) : step === 2 ? (
        <>
          <Wire d="M220 94v32H82v-24" color={green} draw />
          <Check x={67} y={123} />
        </>
      ) : null}
      <Caption>
        {
          [
            "Job 31 remains outstanding until acknowledgment",
            "The worker stops after the image is durable",
            "Redelivery finds one output and acknowledges",
          ][step]
        }
      </Caption>
    </>
  );
}
function OrderSaga({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Order 73
      </T>
      <Rect x={23} y={43} w={105} h={87} fill={lilac} stroke={plum} />
      <T x={75} y={65} align="middle" bold>
        Order
      </T>
      <Wire d="M33 76h84" />
      <T x={75} y={98} size={11} align="middle">
        Outbox E9
      </T>
      <T x={75} y={116} size={10} align="middle">
        {step === 2 ? "cancelled" : "pending"}
      </T>
      {step > 0 && (
        <>
          <Arrow x={135} y={75} toX={172} toY={75} color={green} draw={step === 1} />
          <BoxLabel
            x={180}
            y={60}
            w={88}
            fill={step === 2 ? fog : mint}
            stroke={step === 2 ? line : green}
          >
            {step === 2 ? "Released" : "Stock held"}
          </BoxLabel>
        </>
      )}
      {step === 2 && (
        <>
          <BoxLabel x={291} y={60} w={86} fill={peach} stroke={rust}>
            Declined
          </BoxLabel>
          <path d="M335 92v25H225V96" fill="none" stroke={rust} strokeWidth={2} />
          <Arrow x={225} y={105} toX={225} toY={95} color={rust} />
          <T x={282} y={139} align="middle" size={11} color={rust}>
            Compensate
          </T>
        </>
      )}
      <Caption>
        {
          [
            "The event and order share one commit",
            "E9 reserves stock once, including after replay",
            "A definitive decline triggers a recorded release",
          ][step]
        }
      </Caption>
    </>
  );
}
function WindowView({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Trip starts by event time
      </T>
      <Rect x={35} y={55} w={217} h={49} fill={lilac} stroke={plum} />
      <T x={144} y={85} align="middle" bold>
        {step === 2
          ? "13 trips · revision 2"
          : step === 1
            ? "12 trips · revision 1"
            : "12 trips observed"}
      </T>
      <Wire d="M35 115h324" />
      {[35, 252, 345].map((x, i) => (
        <g key={x}>
          <Wire d={`M${x} 111v9`} />
          <T x={x} y={136} align="middle" mono size={10}>
            {["10:00", "10:05", "10:07"][i]}
          </T>
        </g>
      ))}
      {step > 0 && <Wire d="M265 42v61" color={green} dashed />}
      {step === 2 && (
        <>
          <path d="M345 99Q332 37 203 47" stroke={rust} strokeWidth={2} fill="none" />
          <Arrow x={219} y={46} toX={202} toY={47} color={rust} draw />
          <Dot x={345} y={104} radius={4} fill={rust} />
        </>
      )}
      <Caption>
        {
          [
            "The offline phone has one 10:04 event",
            "The watermark triggers the first window result",
            "The 10:07 arrival revises the earlier window",
          ][step]
        }
      </Caption>
    </>
  );
}
export const designData = {
  "design-data-models": DataModel,
  "design-indexes": IndexScan,
  "design-sharding": HotShard,
  "design-consistency": SessionRead,
  "design-transactions": GuardedStock,
  "design-messaging": JobDelivery,
  "design-workflows": OrderSaga,
  "design-stream-processing": WindowView,
};
