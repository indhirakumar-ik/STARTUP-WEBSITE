import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import '@fontsource-variable/manrope'
import '@fontsource-variable/sora'
import LegalPage from './LegalPage'
import '../styles/tokens.css'
import '../styles/global.css'
import './legal.css'

const rootElement = document.getElementById('root')
if (!rootElement) throw new Error('Root element not found')

createRoot(rootElement).render(
  <StrictMode>
    <LegalPage />
  </StrictMode>,
)
