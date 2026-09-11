import React from "react";
import { ArrowRight, PlayCircle, Sparkles } from "lucide-react";
import { Link } from "react-router-dom";
import "./Hero.css";

const Hero = () => {
  return (
    <div className="home-hero">
      <div className="home">
        <div className="hero_slider_container">
          <div className="hero_slider">
            <div className="hero_slide hero_slide--featured">
              <div
                className="hero_slide_background"
                style={{ backgroundImage: "url(images/slider_background.jpg)" }}
              />
              <div className="hero_slide_container">
                <div className="hero_slide_content">
                  <div className="hero-eyebrow">
                    <Sparkles size={16} /> APPRENDRE, PROGRESSER, RÉUSSIR
                  </div>
                  <h1>
                    Donnez une nouvelle dimension à votre <span>avenir</span>.
                  </h1>
                  <p className="hero-description">
                    Des cours accessibles, des enseignants passionnés et un
                    parcours pensé pour vous faire avancer à votre rythme.
                  </p>
                  <div className="hero-actions">
                    <Link
                      className="hero-button hero-button--primary"
                      to="/courses"
                    >
                      Explorer les cours <ArrowRight size={18} />
                    </Link>
                    <Link
                      className="hero-button hero-button--ghost"
                      to="/courses"
                    >
                      <PlayCircle size={19} /> Découvrir la plateforme
                    </Link>
                  </div>
                  <div className="hero-proof">
                    <strong>+2 500</strong> apprenants nous font confiance{" "}
                    <span aria-hidden="true">•</span> <strong>98%</strong> de
                    satisfaction
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
