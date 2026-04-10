import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'
import Enquiry from './Enquiry.jsx'
import 'sweetalert2/src/sweetalert2.scss'
import 'flowbite';
import './index.css';


createRoot(document.getElementById('root')).render(
  <StrictMode>
    {/* <App /> */}
    <Enquiry/>
    {/* <h1 className='font-bold text-[40px]'>welcome to WS</h1> */}
  </StrictMode>,
)
