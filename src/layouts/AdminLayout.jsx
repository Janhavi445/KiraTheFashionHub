import React from "react";
import { Outlet } from "react-router-dom";
import SideBar from "../components/SideBar";

function AdminLayout() {

  
  return (
    <>
     

      {/* Sidebar + Navbar */}
      <SideBar />

      {/* Page Content */}
      <main>
        <div className="container-fluid mt-5">
          <Outlet />
        </div>
      </main>
    </>
  );
}

export default AdminLayout;