import React, { useContext } from 'react'
import Navlogo from './Assets/navlogo.png'
import Navsearch from './Assets/Navsearch.png'
import Navsymbol from './Assets/Navsymbol.png'
import './Nav.css'
const Nav = () => {
  return (
    <div>
      <div className='Nav'>
        <img src={Navlogo}/>
        <div className='Navinput'>
        <input type='text' placeholder=''/>
        <img src={Navsearch} className='searchimg'/>
        </div>
        <div>
            <img src={Navsymbol}/>
        </div>
      </div>
    </div>
  )
}

export default Nav
