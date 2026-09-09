import React from 'react'
import { Outlet } from 'react-router-dom'
import SideBarEnseignant from '../../components/SideBarEnseignant'

const LayoutEnseignant = () => {
  return (
    <div className="layout">
        <SideBarEnseignant/>
      <div className="content">
        <h1> Enseignant </h1>
        <div className="dashboard-content">
                    <Outlet/>
     </div>
     </div>
     </div>
  )
}

export default LayoutEnseignant