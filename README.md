# Systems Atlas

An illustrated Next.js handbook with 164 lessons on AI engineering, agentic system design, design patterns, system design, distributed systems, security, reliability, and computing fundamentals. Each topic includes an explanation, a worked example, a design tradeoff, a comprehension check, and technical references.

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

## Site structure

The Next.js App Router serves individual lessons at `/learn/[slug]`. The six collection syllabi at `/collections/[track]` group related lessons into reading sequences. The complete lesson index lives at `/topics`. Keyboard search includes lesson explanations, architecture briefs, experiments, source sections, the engineering directory, and the annotated essay archive. The reading list is stored in the current browser.

[AI Engineering](https://systems-atlas-pi.vercel.app/collections/ai-engineering) has 40 lessons. The first 28 cover training, evaluation, language models, retrieval, tool use, and operations. [Agentic System Design](https://systems-atlas-pi.vercel.app/collections/ai-engineering#agentic-system-design) follows with eight lessons on control loops, durable state, memory, permissions, approvals, recovery, coordination, and evaluation. Four case studies cover a handbook assistant, support triage, multimodal search, and document review. The agent lessons and case studies each include a system map and two message sequences.

[Design Patterns](https://systems-atlas-pi.vercel.app/collections/design-patterns) opens with four lessons on finite state machines, guards, hierarchy, and parallel states. The next 23 lessons cover behavioral, creational, and structural patterns. Each walkthrough pairs its diagram with a selectable pseudocode trace. In the [turnstile experiment](https://systems-atlas-pi.vercel.app/learn/pattern-state-machines#experiment), readers can send events, follow the matching transition rule, and check the effects.

The System Design reading path opens with an illustrated primer and 22 fundamentals. Each fundamental explains the mechanism, its tradeoffs, and a question readers can answer before continuing. The conceptual material lives in `data/design-fundamentals.json`. [Start with the primer](https://systems-atlas-pi.vercel.app/collections/system-design/fundamentals).

The second stage contains 22 companion worked examples at `/learn/[slug]/example`, followed by ten end-to-end case studies. All 32 applied readings include an interactive system map, two message sequences, and a three-step walkthrough. The case studies also cover API contracts, data models, capacity, and recovery. The diagrams and their transcripts live in `data/architectures.json`. Capacity and cost figures are illustrative assumptions. [Browse use cases and examples](https://systems-atlas-pi.vercel.app/collections/system-design#applications).

Each of the 22 System Design fundamentals has a conceptual diagram in `components/scenes/principles.tsx`. All 164 worked examples support playback, an enlarged view, and a table comparing the three steps. Readers can change one assumption in each example and check their prediction against an explanation.

Lesson text and citations live in `data/`. The SVG illustrations in `components/scenes/` have matching text descriptions in `data/traces.json`. The practice questions and answers live in `data/variations.json`. The glossary defines 230 terms, links each one to a lesson, and supplies the vocabulary notes in each reader.

The 18 experiments registered in `lib/experiments.ts` run in the browser. Readers can explore replication, quorums, logical clocks, resilience, load balancing, Bloom filters, disaster risk, fleet sizing, cache misses, gradient descent, decision thresholds, token sampling, context budgets, agent control, uncertain tool outcomes, state machines, parallel regions, and decorator order. The AI exercises use illustrative inputs and simulated tools. No model credentials are required. The site serves its content, illustrations, diagrams, search index, and fonts locally.
