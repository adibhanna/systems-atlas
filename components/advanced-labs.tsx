import { useState } from "react";
import { Reset, Slider } from "./lab-controls";

function Toggle({
  value,
  change,
  children,
}: {
  value: boolean;
  change: (value: boolean) => void;
  children: React.ReactNode;
}) {
  return (
    <label className="design-toggle">
      <input
        type="checkbox"
        checked={value}
        onChange={(e) => change(e.currentTarget.checked)}
      />
      {children}
    </label>
  );
}

// Two-sided exact McNemar test, conditioning on the discordant pairs.
function exactProbability(wins: number, losses: number) {
  const n = wins + losses;
  let term = 2 ** -n,
    tail = term;
  for (let i = 1; i <= Math.min(wins, losses); i++) {
    term *= (n - i + 1) / i;
    tail += term;
  }
  return Math.min(1, 2 * tail);
}
function PairedEval() {
  const [losses, setLosses] = useState(6),
    [critical, setCritical] = useState(false);
  const wins = losses + 8,
    p = exactProbability(wins, losses);
  return (
    <>
      <p>
        Keep both scores fixed at 78 and 86 passes on the same 100 tasks. Move
        cases between cells to see how much the two systems disagree. Assume
        independent tasks and a single planned comparison.
      </p>
      <Slider
        label="Regressions"
        min={0}
        max={14}
        value={losses}
        onChange={(v) => {
          setLosses(v);
          if (v === 0) setCritical(false);
        }}
      />
      <table className="transition-table">
        <caption>Paired outcomes on the release set</caption>
        <thead>
          <tr>
            <th scope="col">Baseline</th>
            <th scope="col">New pass</th>
            <th scope="col">New fail</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <th scope="row">Pass</th>
            <td>{78 - losses} both pass</td>
            <td>{losses} lost</td>
          </tr>
          <tr>
            <th scope="row">Fail</th>
            <td>{wins} fixed</td>
            <td>{14 - losses} both fail</td>
          </tr>
        </tbody>
      </table>
      {losses > 0 && (
        <Toggle value={critical} change={setCritical}>
          One regression violates a required privacy check
        </Toggle>
      )}
      <div role="status" className="lab-outcome">
        <strong>+8 points · Exact p = {p.toFixed(4)}</strong>
        <span>
          Of {wins + losses} disagreements, {wins} favor the candidate. Under
          equal odds, sum the probabilities of {losses} or fewer and {wins} or
          more wins.
        </span>
        <span>
          {critical
            ? "Block the release. The privacy requirement applies independently of any score gain."
            : p < 0.05
              ? "The change clears the 0.05 threshold. Check impact, subgroup results and operational limits before rollout."
              : "The change misses the 0.05 threshold. Collect more independent cases under a new evaluation plan. This result does not prove a tie."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setLosses(6);
          setCritical(false);
        }}
      />
    </>
  );
}

function Budget({
  items,
  limit,
}: {
  items: [string, number][];
  limit: number;
}) {
  const total = items.reduce((t, [, n]) => t + n, 0);
  const width = Math.max(total, limit);
  return (
    <figure className="budget-figure">
      <div aria-hidden="true">
        {items.map(([key, n]) => (
          <i key={key} style={{ width: (100 * n) / width + "%" }} />
        ))}
        <b style={{ left: (100 * limit) / width + "%" }} />
      </div>
      <figcaption>
        {items.map(([name, value]) => (
          <span key={name}>
            {name} · {value}
          </span>
        ))}
        <span>Limit · {limit}</span>
      </figcaption>
    </figure>
  );
}
function Inference() {
  const [tokens, setTokens] = useState(8192),
    [requests, setRequests] = useState(8);
  const cost = tokens / 8192,
    demand = cost * requests,
    capacity = Math.floor(8 / cost);
  return (
    <>
      <p>
        Place requests on a 24 GiB worker. Reserve 16 GiB for weights and
        runtime. Each retained token takes 128 KiB in this model. Assume
        separate caches, equal reservations and no fragmentation.
      </p>
      <Slider
        label="Tokens per session"
        min={1024}
        max={16384}
        step={1024}
        value={tokens}
        onChange={setTokens}
      />
      <Slider
        label="Sessions requested"
        min={1}
        max={16}
        value={requests}
        onChange={setRequests}
      />
      <Budget
        items={[
          ["Fixed GiB", 16],
          ["Cache GiB", demand],
        ]}
        limit={24}
      />
      <div className="lab-outcome" role="status">
        <strong>
          {16 + demand} GiB requested · {Math.min(capacity, requests)} admitted
          · {Math.max(0, requests - capacity)} queued
        </strong>
        <span>
          {tokens} × 128 KiB = {cost} GiB each. Dividing 8 GiB by this cost and
          rounding down leaves room for {capacity} sessions.{" "}
          {demand > 8
            ? "Queue the excess or route it to another worker."
            : "Check compute and latency separately before increasing concurrency."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setRequests(8);
          setTokens(8192);
        }}
      />
    </>
  );
}

