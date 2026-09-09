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
      toast.success("Registration successful");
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
            <span className="register-kicker">Start your next chapter</span>
            <h1>Build your skills, one course at a time.</h1>
            <p>
              Create your free account and join a focused space for learning,
              progress and new opportunities.
            </p>
            <div className="register-stat">
              <strong>01</strong>
              <span>
                Simple registration
                <br />
                Ready to learn in minutes
              </span>
            </div>
          </div>
          <div className="register-intro__shape" aria-hidden="true" />
        </section>

        <section className="register-panel">
          <div className="register-card">
            <div className="register-card__header">
              <span className="register-card__eyebrow">Join the community</span>
              <h2>Create account</h2>
              <p>Fill in your details to get started.</p>
            </div>

            <form className="register-form" onSubmit={handleregistre}>
              <label htmlFor="register-name">Full name</label>
              <div className="register-input-wrap">
                <UserRound size={17} aria-hidden="true" />
                <input
                  id="register-name"
                  type="text"
                  placeholder="Your full name"
                  value={fullname}
                  onChange={(e) => setfullname(e.target.value)}
                  required
                  autoComplete="name"
                />
              </div>

              <label htmlFor="register-email">Email address</label>
              <div className="register-input-wrap">
                <Mail size={17} aria-hidden="true" />
                <input
                  id="register-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <div className="register-form__row">
                <div>
                  <label htmlFor="register-address">Address</label>
                  <div className="register-input-wrap">
                    <MapPin size={17} aria-hidden="true" />
                    <input
                      id="register-address"
                      type="text"
                      placeholder="Your address"
                      value={adresse}
                      onChange={(e) => setadresse(e.target.value)}
                      required
                      autoComplete="street-address"
                    />
                  </div>
                </div>
                <div>
                  <label htmlFor="register-phone">Phone</label>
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

              <label htmlFor="register-password">Password</label>
              <div className="register-input-wrap">
                <LockKeyhole size={17} aria-hidden="true" />
                <input
                  id="register-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Create a password"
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
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={17} /> : <Eye size={17} />}
                </button>
              </div>

              <p className="register-note">
                <CheckCircle2 size={16} /> Your information stays private.
              </p>
              <button className="register-submit" type="submit">
                Create account <ArrowRight size={18} />
              </button>
            </form>

            <p className="register-login">
              Already have an account? <Link to="/login">Sign in</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Registre;
