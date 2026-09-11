import React, { useState } from "react";
import NavBar from "../components/NavBar";
import { toast } from "react-toastify";
import { Link, useNavigate } from "react-router-dom";
import { registeraction } from "../Redux/actions/useraction";
import { useDispatch } from "react-redux";
import {
  ArrowRight,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
  MapPin,
  Phone,
  UserRound,
} from "lucide-react";
import "./Registre.css";

const Registre = () => {
  const [fullname, setfullname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [adresse, setadresse] = useState("");
  const [numberphone, setnumberphone] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();

  const dispatch = useDispatch();
  const handleregistre = async (event) => {
    try {
      event.preventDefault();
      await dispatch(
        registeraction({ email, password, fullname, adresse, numberphone }),
      );
      toast.success("Inscription réussie");
      navigate("/login");
    } catch (error) {
      console.error("Failed to connect", error);
    }
  };
  return (
    <div className="register-page">
      <NavBar />
      <main className="register-shell">
        <section className="register-intro">
          <div className="register-intro__content">
            <span className="register-kicker">
              Commencez un nouveau chapitre
            </span>
            <h1>Développez vos compétences, cours après cours.</h1>
            <p>
              Créez votre compte gratuitement et rejoignez un espace dédié à
              l’apprentissage, aux progrès et aux nouvelles opportunités.
            </p>
            <div className="register-stat">
              <strong>01</strong>
              <span>
                Inscription simple
                <br />
                Prêt à apprendre en quelques minutes
              </span>
            </div>
          </div>
          <div className="register-intro__shape" aria-hidden="true" />
        </section>

        <section className="register-panel">
          <div className="register-card">
            <div className="register-card__header">
              <span className="register-card__eyebrow">
                Rejoignez la communauté
              </span>
              <h2>Créer un compte</h2>
              <p>Renseignez vos informations pour commencer.</p>
            </div>

            <form className="register-form" onSubmit={handleregistre}>
              <label htmlFor="register-name">Nom complet</label>
              <div className="register-input-wrap">
                <UserRound size={17} aria-hidden="true" />
                <input
                  id="register-name"
                  type="text"
                  placeholder="Votre nom complet"
                  value={fullname}
                  onChange={(e) => setfullname(e.target.value)}
                  required
                  autoComplete="name"
                />
              </div>

              <label htmlFor="register-email">Adresse e-mail</label>
              <div className="register-input-wrap">
                <Mail size={17} aria-hidden="true" />
                <input
                  id="register-email"
                  type="email"
                  placeholder="vous@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="register-form__row">
                <div>
                  <label htmlFor="register-address">Adresse</label>
                  <div className="register-input-wrap">
                    <MapPin size={17} aria-hidden="true" />
                    <input
                      id="register-address"
                      type="text"
                      placeholder="Votre adresse"
                      value={adresse}
                      onChange={(e) => setadresse(e.target.value)}
                      required
                      autoComplete="street-address"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="register-phone">Téléphone</label>
                  <div className="register-input-wrap">
                    <Phone size={17} aria-hidden="true" />
                    <input
                      id="register-phone"
                      type="tel"
                      placeholder="+216 ..."
                      value={numberphone}
                      onChange={(e) => setnumberphone(e.target.value)}
                      required
                      autoComplete="tel"
                    />
                  </div>
                </div>
              </div>

              <label htmlFor="register-password">Mot de passe</label>
              <div className="register-input-wrap">
                <LockKeyhole size={17} aria-hidden="true" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Créez un mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  minLength="6"
                  autoComplete="new-password"
                />
                <button
                  className="register-password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <p className="register-note">
                <CheckCircle2 size={16} /> Vos informations restent privées.
              </p>
              <button className="register-submit" type="submit">
                Créer mon compte <ArrowRight size={18} />
              </button>
            </form>

            <p className="register-login">
              Vous avez déjà un compte ? <Link to="/login">Se connecter</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Registre;
