import React from 'react'
import  '../components/Header.css'
import { Link } from 'react-router-dom'

const Header = () => {
  return (
  <>
 
 <div className="dropdown">
  <button className="btn btn-warning dropdown-toggle" type="button" data-bs-toggle="dropdown" aria-expanded="false" >
    More
  </button>
  <button className="b1" ><Link to="/login"><i className="fa-solid fa-circle-user"></i></Link></button>
  <ul className="dropdown-menu">
    <li><Link className="dropdown-item" to="/flavours">Flavours</Link></li>
    <li><Link className="dropdown-item" to="/price">Price</Link></li>
    <li><Link className="dropdown-item" to="/manufactures">Manufactures</Link></li>
  </ul>
  <div className='menu'>
  <ul style={{listStyleType:"none", display:"flex", gap:"20px" }}>
    <li ><Link to="/">Home</Link></li>
    <li><Link to="/about">About</Link></li>
    <li><Link to="/contact">Contact</Link></li> </ul>
</div>
</div>
 <div className='firstimg'>  <img src="\c1.jpg" alt="" height={150}  /></div>
  </>
  )
}

export default Header