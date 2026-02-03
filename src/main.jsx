import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import studio from '@theatre/studio'
import extension from '@theatre/r3f/dist/extension'

// Initialize Theatre.js Studio only in Development
if (import.meta.env.DEV) {
  if (!window.__theatre_initialized) {
    studio.initialize()
    studio.extend(extension)
    window.__theatre_initialized = true
  }
}

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>
    <App />
  </React.StrictMode>,
)
