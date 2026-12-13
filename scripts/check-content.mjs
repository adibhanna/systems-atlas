import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const read = async (name) =>
  JSON.parse(
    await readFile(
      new URL("../data/" + name + ".json", import.meta.url),
      "utf8",
    ),
  );
const [patterns, book, essays, systemDesign, archive, blogs, traces] =
  await Promise.all(
    [
      "patterns",
      "reliability",
      "fundamentals",
      "system-design",
      "archive",
      "blogs",
      "traces",
    ].map(read),
  );
const ai = await read("ai-engineering");
const agents = await read("agentic-system-design");
const designPatterns = await read("design-patterns");
const lessons = [
  ...patterns,
  ...book,
  ...essays,
  ...systemDesign,
  ...ai,
  ...agents,
  ...designPatterns,
];
const vocabulary = await read("vocabulary");
const variations = await read("variations");
const furtherReading = await read("further-reading");
const lessonSlugs = new Set(lessons.map((lesson) => lesson.slug));
const usedTerms = new Set();
for (const [track, group, count] of [
  ["ai-engineering", ai, 48],
  ["agentic-system-design", agents, 12],
  ["design-patterns", designPatterns, 27],
]) {
  assert.equal(group.length, count);
  group.forEach((l, i) => {
    assert.equal(l.track, track);
    assert.equal(l.order, i + 1);
    assert(l.sections.length >= 2);
    assert(l.related.length >= 2);
    for (const slug of l.related)
      assert(slug !== l.slug && lessonSlugs.has(slug), slug);
  });
}
assert.equal(ai.filter((l) => l.designBrief).length, 3);
assert.equal(agents.filter((l) => l.designBrief).length, 1);

function allSections(sections) {
  return sections.flatMap((section) => [
    section,
    ...allSections(section.children ?? []),
  ]);
}
function webUrl(value) {
  assert(
    ["http:", "https:"].includes(new URL(value).protocol),
    "Invalid web address: " + value,
  );
}

// These totals describe the source snapshot documented in the README.
assert.deepEqual(
  [patterns.length, book.length, essays.length, archive.length, blogs.length],
  [30, 23, 12, 55, 449],
);
assert.deepEqual(
  book
    .slice(0, 21)
    .map((lesson) => new URL(lesson.source).pathname.split("/").pop()),
  Array.from(
    { length: 21 },
    (_, i) => "ch" + String(i + 1).padStart(2, "0") + ".html",
  ),
);
assert.equal(
  book.flatMap((lesson) => allSections(lesson.sections)).length,
  491,
);
assert.equal(
  new Set(lessons.map((lesson) => lesson.slug)).size,
  lessons.length,
);
assert.deepEqual(
  Object.keys(traces).sort(),
  lessons.map((lesson) => lesson.slug).sort(),
);
assert.deepEqual(Object.keys(variations).sort(), [...lessonSlugs].sort());
assert.equal(
  new Set(Object.values(variations).map((v) => v.question)).size,
  lessons.length,
);
for (const [slug, reference] of Object.entries(furtherReading)) {
  assert(lessonSlugs.has(slug) && reference.title?.trim(), slug);
  webUrl(reference.url);
}

