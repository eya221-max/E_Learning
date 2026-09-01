import React from "react";
import { Link } from "react-router-dom";
import { Users, BookOpen, GraduationCap, Home } from "lucide-react";
import "../components/dashboard.css";

const SidBar = () => {
  return (
    <div className="sidbar">
      <ul className="sidbar-list">
        <li className="sidbar-item">
          <Link to="/dashboard/utilisateurs">
            <Users size={20} />
            <span>Utilisateurs</span>
          </Link>
        </li>
        <li className="sidbar-item">
          <Link to="/dashboard/matieres">
            <BookOpen size={20} />
            <span>Matières</span>
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default SidBar;
