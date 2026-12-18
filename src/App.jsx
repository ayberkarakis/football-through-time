import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Quiz from './pages/Quiz.jsx'
import Society from './pages/Society.jsx'
import Sources from './pages/Sources.jsx'
import StyleGuide from './pages/StyleGuide.jsx'
import Technology from './pages/Technology.jsx'
import Timeline from './pages/Timeline.jsx'
import World from './pages/World.jsx'

export default function App() {
  return (
    <Routes>
      <Route element={<Layout />}>
        <Route index element={<Home />} />
        <Route path="timeline" element={<Timeline />} />
        <Route path="world" element={<World />} />
        <Route path="society" element={<Society />} />
        <Route path="technology" element={<Technology />} />
        <Route path="quiz" element={<Quiz />} />
        <Route path="sources" element={<Sources />} />
        <Route path="style-guide" element={<StyleGuide />} />
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
