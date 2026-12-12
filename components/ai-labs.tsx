import { useState } from "react";
import { Reset, Slider } from "./lab-controls";

function format(value: number) {
  if (value !== 0 && Math.abs(value) < 0.0001) return value.toExponential(2);
  return String(Number(value.toFixed(4)));
}

function LossLab() {
  const [rate, setRate] = useState(0.25);
  const [step, setStep] = useState(1);
  const weights = [0];
  for (let i = 0; i < step; i++)
    weights.push(weights[i] - rate * 2 * (weights[i] - 3));
  const w = weights[step];
  const loss = weights.map((v) => (v - 3) ** 2);
  const max = Math.max(...loss);
  return (
    <>
      <p>
        Predict one number, w, with a target of 3. Every update subtracts the
        learning rate times the slope 2(w − 3). Change the rate to rerun the
        same number of updates from zero.
      </p>
      <Slider
        label="Learning rate"
        min={0.05}
        max={1.1}
        step={0.05}
        value={rate}
        display={rate.toFixed(2)}
        onChange={setRate}
      />
      <Slider label="Updates" min={1} max={6} value={step} onChange={setStep} />
      <div className="loss-series" aria-label="Squared error by update">
        {loss.map((v, i) => (
          <div key={i}>
            <span>{format(v)}</span>
            <i style={{ height: (v / max) * 80 + "px" }} />
            {i === 0 ? "Start" : "#" + i}
          </div>
        ))}
      </div>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>
          w ≈ {format(w)} · Loss ≈ {format(loss[step])}
        </strong>
        <span>
          {rate === 1
            ? "Each update flips the sign of the error. The loss stays at nine."
            : rate > 1
              ? "Every step overshoots by more than the previous error. The loss is growing."
              : rate === 0.5
                ? "The first step lands on 3. The slope is now zero."
                : rate > 0.5
                  ? "The estimate crosses the target each step, getting closer from alternating sides."
                  : "The gap shrinks at each step. Try a learning rate of 1 to see why larger steps can stall."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setRate(0.25);
          setStep(1);
        }}
      />
    </>
  );
}

const cases = [
  { score: 0.9, positive: true },
  { score: 0.8, positive: false },
  { score: 0.7, positive: true },
  { score: 0.4, positive: true },
  { score: 0.3, positive: false },
  { score: 0.1, positive: false },
];
const totalPositive = cases.filter((c) => c.positive).length;
function ThresholdLab() {
  const [threshold, setThreshold] = useState(0.7);
  const flagged = cases.filter((c) => c.score >= threshold);
  const found = flagged.filter((c) => c.positive).length;
  return (
    <>
      <p>
        Each sign shows the actual class. The system flags scores at or above
        the threshold. Try 0.7, then 0.4. Which new case changes the precision?
      </p>
      <Slider
        label="Threshold"
        min={0}
        max={1}
        step={0.1}
        value={threshold}
        display={threshold.toFixed(1)}
        onChange={setThreshold}
      />
      <div className="score-strip">
        {cases.map((c) => (
          <div key={c.score} data-flagged={c.score >= threshold}>
            <strong>{c.positive ? "+" : "−"}</strong>
            {c.score.toFixed(1)}
            <small>{c.score >= threshold ? "Flag" : "Skip"}</small>
          </div>
        ))}
      </div>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>
          Precision{" "}
          {flagged.length ? found + "/" + flagged.length : "undefined"} · Recall{" "}
          {found}/{totalPositive}
        </strong>
        <span>
          {flagged.length
            ? "Of " +
              flagged.length +
              " flagged, " +
              found +
              " are true positives and " +
              (flagged.length - found) +
              " are false positives."
            : "No cases are flagged, so precision has a zero denominator."}{" "}
          Missed positives · {totalPositive - found}.
        </span>
      </div>
      <Reset onClick={() => setThreshold(0.7)} />
    </>
  );
}

