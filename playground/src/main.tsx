import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'

// Tailwind + shared vars first — kit package CSS overrides the reset that follows.
import './index.css'

import { GridKitProvider } from '@loykin/gridkit'
import App from './App.tsx'
import { gridkitAdapter } from './lib/gridkitAdapter'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <GridKitProvider adapter={gridkitAdapter}>
        <App />
      </GridKitProvider>
    </BrowserRouter>
  </StrictMode>,
)
