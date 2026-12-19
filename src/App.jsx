import { lazy, Suspense } from 'react'
import { Route, Routes } from 'react-router'
import Layout from './components/layout/Layout.jsx'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import Quiz from './pages/Quiz.jsx'
import Society from './pages/Society.jsx'
import Sources from './pages/Sources.jsx'
import Technology from './pages/Technology.jsx'
import Timeline from './pages/Timeline.jsx'
import World from './pages/World.jsx'

// The design-system reference page exists only in development. Because the
// condition is a build-time constant, it is left out of the production bundle.
const StyleGuide = import.meta.env.DEV ? lazy(() => import('./pages/StyleGuide.jsx')) : null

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
        {StyleGuide && (
          <Route
            path="style-guide"
            element={
              <Suspense fallback={null}>
                <StyleGuide />
              </Suspense>
            }
          />
        )}
        <Route path="*" element={<NotFound />} />
      </Route>
    </Routes>
  )
}
