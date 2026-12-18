import { Route, Routes } from 'react-router'
import Home from './pages/Home.jsx'
import NotFound from './pages/NotFound.jsx'
import StyleGuide from './pages/StyleGuide.jsx'

export default function App() {
  return (
    <Routes>
      <Route index element={<Home />} />
      <Route path="style-guide" element={<StyleGuide />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  )
}
