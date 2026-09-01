import React from "react";
import SidBar from "../../components/SidBar";
import "../../components/dashboard.css";
import { Outlet } from "react-router-dom";

const Layout = () => {
  return (
    <div className="layout">
      <SidBar />
      <div className="content">
        <h1>Tableau de Bord</h1>
        <div className="dashboard-content">
          <Outlet/>
        </div>
      </div>
    </div>
  );
};

export default Layout;