function Context() {
  const [compact, setCompact] = useState(false),
    [reply, setReply] = useState(768),
    [stale, setStale] = useState(false);
  const history = compact ? 384 : 1536,
    available = 4096 - 1280 - reply - history,
    free = available - 640;
  return (
    <>
      <p>
        A return question needs a general rule and an exception together. Try
        fitting both passages into 4,096 tokens. Then check what happens if an
        earlier summary still describes a standard order.
      </p>
      <Slider
        label="Output reserve"
        min={256}
        max={2048}
        step={128}
        value={reply}
        onChange={setReply}
      />
      <div className="course-toggles">
        <Toggle
          value={compact}
          change={(v) => {
            setCompact(v);
            setStale(false);
          }}
        >
          Replace the transcript with reviewed state
        </Toggle>
        {compact && (
          <Toggle value={stale} change={setStale}>
            The order changed after the summary was saved
          </Toggle>
        )}
      </div>
      <Budget
        items={[
          ["Fixed", 1280],
          ["History", history],
          ["Evidence", 640],
          ["Reply", reply],
        ]}
        limit={4096}
      />
      <div className="lab-outcome" role="status">
        <strong>
          {free >= 0 ? free + " tokens left" : -free + " tokens over budget"}
        </strong>
        <span>
          {stale
            ? "Discard the stale summary. Reload the current order, rebuild state and count again. A fitting prompt can still be wrong."
            : free < 0
              ? "The full evidence pair needs 640 tokens. Compress older turns or shorten the reply allowance if a complete answer still fits. Keep the exception attached."
              : "Both passages fit. Verify the current revision and count the serialized request with its wrappers before sending it."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setCompact(false);
          setReply(768);
          setStale(false);
        }}
      />
    </>
  );
}

function Retrieval() {
  const [hybrid, setHybrid] = useState(true),
    [rerank, setRerank] = useState(false),
    [slots, setSlots] = useState(2);
  const found = hybrid ? ["A", "B", "C"] : ["A", "B"];
  const ranked = hybrid && rerank ? ["C", "A", "B"] : found;
  const packed = ranked.slice(0, slots);
  const hits = Number(packed.includes("A")) + Number(packed.includes("C"));
  return (
    <>
      <p>
        For a custom order, A sets a 30-day default and C overrides it with a
        seven-day limit. B covers another product. This exercise requires both A
        and C for a supported answer.
      </p>
      <div className="course-toggles">
        <Toggle value={hybrid} change={setHybrid}>
          Combine keyword and vector results to recover C
        </Toggle>
        <Toggle value={rerank} change={setRerank}>
          Rerank by order type before packing
        </Toggle>
      </div>
      <Slider
        label="Passage slots"
        min={1}
        max={3}
        value={slots}
        onChange={setSlots}
      />
      <ol className="passage-flow">
        {(
          [
            ["Retrieved", found],
            ["Ranked", ranked],
            ["In prompt", packed],
          ] as const
        ).map(([stage, ids]) => (
          <li key={stage}>
            <span>{stage}</span>
            {ids.map((id) => (
              <b key={id} className={id === "B" ? "distractor" : ""}>
                {id}
              </b>
            ))}
          </li>
        ))}
      </ol>
      <div className="lab-outcome" role="status">
        <strong>
          Recall at retrieval {hybrid ? 2 : 1}/2 · In prompt {hits}/2
        </strong>
        <span>
          {hits === 2
            ? "Answer with seven days. Cite C for the custom limit and A for the general rule it overrides."
            : !hybrid
              ? "Withhold the answer. C never entered the candidate list. Reranking cannot restore missing evidence."
              : slots === 1
                ? "Withhold the answer. One slot cannot hold both clauses, even with a perfect ranking."
                : "Withhold the answer. Both rules were found, but B displaced C. Rerank or increase the evidence budget."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setHybrid(true);
          setRerank(false);
          setSlots(2);
        }}
      />
    </>
  );
}

