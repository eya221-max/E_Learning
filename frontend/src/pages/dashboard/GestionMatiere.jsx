import React, { useEffect, useState } from 'react'
import { Plus, Eye, Edit, Trash2, BookMarked } from 'lucide-react'
import '../../components/table.css'
import axios from 'axios'

const GestionMatiere = () => {
 
  const [ListeMatiere,SetListeMatiere]=useState([])
   const GetAllMatiere = async()=>{
    try {
       const reponse = await axios.get("http://localhost:3001/matiere")
       SetListeMatiere(reponse.data)
       console.log("liste des matieres",reponse.data)
    } catch (error) {
      console.error("matiere not found")
    }
   }
   useEffect(()=>{
     GetAllMatiere()
   }
   )
  return (
    <div>
      <div className='table-header'>
        <h2><BookMarked size={24} style={{display: 'inline-block', marginRight: '10px'}} /> Gestion des Matières</h2>
        <button className='btn-add'>
          <Plus size={18} /> Ajouter une Matière
        </button>
      </div>

      {ListeMatiere.length > 0 ? (
        <div className='table-container'>
          <table className='table'>
            <thead>
              <tr>
                <th>Nom</th>
                <th>Description</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {ListeMatiere.map((matiere) => (
                <tr key={matiere.id}>
                  <td>{matiere.name}</td>
                  <td>{matiere.description}</td>
                  <td>
                    <div className='table-actions'>
                      <button
                        className='btn-table-action btn-table-view'
                        title='Voir'
                      >
                        <Eye size={16} /> Voir
                      </button>
                      <button
                        className='btn-table-action btn-table-edit'
                        title='Éditer'
                      >
                        <Edit size={16} /> Éditer
                      </button>
                      <button
                        className='btn-table-action btn-table-delete'
                        title='Supprimer'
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
        <div className='table-empty'>
          <div className='table-empty-icon'><BookMarked size={48} style={{color: '#ffb606'}} /></div>
          <h3>Aucune matière trouvée</h3>
          <p>Commencez par ajouter une nouvelle matière à votre plateforme</p>
          <button className='btn-add'>
            <Plus size={18} /> Ajouter une Matière
          </button>
        </div>
      )}
    </div>
  )
}

export default GestionMatiere