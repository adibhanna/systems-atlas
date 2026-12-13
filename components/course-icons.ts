import {
  Bot,
  BrainCircuit,
  Cpu,
  DraftingCompass,
  Network,
  Shapes,
  ShieldCheck,
  type LucideIcon,
} from "lucide-react";
import type { Track } from "@/lib/types";

export const collectionIcons = {
  patterns: Network,
  reliability: ShieldCheck,
  fundamentals: Cpu,
  "system-design": DraftingCompass,
  "ai-engineering": BrainCircuit,
  "agentic-system-design": Bot,
  "design-patterns": Shapes,
} satisfies Record<Track, LucideIcon>;
