// Checks the content data for mistakes: broken source links, bad quiz answers, duplicate ids.
// Run with: npm run check:data
import { countries } from '../src/data/countries.js'
import { existsSync } from 'node:fs'
import { imageCredits } from '../src/data/imageCredits.js'
import { QUIZ_LENGTH, quizQuestions } from '../src/data/quiz.js'
import { societyThemes, womensFootball } from '../src/data/society.js'
import { sources } from '../src/data/sources.js'
import { technologyTopics } from '../src/data/technology.js'
import { eras, timeline } from '../src/data/timeline.js'

const errors = []
const warnings = []
const sourceIds = new Set(sources.map((s) => s.id))
const used = new Set()

function unique(label, items) {
  const seen = new Set()
  for (const { id } of items) {
    if (seen.has(id)) errors.push(`${label}: duplicate id "${id}"`)
    seen.add(id)
  }
}

function cites(label, item) {
  if (!item.sourceIds?.length) errors.push(`${label} "${item.id ?? item.title}": no sources`)
  for (const id of item.sourceIds ?? []) {
    used.add(id)
    if (!sourceIds.has(id)) errors.push(`${label} "${item.id ?? item.title}": unknown source "${id}"`)
  }
}

unique('sources', sources)
unique('timeline', timeline)
unique('countries', countries)
unique('society', societyThemes)
unique('technology', technologyTopics)
unique('quiz', quizQuestions)
if (quizQuestions.length < QUIZ_LENGTH)
  errors.push(`quiz: needs at least ${QUIZ_LENGTH} questions, found ${quizQuestions.length}`)

for (const s of sources) {
  if (!s.apa || !s.inText) errors.push(`source "${s.id}": missing apa or inText`)
}

const eraIds = new Set(eras.map((e) => e.id))
timeline.forEach((e, i) => {
  cites('timeline', e)
  if (!eraIds.has(e.era)) errors.push(`timeline "${e.id}": unknown era "${e.era}"`)
  if (i > 0 && e.year < timeline[i - 1].year) errors.push(`timeline "${e.id}": out of order`)
})

countries.forEach((c) => {
  cites('country', c)
  if (!c.keyYearNote) errors.push(`country "${c.id}": missing keyYearNote`)
})
societyThemes.forEach((t) => cites('society', t))
cites('women', womensFootball)
cites('women quote', womensFootball.quote)
cites('women person', womensFootball.person)
cites('women ending', womensFootball.ending)
technologyTopics.forEach((t) => cites('technology', t))

const sections = new Set(['timeline', 'world', 'society', 'technology'])
quizQuestions.forEach((q) => {
  cites('quiz', q)
  if (q.options.length !== 4) errors.push(`quiz "${q.id}": needs 4 options`)
  if (!Number.isInteger(q.answer) || q.answer < 0 || q.answer >= q.options.length)
    errors.push(`quiz "${q.id}": answer index out of range`)
  if (new Set(q.options).size !== q.options.length) errors.push(`quiz "${q.id}": repeated option`)
  if (!sections.has(q.section)) errors.push(`quiz "${q.id}": unknown section "${q.section}"`)
  if (!q.explanation) errors.push(`quiz "${q.id}": missing explanation`)
})

const imageIds = new Set(imageCredits.map((c) => c.id))
const usedImages = new Set()
function image(label, owner) {
  if (!owner.image) return
  usedImages.add(owner.image)
  if (!imageIds.has(owner.image)) errors.push(`${label} "${owner.id ?? owner.title}": unknown image "${owner.image}"`)
}
timeline.forEach((e) => image('timeline', e))
countries.forEach((c) => image('country', c))
societyThemes.forEach((t) => image('society', t))
image('women person', womensFootball.person)
technologyTopics.forEach((t) => image('technology', t))
for (const c of imageCredits) {
  for (const field of ['file', 'title', 'creator', 'year', 'source', 'url', 'licence', 'alt', 'caption'])
    if (!c[field]) errors.push(`image "${c.id}": missing ${field}`)
  if (c.file && !existsSync(new URL(`../src/assets/images/historic/${c.file}`, import.meta.url)))
    errors.push(`image "${c.id}": file "${c.file}" not found`)
  if (!usedImages.has(c.id)) warnings.push(`image "${c.id}" is never used`)
}

for (const id of sourceIds) {
  if (!used.has(id)) warnings.push(`source "${id}" is never cited`)
}

console.log(
  `${sources.length} sources, ${timeline.length} timeline events, ${countries.length} countries, ` +
    `${societyThemes.length + 1} society topics, ${technologyTopics.length} technology topics, ` +
    `${quizQuestions.length} quiz questions`,
)
warnings.forEach((w) => console.warn(`warning: ${w}`))
if (errors.length) {
  errors.forEach((e) => console.error(`error: ${e}`))
  process.exit(1)
}
console.log('Data OK')
