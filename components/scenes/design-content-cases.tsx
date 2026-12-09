import {
  T,
  Rect,
  Wire,
  Arrow,
  Dot,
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

function Redirect({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Short link q7a
      </T>
      <path d="M27 56h47l22 20-22 20H27Z" fill={lilac} stroke={plum} strokeWidth={1.7} />
      <T x={58} y={81} mono bold align="middle">
        q7a
      </T>
      <Arrow x={103} y={76} toX={145} toY={76} draw={step === 0} />
      <BoxLabel
        x={150}
        y={59}
        w={91}
        h={34}
        fill={step === 1 ? peach : sky}
        stroke={step === 1 ? rust : blue}
      >
        {step === 1 ? "Invalidate" : step === 0 ? "Edge · v3" : "Edge · v4"}
      </BoxLabel>
      {["A", "B"].map((v, i) => {
        const active = step === 0 ? i === 0 : i === 1;
        return (
          <g key={v}>
            <Arrow
              x={247}
              y={76}
              toX={301}
              toY={53 + i * 54}
              color={active ? green : line}
              dashed={!active || step === 1}
              draw={step === 2 && active}
            />
            <Dot
              x={323}
              y={53 + i * 54}
              radius={13}
              fill={active ? mint : fog}
              stroke={active ? green : line}
            />
            <T x={323} y={58 + i * 54} align="middle" bold>
              {v}
            </T>
          </g>
        );
      })}
      <Caption>
        {
          [
            "A cache hit resolves the original destination",
            "The owner edits the mapping and advances its revision",
            "This edge now sends new clicks to destination B",
          ][step]
        }
      </Caption>
    </>
  );
}
function ChatSync({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Room history
      </T>
      {[40, 41, 42].map((n, i) => (
        <g key={n}>
          <Rect
            x={29 + i * 58}
            y={57}
            w={51}
            h={37}
            fill={n === 42 && !step ? paper : lilac}
            dashed={n === 42 && !step}
            stroke={n === 42 && !step ? line : plum}
          />
          <T x={55 + i * 58} y={81} mono align="middle">
            {n === 42 && !step ? "·" : n}
          </T>
        </g>
      ))}
      <rect
        x={282}
        y={37}
        width={64}
        height={97}
        rx={9}
        fill={paper}
        stroke={step === 1 ? rust : plum}
        strokeWidth={2}
      />
      <Wire d="M303 43h22" />
      <Rect x={289} y={54} w={50} h={59} fill={step === 2 ? mint : fog} />
      <T x={314} y={79} align="middle" size={10}>
        Cursor
      </T>
      <T x={314} y={99} align="middle" mono bold>
        {step === 2 ? 42 : 40}
      </T>
      <Dot x={314} y={124} radius={2.5} fill={muted} />
      {step === 1 ? (
        <>
          <Wire d="M207 77h55" dashed color={rust} />
          <Cross x={269} y={77} />
        </>
      ) : step === 2 ? (
        <>
          <Arrow x={204} y={75} toX={276} toY={75} color={green} draw />
          <T x={238} y={106} align="middle" size={10}>
            41, 42
          </T>
        </>
      ) : (
        <T x={110} y={124} align="middle" size={11} color={plum}>
          M7 is sequence 41
        </T>
      )}
      <Caption>
        {
          [
            "A send retry returns its original room sequence",
            "Live pushes miss the offline device",
            "Backfill after 40 and persist a contiguous cursor",
          ][step]
        }
      </Caption>
    </>
  );
}
function Feed({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Two fan-out policies
      </T>
      <Dot x={44} y={64} radius={12} fill={lilac} stroke={plum} />
      <T x={65} y={68} size={11}>
        Ordinary
      </T>
      {[0, 1, 2].map((i) => (
        <g key={i}>
          <Wire d={`M123 64L185 ${45 + i * 20}`} color={plum} width={1.5} />
          <Rect x={187} y={39 + i * 20} w={48} h={13} fill={lilac} stroke={plum} />
        </g>
      ))}
      {step > 0 && (
        <>
          <Dot x={44} y={120} radius={12} fill={mint} stroke={green} />
          <T x={64} y={124} size={11}>
            Popular
          </T>
          <Arrow x={120} y={120} toX={174} toY={120} color={green} />
          <BoxLabel x={181} y={108} w={70} h={24} fill={mint} stroke={green}>
            Timeline
          </BoxLabel>
        </>
      )}
      {step === 2 && (
        <>
          <Arrow x={241} y={64} toX={300} toY={80} color={plum} draw />
          <Arrow x={257} y={119} toX={300} toY={94} color={green} draw />
          <Rect x={308} y={62} w={61} h={51} fill={paper} />
          {[0, 1, 2].map((i) => (
            <Wire key={i} d={`M317 ${74 + i * 12}h39`} color={i === 1 ? green : plum} />
          ))}
        </>
      )}
      <Caption>
        {
          [
            "One small post is pushed into three inboxes",
            "A million-follower author writes one timeline",
            "Merge on read and check current visibility",
          ][step]
        }
      </Caption>
    </>
  );
}
function Video({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Video version V5
      </T>
      <path d="M24 58h77v57H24Z" fill={lilac} stroke={plum} strokeWidth={1.5} />
      <path d="m52 72 20 14-20 14Z" fill={plum} />
      <T x={62} y={137} align="middle" size={11}>
        Original
      </T>
      {["Low", "High"].map((s, i) => (
        <g key={s}>
          <T x={130} y={66 + i * 43} size={11}>
            {s}
          </T>
          {[0, 1, 2, 3].map((j) => {
            const ready = step > 0 && !(step === 1 && i === 1 && j === 3);
            return (
              <Rect
                key={j}
                x={166 + j * 31}
                y={50 + i * 43}
                w={26}
                h={23}
                r={1}
                fill={ready ? mint : paper}
                stroke={ready ? green : line}
                dashed={!ready}
              />
            );
          })}
        </g>
      ))}
      {step === 1 && <Cross x={272} y={104} />}
      {step === 2 && (
        <>
          <Arrow x={295} y={85} toX={316} toY={85} draw />
          <path d="M322 57h35l13 13v46h-48Z" fill={sky} stroke={blue} />
          <Wire d="M332 79h23m-23 11h26m-26 11h18" color={blue} />
          <T x={344} y={138} align="middle" size={11}>
            Playlist
          </T>
        </>
      )}
      <Caption>
        {
          [
            "The original is durable and playback is pending",
            "One high-bitrate segment still needs a retry",
            "Promote the playlist after verifying all segments",
          ][step]
        }
      </Caption>
    </>
  );
}
function ProductSearch({ step }: SceneProps) {
  return (
    <>
      <T x={21} y={25} bold>
        Query · blue mug
      </T>
      {(
        [
          ["blue", [2, 5, 8]],
          ["mug", [1, 5, 8]],
        ] as const
      ).map(([term, ids], i) => {
        return (
          <g key={i}>
            <T x={24} y={62 + i * 40} mono>
              {term}
            </T>
            {ids.map((id, j) => {
              const hit = step > 0 && j > 0 && !(step === 2 && id === 8);
              return (
                <g key={id}>
                  <Rect
                    x={85 + j * 47}
                    y={44 + i * 40}
                    w={38}
                    h={28}
                    fill={hit ? mint : id === 8 && step === 2 ? peach : fog}
                    stroke={hit ? green : line}
                  />
                  <T x={104 + j * 47} y={63 + i * 40} align="middle" mono>
                    {id}
                  </T>
                  {id === 8 && step === 2 && <Wire d={`M185 ${66 + i * 40}l26-17`} color={rust} />}
                </g>
              );
            })}
          </g>
        );
      })}
      {step > 0 && (
        <>
          <path
            d="M234 47q18 0 18 15v7q1 8 13 9-12 1-13 10v6q0 14-18 14"
            fill="none"
            stroke={plum}
            strokeWidth={2}
          />
          <BoxLabel x={279} y={63} w={78} fill={mint} stroke={green}>
            {step === 1 ? "5 and 8" : "5 only"}
          </BoxLabel>
        </>
      )}
      {step === 2 && (
        <T x={91} y={137} size={11} color={rust}>
          Product 8 retired at revision 12
        </T>
      )}
      <Caption>
        {
          [
            "Each term points to a sorted list of product IDs",
            "Intersect both lists before ranking candidates",
            "The indexed retirement removes 8 from results",
          ][step]
        }
      </Caption>
    </>
  );
}
export const designContentCases = {
  "design-url-shortener": Redirect,
  "design-chat": ChatSync,
  "design-feed": Feed,
  "design-media": Video,
  "design-search": ProductSearch,
};
