import { Routes, Route } from 'react-router-dom'
import { ThemeProvider } from './components/ThemeProvider.jsx'
import SmoothProvider from './components/SmoothProvider.jsx'
import CustomCursor from './components/CustomCursor.jsx'
import Home from './pages/Home.jsx'
import LearnpulsePage from './pages/projects/LearnpulsePage.jsx'
import ScratchPage from './pages/projects/ScratchPage.jsx'
import UrbanDecorPage from './pages/projects/UrbanDecorPage.jsx'

export default function App() {
  return (
    <ThemeProvider>
      <SmoothProvider>
        {/* <CustomCursor /> */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/projects/learnpulse" element={<LearnpulsePage />} />
          <Route path="/projects/scratch" element={<ScratchPage />} />
          <Route path="/projects/urbandecor" element={<UrbanDecorPage />} />
        </Routes>
      </SmoothProvider>
    </ThemeProvider>
  )
}

