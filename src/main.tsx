
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'

import { BrowserRouter } from 'react-router-dom'

import {
  QueryClient,
  QueryClientProvider
} from '@tanstack/react-query'

import { Toaster } from 'react-hot-toast'

import 'sweetalert2/dist/sweetalert2.min.css'
import 'react-loading-skeleton/dist/skeleton.css'

import './styles/global.css'

import App from './App'

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
      staleTime: 30000,
    },
  },
})

createRoot(document.getElementById('root')!).render(

  <StrictMode>

    <QueryClientProvider client={queryClient}>

      <BrowserRouter>

        <App />

        <Toaster
          position="top-right"
          toastOptions={{
            duration: 3500,
            style: {
              background: '#ffffff',
              color: '#172033',
              borderRadius: '8px',
              padding: '14px',
              boxShadow: '0 4px 16px rgba(0,0,0,0.12)',
            },
            success: {
              iconTheme: {
                primary: '#16a34a',
                secondary: '#ffffff',
              },
            },
            error: {
              iconTheme: {
                primary: '#dc2626',
                secondary: '#ffffff',
              },
            },
          }}
        />

      </BrowserRouter>

    </QueryClientProvider>

  </StrictMode>,

)
