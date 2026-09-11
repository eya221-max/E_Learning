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
          <span className="site-footer__eyebrow">Continuez à apprendre</span>
          <h2>Des idées utiles, directement chez vous.</h2>
          <p>Recevez nos actualités et nos inspirations pédagogiques.</p>
        </div>
        {isSubscribed ? (
          <p className="site-footer__success">Merci pour votre inscription.</p>
        ) : (
          <form className="site-footer__form" onSubmit={handleSubscribe}>
            <label className="sr-only" htmlFor="newsletter-email">
              Adresse e-mail
            </label>
            <Mail size={18} aria-hidden="true" />
            <input
              id="newsletter-email"
              type="email"
              placeholder="Votre adresse e-mail"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
            <button type="submit" aria-label="S’inscrire à la newsletter">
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
            Un espace d’apprentissage conçu pour progresser, développer vos
            compétences et avancer à votre rythme.
          </p>
        </div>

        <div className="footer-column">
          <h3>Explorer</h3>
          <Link to="/">Accueil</Link>
          <Link to="/courses">Cours</Link>
          <a href="#popular">Cours populaires</a>
        </div>
        <div className="footer-column">
          <h3>Compte</h3>
          <Link to="/login">Se connecter</Link>
          <Link to="/registre">Créer un compte</Link>
          <a href="#about">À propos</a>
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
            <MapPin size={15} /> Apprenez en ligne, partout dans le monde
          </span>
        </div>
      </div>

      <div className="site-footer__bottom">
        <span>© 2026 Course. Tous droits réservés.</span>
        <a href="#top">
          Retour en haut <ArrowUpRight size={15} />
        </a>
      </div>
    </footer>
  );
};

export default Footer;
