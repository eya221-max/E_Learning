import axios from "axios";
import {
  ArrowUpRight,
  BookOpen,
  FileText,
  Search,
  Sparkles,
} from "lucide-react";
import React, { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom";
import "./Popular.css";

const Popular = () => {
  const [listeCours, setlisteCours] = useState([]);
  const [search, setSearch] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);

  const getAllCours = async () => {
    try {
      setIsLoading(true);
      const response = await axios.get("http://localhost:3001/cours/findAll");
      setlisteCours(Array.isArray(response.data) ? response.data : []);
      setHasError(false);
    } catch (error) {
      setHasError(true);
      console.error("failed to get listeCours");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    getAllCours();
  }, []);

  const filteredCourses = useMemo(() => {
    const normalizedSearch = search.trim().toLowerCase();
    return listeCours.filter((course) =>
      `${course.title || ""} ${course.description || ""} ${course.matiere?.name || ""}`
        .toLowerCase()
        .includes(normalizedSearch),
    );
  }, [listeCours, search]);

  const getResourceUrl = (resource) => {
    if (!resource) return "";
    return resource.startsWith("http")
      ? resource
      : `http://localhost:3001/uploads/${encodeURIComponent(resource)}`;
  };

  return (
    <section className="popular-catalog" id="popular">
      <div className="popular-catalog__inner">
        <div className="popular-catalog__intro">
          <div>
            <span className="popular-catalog__eyebrow">
              <span /> Sélection de la plateforme
            </span>
            <h1>
              Des cours pour <em>avancer.</em>
            </h1>
          </div>
          <p>
            Explorez des ressources conçues pour apprendre avec clarté,
            pratiquer et progresser à votre rythme.
          </p>
        </div>

        <div className="popular-catalog__toolbar">
          <label className="popular-catalog__search">
            <Search size={17} aria-hidden="true" />
            <span className="sr-only">Rechercher un cours</span>
            <input
              type="search"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher un cours..."
            />
          </label>
          <span className="popular-catalog__count">
            {filteredCourses.length} cours disponibles
          </span>
        </div>

        {isLoading && (
          <p className="popular-catalog__message">Chargement des cours...</p>
        )}
        {!isLoading && hasError && (
          <p className="popular-catalog__message">
            Impossible de charger les cours pour le moment.
          </p>
        )}
        {!isLoading && !hasError && filteredCourses.length === 0 && (
          <p className="popular-catalog__message">
            Aucun cours ne correspond à votre recherche.
          </p>
        )}

        {!isLoading && !hasError && filteredCourses.length > 0 && (
          <div className="popular-catalog__grid">
            {filteredCourses.map((course, index) => {
              const resourceUrl = getResourceUrl(course.ressource);
              return (
                <article
                  className="course-card"
                  key={course.id || course.title}
                >
                  <div className="course-card__visual">
                    <img src={`images/course_${(index % 3) + 1}.jpg`} alt="" />
                    <span className="course-card__tag">
                      {course.matiere?.name || "Formation"}
                    </span>
                    <span className="course-card__index">0{index + 1}</span>
                  </div>
                  <div className="course-card__content">
                    <div className="course-card__meta">
                      <span>
                        <Sparkles size={13} /> À découvrir
                      </span>
                      <span>
                        <BookOpen size={13} /> Ressource
                      </span>
                    </div>
                    <h2>{course.title || "Cours sans titre"}</h2>
                    <p>
                      {course.description ||
                        "Une ressource pour développer vos compétences."}
                    </p>
                    <div className="course-card__footer">
                      <span className="course-card__author">
                        <FileText size={16} /> Ressource pédagogique
                      </span>
                      {resourceUrl ? (
                        <a
                          href={resourceUrl}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Ouvrir la ressource de ${course.title}`}
                          title="Ouvrir la ressource"
                        >
                          <ArrowUpRight size={17} />
                        </a>
                      ) : (
                        <span className="course-card__unavailable">
                          Bientôt disponible
                        </span>
                      )}
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        )}

        <div className="popular-catalog__bottomline">
          <span>
            <BookOpen size={15} /> Apprenez à votre rythme, où que vous soyez.
          </span>
          <Link to="/registre">
            Créer un compte <ArrowUpRight size={15} />
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Popular;
