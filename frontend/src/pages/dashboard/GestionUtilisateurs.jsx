import React, { useEffect, useMemo, useState } from "react";
import {
  AlertCircle,
  GraduationCap,
  Mail,
  MapPin,
  Phone,
  Search,
  ShieldCheck,
  Users,
} from "lucide-react";
import { useDispatch, useSelector } from "react-redux";
import { getusers } from "../../Redux/actions/useraction";
import "./GestionUtilisateurs.css";

const roleLabels = {
  admin: "Administrateur",
  student: "Étudiant",
  teacher: "Enseignant",
};

const roleIcons = {
  admin: ShieldCheck,
  student: GraduationCap,
  teacher: Users,
};

const GestionUtilisateurs = () => {
  const [search, setSearch] = useState("");
  const [roleFilter, setRoleFilter] = useState("all");
  const dispatch = useDispatch();
  const { connecteduser} = useSelector(
    (state) => state.user,
  );
  const users = Array.isArray(connecteduser) ? connecteduser : []; 

  useEffect(() => {
    dispatch(getusers());
  }, [dispatch]);

  const filteredUsers = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return users.filter((user) => {
      const searchableText =
        `${user.fullname || ""} ${user.email || ""} ${user.adresse || ""}`.toLowerCase();
      return (
        searchableText.includes(normalizedSearch) &&
        (roleFilter === "all" || user.role === roleFilter)
      );
    });
  }, [roleFilter, search, users]);

  const students = users.filter((user)=>user.role === "student")
   const teacher = users.filter((user)=>user.role === "teacher")
      
  return (
    <main className="users-page">
      <header className="users-header">
        <div>
          <p className="users-kicker">Administration / Annuaire</p>
          <h2>Gestion des utilisateurs</h2>
          <p className="users-intro">
            Consultez les profils inscrits sur votre plateforme e-learning.
          </p>
        </div>
        <div className="users-header-icon" aria-hidden="true">
          <Users size={30} />
        </div>
      </header>

      <section className="users-stats" aria-label="Résumé des utilisateurs">
        <div className="user-stat user-stat-primary">
          <span>Total utilisateurs</span>
          <strong>{users.length}</strong>
          <small>Profils enregistrés</small>
        </div>
        <div className="user-stat">
          <span>Étudiants</span>
          <strong>{students.length || 0}</strong>
          <small>Apprenants actifs</small>
        </div>
        <div className="user-stat">
          <span>Enseignants</span>
          <strong>{teacher.length || 0}</strong>
          <small>Encadrants inscrits</small>
        </div>
      </section>

      <section className="users-panel">
        <div className="users-toolbar">
          <div>
            <h3>Annuaire des comptes</h3>
            <p>{filteredUsers.length} résultat(s) affiché(s)</p>
          </div>
          <div className="users-filters">
            <label className="users-search">
              <Search size={18} aria-hidden="true" />
              <span className="sr-only">Rechercher un utilisateur</span>
              <input
                type="search"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Nom, email ou adresse..."
              />
            </label>
            <label className="users-role-filter">
              <span className="sr-only">Filtrer par rôle</span>
              <select
                value={roleFilter}
                onChange={(event) => setRoleFilter(event.target.value)}
              >
                <option value="all">Tous les rôles</option>
                <option value="student">Étudiants</option>
                <option value="teacher">Enseignants</option>
                <option value="admin">Administrateurs</option>
              </select>
            </label>
          </div>
        </div>
        {filteredUsers.length > 0 && (
          <div className="users-table-wrap">
            <table className="users-table">
              <thead>
                <tr>
                  <th>Utilisateur</th>
                  <th>Rôle</th>
                  <th>Coordonnées</th>
                  <th>Adresse</th>
                </tr>
              </thead>
              <tbody>
                {filteredUsers.map((user) => {
                  const RoleIcon = roleIcons[user.role] || Users;
                  const initials = (user.fullname || "U")
                    .split(" ") // ta9sam chaiine wala tableau haseb parametre ili nhetou " "
                    .map((part) => part[0]) 
                    .join("") // 3aks split tlem chaine 
                    .slice(0, 2) 
                    .toUpperCase();
                  return (
                    <tr key={user.id}>
                      <td>
                        <div className="user-identity">
                          <span className="user-avatar">{initials}</span>
                          <strong>
                            {user.fullname || "Nom non renseigné"}
                          </strong>
                        </div>
                      </td>
                      <td>
                        <span
                          className={`user-role user-role-${user.role || "unknown"}`}
                        >
                          <RoleIcon size={15} />
                          {roleLabels[user.role] || "Non défini"}
                        </span>
                      </td>
                      <td>
                        <div className="user-contact">
                          <a href={`mailto:${user.email}`}>
                            <Mail size={15} />
                            {user.email || "Email non renseigné"}
                          </a>
                          <span>
                            <Phone size={15} />
                            {user.numberphone || "Téléphone non renseigné"}
                          </span>
                        </div>
                      </td>
                      <td>
                        <span className="user-address">
                          <MapPin size={15} />
                          {user.adresse || "Adresse non renseignée"}
                        </span>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        )}
        {filteredUsers.length === 0 && (
          <div className="users-empty">
            <Users size={42} />
            <h3>Aucun utilisateur trouvé</h3>
            <p>
              Modifiez votre recherche ou votre filtre pour afficher d’autres
              profils.
            </p>
          </div>
        )}
      </section>
    </main>
  );
};

export default GestionUtilisateurs;
