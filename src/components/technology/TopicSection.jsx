import { ChartNoAxesCombined, ScanEye, Smartphone, Tv } from 'lucide-react'
import { sourcesById } from '../../data/sources.js'
import Citation from '../ui/Citation.jsx'
import MilestoneList from '../ui/MilestoneList.jsx'

const icons = { Tv, ScanEye, ChartNoAxesCombined, Smartphone }

/** One technology topic: icon and title on the left, story and milestones on the right. */
export default function TopicSection({ topic }) {
  const Icon = icons[topic.icon]

  return (
    <section
      id={topic.id}
      aria-labelledby={`${topic.id}-title`}
      className="grid scroll-mt-24 gap-6 border-t-6 border-double border-navy pt-8 lg:grid-cols-[18rem_1fr] lg:gap-12"
    >
      <div>
        <Icon className="size-10 text-forest" aria-hidden="true" />
        <h2 id={`${topic.id}-title`} className="mt-4 text-3xl sm:text-4xl">
          {topic.title}
        </h2>
      </div>

      <div>
        <p className="text-xl leading-relaxed">{topic.summary}</p>
        <div className="mt-8">
          <MilestoneList items={topic.milestones} />
        </div>
        <p className="mt-6 flex flex-wrap gap-x-2">
          {topic.sourceIds.map((id) => (
            <Citation key={id} source={sourcesById[id]} />
          ))}
        </p>
      </div>
    </section>
  )
}
