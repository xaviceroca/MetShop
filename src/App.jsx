import { Canvas } from '@react-three/fiber'
import { Suspense } from 'react'
import Experience from './components/3D/Experience'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Home from './pages/Home'
import ProductOverlay from './components/UI/ProductOverlay'
import BackButton from './components/UI/BackButton'
import { getProject } from '@theatre/core'
import { SheetProvider } from '@theatre/r3f'

// Import the state file
import projectState from './assets/state.json'

// Initialize project with state
// On production (or whenever the file exists), Theatre.js will use these values.
const demoSheet = getProject('MetaShop', { state: projectState }).sheet('Main')

function App() {
  return (
    <BrowserRouter>
      {/* 3D Layer - Background */}
      <div className="fixed inset-0 z-0">
        <Canvas
          shadows
          camera={{ position: [0, 0, 5], fov: 30 }}
        >
          <SheetProvider sheet={demoSheet}>
            <Suspense fallback={null}>
              <Experience />
            </Suspense>
          </SheetProvider>
        </Canvas>
      </div>

      {/* UI Layer - Overlay */}
      <div className="relative z-10 pointer-events-none">
        {/* pointer-events-none allows clicks to pass through to the canvas where there are no UI elements. 
            Enable pointer-events-auto on interactive UI components. */}
        <Routes>
          <Route path="/" element={<Home />} />
          {/* Add other routes here */}
        </Routes>
        <ProductOverlay />
        <BackButton />
      </div>
    </BrowserRouter>
  )
}

export default App
