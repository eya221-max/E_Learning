import React from "react";
import { Link } from "react-router-dom";
import { Users, BookOpen, GraduationCap, Home } from "lucide-react";
import "../components/dashboard.css";

const SideBarEnseignant = () => {
  return (
    <div className="sidbar">
      <ul className="sidbar-list">
        <li className="sidbar-item">
          <Link to="/enseignant/courses">
            <Users size={20} />
            <span> Cours</span>
          </Link>
        </li>
        <li className="sidbar-item">
          <Link to="/enseignant/etudiants">
            <BookOpen size={20} />
            <span>Liste des étudiants</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default SideBarEnseignant;
