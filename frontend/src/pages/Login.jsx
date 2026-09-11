import React, { useState } from "react";
import NavBar from "../components/NavBar";
import { forgetpassword, loginaction } from "../Redux/actions/useraction";
import { useDispatch } from "react-redux";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "react-toastify";
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Eye,
  EyeOff,
  LockKeyhole,
  Mail,
} from "lucide-react";
import "./Login.css";

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const handlelogin = async (event) => {
    try {
      event.preventDefault();
      const result = await dispatch(loginaction({ email, password }));
      console.log(result);
      const role = result.payload.findEmail.role;
      if (role === "admin") {
        // zouzz yamlou comparaisson hethi tcompariy valeur w type lo5ra == tcompariy valeur
        navigate("/dashboard/matieres");
      } else if (role === "teacher") {
        navigate("/enseignant/courses");
      } else if (role === "student") {
        navigate("/");
      }

      toast.success("Connexion réussie");
    } catch (error) {
      console.error("failed to connect", error);
    }
  };
  const handleforgetpassword = async (e) => {
    try {
      e.preventDefault();
      await dispatch(forgetpassword({ email }));
      toast.success("E-mail envoyé avec succès");
    } catch (error) {
      console.error("failed to sent email", error);
    }
  };
  return (
    <div className="login-page">
      <NavBar />
      <main className="login-shell">
        <section className="login-intro">
          <div className="login-intro__content">
            <span className="login-kicker">
              <BookOpen size={16} /> Apprenez à votre rythme
            </span>
            <h1>Bienvenue dans votre espace d’apprentissage.</h1>
            <p>
              Reprenez votre parcours et continuez à développer les compétences
              qui vous font avancer.
            </p>
            <ul className="login-benefits">
              <li>
                <CheckCircle2 size={18} /> Reprendre vos cours
              </li>
              <li>
                <CheckCircle2 size={18} /> Suivre vos progrès
              </li>
              <li>
                <CheckCircle2 size={18} /> Apprendre partout
              </li>
            </ul>
          </div>
          <div className="login-intro__shape" aria-hidden="true" />
        </section>

        <section className="login-panel">
          <div className="login-card">
            <div className="login-card__header">
              <span className="login-card__eyebrow">Votre compte</span>
              <h2>Connexion</h2>
              <p>Saisissez vos informations pour accéder à votre espace.</p>
            </div>

            <form className="login-form" onSubmit={handlelogin}>
              <label htmlFor="login-email">Adresse e-mail</label>
              <div className="login-input-wrap">
                <Mail size={18} aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="vous@exemple.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <label htmlFor="login-password">Mot de passe</label>
              <div className="login-input-wrap">
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Saisissez votre mot de passe"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={
                    showPassword
                      ? "Masquer le mot de passe"
                      : "Afficher le mot de passe"
                  }
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button className="login-submit" type="submit">
                Se connecter <ArrowRight size={18} />
              </button>
              <p className="login-register" onClick={handleforgetpassword}>
                Mot de passe oublié
              </p>
            </form>

            <p className="login-register">
              Nouveau sur la plateforme ?{" "}
              <Link to="/registre">Créer un compte</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Login;
