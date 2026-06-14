import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import NayePankh from './nayepankh'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <NayePankh />
  </StrictMode>,
)
