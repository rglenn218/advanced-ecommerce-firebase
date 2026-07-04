import React from 'react'
import ReactDOM from 'react-dom/client'
import { Provider } from 'react-redux'
import { QueryClient, QueryClientProvider } from '@tanstack/react-query'
import { AuthProvider } from './contexts/AuthContext'
// import { seedProducts } from './seed/seedProducts'

import 'bootstrap/dist/css/bootstrap.min.css'
import './index.css'

import App from './App'
import { store } from './app/store'

// Creates a single React Query client for API caching and request state
const queryClient = new QueryClient()

// seedProducts()

ReactDOM.createRoot(document.getElementById('root')!).render(
  <React.StrictMode>
    {/* Makes the Redux store available throughout the app */}
    <Provider store={store}>
      {/* Makes React Query available for product/category API requests */}
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <App />
        </AuthProvider>
      </QueryClientProvider>
    </Provider>
  </React.StrictMode>
)