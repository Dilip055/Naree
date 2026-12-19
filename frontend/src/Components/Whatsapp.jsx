import React from 'react'
import whatsapp from '/src/assets/social-icons/whatsapp.avif'

const Whatsapp = () => {
  return (
    <>
        <div className="whatsapp">
            <a href="https://wa.me/0123456789?text=Hello!%20I%20am%20interested%20in%20your%20product">
                <img src={whatsapp} alt="whatsapp" />
            </a>
        </div>
    </>
  )
}

export default Whatsapp