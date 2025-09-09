import React from 'react'
import './Header.css'
import { Link } from 'react-router-dom'
import { FaEthereum } from "react-icons/fa"
const Header = () => {
  return (
    <div className='navbar' >
        <div className="logo">
            <h1>CryptoNow</h1>
            <FaEthereum color='orange' size={"25"} /> 
        </div>
      <ul>
        <li> <Link to='/exchanges' >Exchanges</Link> </li>
        <li> <Link to='/coins'>Coins</Link></li>
        <li> <Link to='/user'>User</Link></li>
      </ul>
    </div>
  )
}

export default Header

