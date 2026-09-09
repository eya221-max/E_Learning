import React, { useState } from "react";
import {
  ArrowUpRight,
  BookOpen,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  const [email, setEmail] = useState("");
  const [isSubscribed, setIsSubscribed] = useState(false);

  const handleSubscribe = (event) => {
    event.preventDefault();
    if (email.trim()) setIsSubscribed(true);
  };

  return (
    <footer className="site-footer">
      <div className="site-footer__newsletter">
        <div>
          <span className="site-footer__eyebrow">Keep learning</span>
          <h2>Ideas worth knowing, sent your way.</h2>
          <p>Get occasional course updates and learning inspiration.</p>
        </div>
        {isSubscribed ? (
          <p className="site-footer__success">Thanks for subscribing.</p>
        ) : (
          <form className="site-footer__form" onSubmit={handleSubscribe}>
            <label className="sr-only" htmlFor="newsletter-email">
              Email address
            </label>
            <Mail size={18} aria-hidden="true" />
            <input
              id="newsletter-email"
              type="email"
              placeholder="Your email address"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit" aria-label="Subscribe to newsletter">
              <Send size={17} />
            </button>
          </form>
        )}
      </div>

      <div className="site-footer__content">
        <div className="site-footer__brand">
          <Link className="footer-brand" to="/">
            <span>
              <BookOpen size={20} />
            </span>
            course<span className="footer-brand__dot">.</span>
          </Link>
          <p>
            A focused learning space for curious people who want to keep moving
            forward.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explore</h3>
          <Link to="/">Home</Link>
          <Link to="/courses">Courses</Link>
          <a href="#popular">Popular courses</a>
        </div>
        <div className="footer-column">
          <h3>Account</h3>
          <Link to="/login">Sign in</Link>
          <Link to="/registre">Create account</Link>
          <a href="#about">About us</a>
        </div>
        <div className="footer-column footer-contact">
          <h3>Contact</h3>
          <a href="mailto:hello@course.com">
            <Mail size={15} /> hello@course.com
          </a>
          <a href="tel:+43456677882457">
            <Phone size={15} /> +43 4566 7788 2457
          </a>
          <span>
            <MapPin size={15} /> Learning online, worldwide
          </span>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© 2026 Course. All rights reserved.</span>
        <a href="#top">
          Back to top <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
