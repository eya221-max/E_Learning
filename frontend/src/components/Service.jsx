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
      title: "Apprenez à la demande",
      text: "Des cours courts et ciblés, adaptés à votre emploi du temps.",
      label: "Apprentissage flexible",
    },
    {
      icon: BrainCircuit,
      number: "02",
      title: "Développez vos compétences",
      text: "Des leçons utiles pour transformer vos connaissances en assurance.",
      label: "Progrès concret",
    },
    {
      icon: Users,
      number: "03",
      title: "Apprenez ensemble",
      text: "Profitez des conseils d’enseignants expérimentés et d’une communauté engagée.",
      label: "Accompagnement humain",
    },
    {
      icon: Library,
      number: "04",
      title: "Une bibliothèque unique",
      text: "Retrouvez vos idées, cours et ressources dans un seul espace.",
      label: "Toujours enrichie",
    },
    {
      icon: BarChart3,
      number: "05",
      title: "Suivez vos progrès",
      text: "Restez motivé grâce à une vision claire des compétences acquises.",
      label: "Progression visible",
    },
    {
      icon: GraduationCap,
      number: "06",
      title: "Allez plus loin",
      text: "Transformez vos efforts réguliers en opportunités pour la suite.",
      label: "Évolution durable",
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
            Tout ce qu’il vous faut pour apprendre <em>durablement.</em>
          </h2>
        </div>
        <div className="learning-services__aside">
          <p>
            Plus qu’un catalogue de cours : un espace pensé pour commencer,
            rester constant et voir vos progrès.
          </p>
          <Link to="/courses">
            Découvrir l’expérience <ArrowRight size={17} />
          </Link>
        </div>
      </div>

      <div className="learning-services__stats">
        <div>
          <strong>24/7</strong>
          <span>Apprenez quand cela vous convient</span>
        </div>
        <div>
          <strong>06</strong>
          <span>Façons de développer vos compétences</span>
        </div>
        <div>
          <strong>100%</strong>
          <span>Entièrement consacré à vos progrès</span>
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
          <strong>Votre prochaine réussite commence par une leçon.</strong>
          <span>Commencez dès aujourd’hui.</span>
        </div>
        <Link to="/registre">
          Créer votre compte <ArrowRight size={17} />
        </Link>
      </div>
    </section>
  );
};

export default Service;
