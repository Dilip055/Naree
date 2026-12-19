import { Outlet } from 'react-router'
import { useEffect, useState } from 'react'
import './App.css'
import Header from './Components/Header/Header'
import Whatsapp from './Components/Whatsapp'
import logo from '/src/assets/Logo/logo.png' // Replace with the path to your logo
import ChatButton from './Components/ChatButton'
import ChatSupport from './Components/ChatSupport'
import ThemeContext from './Components/ThemeContext'
import CartContext from './Components/CartContext/CartContext'
import { ProductProvider } from './Components/CartContext/ProductContext'


function App() {
  const [loading, setLoading] = useState(true)
  const [isChatOpen, setIsChatOpen] = useState(false);

  useEffect(() => {
    // Simulate loading delay
    const timer = setTimeout(() => {
      setLoading(false)
    }, 1500) // Adjust delay as needed

    return () => clearTimeout(timer) // Cleanup on unmount
  }, [])

  return (
    <>
      {loading && (
        <div className="loader-container">
          <img src={logo} alt="Logo" className="loader-logo" />
          
          
        </div>
      )}

      {!loading && (
        <>
          <ThemeContext>
          <ProductProvider>
          <CartContext>
          <Outlet />
          <Whatsapp />
          <ChatButton onClick={() => setIsChatOpen(true)}/>
          <ChatSupport isOpen={isChatOpen} onClose={() => setIsChatOpen(false)}/>
          </CartContext>
          </ProductProvider>
          </ThemeContext>
          
        </>
      )}
    </>
  )
}

export default App
