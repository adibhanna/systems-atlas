"use client";

import { useState } from "react";
import { experimentTitles, type ExperimentId } from "@/lib/experiments";
import { ArrowRight, Check, SlidersHorizontal, X } from "lucide-react";

import { Reset } from "./lab-controls";
import { agentLabs } from "./agent-labs";
import { aiLabs } from "./ai-labs";
import { advancedLabs } from "./advanced-labs";
import { patternLabs } from "./pattern-labs";

function QuorumLab() {
  const [online, setOnline] = useState([true, true, true, true, true]);
  const count = online.filter(Boolean).length;
  return (
    <>
      <p>
        Toggle voters in a five-node cluster. Each reachable voter can
        acknowledge one proposal in this round.
      </p>
      <div className="voter-row">
        {online.map((up, i) => (
          <button
            key={i}
            aria-pressed={up}
            aria-label={"Node " + (i + 1) + (up ? " online" : " offline")}
            className={"voter " + (up ? "up" : "")}
            onClick={() => setOnline(online.map((v, j) => (i === j ? !v : v)))}
          >
            {up ? <Check size={19} /> : <X size={19} />}
            <span>Node {i + 1}</span>
            <small>{up ? "Online" : "Offline"}</small>
          </button>
        ))}
      </div>
      <div className="lab-outcome" role="status">
        <strong>{count} of 5 reachable</strong>
        <span>
          {count >= 3
            ? "A majority is available."
            : "The group must wait for more voters."}{" "}
          Three are required.
        </span>
      </div>
      <Reset onClick={() => setOnline([true, true, true, true, true])} />
    </>
  );
}
function hashPair(key: string) {
  let a = 2166136261,
    b = 5381;
  for (const ch of key) {
    const code = ch.codePointAt(0)!;
    a = Math.imul(a ^ code, 16777619);
    b = Math.imul(b, 33) ^ code;
  }
  return [(a >>> 0) % 16, (b >>> 0) % 16];
}
function BloomLab() {
  const [keys, setKeys] = useState<string[]>([]);
  const [value, setValue] = useState("fern");
  const [checked, setChecked] = useState<{
    key: string;
    message: string;
  } | null>(null);
  const bits = new Set(keys.flatMap(hashPair));
  const query = value.trim();
  const active = query ? hashPair(query) : [];
  function check() {
    const maybe = active.every((x) => bits.has(x));
    const message = !maybe
      ? "Definitely absent. At least one selected bit is zero."
      : keys.includes(query)
        ? "Possibly present. The exact set confirms this key was added."
        : "Possibly present. The exact set has no such key, so this is a false positive.";
    setChecked({ key: query, message });
  }
  return (
    <>
      <p>
        Add words to a 16-bit filter, then check another word. Outlined cells
        show the two hash positions for the current input.
      </p>
      <div className="bit-grid">
        {Array.from({ length: 16 }, (_, i) => (
          <div
            className={
              (bits.has(i) ? "on " : "") + (active.includes(i) ? "pointed" : "")
            }
            key={i}
          >
            <b>{bits.has(i) ? 1 : 0}</b>
            <small>{i}</small>
          </div>
        ))}
      </div>
      <div className="lab-inputs">
        <label className="lab-field">
          Key
          <input
            value={value}
            maxLength={64}
            onChange={(e) => {
              setValue(e.target.value);
              setChecked(null);
            }}
          />
        </label>
        <button
          className="btn btn-secondary"
          disabled={!query}
          onClick={() => {
            setKeys((prev) => (prev.includes(query) ? prev : [...prev, query]));
            setChecked({
              key: query,
              message: "Added. Both selected positions are set to one.",
            });
          }}
        >
          Add key
        </button>
        <button className="btn btn-primary" disabled={!query} onClick={check}>
          Check key
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => {
            setKeys(["fern", "bloom"]);
            setValue("iris");
            setChecked(null);
          }}
        >
          Load collision example
        </button>
      </div>
      <p className="lab-status">
        Stored keys&nbsp;· {keys.length ? keys.join(", ") : "none"}
        <br />
        {query && (
          <>
            Hash positions for {query}&nbsp;· {active.join(" and ")}
          </>
        )}
      </p>
      <div className="lab-outcome" role="status">
        <strong>{checked ? checked.key : keys.length + " keys added"}</strong>
        <span>
          {checked
            ? checked.message
            : keys.length
              ? "Check the key against the highlighted bits. Does it appear in the stored set?"
              : "Load the collision example to see how fern sets bit 4 and bloom sets bit 6. Then check iris, which uses both positions."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setKeys([]);
          setValue("fern");
          setChecked(null);
        }}
      />
    </>
  );
}

