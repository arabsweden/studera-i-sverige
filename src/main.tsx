import { createRoot } from 'react-dom/client'
import '@fontsource-variable/alexandria'
import '@fontsource/ibm-plex-sans-arabic/arabic-400.css'
import '@fontsource/ibm-plex-sans-arabic/arabic-600.css'
import '@fontsource/ibm-plex-sans-arabic/latin-400.css'
import '@fontsource/ibm-plex-sans-arabic/latin-600.css'
import './index.css'
import App from './App'

createRoot(document.getElementById('root')!).render(<App />)
