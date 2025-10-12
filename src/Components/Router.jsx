import React from "react";
import { Route, Routes } from "react-router";
import { Home } from "./Home";
import { About } from "./About";
import { Project } from "./Project";
<<<<<<< HEAD
import { Contact } from "./Contact";
import { Skills } from "./Skills";
=======
>>>>>>> dfae9058f4f34c319733fc9a4e8a7820f486b558

export const Router = () => {
  return (
    <>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/project" element={<Project />} />
<<<<<<< HEAD
        <Route path="/skill" element={<Skills />} />
        <Route path="/contact" element={<Contact />} />
=======
>>>>>>> dfae9058f4f34c319733fc9a4e8a7820f486b558
      </Routes>
    </>
  );
};
