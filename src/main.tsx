import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './estilos.css'
import  { GifsApp } from './GifsApp'
//import { MyCounterApp } from './counter/components/MyCounterApp'


createRoot(document.getElementById('root')!).render(
  <StrictMode>
   <GifsApp />
  {/*} <MyCounterApp /> */}
  </StrictMode>,
)
