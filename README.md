# Systems Atlas

An illustrated Next.js handbook for distributed systems, security, reliability, and computing fundamentals. Each of its 65 lessons develops an idea through a short introduction, a deeper explanation, an interactive three-step example, a design tradeoff, and a question with a reasoned answer. Each lesson links back to its original reading.

[Read the published handbook](https://systems-atlas-pi.vercel.app)

## Run locally

Use Node.js 20.9 or later.

```sh
npm ci
npm run dev
```

Open [the local site](http://localhost:3000). For a production build, run `npm run build` followed by `npm start`. Run `npm run check:content` to verify catalog integrity and `npm run typecheck` to check TypeScript.

## Source coverage

The source snapshot was reviewed on December 7, 2026.

| Collection | Included in the site |
| --- | --- |
| [Patterns of Distributed Systems](https://martinfowler.com/articles/patterns-of-distributed-systems/) by Unmesh Joshi | All 30 patterns, worked examples, and 60 design questions |
| [Building Secure and Reliable Systems](https://google.github.io/building-secure-and-reliable-systems/raw/toc.html) by Google | All 21 numbered chapters, the conclusion, the disaster risk appendix, and original notes on the 364 indexed sections and 127 additional in-chapter headings |
| [Sam Rose](https://samwho.dev/) | All 12 featured and commissioned visual essays, 150 concept notes, and 55 additional posts from the archive. The 40 engineering, design, and community posts in the archive also include illustrated study notes |
| [Engineering Blogs](https://github.com/kilimchoi/engineering-blogs) by Kilim Choi and contributors | All 449 directory listings across the three source categories and all 422 RSS feeds from the accompanying OPML file |

The engineering directory retains upstream publication addresses. Historical sites and feeds may have moved. The directory data is adapted from the original collection and distributed under [Creative Commons Attribution-ShareAlike 4.0](https://creativecommons.org/licenses/by-sa/4.0/).

## Site structure

The Next.js App Router serves individual lessons at `/learn/[slug]`. The three collection syllabi at `/collections/[track]` group related lessons into reading sequences. The complete lesson index lives at `/topics`. Keyboard search includes lesson explanations, source sections, the engineering directory, and the annotated essay archive. The reading list is stored in the current browser.

Lesson text and citations live in `data/`. Each lesson has a three-step SVG illustration in `components/scenes/` and a matching text description of each state in `data/traces.json`. The glossary defines 80 terms, links each one to a lesson, and supplies the vocabulary notes in each reader. Seven hands-on experiments cover replication, quorums, logical clocks, resilience, load balancing, Bloom filters, and disaster risk assessment. The site serves its content, illustrations, diagrams, search index, and fonts locally.
