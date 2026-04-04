import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import App from './App.jsx'
import './index.css'
import { MathJaxContext } from 'better-react-mathjax'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <MathJaxContext version={3} config={{ tex: { inlineMath: [['$', '$'], ['\\(', '\\)']], displayMath: [['$$', '$$'], ['\\[', '\\]']] } }}>
      <App />
    </MathJaxContext>
  </StrictMode>,
)