for (const lesson of lessons) {
  webUrl(lesson.source);
  for (const field of ["title", "summary", "idea", "scenario", "tradeoff"])
    assert(lesson[field]?.trim(), lesson.slug + " lacks " + field);
  const trace = traces[lesson.slug];
  const variation = variations[lesson.slug];
  assert(
    variation.question.endsWith("?") && variation.reason.trim().length > 80,
    lesson.slug,
  );
  assert.equal(variation.choices.length, 2, lesson.slug);
  assert.equal(
    new Set(variation.choices.map((value) => value.trim())).size,
    2,
    lesson.slug,
  );
  assert(
    variation.choices.every((value) => value.trim()),
    lesson.slug,
  );
  assert([0, 1].includes(variation.answer), lesson.slug);
  assert(
    lesson.guide.heading.trim() && lesson.guide.question.endsWith("?"),
    lesson.slug,
  );
  assert.equal(lesson.guide.paragraphs.length, 2, lesson.slug);
  assert(
    lesson.guide.paragraphs.every((p) => p.trim().length > 100),
    lesson.slug,
  );
  assert(lesson.guide.answer.trim().length > 50, lesson.slug);
  assert(lesson.guide.terms.length >= 2, lesson.slug);
  for (const term of lesson.guide.terms) {
    assert(vocabulary[term]?.definition?.length > 30, term);
    assert(lessonSlugs.has(vocabulary[term].lesson), term);
    usedTerms.add(term);
  }
  assert.equal(lesson.steps.length, 3);
  if (lesson.track === "design-patterns") {
    assert(lesson.execution.principle.trim().length > 65, lesson.slug);
    assert.equal(
      lesson.execution.lines.length,
      lesson.steps.length,
      lesson.slug,
    );
    assert(
      lesson.execution.lines.every((line) => line.trim()),
      lesson.slug,
    );
  }
  assert.equal(trace.states.length, lesson.steps.length);
  assert.equal(trace.labels.length, 3);
  assert.equal(new Set(trace.labels).size, 3, lesson.slug);
  assert(
    [...trace.labels, ...trace.states.flat()].every((value) => value.trim()),
    lesson.slug,
  );
  for (const state of trace.states)
    assert.equal(state.length, trace.labels.length);
  for (const section of allSections(lesson.sections)) {
    webUrl(section.url);
    assert(
      section.title?.trim() && section.note?.trim(),
      "Missing explanation in " + lesson.slug,
    );
  }
}
assert.equal(
  new Set(lessons.map((lesson) => lesson.guide.question)).size,
  lessons.length,
);
assert.equal(usedTerms.size, Object.keys(vocabulary).length);
assert.equal(systemDesign.length, 32);
assert.equal(systemDesign.filter((lesson) => lesson.designBrief).length, 10);
const foundations = await read("design-fundamentals");
const concepts = systemDesign.filter((lesson) => !lesson.designBrief);
const cases = systemDesign.filter((lesson) => lesson.designBrief);
assert.deepEqual(
  Object.keys(foundations).sort(),
  concepts.map((l) => l.slug).sort(),
);
assert.deepEqual(
  [...concepts, ...cases],
  systemDesign,
  "Fundamentals must precede case studies",
);
for (const { slug, scenario } of concepts) {
  const concept = foundations[slug];
  for (const field of [
    "definition",
    "heading",
    "mechanism",
    "decision",
    "answer",
  ]) {
    assert(
      concept[field]?.trim() && concept[field] !== scenario,
      slug + " lacks a conceptual " + field,
    );
  }
  assert(concept.question.endsWith("?"), slug);
  assert(["path", "compare", "formula"].includes(concept.model.kind), slug);
  assert(concept.model.title && concept.model.items.length >= 2, slug);
  assert(
    concept.model.items.every((item) => item.term && item.detail),
    slug,
  );
  if (concept.detail) {
    assert(
      concept.detail.heading &&
        concept.detail.body &&
        concept.detail.sourceTitle,
      slug,
    );
    webUrl(concept.detail.source);
  }
}
const architectures = await read("architectures");
const mappedLessons = [
  ...systemDesign,
  ...ai.filter(
    (l) =>
      l.designBrief ||
      ["ai-context-engineering", "ai-rag", "ai-evals"].includes(l.slug),
  ),
  ...agents,
];
assert.deepEqual(
  Object.keys(architectures).sort(),
  mappedLessons.map((l) => l.slug).sort(),
);
const roles = new Set([
  "client",
  "cache",
  "service",
  "store",
  "external",
  "gateway",
  "worker",
  "index",
  "queue",
  "monitor",
]);
for (const [index, lesson] of mappedLessons.entries()) {
  if (index < systemDesign.length) {
    assert.equal(lesson.track, "system-design");
    assert.equal(lesson.order, index + 1);
  }
  assert(lesson.sections.length >= 2);
  assert(lesson.related.length >= 2);
  const graph = architectures[lesson.slug];
  const nodeIds = new Set(graph.nodes.map((n) => n.id));
  assert.equal(nodeIds.size, graph.nodes.length, lesson.slug);
  assert.equal(
    new Set(graph.nodes.map((n) => n.column + "," + n.row)).size,
    nodeIds.size,
    lesson.slug,
  );
  assert(
    graph.nodes.every(
      (n) =>
        n.label &&
        roles.has(n.kind) &&
        Number.isInteger(n.column) &&
        Number.isInteger(n.row),
    ),
    lesson.slug,
  );
  assert(
    graph.heading &&
      graph.intro &&
      graph.decision &&
      graph.boundary.note &&
      graph.boundary.label,
    lesson.slug,
  );
  assert(
    graph.boundary.nodes.length >= 2 &&
      graph.boundary.nodes.every((id) => nodeIds.has(id)),
    lesson.slug,
  );
  assert(
    graph.edges.length > 0 && graph.edges.every((e) => e.purpose),
    lesson.slug,
  );
  assert.deepEqual(
    new Set(graph.edges.flatMap((e) => [e.from, e.to])),
    nodeIds,
    lesson.slug,
  );
  assert.equal(graph.traces.length, 2, lesson.slug);
  assert.equal(new Set(graph.traces.map((t) => t.name)).size, 2, lesson.slug);
  for (const trace of graph.traces) {
    assert(
      trace.name && trace.outcome && trace.events.length >= 3,
      lesson.slug,
    );
    assert(
      trace.events.every((e) => e.detail),
      lesson.slug,
    );
  }
  for (const edge of [
    ...graph.edges,
    ...graph.traces.flatMap((t) => t.events),
  ]) {
    assert(
      edge.label &&
        edge.from !== edge.to &&
        nodeIds.has(edge.from) &&
        nodeIds.has(edge.to),
      lesson.slug,
    );
  }
  for (const slug of lesson.related)
    assert(slug !== lesson.slug && lessonSlugs.has(slug), slug);
  if (lesson.designBrief) {
    for (const key of [
      "requirements",
      "api",
      "data",
      "path",
      "scale",
      "recovery",
    ]) {
      assert(
        lesson.designBrief[key]?.length > 50,
        lesson.slug + " lacks " + key,
      );
    }
  }
}
for (const post of archive) {
  webUrl(post.url);
  assert(post.note.trim() && post.date);
  post.parts.forEach((part) => webUrl(part.url));
  if (post.study) assert.equal(post.trace.length, 3);
}
for (const blog of blogs) {
  webUrl(blog.url);
  assert(
    blog.name.trim() && blog.group.trim() && /^[A-Z#]$/.test(blog.letter),
    blog.name,
  );
  if (blog.feed) webUrl(blog.feed);
}
assert.equal(blogs.filter((blog) => blog.feed).length, 422);
const projects = await read("course-projects");
const steps = await read("course-steps");
const chapters = {
  patterns: 4,
  reliability: 5,
  fundamentals: 3,
  "system-design": 7,
  "ai-engineering": 9,
  "agentic-system-design": 4,
  "design-patterns": 4,
};
assert.deepEqual(
  new Set(Object.keys(projects)),
  new Set(lessons.map((l) => l.track)),
);
for (const [track, project] of Object.entries(projects)) {
  assert(
    project.title &&
      project.prep &&
      project.goal &&
      project.exam &&
      project.brief,
    track,
  );
  assert.equal(project.checks.length, chapters[track], track);
  assert.equal(project.solution.length, 3, track);
  assert(
    project.walkthrough.heading && project.walkthrough.entries.length >= 3,
    track,
  );
  for (const step of project.walkthrough.entries) {
    const slug = step.review.replace(/\/example$/, "");
    assert(
      step.event &&
        step.result &&
        step.reason &&
        lessons.some((l) => l.track === track && l.slug === slug),
      track + " lacks a linked project review",
    );
    if (step.review !== slug) assert(foundations[slug], step.review);
  }
  for (const chapter of project.checks)
    assert(chapter.opening?.trim(), track + " lacks a chapter opening");
  for (const item of [...project.checks, ...project.solution])
    assert(item.question && item.answer, track);
}
const expectedReadings = [
  ...lessonSlugs,
  ...concepts.map((c) => c.slug + "/example"),
];
assert.deepEqual(Object.keys(steps).sort(), expectedReadings.sort());
for (const field of ["title", "prompt", "artifact", "explanation"]) {
  const values = Object.values(steps).map((step) => step[field]?.trim());
  assert(values.every(Boolean), field);
  assert.equal(
    new Set(values).size,
    expectedReadings.length,
    "Repeated project task " + field,
  );
}
console.log(
  `Verified ${Object.keys(projects).length} courses, ${expectedReadings.length} project tasks, ${mappedLessons.length} architecture maps, ${lessons.length} lessons, traces and predictions, ${usedTerms.size} terms, ${archive.length} archive entries, and ${blogs.length} blog listings.`,
);
