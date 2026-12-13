export const experimentTitles = {
  "leader-and-followers": "Replicate a write",
  "majority-quorum": "Find the quorum boundary",
  "bloom-filters": "Build a tiny Bloom filter",
  "load-balancing": "Route the next request",
  "design-for-resilience": "Take a zone offline",
  "lamport-clock": "Send a logical timestamp",
  "disaster-risk-assessment-matrix": "Score a recovery scenario",
  "design-capacity": "Size a fleet for peak traffic",
  "design-caching": "Measure the cost of a cache miss",
  "ai-loss": "Take a gradient step",
  "ai-thresholds": "Move the decision threshold",
  "ai-decoding": "Reshape a token distribution",
  "ai-context": "Pack a context window",
  "ai-context-engineering": "Preserve the exception in a prompt",
  "ai-inference": "Budget memory for concurrent requests",
  "ai-rag": "Locate a missing policy clause",
  "ai-evals": "Test a model release",
  "ai-harness": "Restart an invoice review",
  "ai-orchestration": "Control a two-call agent",
  "ai-recovery": "Recover a lost reply",
  "pattern-state-machines": "Operate the turnstile",
  "pattern-parallel": "Combine two independent states",
  "pattern-decorator": "Swap the order of two wrappers",
};
export type ExperimentId = keyof typeof experimentTitles;
export function isExperiment(slug: string): slug is ExperimentId {
  return Object.hasOwn(experimentTitles, slug);
}
