import React, { useState } from "react";
import "./Resetpassword.css";
import { ArrowLeft, Eye, EyeOff, KeyRound, Mail } from "lucide-react";
import { resetpassword } from "../Redux/actions/useraction";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";
import { Link } from "react-router-dom";

const Resetpassword = () => {
  const dispatch = useDispatch();
  const { isfetching, error } = useSelector((state) => state.user);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmation, setConfirmation] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (event) => {
    event.preventDefault();
    if (password !== confirmation) {
      toast.error("Les mots de passe ne correspondent pas.");
      return;
    }
    try {
      await dispatch(resetpassword({ email, password })).unwrap();
      toast.success("Votre mot de passe a été réinitialisé.");
    } catch (requestError) {
      console.error("failed to reset password", requestError);
    }
  };

  return (
    <main className="reset-page">
      <div className="reset-brand-panel">
        <div className="reset-brand-mark">
          <KeyRound size={25} />
        </div>
        <p className="reset-eyebrow">E-learning platform</p>
        <h2>Un nouveau départ pour votre compte.</h2>
        <p>
          Choisissez un mot de passe solide pour retrouver votre espace
          personnel en toute tranquillité.
        </p>
      </div>

      <section className="reset-card">
        <div className="reset-card-heading">
          <span className="reset-icon" aria-hidden="true">
            <KeyRound size={21} />
          </span>
          <div>
            <p className="reset-kicker">Sécurité du compte</p>
            <h1>Réinitialiser le mot de passe</h1>
          </div>
        </div>
        <p className="reset-description">
          Renseignez votre adresse e-mail et définissez votre nouveau mot de
          passe.
        </p>

        <form onSubmit={handleSubmit}>
          <label htmlFor="email">Adresse e-mail</label>
          <div className="reset-input-wrap">
            <Mail size={17} aria-hidden="true" />
            <input
              id="email"
              type="email"
              placeholder="vous@exemple.com"
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <label htmlFor="password">Nouveau mot de passe</label>
          <div className="reset-input-wrap">
            <KeyRound size={17} aria-hidden="true" />
            <input
              id="password"
              type={showPassword ? "text" : "password"}
              placeholder="8 caractères minimum"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              minLength={8}
              required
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
              {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
            </button>
          </div>

          <label htmlFor="confirmation">Confirmer le mot de passe</label>
          <div className="reset-input-wrap">
            <KeyRound size={17} aria-hidden="true" />
            <input
              id="confirmation"
              type={showPassword ? "text" : "password"}
              placeholder="Répétez votre mot de passe"
              value={confirmation}
              onChange={(event) => setConfirmation(event.target.value)}
              minLength={8}
              required
            />
          </div>

          {error && (
            <p className="reset-error" role="alert">
              {error}
            </p>
          )}
          <button className="reset-submit" type="submit" disabled={isfetching}>
            {isfetching
              ? "Réinitialisation..."
              : "Réinitialiser mon mot de passe"}
          </button>
        </form>

        <Link to="/login" className="back-link">
          <ArrowLeft size={16} /> Retour à la connexion
        </Link>
      </section>
    </main>
  );
};

export default Resetpassword;
