import React from 'react'
import { Link } from "react-router-dom";

const Nav = () => {
  return (
    <>
    <h1><Link to="/">로고</Link></h1>
     <ul>
        <li><Link to="/">MAIN</Link></li>
        <li><Link to="/About" href="#">ABOUT</Link></li>
        <li><Link to="/Prod" href="#">PROD</Link></li>
     </ul> 
    </>
  )
}

export default Nav
