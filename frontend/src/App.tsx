import { useState } from 'react'
import { QueryClientProvider } from '@tanstack/react-query'
import { BrowserRouter } from 'react-router-dom'
import { ThemeProvider as StyledThemeProvider } from 'styled-components'
import { AuthProvider } from './contexts/AuthContext'
import { ThemeProvider } from './contexts/ThemeContext'
import { ToastProvider } from './contexts/ToastContext'
import { createQueryClient } from './hooks/queries'
import { AppRoutes } from './routes'
import { GlobalStyle } from './styles/GlobalStyle'
import { theme } from './styles/theme'

export default function App() {
  const [queryClient] = useState(createQueryClient)
  return (
    <StyledThemeProvider theme={theme}>
      <GlobalStyle />
      <ThemeProvider>
        <QueryClientProvider client={queryClient}>
          <ToastProvider>
            <AuthProvider>
              <BrowserRouter>
                <AppRoutes />
              </BrowserRouter>
            </AuthProvider>
          </ToastProvider>
        </QueryClientProvider>
      </ThemeProvider>
    </StyledThemeProvider>
  )
}
