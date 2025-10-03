import React from "react";
import { Route, Routes } from "react-router";
import { Home } from "./Home";
import { About } from "./About";
import { Project } from "./Project";

export const Router = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
      </Routes>
    </>
  );
};
