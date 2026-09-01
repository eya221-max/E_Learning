import React from 'react'

const Menu = () => {
  return (
    <div>
  <div className="menu_container menu_mm">
    {/* Menu Close Button */}
    <div className="menu_close_container">
      <div className="menu_close" />
    </div>
    {/* Menu Items */}
    <div className="menu_inner menu_mm">
      <div className="menu menu_mm">
        <ul className="menu_list menu_mm">
          <li className="menu_item menu_mm"><a href="#">Home</a></li>
          <li className="menu_item menu_mm"><a href="#">About us</a></li>
          <li className="menu_item menu_mm"><a href="courses.html">Courses</a></li>
          <li className="menu_item menu_mm"><a href="elements.html">Elements</a></li>
          <li className="menu_item menu_mm"><a href="news.html">News</a></li>
          <li className="menu_item menu_mm"><a href="contact.html">Contact</a></li>
        </ul>
        {/* Menu Social */}
        <div className="menu_social_container menu_mm">
          <ul className="menu_social menu_mm">
            <li className="menu_social_item menu_mm"><a href="#"><i className="fab fa-pinterest" /></a></li>
            <li className="menu_social_item menu_mm"><a href="#"><i className="fab fa-linkedin-in" /></a></li>
            <li className="menu_social_item menu_mm"><a href="#"><i className="fab fa-instagram" /></a></li>
            <li className="menu_social_item menu_mm"><a href="#"><i className="fab fa-facebook-f" /></a></li>
            <li className="menu_social_item menu_mm"><a href="#"><i className="fab fa-twitter" /></a></li>
          </ul>
        </div>
        <div className="menu_copyright menu_mm">Colorlib All rights reserved</div>
      </div>
    </div>
  </div>
</div>


  )
}

export default Menu