import React from 'react'
import {  useTheme } from './ThemeContext'

const Themebtn = () => {
    const { theme, toggleTheme } = useTheme()
  return (
    <div class="form-check form-switch">
    <label class="form-check-label" htmlFor="flexSwitchCheckDefault">Dark Mode</label>
  <input class="form-check-input" type="checkbox" onClick={()=>{
        toggleTheme(theme === 'light' ? 'dark' : 'light')
  }}/>
 
</div>
  )
}

export default Themebtn