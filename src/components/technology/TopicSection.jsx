import { ChartNoAxesCombined, ScanEye, Smartphone, Tv } from 'lucide-react'
import { sourcesById } from '../../data/sources.js'
import Citation from '../ui/Citation.jsx'
import MilestoneList from '../ui/MilestoneList.jsx'
import { GoalLineTech, SignalArcs, TacticsDiagram, Viewfinder } from '../ui/Motifs.jsx'
import Photo from '../ui/Photo.jsx'

const icons = { Tv, ScanEye, ChartNoAxesCombined, Smartphone }

// A small football motif for each topic: signal, goal line and VAR, tactics board, signal.
const motifs = {
  television: <SignalArcs className="h-12 w-auto" />,
  officiating: <GoalLineTech className="h-16 w-auto" />,
  analytics: <TacticsDiagram className="h-16 w-auto" />,
  digital: <SignalArcs className="h-12 w-auto" />,
}

// Television and video review are about cameras, so their pictures get a viewfinder frame.
const viewfinderTopics = new Set(['television', 'officiating'])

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
        <div aria-hidden="true" className="mt-4 text-forest/70">
          {motifs[topic.id]}
        </div>
        {viewfinderTopics.has(topic.id) ? (
          <Viewfinder className="mt-5 max-w-sm text-bronze lg:max-w-none">
            <Photo id={topic.image} label={topic.title} className="text-navy" />
          </Viewfinder>
        ) : (
          <Photo id={topic.image} label={topic.title} className="mt-6 max-w-sm lg:max-w-none" />
        )}
      </div>

      <div>
        <p className="text-xl leading-relaxed">{topic.summary}</p>
        <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest text-bronze">
          How it changed football
        </h3>
        <p className="mt-2 text-lg leading-relaxed">{topic.changed}</p>
        <div className="mt-8">
          <MilestoneList items={topic.milestones} />
        </div>
        <h3 className="mt-8 font-sans text-sm font-semibold uppercase tracking-widest text-bronze">
          Still debated
        </h3>
        <p className="mt-2 text-lg leading-relaxed">{topic.debate}</p>
        <p className="mt-6 flex flex-wrap gap-x-2">
          {topic.sourceIds.map((id) => (
            <Citation key={id} source={sourcesById[id]} />
          ))}
        </p>
      </div>
    </section>
  )
}
