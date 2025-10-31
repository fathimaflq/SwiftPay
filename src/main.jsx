import React, { useEffect } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import App from './App.jsx'
import './index.css'
import { getSavedTheme, applyTheme } from './theme.js'

const rootEl = document.getElementById('root')
function Root() {
  useEffect(() => {
    applyTheme(getSavedTheme())
  }, [])
  return (
    <React.StrictMode>
      <BrowserRouter>
        <App />
      </BrowserRouter>
    </React.StrictMode>
  )
}

createRoot(rootEl).render(
  <Root />
)