function Harness() {
  const [run, setRun] = useState<
    "ready" | "saved" | "down" | "restored" | "done" | "paused"
  >("ready");
  const [changed, setChanged] = useState(false);
  const saved = run !== "ready",
    done = run === "done";
  const messages = {
    ready:
      "Only two reads are allowed. The draft needs an amount and a matching source reference. The worker cannot publish.",
    saved:
      "The amount and the remaining budget are durable. Stop the worker to lose its in-memory transcript.",
    down: "The replacement worker has no conversation history. Reload the checkpoint and compare the invoice revision before spending the last read.",
    restored:
      "Revision 4 still matches. Read only the missing reference. Repeating the first call would leave the draft incomplete.",
    paused:
      "Pause for review. The amount belongs to revision 4. One remaining call cannot establish both fields on revision 5. Request a fresh budget before starting a new run.",
    done: "Both checks pass against revision 4. Return a verified draft. Publishing would require a separately authorized action.",
  };
  return (
    <>
      <p>
        Run R8 reviews invoice 41. Restart the worker after its first read. Try
        once with a stable source and once with a changed invoice.
      </p>
      <dl className="run-ledger">
        {[
          ["Checkpoint", done ? "v3" : saved ? "v2" : "v1"],
          ["Reads left", done ? "0" : saved ? "1" : "2"],
          ["Amount", saved ? "$42 · r4" : "Missing"],
          ["Reference", done ? "41 · r4" : "Missing"],
        ].map(([label, value]) => (
          <div key={label}>
            <dt>{label}</dt>
            <dd>{value}</dd>
          </div>
        ))}
      </dl>
      <div className="lab-outcome" role="status">
        <strong>
          {
            {
              ready: "Ready",
              saved: "Amount saved",
              down: "Worker stopped",
              restored: "State restored",
              paused: "Source changed",
              done: "Draft verified",
            }[run]
          }
        </strong>
        <span>{messages[run]}</span>
      </div>
      {run === "down" && (
        <Toggle value={changed} change={setChanged}>
          Invoice advances to revision 5 during downtime
        </Toggle>
      )}
      <div className="lab-inputs">
        {run === "ready" && (
          <button className="btn btn-primary" onClick={() => setRun("saved")}>
            Read amount and save
          </button>
        )}
        {run === "saved" && (
          <button className="btn btn-primary" onClick={() => setRun("down")}>
            Stop worker
          </button>
        )}
        {run === "down" && (
          <button
            className="btn btn-primary"
            onClick={() => setRun(changed ? "paused" : "restored")}
          >
            Restore checkpoint
          </button>
        )}
        {run === "restored" && (
          <button className="btn btn-primary" onClick={() => setRun("done")}>
            Read reference
          </button>
        )}
        <Reset
          onClick={() => {
            setRun("ready");
            setChanged(false);
          }}
        />
      </div>
    </>
  );
}

export const advancedLabs = {
  "ai-evals": PairedEval,
  "ai-inference": Inference,
  "ai-rag": Retrieval,
  "ai-context-engineering": Context,
  "ai-harness": Harness,
};
