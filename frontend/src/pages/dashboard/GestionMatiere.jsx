import React, { useEffect, useMemo, useState } from "react";
import { Plus, Eye, Edit, Trash2, BookMarked, X, Search } from "lucide-react";
import "../../components/table.css";
import axios from "axios";
import { toast, ToastContainer } from "react-toastify";
import { getaction } from "../../Redux/actions/matiereaction";
import { addaction } from "../../Redux/actions/matiereaction";
import { deleteaction } from "../../Redux/actions/matiereaction";
import { updateaction } from "../../Redux/actions/matiereaction";
import { useDispatch, useSelector } from "react-redux";

const GestionMatiere = () => {
  /*   const [ListeMatiere, SetListeMatiere] = useState([]);*/
  const ListeMatiere = useSelector((state) => state.matiere.ListeMatiere) || []; // tjibli les données mil base
  console.log(ListeMatiere);
  const dispatch = useDispatch();

  const GetAllMatiere = async () => {
    try {
      await dispatch(getaction());
    } catch (error) {
      console.error("matiere not found");
    }
  };
  useEffect(
    () => {
      GetAllMatiere();
    },
    [], // afficher une seule fois la liste des matieres
  );
  const [search, setSearch] = useState("");
  const [openaddmodal, setopenaddmodal] = useState(false);
  const [opendeletemodal, setopendeletemodal] = useState(false);
  const [openeditmodal, setopeneditmodal] = useState(false);
  const [matiereToDelete, setMatiereToDelete] = useState(null);
  const [matiereToEdit, setMatiereToEdit] = useState(null);
  const [selectedmatiere, setselectedmatiere] = useState(null);
  const [name, setname] = useState("");
  const [description, setdescription] = useState("");

  const handleaddmatiere = async (event) => {
    try {
      event.preventDefault();
      console.log("la valeur saisie est", { name, description });
      await dispatch(addaction({ name, description }));
      console.log("matiere added successfully");
      toast.success("Matière ajoutée avec succès");
      await dispatch(getaction()); //tjibli  lista mta3 matiere
      setopenaddmodal(false);
    } catch (error) {
      console.error("Failed to add matiere");
    }
  };
  const handledeletematiere = async () => {
    try {
      await dispatch(deleteaction(selectedmatiere));
      toast.success("Matière supprimée avec succès");
      setopendeletemodal(false);
      await dispatch(getaction()); //tjibli  lista mta3 matiere
    } catch (error) {
      console.error("Failed to delete matiere");
    }
  };
  const handleeditmatiere = async () => {
    try {
      await dispatch(updateaction({ selectedmatiere, name, description }));
      toast.success("Matiere modifié avec succès");
      setopeneditmodal(false);
      await dispatch(getaction()); //tjibli  lista mta3 matiere
    } catch (error) {
      console.error("failed to edit");
    }
  };
  const handleopendeletemodal = (id) => {
    setselectedmatiere(id);
    setopendeletemodal(true);
  };
  const handleopeneditmodal = (id) => {
    setselectedmatiere(id);
    setopeneditmodal(true);
  };
  const filteredMatiere = useMemo(
    () =>
      ListeMatiere.filter((matiere) => {
        const matchesSearch = `${matiere.name}`
          .toLowerCase()
          .includes(search.toLowerCase()); // t9arinli haseb ili ena amilt alih recherche wili mawjoud fi tableau
        return matchesSearch;
      }),
    [ListeMatiere, search],
  );
  return (
    <div>
      <div className="table-header">
        <h2>
          <BookMarked
            size={24}
            style={{ display: "inline-block", marginRight: "10px" }}
          />{" "}
          Gestion des Matières
        </h2>
        <button className="btn-add" onClick={() => setopenaddmodal(true)}>
          <Plus size={18} /> Ajouter une Matière
        </button>
      </div>

      <section className="courses-panel">
        <div>
          <h3>Vos Matieres</h3>
          <p>{filteredMatiere.length} matieres affiches</p>
        </div>
        <div className="courses-filters">
          <label className="matiere-search-field">
            <Search size={17} aria-hidden="true" />
            <input
              type="search"
              aria-label="Rechercher une matière"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Rechercher une matière..."
            />
          </label>
        </div>
      </section>

      {ListeMatiere.length > 0 ? (
        <div className="table-container">
          <table className="table">
            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filteredMatiere.map((matiere) => (
                <tr key={matiere.id}>
                  <td data-label="Nom">{matiere.name}</td>
                  <td data-label="Description">{matiere.description}</td>
                  <td data-label="Actions">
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
                        onClick={() => handleopeneditmodal(matiere.id)}
                      >
                        <Edit size={16} /> Éditer
                      </button>
                      <button
                        className="btn-table-action btn-table-delete"
                        title="Supprimer"
                        onClick={() => {
                          handleopendeletemodal(matiere.id);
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
        </div>
      ) : (
        <div className="table-empty">
          <div className="table-empty-icon">
            <BookMarked size={48} style={{ color: "#ffb606" }} />
          </div>
          <h3>Aucune matière trouvée</h3>
          <p>Commencez par ajouter une nouvelle matière à votre plateforme</p>
          <button className="btn-add" onClick={() => setopenaddmodal(true)}>
            <Plus size={18} /> Ajouter une Matière
          </button>
        </div>
      )}
      {openaddmodal && (
        <div
          className="modal-overlay"
          onMouseDown={() => setopenaddmodal(false)}
        >
          <div
            className="modal-content"
            role="dialog"
            aria-modal="true"
            aria-labelledby="add-matiere-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-header">
              <div className="modal-title-wrap">
                <div className="modal-icon">
                  <BookMarked size={22} />
                </div>
                <div>
                  <p className="modal-eyebrow">Nouvelle entrée</p>
                  <h2 id="add-matiere-title">Ajouter une matière</h2>
                </div>
              </div>
              <button
                className="modal-close"
                type="button"
                onClick={() => setopenaddmodal(false)}
                aria-label="Fermer"
              >
                <X size={20} />
              </button>
            </div>

            <form
              className="matiere-form"
              onSubmit={(event) => {
                event.preventDefault();
                setopenaddmodal(false);
              }}
            >
              <div className="form-field">
                <label htmlFor="matiere-name">Nom de la matière</label>
                <input
                  id="matiere-name"
                  type="text"
                  name="name"
                  placeholder="Ex. Développement web"
                  required
                  autoFocus
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="matiere-description">Description</label>
                <textarea
                  id="matiere-description"
                  name="description"
                  placeholder="Décrivez le contenu de cette matière..."
                  rows="4"
                  required
                  value={description}
                  onChange={(e) => setdescription(e.target.value)}
                />
              </div>
              <div className="modal-actions">
                <button
                  className="btn-modal-cancel"
                  type="button"
                  onClick={() => setopenaddmodal(false)}
                >
                  Annuler
                </button>
                <button
                  className="btn-modal-submit"
                  type="submit"
                  onClick={handleaddmatiere}
                >
                  <Plus size={18} /> Ajouter la matière
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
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
                  {matiereToDelete ? (
                    <>
                      {" "}
                      la matière <strong>« {matiereToDelete.name} »</strong>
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
                onClick={handledeletematiere}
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
            aria-labelledby="edit-matiere-title"
            onMouseDown={(event) => event.stopPropagation()}
          >
            <div className="modal-header edit-modal-header">
              <div className="modal-title-wrap">
                <div className="modal-icon edit-modal-icon">
                  <Edit size={22} />
                </div>
                <div>
                  <p className="modal-eyebrow">Mise à jour</p>
                  <h2 id="edit-matiere-title">Modifier la matière</h2>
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

            <form className="matiere-form edit-matiere-form">
              <div className="edit-modal-note">
                <Edit size={16} />
                <span>Modifiez les informations de cette matière.</span>
              </div>
              <div className="form-field">
                <label htmlFor="edit-matiere-name">Nom de la matière</label>
                <input
                  id="edit-matiere-name"
                  type="text"
                  defaultValue={selectedmatiere.name}
                  placeholder="Ex. Développement web"
                  value={name}
                  onChange={(e) => setname(e.target.value)}
                />
              </div>
              <div className="form-field">
                <label htmlFor="edit-matiere-description">Description</label>
                <textarea
                  id="edit-matiere-description"
                  defaultValue={selectedmatiere.description}
                  placeholder="Décrivez le contenu de cette matière..."
                  rows="4"
                  value={description}
                  onChange={(e) => setdescription(e.target.value)}
                />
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
                  type="button"
                  onClick={handleeditmatiere}
                >
                  <Edit size={18} /> Enregistrer les modifications
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

export default GestionMatiere;
