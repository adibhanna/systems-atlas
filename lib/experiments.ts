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
};
export type ExperimentId = keyof typeof experimentTitles;
export function isExperiment(slug: string): slug is ExperimentId {
  return Object.hasOwn(experimentTitles, slug);
}
