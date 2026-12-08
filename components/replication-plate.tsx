"use client";
import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";
import { ClusterDiagram } from "./diagrams";

export function ReplicationPlate() {
  const svg = useRef<SVGSVGElement>(null);
  const [playing, setPlaying] = useState(false);
  useEffect(() => {
    const preference = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setPlaying(!preference.matches);
    update();
    preference.addEventListener("change", update);
    return () => preference.removeEventListener("change", update);
  }, []);
  useEffect(() => {
    if (playing) svg.current?.unpauseAnimations();
    else svg.current?.pauseAnimations();
  }, [playing]);
  return (
    <div className="reader-plate live-plate">
      <ClusterDiagram svgRef={svg} />
      <button
        className="plate-control"
        onClick={() => setPlaying((v) => !v)}
        aria-label={(playing ? "Pause" : "Play") + " cluster animation"}
      >
        {playing ? <Pause size={13} /> : <Play size={13} />}
      </button>
    </div>
  );
}
