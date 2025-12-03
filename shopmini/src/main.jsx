import { StrictMode } from 'react' // giup phat hien loi trong che do phat trien
import { createRoot } from 'react-dom/client'// thay the ReactDOM.render trong react 18
import { CartProvider } from "./context/CartProvider.jsx";// import CartProvider o day de bao phu App
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <CartProvider>
      <App />
     </CartProvider>
  </StrictMode>
)