const probabilities = [0.6, 0.3, 0.1];
function percent(v: number) {
  return (100 * v).toFixed(1) + "%";
}
function DecodingLab() {
  const [temperature, setTemperature] = useState(1);
  const [topP, setTopP] = useState(0.85);
  // Positive temperatures preserve rank, so these tokens remain in descending order.
  const powered = probabilities.map((p) => Math.pow(p, 1 / temperature));
  const total = powered.reduce((sum, p) => sum + p, 0);
  const scaled = powered.map((p) => p / total);
  let mass = 0;
  const retained = scaled.map((p) => {
    if (mass + 1e-12 >= topP) return 0;
    mass += p;
    return p;
  });
  const result = retained.map((p) => p / mass);
  return (
    <>
      <p>
        Start with A at 60%, B at 30% and C at 10%. Raise each probability to
        the power 1/T and normalize. Keep the smallest leading set that reaches
        top-p, then normalize again.
      </p>
      <Slider
        label="Temperature (T)"
        min={0.25}
        max={2}
        step={0.05}
        value={temperature}
        display={temperature.toFixed(2)}
        onChange={setTemperature}
      />
      <Slider
        label="Top-p"
        min={0.05}
        max={1}
        step={0.05}
        value={topP}
        display={topP.toFixed(2)}
        onChange={setTopP}
      />
      <table className="transition-table token-table">
        <caption>Next-token probabilities</caption>
        <thead>
          <tr>
            <th scope="col">Token</th>
            <th scope="col">After T</th>
            <th scope="col">After top-p</th>
          </tr>
        </thead>
        <tbody>
          {result.map((p, i) => (
            <tr key={i}>
              <th scope="row">{"ABC"[i]}</th>
              {[scaled[i], p].map((value, index) => (
                <td key={index}>
                  {percent(value)}
                  <i aria-hidden="true" style={{ width: percent(value) }} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>Retained mass · {percent(mass)}</strong>
        <span>
          {result[1] === 0
            ? "Only A remains. Every sample picks A."
            : result[2] === 0
              ? "Only A and B survive. Their relative odds stay the same."
              : "All three tokens survive. The cutoff leaves this distribution unchanged."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setTemperature(1);
          setTopP(0.85);
        }}
      />
    </>
  );
}

function ContextLab() {
  const [passages, setPassages] = useState(2);
  const [reserve, setReserve] = useState(800);
  const fixed = 1600,
    windowSize = 4000,
    used = fixed + 700 * passages + reserve;
  const free = windowSize - used;
  const remove = Math.ceil(-free / 700);
  const scale = Math.max(used, windowSize);
  return (
    <>
      <p>
        Fit instructions, messages, evidence and a reply into 4,000 tokens. The
        first 1,600 are fixed. Each complete passage uses 700, including its
        source label. The dashed line marks the window limit.
      </p>
      <Slider
        label="Passages"
        min={0}
        max={5}
        value={passages}
        onChange={setPassages}
      />
      <Slider
        label="Reply reserve"
        min={100}
        max={2000}
        step={100}
        value={reserve}
        display={reserve + " tokens"}
        onChange={setReserve}
      />
      <div className="context-meter" aria-hidden="true">
        {[fixed, 700 * passages, reserve].map((v, i) => (
          <i key={i} style={{ width: (100 * v) / scale + "%" }} />
        ))}
        <b style={{ left: (100 * windowSize) / scale + "%" }} />
      </div>
      <div className="context-legend">
        <span>Fixed · {fixed}</span>
        <span>Evidence · {700 * passages}</span>
        <span>Reply · {reserve}</span>
      </div>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>
          {used} / 4,000 tokens · {Math.abs(free)} {free < 0 ? "over" : "free"}
        </strong>
        <span>
          {free < 0
            ? "To keep this reply size, remove at least " +
              remove +
              (remove === 1 ? " complete passage." : " complete passages.")
            : free >= 700
              ? "Another complete passage fits at this reply size."
              : "A further passage would exceed the window by " +
                (700 - free) +
                " tokens."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setPassages(2);
          setReserve(800);
        }}
      />
    </>
  );
}

export const aiLabs = {
  "ai-loss": LossLab,
  "ai-thresholds": ThresholdLab,
  "ai-decoding": DecodingLab,
  "ai-context": ContextLab,
};
