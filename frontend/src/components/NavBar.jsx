import React, { useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { Link, useLocation } from "react-router-dom";
import { toast } from "react-toastify";
import {
  BookOpen,
  LogIn,
  LogOut,
  Menu,
  Phone,
  UserPlus,
  X,
} from "lucide-react";
import { logoutaction } from "../Redux/actions/useraction";
import "./NavBar.css";

const NavBar = () => {
  const connecteduser = useSelector((state) => state.user.connecteduser);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();

  const dispatch = useDispatch();
  const closeMenu = () => setIsMenuOpen(false);
  const isActive = (path) =>
    location.pathname.toLowerCase() === path.toLowerCase();

  const handlelogout = async () => {
    try {
      await dispatch(logoutaction());
      toast.success("Logout successfully");
      closeMenu();
    } catch (error) {
      console.error("failed to connect", error);
    }
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Link
          className="brand"
          to="/"
          onClick={closeMenu}
          aria-label="Course, home"
        >
          <span className="brand__mark">
            <BookOpen size={22} strokeWidth={2.5} />
          </span>
          <span className="brand__name">
            course
          </span>
        </Link>

        <button
          className="menu-toggle"
          type="button"
          aria-expanded={isMenuOpen}
          aria-controls="main-navigation"
          aria-label={isMenuOpen ? "Close navigation" : "Open navigation"}
          onClick={() => setIsMenuOpen((open) => !open)}
        >
          {isMenuOpen ? <X size={23} /> : <Menu size={23} />}
        </button>

        <nav
          id="main-navigation"
          className={`main-navigation ${isMenuOpen ? "is-open" : ""}`}
        >
          <div className="nav-links">
            <Link
              className={isActive("/") ? "is-active" : ""}
              to="/"
              onClick={closeMenu}
            >
              Home
            </Link>
            <a href="#about" onClick={closeMenu}>
              About us
            </a>
            <Link
              className={isActive("/courses") ? "is-active" : ""}
              to="/courses"
              onClick={closeMenu}
            >
              Courses
            </Link>
            {connecteduser ? (
              <button
                className="nav-action nav-action--logout"
                type="button"
                onClick={handlelogout}
              >
                <LogOut size={16} /> Logout
              </button>
            ) : (
              <>
                <Link
                  className={isActive("/login") ? "is-active" : ""}
                  to="/login"
                  onClick={closeMenu}
                >
                  <LogIn size={16} /> Login
                </Link>
                <Link
                  className="nav-action nav-action--register"
                  to="/registre"
                  onClick={closeMenu}
                >
                  <UserPlus size={16} /> Register
                </Link>
              </>
            )}
          </div>
        </nav>

        <a className="header-contact" href="tel:+43456677882457">
          <span className="header-contact__icon">
            <Phone size={17} />
          </span>
          <span>
            <small>Need help?</small>+43 4566 7788 2457
          </span>
        </a>
      </div>
    </header>
  );
};

export default NavBar;
