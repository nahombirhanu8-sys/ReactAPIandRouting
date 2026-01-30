import React from "react";
import Header from "../header/Header";
import Footer from "../footer/footer";
import { Outlet } from "react-router";

const SharedLayout = () => {
  return (
    <>
      <Header />
      <Outlet />
      <Footer />
    </>
  );
};

export default SharedLayout;
