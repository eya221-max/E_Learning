import React, { useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  ChevronDown,
  Edit,
  Edit3,
  Eye,
  FileText,
  Upload,
  Plus,
  Search,
  Trash2,
  Users,
  X,
} from "lucide-react";
import "./GestionCours.css";
import {
  addcours,
  deletecours,
  getcours,
  updatecours,
} from "../../Redux/actions/coursaction";
import { getaction } from "../../Redux/actions/matiereaction";
import { toast } from "react-toastify";
import { useDispatch, useSelector } from "react-redux";

const GestionCours = () => {
  const [openaddmodal, setopenaddmodal] = useState(false);
  const [opendeletemodal, setopendeletemodal] = useState(false);
  const [openeditmodal, setopeneditmodal] = useState(false);
  const [selectedcours, setselectedcours] = useState(null);
  const [title, settitle] = useState("");
  const [description, setdescription] = useState("");
  const [ressource, setressource] = useState("");
  const [matiere, setmatiere] = useState("");
  const [coursToDelete, setcoursToDelete] = useState("");
  const [coursToEdit, setcoursToEdit] = useState("");

  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("Tous les statuts");

  const ListeCours = useSelector((state) => state.cours.ListeCours); // tjibli les données mil base
  const ListeMatiere = useSelector((state) => state.matiere.ListeMatiere) || []; // tjibli les données mil base
  console.log(ListeCours);
  const filteredCourses = useMemo(
    () =>
      ListeCours.filter((course) => {
        const matchesSearch = `${course.title} ${course.subject}`
          .toLowerCase()
          .includes(search.toLowerCase());
        const matchesStatus =
          status === "Tous les statuts" || course.status === status;
        return matchesSearch && matchesStatus;
      }),
    [search, status],
  );
  const dispatch = useDispatch();
  const getAllCours = async () => {
    try {
      await dispatch(getcours());
    } catch (error) {
      console.error("Cours not found");
    }
  };
  useEffect(
    () => {
      getAllCours();
      dispatch(getaction());
    },
    [], // afficher une seule fois la liste des matieres
  );
  const handleaddcours = async (event) => {
    event.preventDefault();
    try {
      const formData = new FormData(); // 5ater 3andi ressource file bech nib3ath fichier
      formData.append("title", title);
      formData.append("description", description);
      formData.append("matiere", matiere);
      formData.append("ressource", ressource);
      await dispatch(addcours(formData));
      toast.success("Cours ajouté avec succès");
      setopenaddmodal(false);
      settitle("");
      setdescription("");
      setmatiere("");
      setressource("");
      await dispatch(getcours());
    } catch (error) {
      toast.error(error || "Impossible d'ajouter le cours");
    }
  };
  const handleopenaddmodal = async () => {
    try {
    } catch (error) {
      console.error("failed to edit");
    }
  };
  
  const handleopeneditmodal = (course) => {
    setselectedcours(course);
    settitle(course.title || "");
    setdescription(course.description || "");
    setmatiere(String(course.matiere?.id || course.matiere || ""));
    setcoursToEdit(course.id);
    setopeneditmodal(true);
  };
  const handleeditcours = async () => {
    try {
      await dispatch(
        updatecours({
          selectedcours: selectedcours.id,
          title,
          description,
          ressource: selectedcours.ressource,
          matiere,
        }),
      ).unwrap();
      toast.success("Cours modifié avec succès");
      setopeneditmodal(false);
      await dispatch(getcours()); //tjibli  lista mta3 cours
    } catch (error) {
      toast.error(error || "Impossible de modifier le cours");
    }
  };
   const handleopendeletemodal = async (id) => {
    setselectedcours(id);
    setopendeletemodal(true);
  };
  const handledeletecours = async () => {
    try {
      console.log("Deleting course:", selectedcours);
      await dispatch(deletecours(selectedcours));
      console.log("cours deleted")
      toast.success("cours supprimée avec succès");
      setopendeletemodal(false);
      await dispatch(getcours()); //tjibli  lista mta3 matiere
    } catch (error) {
      console.error("Failed to delete cours");
    }
  };
 

  return (
    <main className="courses-page">
      <div className="courses-heading">
        <div>
          <p className="courses-kicker">Espace enseignant / Contenu</p>
          <h2>Gestion des cours</h2>
          <p className="courses-intro">
            Organisez vos contenus et suivez la progression de vos etudiants.
          </p>
        </div>
        <button
          className="courses-primary-button"
          type="button"
          onClick={() => setopenaddmodal(true)}
        >
          <Plus size={18} /> Nouveau cours
        </button>
      </div>

      <section className="course-stats" aria-label="Statistiques des cours">
        <div className="course-stat course-stat--accent">
          <span className="stat-icon">
            <BookOpen size={18} />
          </span>
          <div>
            <strong>12</strong>
            <span>Cours au total</span>
          </div>
        </div>
        <div className="course-stat">
          <span className="stat-icon">
            <FileText size={18} />
          </span>
          <div>
            <strong>9</strong>
            <span>Cours publies</span>
          </div>
        </div>
        <div className="course-stat">
          <span className="stat-icon">
            <Users size={18} />
          </span>
          <div>
            <strong>81</strong>
            <span>Etudiants actifs</span>
          </div>
        </div>
      </section>

      <section className="courses-panel">
        <div className="courses-toolbar">
          <div>
            <h3>Vos cours</h3>
            <p>{filteredCourses.length} cours affiches</p>
          </div>
          <div className="courses-filters">
            <label className="search-field">
              <Search size={17} />
              <span className="sr-only">Rechercher un cours</span>
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Rechercher un cours..."
              />
            </label>
            <label className="status-select">
              <span className="sr-only">Filtrer par statut</span>
              <select
                value={status}
                onChange={(event) => setStatus(event.target.value)}
              >
                <option>Tous les statuts</option>
                <option>Publie</option>
                <option>Brouillon</option>
              </select>
              <ChevronDown size={16} />
            </label>
          </div>
        </div>

        <div className="courses-table-wrap">
          <table className="courses-table">
            <thead>
              <tr>
                <th>Title</th>
                <th>Ressources</th>
                <th>Matiere</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ListeCours.map((course) => (
                <tr key={course.id}>
                  <td>{course.title}</td>
                  <td>
                    {course.ressource ? (
                      <a
                        className="course-resource-link"
                        href={
                          course.ressource.startsWith("http")
                            ? course.ressource
                            : `http://localhost:3001/uploads/${encodeURIComponent(course.ressource)}`
                        }
                        target="_blank"
                        rel="noreferrer"
                        title="Ouvrir la ressource dans un nouvel onglet"
                      >
                        <FileText size={15} />
                        <span>{course.ressource}</span>
                      </a>
                    ) : (
                      <span className="course-resource-empty">
                        Aucune ressource
                      </span>
                    )}
                  </td>
                  <td>{course?.matiere?.name}</td>{" "}
                  {/* yejem afficher cours maghir matiere optionnel */}
                  <td>
                    <div className="table-actions">
                      <button
                        className="btn-table-action btn-table-view"
                        title="Voir"
                      >
                        <Eye size={16} /> Voir
                      </button>
                      <button
                        className="btn-table-action btn-table-edit"
                        title="Éditer"
                        onClick={() => handleopeneditmodal(course)}
                      >
                        <Edit size={16} /> Éditer
                      </button>
                      <button
                        className="btn-table-action btn-table-delete"
                        title="Supprimer"
                        onClick={() => {
                          handleopendeletemodal(course.id);
                        }}
                      >
                        <Trash2 size={16} /> Supprimer
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredCourses.length === 0 && (
            <div className="courses-empty">
              <Search size={28} />
              <strong>Aucun cours trouve</strong>
              <span>Essayez une autre recherche ou un autre statut.</span>
            </div>
          )}
        </div>
        <div className="courses-footer">
          <span>Derniere mise a jour aujourd'hui</span>
          <button type="button" className="manage-link">
            <Edit3 size={15} /> Gerer les contenus
          </button>
        </div>
      </section>
      {openaddmodal && (
        <div
          className="course-modal-overlay"
          onMouseDown={() => setopenaddmodal(false)}
        >
          <div
            className="course-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-course-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="course-modal-header">
              <div>
                <p className="courses-kicker">Nouveau contenu</p>
                <h2 id="add-course-title">Ajouter un cours</h2>
              </div>
              <button
                className="course-modal-close"
                type="button"
                onClick={() => setopenaddmodal(false)}
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>
            <form className="course-form" onSubmit={handleaddcours}>
              <label className="course-form-field" htmlFor="course-title">
                <span>Titre du cours</span>
                <input
                  id="course-title"
                  type="text"
                  value={title}
                  onChange={(event) => settitle(event.target.value)}
                  placeholder="Ex. Introduction au JavaScript"
                  maxLength={20}
                  required
                  autoFocus
                />
              </label>
              <label className="course-form-field" htmlFor="course-description">
                <span>Description</span>
                <textarea
                  id="course-description"
                  value={description}
                  onChange={(event) => setdescription(event.target.value)}
                  placeholder="Décrivez le contenu de ce cours..."
                  maxLength={30}
                  rows="4"
                  required
                />
              </label>
              <label className="course-form-field" htmlFor="course-subject">
                <span>Matière</span>
                <select
                  id="course-subject"
                  value={matiere}
                  onChange={(event) => setmatiere(event.target.value)}
                  required
                >
                  <option value="">Sélectionner une matière</option>
                  {ListeMatiere.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </label>
              <label className="course-form-field" htmlFor="course-resource">
                <span>Ressource du cours</span>
                <span className="resource-upload">
                  <input
                    id="course-resource"
                    className="resource-upload-input"
                    type="file"
                    onChange={(event) =>
                      setressource(event.target.files[0] || "")
                    }
                    required={!ressource}
                  />
                  <span className="resource-upload-content">
                    <span className="resource-upload-icon" aria-hidden="true">
                      <Upload size={19} />
                    </span>
                    <span className="resource-upload-copy">
                      <strong>
                        {ressource?.name || "Choisir une ressource"}
                      </strong>
                      <small>
                        {ressource?.name
                          ? "Fichier prêt à être envoyé"
                          : "PDF, document ou vidéo"}
                      </small>
                    </span>
                    <span className="resource-upload-button">Parcourir</span>
                  </span>
                </span>
              </label>
              <div className="course-modal-actions">
                <button
                  className="course-modal-cancel"
                  type="button"
                  onClick={() => setopenaddmodal(false)}
                >
                  Annuler
                </button>
                <button className="courses-primary-button" type="submit">
                  <Plus size={17} /> Ajouter le cours
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
      {/*    modal suppression*/}
      {opendeletemodal && (
        <div
          className="modal-overlay delete-modal-overlay"
          onMouseDown={() => setopendeletemodal(false)}
        >
          <div
            className="modal-content delete-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="delete-matiere-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="delete-modal-body">
              <div className="delete-modal-icon" aria-hidden="true">
                <Trash2 size={26} />
              </div>
              <div className="delete-modal-copy">
                <p className="modal-eyebrow">Action irréversible</p>
                <h2 id="delete-matiere-title">Supprimer cette matière ?</h2>
                <p>
                  Cette action supprimera définitivement
                  {coursToDelete ? (
                    <>
                      {" "}
                      la matière <strong>« {coursToDelete.name} »</strong>
                    </>
                  ) : (
                    " cette matière"
                  )}
                  .
                </p>
              </div>
              <button
                className="modal-close"
                type="button"
                onClick={() => setopendeletemodal(false)}
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>
            <div className="modal-actions delete-modal-actions">
              <button
                className="btn-modal-cancel"
                type="button"
                onClick={() => setopendeletemodal(false)}
              >
                Annuler
              </button>
              <button
                className="btn-modal-submit btn-modal-delete"
                type="button"
                onClick={handledeletecours}
              >
                <Trash2 size={18} /> Supprimer la matière
              </button>
            </div>
          </div>
        </div>
      )}

      {/* modal de modification */}
      {openeditmodal && (
        <div
          className="modal-overlay"
          onMouseDown={() => setopeneditmodal(false)}
        >
          <div
            className="modal-content edit-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="edit-course-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-header edit-modal-header">
              <div className="modal-title-wrap">
                <div className="modal-icon edit-modal-icon">
                  <Edit size={22} />
                </div>
                <div>
                  <h2 className="modal-eyebrow">Mise à jour</h2>
                </div>
              </div>
              <button
                className="modal-close"
                type="button"
                onClick={() => setopeneditmodal(false)}
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <form
              className="matiere-form edit-matiere-form"
              onSubmit={(event) => {
                event.preventDefault();
                handleeditcours();
              }}
            >
              <div className="edit-modal-note">
                <Edit size={16} />
                <span>Modifiez les informations de ce cours.</span>
              </div>
              <div className="form-field">
                <label htmlFor="edit-course-name">Titre du cours</label>
                <input
                  id="edit-course-name"
                  type="text"
                  placeholder="Ex. Introduction au JavaScript"
                  value={title}
                  onChange={(e) => settitle(e.target.value)}
                  required
                />
              </div>
              <div className="form-field">
                <label htmlFor="edit-course-description">Description</label>
                <textarea
                  id="edit-course-description"
                  placeholder="Décrivez le contenu de ce cours..."
                  rows="4"
                  value={description}
                  onChange={(e) => setdescription(e.target.value)}
                  required
                />
              </div>
              <label className="course-form-field" htmlFor="course-resource">
                <span>Ressource du cours</span>
                <span className="resource-upload">
                  <input
                    id="course-resource"
                    className="resource-upload-input"
                    type="file"
                    onChange={(event) =>
                      setressource(event.target.files[0] || "")
                    }
                    required={!ressource}
                  />
                  <span className="resource-upload-content">
                    <span className="resource-upload-icon" aria-hidden="true">
                      <Upload size={19} />
                    </span>
                    <span className="resource-upload-copy">
                      <strong>
                        {ressource?.name || "Choisir une ressource"}
                      </strong>
                      <small>
                        {ressource?.name
                          ? "Fichier prêt à être envoyé"
                          : "PDF, document ou vidéo"}
                      </small>
                    </span>
                    <span className="resource-upload-button">Parcourir</span>
                  </span>
                </span>
              </label>
              <div className="form-field">
                <label htmlFor="edit-course-subject">Matière</label>
                <select
                  id="edit-course-subject"
                  value={matiere}
                  onChange={(event) => setmatiere(event.target.value)}
                  required
                >
                  <option value="">Sélectionner une matière</option>
                  {ListeMatiere.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="modal-actions">
                <button
                  className="btn-modal-cancel"
                  type="button"
                  onClick={() => setopeneditmodal(false)}
                >
                  {" "}
                  Annuler
                </button>
                <button
                  className="btn-modal-submit btn-modal-edit"
                  type="submit"
                >
                  <Edit size={18} /> Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </main>
  );
};

export default GestionCours;
