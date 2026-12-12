import { RotateCcw } from "lucide-react";

export function Reset({ onClick }: { onClick: () => void }) {
  return (
    <button className="lab-reset" onClick={onClick}>
      <RotateCcw size={13} /> Reset
    </button>
  );
}

export function Slider({
  label,
  value,
  min,
  max,
  step = 1,
  display = String(value),
  onChange,
}: {
  label: string;
  value: number;
  min: number;
  max: number;
  step?: number;
  display?: string;
  onChange: (value: number) => void;
}) {
  return (
    <label className="design-slider">
      {label}
      <strong>{display}</strong>
      <input
        type="range"
        aria-label={label}
        aria-valuetext={display}
        min={min}
        max={max}
        step={step}
        value={value}
        onChange={(e) => onChange(e.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
