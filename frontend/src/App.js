import logo from './logo.svg';
import './App.css';
import Home from './pages/Home';
import Courses from './pages/Courses';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from './pages/Login';
import Registre from './pages/Registre';
import { ToastContainer } from 'react-toastify';
import Layout from './pages/dashboard/Layout';
import GestionUtilisateurs from './pages/dashboard/GestionUtilisateurs';
import GestionMatiere from './pages/dashboard/GestionMatiere';
import LayoutEnseignant from './pages/Enseignant/LayoutEnseignant';
import GestionCours from './pages/Enseignant/GestionCours';
import GestionListeEtudiants from './pages/Enseignant/GestionListeEtudiants';
import Resetpassword from './pages/Resetpassword';

function App() {
  return (
    <div className="App">
      <ToastContainer position='top-right' autoClose={3000}/>
      <BrowserRouter>
      <Routes>   
        <Route path='/' element={<Home/>}/>
        <Route path='/courses' element={<Courses/>}/>
        <Route path='/login' element={<Login/>} />
        <Route path='/registre' element={<Registre/>} />
        <Route path='/dashboard' element={<Layout/>} > {/* des routes enfants pour les pages du dashboard (GestionUtilisateurs et GestionMatiere ) */}  
          <Route path='utilisateurs' element={<GestionUtilisateurs/>} />
          <Route path='matieres' element={<GestionMatiere/>} />
        </Route> 
        <Route path='/enseignant' element={<LayoutEnseignant/>}>
          <Route path='courses' element={<GestionCours/>} />
          <Route path='etudiants' element={<GestionListeEtudiants/>} />
        </Route>
        <Route path='/resetpassword' element={< Resetpassword/>}/>
      </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App;
