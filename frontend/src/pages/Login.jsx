import React, { useState } from "react";
import NavBar from "../components/NavBar";
import { loginaction } from "../Redux/actions/useraction";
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
      const result=await dispatch(loginaction({ email, password }));
      console.log(result);
      const role = result.payload.findEmail.role;
      if(role==="admin"){ // zouzz yamlou comparaisson hethi tcompariy valeur w type lo5ra == tcompariy valeur
        navigate("/dashboard/matieres");
      }else
        if(role==="teacher")
      {
        navigate("/enseignant/courses");
      }else 
        if(role==="student")
      {
        navigate("/");
      }
    
      toast.success("Login successfully");
    } catch (error) {
      console.error("failed to connect", error);
    }
  };
  return (
    <div className="login-page">
      <NavBar />
      <main className="login-shell">
        <section className="login-intro">
          <div className="login-intro__content">
            <span className="login-kicker">
              <BookOpen size={16} /> Learn at your pace
            </span>
            <h1>Welcome back to your learning space.</h1>
            <p>
              Pick up where you left off and keep building the skills that move
              you forward.
            </p>
            <ul className="login-benefits">
              <li>
                <CheckCircle2 size={18} /> Continue your courses
              </li>
              <li>
                <CheckCircle2 size={18} /> Track your progress
              </li>
              <li>
                <CheckCircle2 size={18} /> Learn from anywhere
              </li>
            </ul>
          </div>
          <div className="login-intro__shape" aria-hidden="true" />
        </section>

        <section className="login-panel">
          <div className="login-card">
            <div className="login-card__header">
              <span className="login-card__eyebrow">Your account</span>
              <h2>Sign in</h2>
              <p>Enter your details to access your dashboard.</p>
            </div>

            <form className="login-form" onSubmit={handlelogin}>
              <label htmlFor="login-email">Email address</label>
              <div className="login-input-wrap">
                <Mail size={18} aria-hidden="true" />
                <input
                  id="login-email"
                  type="email"
                  placeholder="you@example.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                  autoComplete="email"
                />
              </div>

              <label htmlFor="login-password">Password</label>
              <div className="login-input-wrap">
                <LockKeyhole size={18} aria-hidden="true" />
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  placeholder="Enter your password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                  autoComplete="current-password"
                />
                <button
                  className="password-toggle"
                  type="button"
                  onClick={() => setShowPassword((visible) => !visible)}
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>

              <button className="login-submit" type="submit">
                Sign in <ArrowRight size={18} />
              </button>
            </form>

            <p className="login-register">
              New here? <Link to="/registre">Create an account</Link>
            </p>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Login;
