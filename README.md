# Systems Atlas

An illustrated Next.js handbook with seven project-based courses, 184 lessons and 22 companion readings. Start at the beginning of a course or follow the suggested route through all seven. Each chapter opens with a project brief and closes with a checkpoint. Each course ends with a final project and a worked solution.

[Read the published handbook](https://systems-atlas-pi.vercel.app)

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). For a production build, run `npm run build` followed by `npm start`. Run `npm run check:content` to verify catalog integrity and `npm run typecheck` to check TypeScript.

## Source coverage

The source snapshot was reviewed on December 12, 2026. Directory names, links, and feed assignments were compared with the upstream list. Individual publishers can change their addresses.

| Collection | Included in the site |
| --- | --- |
| [Patterns of Distributed Systems](https://martinfowler.com/articles/patterns-of-distributed-systems/) by Unmesh Joshi | All 30 patterns, worked examples, and 60 design questions |
| [Building Secure and Reliable Systems](https://google.github.io/building-secure-and-reliable-systems/raw/toc.html) by Google | All 21 numbered chapters, the conclusion, the disaster risk appendix, and original notes on the 364 indexed sections and 127 additional in-chapter headings |
| [Sam Rose](https://samwho.dev/) | All 12 featured and commissioned visual essays, 150 concept notes, and 55 additional posts from the archive. The 40 engineering, design, and community posts in the archive also include illustrated study notes |
| [Engineering Blogs](https://github.com/kilimchoi/engineering-blogs) by Kilim Choi and contributors | All 449 directory listings across the three source categories and all 422 RSS feeds from the accompanying OPML file |

The engineering directory retains upstream publication addresses. Historical sites and feeds may have moved. The directory data is adapted from the original collection and distributed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Courses

| Course | Lessons | Chapters | Project |
| --- | ---: | ---: | --- |
| [Computing fundamentals](https://systems-atlas-pi.vercel.app/collections/fundamentals) | 12 | 3 | Build and size a searchable catalog |
| [Design Patterns](https://systems-atlas-pi.vercel.app/collections/design-patterns) | 27 | 4 | Build a collaborative report editor |
| [Distributed systems](https://systems-atlas-pi.vercel.app/collections/patterns) | 30 | 4 | Recover a replicated notebook during a partition |
| [Security & reliability](https://systems-atlas-pi.vercel.app/collections/reliability) | 23 | 5 | Restore a school notice service while enforcing audience permissions |
| [System Design](https://systems-atlas-pi.vercel.app/collections/system-design) | 32 | 7 | Design a ticketing platform for opening night |
| [AI Engineering](https://systems-atlas-pi.vercel.app/collections/ai-engineering) | 48 | 9 | Train, evaluate and operate a support assistant |
| [Agentic System Design](https://systems-atlas-pi.vercel.app/collections/agentic-system-design) | 12 | 4 | Recover an invoice review agent after an uncertain submission |

The 206 readings each include a project task, a worked result and an explanation. Readers can mark work complete and resume at their first unfinished reading. Progress and bookmarks are separate, stored in the current browser. Clearing site data resets both. When browser storage is unavailable, progress lasts only until the page reloads.

The AI course starts with a review queue and a baseline. It covers model training, adaptation, [context engineering](https://systems-atlas-pi.vercel.app/learn/ai-context-engineering), [RAG](https://systems-atlas-pi.vercel.app/learn/ai-rag), tools, [evaluations](https://systems-atlas-pi.vercel.app/learn/ai-evals), serving, operations and multimodal systems. Three case studies connect the support desk, a policy handbook and a product catalog. The agent course continues through control loops, MCP, [harness engineering](https://systems-atlas-pi.vercel.app/learn/ai-harness), durable state, permissions, approvals, recovery, coordination and verification.

## Site structure

The Next.js App Router serves lessons at `/learn/[slug]` and courses at `/collections/[track]`. The lesson index lives at `/topics`. Keyboard search includes course projects, explanations, architecture briefs, experiments, technical references, the engineering directory and the annotated essay archive.

Course order and chapter membership live in `lib/collections.ts`. The reader builds its sequence in `lib/course-paths.ts`, including the separate applied stage defined in `lib/design-curriculum.ts`. The chapter briefs, checkpoints and final projects live in `data/course-projects.json`. The individual exercises live in `data/course-steps.json`, keyed by the reading slug, including the `/example` suffix on companion readings.

[Design Patterns](https://systems-atlas-pi.vercel.app/collections/design-patterns) opens with four lessons on finite state machines, guards, hierarchy, and parallel states. The next 23 lessons cover behavioral, creational, and structural patterns. Each walkthrough pairs its diagram with a selectable pseudocode trace. In the [turnstile experiment](https://systems-atlas-pi.vercel.app/learn/pattern-state-machines#experiment), readers can send events, follow the matching transition rule, and check the effects.

The System Design reading path opens with an illustrated primer and 22 fundamentals. Each fundamental explains the mechanism, its tradeoffs, and a question readers can answer before continuing. The conceptual material lives in `data/design-fundamentals.json`. [Start with the primer](https://systems-atlas-pi.vercel.app/collections/system-design/fundamentals).

The second stage contains 22 companion worked examples at `/learn/[slug]/example`, followed by ten end-to-end case studies. All 32 applied readings include an interactive system map, two message sequences, and a three-step walkthrough. The case studies also cover API contracts, data models, capacity, and recovery. The diagrams and their transcripts live in `data/architectures.json`. Capacity and cost figures are illustrative assumptions. [Browse use cases and examples](https://systems-atlas-pi.vercel.app/collections/system-design#applications).

Each of the 22 System Design fundamentals has a conceptual diagram in `components/scenes/principles.tsx`. All 184 worked examples support playback, an enlarged view, and a table comparing the three steps. Readers can change one assumption in each example and check their prediction against an explanation.

Lesson text and citations live in `data/`. The SVG illustrations in `components/scenes/` have matching text descriptions in `data/traces.json`. The practice questions and answers live in `data/variations.json`. The glossary defines 269 terms, links each one to a lesson, and supplies the vocabulary notes in each reader.

The handbook contains 50 interactive architecture maps with two message sequences each, including one map in every Agentic System Design lesson. Its 184 three-step walkthroughs contain 552 illustrated frames.

The 23 experiments registered in `lib/experiments.ts` run in the browser. They include simulations of replication, quorums, logical clocks, resilience, load balancing, Bloom filters, disaster risk, fleet sizing, cache misses, training, sampling, retrieval, context budgets, model evaluation, inference memory, agent recovery, state machines and decorator order. The AI exercises use illustrative inputs and simulated tools. No model credentials are required. The site serves its content, illustrations, diagrams, search index and fonts locally.
