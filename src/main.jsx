import { HashRouter } from 'react-router-dom'
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'


import { CestaProvider } from './context/CestaContext.jsx'

import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <HashRouter>
        <CestaProvider>
          <App />
        </CestaProvider>
      </HashRouter>
    </StrictMode>
)

// Registra el service worker (public/sw.js): con él, la app abre sin conexión.
// Solo en la app publicada (npm run build).
if (import.meta.env.PROD && 'serviceWorker' in navigator) {
  navigator.serviceWorker.register('./sw.js')
}

