import React from 'react'
import { Link } from 'react-router-dom'

const NavBar = () => {
  return (
   <div>
  <header className="header d-flex flex-row">
    <div className="header_content d-flex flex-row align-items-center">
      {/* Logo */}
      <Link to={"/"}>
      <div className="logo_container">
        <div className="logo">
          <img src="images/logo.png" alt />
          <span>course</span>
        </div>
      </div>
      </Link>
      {/* Main Navigation */}
      <nav className="main_nav_container">
        <div className="main_nav">
          <ul className="main_nav_list">
            <li className="main_nav_item"><Link to={"/"}>Home</Link></li>
            <li className="main_nav_item"><a href="#">about us</a></li>
            <li className="main_nav_item"><Link to={"/Courses"}>courses</Link></li>
            <li className="main_nav_item"><a href="elements.html">elements</a></li>
            <li className="main_nav_item"><Link to={"/login"}>login</Link></li>
            <li className="main_nav_item"><Link to={"/registre"}>resgistre</Link></li>
          </ul>
        </div>
      </nav>
    </div>
    <div className="header_side d-flex flex-row justify-content-center align-items-center">
      <img src="images/phone-call.svg" alt />
      <span>+43 4566 7788 2457</span>
    </div>
    {/* Hamburger */}
    <div className="hamburger_container">
      <i className="fas fa-bars trans_200" />
    </div>
  </header>
</div>


  )
}

export default NavBar