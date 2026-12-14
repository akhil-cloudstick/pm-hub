import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter } from 'react-router-dom'
import './index.css'
import App from './App.tsx'
import { ThemeProvider } from './theme/ThemeProvider'
import { RoleProvider } from './theme/RoleProvider'
import { PermissionsProvider } from './theme/PermissionsProvider'
import { AppDataProvider } from './data/store/AppDataProvider'
import { ToastProvider } from './components/Toast'

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ThemeProvider>
      <RoleProvider>
        <PermissionsProvider>
          <AppDataProvider>
            <ToastProvider>
              <BrowserRouter>
                <App />
              </BrowserRouter>
            </ToastProvider>
          </AppDataProvider>
        </PermissionsProvider>
      </RoleProvider>
    </ThemeProvider>
  </StrictMode>,
)
