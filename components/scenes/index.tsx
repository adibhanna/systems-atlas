import type { ComponentType } from "react";
import traces from "@/data/traces.json";
import type { Lesson } from "@/lib/types";
import { algorithmScenes } from "./algorithms";
import { computingScenes } from "./computing";
import { designFoundations } from "./design-foundations";
import { designData } from "./design-data";
import { designOperations } from "./design-operations";
import { designContentCases } from "./design-content-cases";
import { designCoordinationCases } from "./design-coordination-cases";
import { coordinationScenes } from "./coordination";
import { messagingScenes } from "./messaging";
import { operationsScenes } from "./operations";
import { orderingScenes } from "./ordering";
import { responseScenes } from "./response";
import { securityDesignScenes } from "./security-design";
import { storageScenes } from "./storage";
import type { Phase, SceneProps } from "./drawing";
import { learningScenes } from "./ai-learning";
import { systemScenes } from "./ai-systems";
import { appliedAiScenes } from "./ai-advanced";
import { behaviorScenes } from "./pattern-behavior";
import { structuralScenes } from "./pattern-structure";

// The trace catalog and the illustrated catalog must cover exactly the same lessons.
export const scenes = {
  ...appliedAiScenes,
  ...learningScenes,
  ...systemScenes,
  ...behaviorScenes,
  ...structuralScenes,
  ...algorithmScenes,
  ...computingScenes,
  ...designFoundations,
  ...designData,
  ...designOperations,
  ...designContentCases,
  ...designCoordinationCases,
  ...coordinationScenes,
  ...messagingScenes,
  ...operationsScenes,
  ...orderingScenes,
  ...responseScenes,
  ...securityDesignScenes,
  ...storageScenes,
} satisfies Record<keyof typeof traces, ComponentType<SceneProps>>;

export function LessonScene({
  lesson,
  step,
  preview = false,
}: {
  lesson: Lesson;
  step: Phase;
  preview?: boolean;
}) {
  if (!Object.hasOwn(scenes, lesson.slug))
    throw new Error("Missing worked example for " + lesson.slug);
  const slug = lesson.slug as keyof typeof scenes;
  const Drawing = scenes[slug];
  const trace = traces[slug],
    titleId = slug + "-diagram-" + step;
  return (
    <svg
      viewBox="0 0 400 180"
      className="lesson-scene"
      data-lesson={slug}
      data-step={step + 1}
      role={preview ? undefined : "img"}
      aria-hidden={preview || undefined}
      aria-labelledby={preview ? undefined : titleId}
      aria-describedby={preview ? undefined : titleId + "-desc"}
      focusable="false"
    >
      {!preview && (
        <>
          <title id={titleId}>{lesson.scenario + " — " + lesson.steps[step].label}</title>
          <desc id={titleId + "-desc"}>
            {trace.labels.map((name, i) => name + ": " + trace.states[step][i]).join(". ") + "."}
          </desc>
        </>
      )}
      <Drawing step={step} />
    </svg>
  );
}

export function lessonFrames(lesson: Lesson) {
  return ([0, 1, 2] as const).map((step) => <LessonScene key={step} lesson={lesson} step={step} />);
}
