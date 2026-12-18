// Works out which pages cite each source, so the Sources page can show "Used in".
import { countries } from "./countries.js"
import { quizQuestions } from "./quiz.js"
import { societyThemes, womensFootball } from "./society.js"
import { technologyTopics } from "./technology.js"
import { timeline } from "./timeline.js"

const pages = [
  { label: "Timeline", to: "/timeline", items: timeline },
  { label: "Around the World", to: "/world", items: countries },
  { label: "Society", to: "/society", items: [...societyThemes, womensFootball, womensFootball.quote, womensFootball.person, womensFootball.ending] },
  { label: "Technology", to: "/technology", items: technologyTopics },
  { label: "Quiz", to: "/quiz", items: quizQuestions },
]

/** { sourceId: [{ label, to }, ...] }, in page order. */
export const sourceUsage = {}

for (const page of pages) {
  const ids = new Set(page.items.flatMap((item) => item.sourceIds ?? []))
  for (const id of ids) {
    ;(sourceUsage[id] ??= []).push({ label: page.label, to: page.to })
  }
}
