import React from "react";
import cover from "../assets/portfolio-cover.png";
import banner from "../assets/rouded.png";
import { About } from "./About";
import { Link } from "react-router";
<<<<<<< HEAD
import { Skills } from "./Skills";
import { Project } from "./Project";
import { Contact } from "./Contact";
=======
>>>>>>> dfae9058f4f34c319733fc9a4e8a7820f486b558

export const Home = () => {
  return (
    <>
      <div className="containter mx-auto overflow-x-hidden ">
        <div className=" hero bg-transparent min-h-screen">
          <div className="hero-content text-white flex-col lg:flex-row-reverse">
            <div className="md:relative ">
              <img
                src={cover}
                className=" w-[20rem] md:w-[25rem] md:h-fit md:absolute md:bottom-21 md:right-20 bottom-10 right-10 rounded-2xl md:rounded-full max-[1024px]:right-5 max-[1024px]:bottom-6"
              />
              <img
                className="md:w-[35rem] hidden md:block "
                src={banner}
                alt=""
              />
            </div>
            <div>
              <h1 className="text-3xl font-bold">
                Hello <span className="text-orange-400">.</span>
              </h1>
              <h1 className="text-3xl pl-7 my-4 font-bold">
                {" "}
                <span className="text-orange-400">....</span> I'm{" "}
                <span className="italic">Hasibul Hasan</span>
              </h1>
              <h1 className="text-4xl font-bold">Frontend Web Developer</h1>
              <div className="flex items-center justify-center md:justify-start gap-4 mt-4">
                <button className="btn bg-orange-400 text-white border-none shadow-none">
                  Veiw Projects
                </button>
                <button className="btn bg-transparent text-white border-orange-400 border-2 shadow-none">
                  My Resume
                </button>
              </div>

              <ul className="grid grid-cols-3 md:grid-cols-6 items-center justify-center gap-10 mt-4">
                <li>HTML5</li>
                <li>CSS</li>
                <li>Javascript</li>
                <li>React</li>
                <li>Git</li>
                <li>Github</li>
              </ul>
            </div>
          </div>
        </div>
      </div>
      <About />
<<<<<<< HEAD
      <Skills />
      <Project />
      <Contact />
=======
>>>>>>> dfae9058f4f34c319733fc9a4e8a7820f486b558
    </>
  );
};