function BalanceLab() {
  const [policy, setPolicy] = useState("Round robin");
  const [queues, setQueues] = useState([3, 1, 0]);
  const [next, setNext] = useState(0);
  const [event, setEvent] = useState(
    "Three workers start with different amounts of work.",
  );
  function send() {
    const selected =
      policy === "Round robin" ? next : queues.indexOf(Math.min(...queues));
    setQueues(queues.map((q, i) => q + (i === selected ? 1 : 0)));
    if (policy === "Round robin") setNext((selected + 1) % 3);
    setEvent(
      "New request routed to worker " +
        String.fromCharCode(65 + selected) +
        ".",
    );
  }
  return (
    <>
      <p>
        Each unfinished request holds one active connection here. Workers have
        equal weight and each busy worker finishes one request per tick. A
        policy change affects new arrivals. Reset the workload between runs to
        compare the same burst.
      </p>
      <div className="segment-tabs">
        {["Round robin", "Least connections"].map((p) => (
          <button
            key={p}
            aria-pressed={policy === p}
            className={policy === p ? "active" : ""}
            onClick={() => setPolicy(p)}
          >
            {p}
          </button>
        ))}
      </div>
      <div className="worker-list">
        {queues.map((q, i) => (
          <div className="worker" key={i}>
            <span>Worker {String.fromCharCode(65 + i)}</span>
            <div className="worker-track">
              <i style={{ width: (100 * q) / Math.max(6, ...queues) + "%" }} />
            </div>
            <b>{q} active</b>
          </div>
        ))}
      </div>
      <div className="lab-inputs">
        <button className="btn btn-primary" onClick={send}>
          Send request <ArrowRight size={14} />
        </button>
        <button
          className="btn btn-secondary"
          disabled={!queues.some(Boolean)}
          onClick={() => {
            setQueues(queues.map((q) => Math.max(0, q - 1)));
            setEvent("Each busy worker completed one request.");
          }}
        >
          Process one tick
        </button>
      </div>
      <p className="lab-status" role="status">
        {event}
      </p>
      <Reset
        onClick={() => {
          setQueues([3, 1, 0]);
          setNext(0);
          setEvent("Initial workload restored.");
        }}
      />
    </>
  );
}

function ResilienceLab() {
  const [zones, setZones] = useState([true, true, true]),
    [shed, setShed] = useState(false);
  const capacity = zones.filter(Boolean).length * 50;
  const optional = shed ? 0 : 45;
  // Both traffic classes share capacity proportionally until optional work is disabled.
  const checkout = Math.min(90, Math.floor((90 * capacity) / (90 + optional)));
  return (
    <>
      <p>
        Each zone handles 50 requests per second. Checkout needs 90 and
        recommendations need 45. Both share available capacity proportionally
        until recommendations are suspended.
      </p>
      <div className="voter-row">
        {zones.map((up, i) => (
          <button
            key={i}
            className={"voter " + (up ? "up" : "")}
            aria-pressed={up}
            onClick={() => setZones(zones.map((v, j) => (i === j ? !v : v)))}
          >
            {up ? <Check size={18} /> : <X size={18} />}
            <span>Zone {String.fromCharCode(65 + i)}</span>
            <small>{up ? "Serving" : "Offline"}</small>
          </button>
        ))}
      </div>
      <label className="lab-toggle">
        <input
          type="checkbox"
          checked={shed}
          onChange={(e) => setShed(e.target.checked)}
        />{" "}
        Suspend optional recommendations
      </label>
      <div className="lab-outcome" role="status">
        <strong>{checkout} / 90 checkouts per second</strong>
        <span>
          {capacity} requests/s of capacity for {90 + optional} requests/s of
          demand.
        </span>
      </div>
      <Reset
        onClick={() => {
          setZones([true, true, true]);
          setShed(false);
        }}
      />
    </>
  );
}

