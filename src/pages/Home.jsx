import AboutProject from '../components/home/AboutProject.jsx'
import Contents from '../components/home/Contents.jsx'
import FeaturedEvents from '../components/home/FeaturedEvents.jsx'
import Hero from '../components/home/Hero.jsx'
import QuizCallout from '../components/home/QuizCallout.jsx'
import WomensFeature from '../components/home/WomensFeature.jsx'
import usePageTitle from '../hooks/usePageTitle.js'

export default function Home() {
  usePageTitle()

  return (
    <>
      <Hero />
      <AboutProject />
      <Contents />
      <FeaturedEvents />
      <WomensFeature />
      <QuizCallout />
    </>
  )
}
