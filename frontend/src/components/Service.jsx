import React from "react";
import {
  ArrowRight,
  BarChart3,
  BookOpen,
  BrainCircuit,
  Check,
  GraduationCap,
  Library,
  Users,
} from "lucide-react";
import { Link } from "react-router-dom";
import "./Service.css";

const Service = () => {
  const services = [
    {
      icon: BookOpen,
      number: "01",
      title: "Learn on demand",
      text: "Short, focused courses designed to fit around your real schedule.",
      label: "Flexible learning",
    },
    {
      icon: BrainCircuit,
      number: "02",
      title: "Build real skills",
      text: "Practice with useful lessons that turn knowledge into confidence.",
      label: "Practical progress",
    },
    {
      icon: Users,
      number: "03",
      title: "Learn together",
      text: "Get guidance from experienced teachers and a curious community.",
      label: "Human support",
    },
    {
      icon: Library,
      number: "04",
      title: "One learning library",
      text: "Keep your next idea, course and resource in one focused place.",
      label: "Always expanding",
    },
    {
      icon: BarChart3,
      number: "05",
      title: "See your progress",
      text: "Stay motivated with a clear view of the skills you are developing.",
      label: "Visible momentum",
    },
    {
      icon: GraduationCap,
      number: "06",
      title: "Move forward",
      text: "Turn consistent learning into opportunities for your next chapter.",
      label: "Long-term growth",
    },
  ];

  return (
    <section className="learning-services" id="services">
      <div className="learning-services__intro">
        <div>
          <span className="learning-services__eyebrow">
            <span className="learning-services__eyebrow-dot" /> The learning
            ecosystem
          </span>
          <h2>
            Everything you need to make learning <em>stick.</em>
          </h2>
        </div>
        <div className="learning-services__aside">
          <p>
            More than a catalogue of courses. A thoughtful system built to help
            you start, stay consistent and see where you are going.
          </p>
          <Link to="/courses">
            Explore the experience <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="learning-services__stats">
        <div>
          <strong>24/7</strong>
          <span>Learn when it works for you</span>
        </div>
        <div>
          <strong>06</strong>
          <span>Ways to grow your skills</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Focused on your progress</span>
        </div>
      </div>

      <div className="learning-services__grid">
        {services.map(({ icon: Icon, number, title, text, label }) => (
          <article className="learning-service" key={number}>
            <div className="learning-service__top">
              <span className="learning-service__number">{number}</span>
              <span className="learning-service__icon">
                <Icon size={22} />
              </span>
            </div>
            <div className="learning-service__body">
              <span>{label}</span>
              <h3>{title}</h3>
              <p>{text}</p>
            </div>
            <div className="learning-service__line">
              <i />
              <Check size={14} />
            </div>
          </article>
        ))}
      </div>

      <div className="learning-services__banner">
        <span className="learning-services__banner-icon">
          <GraduationCap size={22} />
        </span>
        <div>
          <strong>Your next breakthrough starts with one lesson.</strong>
          <span>Make today the day you begin.</span>
        </div>
        <Link to="/registre">
          Create your account <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
};

export default Service;