function ClockLab() {
  const [a, setA] = useState(0),
    [b, setB] = useState(0),
    [message, setMessage] = useState<number | null>(null);
  return (
    <>
      <p>
        Make a local event on either server, then send and deliver a timestamped
        message. Each receive advances beyond both counters.
      </p>
      <div className="counter-row">
        <div>
          <small>Server A</small>
          <strong>{a}</strong>
        </div>
        <div>
          <small>Message</small>
          <strong>{message ?? "—"}</strong>
        </div>
        <div>
          <small>Server B</small>
          <strong>{b}</strong>
        </div>
      </div>
      <div className="lab-inputs">
        <button
          className="btn btn-secondary"
          onClick={() => setA((v) => v + 1)}
        >
          Tick A
        </button>
        <button
          className="btn btn-secondary"
          onClick={() => setB((v) => v + 1)}
        >
          Tick B
        </button>
        <button
          className="btn btn-primary"
          disabled={message !== null}
          onClick={() => {
            setMessage(a + 1);
            setA(a + 1);
          }}
        >
          Send A → B
        </button>
        <button
          className="btn btn-secondary"
          disabled={message === null}
          onClick={() => {
            if (message !== null) setB(Math.max(b, message) + 1);
            setMessage(null);
          }}
        >
          Deliver
        </button>
      </div>
      <p className="lab-status" role="status">
        {message === null
          ? "No message in flight."
          : "On delivery B will advance to " + (Math.max(b, message) + 1) + "."}
      </p>
      <Reset
        onClick={() => {
          setA(0);
          setB(0);
          setMessage(null);
        }}
      />
    </>
  );
}

