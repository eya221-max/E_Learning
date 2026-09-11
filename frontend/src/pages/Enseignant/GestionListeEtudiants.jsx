import React, { useEffect, useMemo, useState } from "react";
import { Search, GraduationCap, Mail, Users } from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getusers } from "../../Redux/actions/useraction";
import "./GestionListeEtudiants.css";

const GestionListeEtudiants = () => {
  const [search, setSearch] = useState("");
  const dispatch = useDispatch();
  const { connecteduser} = useSelector(
    (state) => state.user,
  );
  const Listeusers = Array.isArray(connecteduser)
    ? connecteduser.filter((user) => user.role === "student")
    : [];

  useEffect(() => {
    dispatch(getusers());
  }, [dispatch]);

  const filteredUsers = useMemo(
    () =>
      Listeusers.filter((user) => {
        const matchesSearch = `${user.fullname || ""} ${user.email || ""}`
          .toLowerCase()
          .includes(search.toLowerCase()); // t9arinli haseb ili ena amilt alih recherche wili mawjoud fi tableau
        return matchesSearch;
      }),
    [Listeusers, search],
  );
  const students = Listeusers.length;

  return (
    <main className="students-page">
      <header className="students-hero">
        <div>
          <p className="students-kicker">Espace enseignant / Suivi</p>
          <h2>Vos étudiants</h2>
          <p className="students-intro">
            Retrouvez rapidement les profils inscrits et leurs coordonnées.
          </p>
        </div>
        <div className="students-hero-mark">
          <GraduationCap size={30} />
        </div>
      </header>

      <section className="students-panel">
        <div className="students-toolbar">
          <div>
            <h3>Annuaire des étudiants</h3>
            <p> Nombre total des étudiants : {students}</p>
          </div>
          <div className="students-filters">
            <label className="students-search">
              <Search size={20} />
              <span className="sr-only">Rechercher</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nom, email ou ville..."
              />
            </label>
          </div>
        </div>
      </section>
      <div className="students-grid">
        {filteredUsers.map((user) => (
          <section key={user.id} className="student-card">
            <div className="students-info">
              <h4>{user.fullname}</h4>
              <div className="student-card-meta">
                <a href={`mailto:${user.email}`}>
                  <Mail size={15} />
                  <span>{user.email}</span>
                </a>
              </div>
            </div>
          </section>
        ))}
      </div>
    </main>
  );
};

export default GestionListeEtudiants;
