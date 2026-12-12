import { useState } from "react";
import { GateDrawing } from "./scenes/pattern-behavior";
import { Reset, Slider } from "./lab-controls";

const transitions = {
  Locked: {
    Coin: { next: "Unlocked", action: "release", effect: "Release the latch" },
    Push: { next: "Locked", action: "deny", effect: "Deny entry" },
  },
  Unlocked: {
    Coin: { next: "Unlocked", action: "return", effect: "Return the coin" },
    Push: { next: "Locked", action: "admit", effect: "Admit one visitor" },
  },
} as const;
type Mode = keyof typeof transitions;
type Input = keyof (typeof transitions)[Mode];
type Turn = { from: Mode; input: Input };
const initialGate = {
  mode: "Locked" as Mode,
  visitors: 0,
  recent: [] as Turn[],
};

function TurnstileLab() {
  const [{ mode, visitors, recent }, setGate] = useState(initialGate);
  const last = recent.at(-1);
  const rule = last && transitions[last.from][last.input];
  function send(input: Input) {
    const transition = transitions[mode][input];
    setGate({
      mode: transition.next,
      visitors: visitors + Number(transition.action === "admit"),
      recent: [...recent.slice(-4), { from: mode, input }],
    });
  }
  return (
    <>
      <p>
        Can two visitors get through with one coin? Try a push while locked,
        then insert a coin and push twice. Each event follows one row of the
        table.
      </p>
      <svg
        className="gate-drawing"
        viewBox="0 0 400 180"
        role="img"
        aria-label={
          "Turnstile diagram. Active state is " +
          mode +
          ". The table below lists all four transitions."
        }
      >
        <GateDrawing
          event={rule?.action ?? "start"}
          locked={mode === "Locked"}
        />
      </svg>
      <div className="lab-inputs">
        <button className="btn btn-primary" onClick={() => send("Coin")}>
          Insert coin
        </button>
        <button className="btn btn-secondary" onClick={() => send("Push")}>
          Push
        </button>
      </div>
      <div className="lab-outcome" role="status" aria-atomic="true">
        <strong>
          {mode} · {visitors} {visitors === 1 ? "visitor" : "visitors"} admitted
        </strong>
        <span>
          {rule
            ? rule.effect +
              ". Last events in order · " +
              recent.map((t) => t.input).join(" → ")
            : "Waiting for the first event."}
        </span>
      </div>
      <table className="transition-table">
        <caption>Transition rules</caption>
        <thead>
          <tr>
            <th scope="col">From</th>
            <th scope="col">Event</th>
            <th scope="col">To</th>
            <th scope="col">Effect</th>
          </tr>
        </thead>
        <tbody>
          {Object.entries(transitions).flatMap(([from, actions]) =>
            Object.entries(actions).map(([input, row]) => (
              <tr
                key={from + input}
                aria-current={rule === row ? "step" : undefined}
              >
                <td>{from}</td>
                <td>{input}</td>
                <td>{row.next}</td>
                <td>{row.effect}</td>
              </tr>
            )),
          )}
        </tbody>
      </table>
      <Reset onClick={() => setGate(initialGate)} />
    </>
  );
}

function ParallelLab() {
  const [paused, setPaused] = useState(false);
  const [muted, setMuted] = useState(false);
  const playback = paused ? "Paused" : "Playing";
  const sound = muted ? "Muted" : "Audible";
  return (
    <>
      <p>
        Mute the track, pause it, then resume. Follow the active cell. A
        playback event changes the row and a sound event changes the column.
      </p>
      <table className="transition-table state-matrix">
        <caption>Two regions give four possible configurations</caption>
        <thead>
          <tr>
            <td />
            <th scope="col">Audible</th>
            <th scope="col">Muted</th>
          </tr>
        </thead>
        <tbody>
          {["Playing", "Paused"].map((row) => (
            <tr key={row}>
              <th scope="row">{row}</th>
              {["Audible", "Muted"].map((col) => (
                <td
                  key={col}
                  aria-current={
                    (row === playback && col === sound) || undefined
                  }
                >
                  {row === playback && col === sound ? "● Active" : "—"}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
      <div className="lab-inputs">
        <button className="btn btn-primary" onClick={() => setPaused(!paused)}>
          {paused ? "Resume" : "Pause"}
        </button>
        <button className="btn btn-secondary" onClick={() => setMuted(!muted)}>
          {muted ? "Unmute" : "Mute"}
        </button>
      </div>
      <div className="lab-outcome" role="status">
        <strong>
          {playback} + {sound}
        </strong>
        <span>
          {paused
            ? "The track is still. Resume will keep the current sound setting."
            : muted
              ? "The playhead advances in silence."
              : "The playhead advances with sound."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setMuted(false);
          setPaused(false);
        }}
      />
    </>
  );
}

function DecoratorLab() {
  const [outerCounter, setOuterCounter] = useState(false);
  const [size, setSize] = useState(40);
  const counter = "Counter sees " + (outerCounter ? 100 : size) + " bytes";
  const compressor = "Compressor · 100 → " + size + " bytes";
  return (
    <>
      <p>
        One 100-byte input goes through two wrappers. The outer wrapper receives
        it first. Predict what the counter records if you move it outside the
        compressor.
      </p>
      <div className="decorator-stack">
        {outerCounter ? counter : compressor}
        <div>
          {outerCounter ? compressor : counter}
          <div>Store · {size} bytes</div>
        </div>
      </div>
      <Slider
        label="Compressed size"
        value={size}
        min={10}
        max={100}
        step={10}
        display={size + " bytes"}
        onChange={setSize}
      />
      <div className="lab-inputs">
        <button
          className="btn btn-secondary"
          onClick={() => setOuterCounter(!outerCounter)}
        >
          Swap wrappers
        </button>
      </div>
      <div className="lab-outcome" role="status">
        <strong>
          {counter} · {size} stored
        </strong>
        <span>
          {outerCounter
            ? "The counter measures the original message. Changing compression leaves this count unchanged."
            : "The counter measures the compressed output. Its reading follows the stored size."}
        </span>
      </div>
      <Reset
        onClick={() => {
          setOuterCounter(false);
          setSize(40);
        }}
      />
    </>
  );
}

export const patternLabs = {
  "pattern-state-machines": TurnstileLab,
  "pattern-parallel": ParallelLab,
  "pattern-decorator": DecoratorLab,
};