function RiskLab() {
  const [likelihood, setLikelihood] = useState(2),
    [impact, setImpact] = useState(5);
  return (
    <>
      <p>
        Move each slider from 1 (low) to 5 (high). Compare a rare, severe
        disruption with a frequent, smaller one. The score helps order drills on
        these illustrative scales. It cannot tell you the expected loss.
      </p>
      <table className="risk-matrix">
        <caption>
          Impact increases upward · Likelihood increases to the right
        </caption>
        <thead>
          <tr>
            <th scope="col">Impact</th>
            {[1, 2, 3, 4, 5].map((value) => (
              <th key={value} scope="col" aria-label={"Likelihood " + value}>
                {value}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {[5, 4, 3, 2, 1].map((i) => (
            <tr key={i}>
              <th scope="row">{i}</th>
              {[1, 2, 3, 4, 5].map((l) => (
                <td
                  key={l}
                  aria-current={(i === impact && l === likelihood) || undefined}
                  style={{
                    backgroundColor: `color-mix(in srgb, #ba522b ${i * l * 2}%, #f9f4e6)`,
                  }}
                >
                  {i * l}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="risk-sliders">
        {[
          { name: "Likelihood", value: likelihood, set: setLikelihood },
          { name: "Impact", value: impact, set: setImpact },
        ].map((s) => (
          <label key={s.name}>
            {s.name}
            <input
              type="range"
              min="1"
              max="5"
              value={s.value}
              onChange={(e) => s.set(Number(e.target.value))}
            />
            <output>{s.value}</output>
          </label>
        ))}
      </div>
      <div className="lab-outcome" role="status">
        <strong>Priority score {likelihood * impact}</strong>
        <span>
          Likelihood {likelihood} × impact {impact}. Equal scores can hide
          different consequences. Record your assumptions and check shared
          dependencies before choosing a response.
        </span>
      </div>
    </>
  );
}

function ReplicationLab() {
  const [logs, setLogs] = useState([0, 0, 0]);
  const [links, setLinks] = useState([true, true]);
  const committed = Math.max(logs[1], logs[2]);
  function append() {
    const tail = logs[0] + 1;
    setLogs([tail, ...links.map((up, i) => (up ? tail : logs[i + 1]))]);
  }
  function toggle(i: number) {
    const next = links.map((v, j) => (j === i ? !v : v));
    setLinks(next);
    if (next[i]) setLogs(logs.map((v, j) => (j === i + 1 ? logs[0] : v)));
  }
  return (
    <>
      <p>
        Append an entry or pause a replication link. This three-node model
        commits a write as soon as the leader and one follower have stored it.
        Restoring a link catches that follower up.
      </p>
      <div className="replica-logs">
        {logs.map((n, i) => (
          <div className="replica-line" key={i}>
            <span>{["Leader", "Follower A", "Follower B"][i]}</span>
            <div className="log-cells" aria-label={n + " entries"}>
              {Array.from({ length: Math.min(6, n) }, (_, j) => {
                const value = n - Math.min(6, n) + j + 1;
                return (
                  <i
                    key={value}
                    className={value <= committed ? "committed" : ""}
                  >
                    {value}
                  </i>
                );
              })}
              {!n && <small>Empty log</small>}
            </div>
            {i > 0 && (
              <button
                className="link-switch"
                aria-pressed={links[i - 1]}
                onClick={() => toggle(i - 1)}
                aria-label={
                  (links[i - 1] ? "Pause" : "Restore") +
                  " link to follower " +
                  (i === 1 ? "A" : "B")
                }
              >
                {links[i - 1] ? "Linked" : "Paused"}
              </button>
            )}
          </div>
        ))}
      </div>
      <div className="lab-inputs">
        <button className="btn btn-primary" onClick={append}>
          Append a write <ArrowRight size={15} />
        </button>
        <span className="lab-status" role="status">
          Committed through entry {committed}.
        </span>
      </div>
      <Reset
        onClick={() => {
          setLogs([0, 0, 0]);
          setLinks([true, true]);
        }}
      />
    </>
  );
}

function CapacityLab() {
  const [peak, setPeak] = useState(6);
  const [spare, setSpare] = useState(true);
  const rate = 100 * peak;
  const healthy = Math.ceil(rate / 150);
  const fleet = healthy + Number(spare);
  return (
    <>
      <p>
        Start with 100 requests/s on average. One instance can handle 150
        requests/s at the planned utilization. Change the peak and decide
        whether the fleet must survive an instance loss.
      </p>
      <label className="design-slider">
        Peak multiplier <strong>{peak}×</strong>
        <input
          type="range"
          min={1}
          max={12}
          value={peak}
          onChange={(e) => setPeak(Number(e.target.value))}
          aria-label="Peak traffic multiplier"
          aria-valuetext={peak + " times average traffic"}
        />
      </label>
      <label className="design-toggle">
        <input
          type="checkbox"
          checked={spare}
          onChange={(e) => setSpare(e.target.checked)}
        />{" "}
        Reserve one spare instance
      </label>
      <div className="design-fleet" aria-hidden="true">
        {Array.from({ length: fleet }, (_, i) => (
          <i key={i} className={i === healthy ? "spare" : ""} />
        ))}
      </div>
      <div className="design-result" aria-live="polite" aria-atomic="true">
        <strong>
          {fleet} {fleet === 1 ? "instance" : "instances"}
        </strong>
        <span>
          {rate} peak requests/s ÷ 150, rounded up, needs {healthy} healthy.{" "}
          {spare
            ? "One additional instance covers a failure."
            : "All provisioned instances count toward the peak requirement."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setPeak(6);
          setSpare(true);
        }}
      />
    </>
  );
}
function CacheLoadLab() {
  const [hit, setHit] = useState(95);
  const misses = (100 - hit) * 10;
  return (
    <>
      <p>
        The service receives 1,000 reads/s. Each miss reaches the origin once,
        and the origin can sustain 150 reads/s. Move the hit ratio to see when
        its capacity runs out.
      </p>
      <label className="design-slider">
        Cache hit ratio <strong>{hit}%</strong>
        <input
          type="range"
          min={0}
          max={100}
          value={hit}
          onChange={(e) => setHit(Number(e.target.value))}
          aria-label="Cache hit ratio"
          aria-valuetext={hit + " percent"}
        />
      </label>
      <div className="design-cache-bar" aria-hidden="true">
        <i style={{ width: hit + "%" }} />
      </div>
      <div className="design-result" aria-live="polite" aria-atomic="true">
        <strong>{misses} origin reads/s</strong>
        <span>
          {1000 - misses} reads/s served from cache.{" "}
          {misses > 150
            ? misses - 150 + " reads/s above origin capacity."
            : misses === 150
              ? "The origin is exactly at capacity."
              : 150 - misses + " reads/s of origin headroom remain."}
        </span>
      </div>
      <Reset onClick={() => setHit(95)} />
    </>
  );
}

const experiments: Record<ExperimentId, React.ComponentType> = {
  ...agentLabs,
  ...aiLabs,
  ...advancedLabs,
  ...patternLabs,
  "leader-and-followers": ReplicationLab,
  "majority-quorum": QuorumLab,
  "bloom-filters": BloomLab,
  "load-balancing": BalanceLab,
  "design-for-resilience": ResilienceLab,
  "lamport-clock": ClockLab,
  "disaster-risk-assessment-matrix": RiskLab,
  "design-capacity": CapacityLab,
  "design-caching": CacheLoadLab,
};
export function Lab({ slug }: { slug: ExperimentId }) {
  const Experiment = experiments[slug];
  return (
    <section id="experiment" className="lab-panel">
      <div className="eyebrow">
        <SlidersHorizontal size={14} /> Try it yourself
      </div>
      <h2>{experimentTitles[slug]}</h2>
      <Experiment />
    </section>
  );
}
