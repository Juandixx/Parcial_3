import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import { SimpsonsProvider } from './context/SimpsonsContext'

ReactDOM.createRoot(document.getElementById('root')).render(
  <React.StrictMode>

    <SimpsonsProvider>

      <App />

    </SimpsonsProvider>

  </React.StrictMode>,
)