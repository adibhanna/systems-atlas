import { useState } from "react";
import { Reset } from "./lab-controls";

type Call = "Search" | "Read" | "Timeout";
function ControllerLab() {
  const [calls, setCalls] = useState<Call[]>([]);
  const hasId = calls.includes("Search");
  const verified = calls.includes("Read");
  const remaining = 2 - calls.length;
  const stopped = verified || remaining === 0;
  const next = hasId ? "Read" : "Search";
  const results = {
    Search: "Index returned document P5. Its contents are still unknown.",
    Read: "P5 says the return period is 14 days. Evidence verified.",
    Timeout: "The call timed out with no new evidence. It still used a call.",
  };
  return (
    <>
      <p>
        Find the return period in a simulated policy index. The controller
        allows two tool calls. Try a timeout on either call, then reset and try
        the successful route.
      </p>
      <ol className="agent-trace">
        {["Search", "Read"].map((_, i) => (
          <li
            key={i}
            aria-current={i === calls.length && !stopped ? "step" : undefined}
          >
            <strong>
              Call {i + 1} ·{" "}
              {calls[i] ?? (i === calls.length ? next : "Pending")}
            </strong>
            <span>
              {calls[i]
                ? results[calls[i]]
                : i === calls.length
                  ? hasId
                    ? "Open document P5 and check the passage."
                    : "Find a document ID in the allowed index."
                  : "The next action depends on the first result."}
            </span>
          </li>
        ))}
      </ol>
      <div className="lab-inputs">
        <button
          className="btn btn-primary"
          disabled={stopped}
          onClick={() => setCalls([...calls, next])}
        >
          {stopped ? "Run ended" : hasId ? "Read P5" : "Search index"}
        </button>
        <button
          className="btn btn-secondary"
          disabled={stopped}
          onClick={() => setCalls([...calls, "Timeout"])}
        >
          Simulate timeout
        </button>
      </div>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>
          {verified
            ? "Verified · 14 days"
            : stopped
              ? "Incomplete"
              : "In progress"}{" "}
          · {remaining} {remaining === 1 ? "call" : "calls"} left
        </strong>
        <span>
          {verified
            ? "The host checks the passage before applying the budget stop. The final call supplied the answer."
            : stopped
              ? "The budget is exhausted without evidence. Stop and report the gap."
              : hasId
                ? "A document ID alone does not support an answer."
                : "The host needs a source and a supporting passage."}
        </span>
      </div>
      <Reset onClick={() => setCalls([])} />
    </>
  );
}

type Resolution = "recorded" | "unknown" | "reconciled" | "duplicate";
const histories = {
  recorded: [
    "Intent recorded",
    "No tasks",
    "The controller persists the intended operation and its key K9 before calling the service.",
  ],
  unknown: [
    "Outcome unknown",
    "Task 51 · K9",
    "The service saved task 51 but the reply was lost. Only the service knows what happened. Choose how to recover.",
  ],
  reconciled: [
    "Confirmed · task 51",
    "Task 51 · K9",
    "Lookup by K9 returned task 51. Its details match the recorded intent, so the controller can finish without another write.",
  ],
  duplicate: [
    "Confirmed · task 52",
    "Task 51 · K9 and task 52 · K10",
    "The fresh key identified a second operation. The controller saw one successful reply while the service stored two tasks. Reset and reconcile K9 to avoid the duplicate.",
  ],
};
function RecoveryLab() {
  const [state, setState] = useState<Resolution>("recorded");
  const [controller, service, result] = histories[state];
  return (
    <>
      <p>
        One user asks for one task. In this simulation the service keeps a
        durable record per operation key. Compare the controller’s knowledge
        with what the service actually stored.
      </p>
      <div className="recovery-view">
        <div>
          <span>Controller</span>
          <strong>{controller}</strong>
        </div>
        <div>
          <span>Task service</span>
          <strong>{service}</strong>
        </div>
      </div>
      <div className="lab-inputs">
        {state === "recorded" && (
          <button
            className="btn btn-primary"
            onClick={() => setState("unknown")}
          >
            Create with K9 and lose reply
          </button>
        )}
        {state === "unknown" && (
          <>
            <button
              className="btn btn-primary"
              onClick={() => setState("reconciled")}
            >
              Look up K9
            </button>
            <button
              className="btn btn-secondary"
              onClick={() => setState("duplicate")}
            >
              Retry with new key K10
            </button>
          </>
        )}
      </div>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>
          {state === "recorded"
            ? "Ready"
            : state === "unknown"
              ? "Timeout"
              : state === "duplicate"
                ? "Duplicate · 2 tasks"
                : "Recovered · 1 task"}
        </strong>
        <span>{result}</span>
      </div>
      <Reset onClick={() => setState("recorded")} />
    </>
  );
}

export const agentLabs = {
  "ai-orchestration": ControllerLab,
  "ai-recovery": RecoveryLab,
};
