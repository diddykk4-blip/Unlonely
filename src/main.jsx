import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import { initAnalytics } from './utils/analytics.js'
import { registerWebMcpTools } from './utils/webmcp.js'

// Initialize consent-aware analytics (only fires if user has granted consent)
initAnalytics()

// Register WebMCP tools on page load for in-browser agents
registerWebMcpTools()
if (typeof document !== 'undefined' && document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', registerWebMcpTools, { once: true })
}
if (typeof window !== 'undefined') {
  window.addEventListener('load', registerWebMcpTools, { once: true })
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)
