import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.tsx'
import { Providers } from './providers/providers.tsx'
import ThemeProvider from './theme/ThemeProvider.tsx'
import './styles/globals.css'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <Providers>
      <ThemeProvider>
        <App />
      </ThemeProvider>
    </Providers>
  </StrictMode>,
)
