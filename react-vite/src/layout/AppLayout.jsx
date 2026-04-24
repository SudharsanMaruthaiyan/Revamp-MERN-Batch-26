import React from "react";
import Navbar from "../components/Navbar";
import { Outlet } from "react-router-dom";
import Footer from "../components/Footer";
import UserStore from "../store/UserStore";

const AppLayout = () => {
  return (
    <UserStore.Provider value={{ Title: "Chennai" }}>
      <Navbar />
      <Outlet />
      <Footer />
    </UserStore.Provider>
  );
};

export default AppLayout;
