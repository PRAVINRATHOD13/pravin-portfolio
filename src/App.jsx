
import React from "react";

import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Skills from "./components/Skills";
import Projects from "./components/Projects";
import Contact from "./components/Contact";
import Thunder from "./components/Thunder";
import FireCursor from "./components/FireCursor";

function App() {
  return (
    <>
      {/* Custom Effects */}
      <FireCursor />
      <Thunder />

      {/* Navigation */}
      <Navbar />

      {/* Main Sections */}
      <main>
        <Hero />
        <About />
        <Skills />
        <Projects />
        <Contact />
      </main>

      {/* Footer */}
      <footer className="text-center py-4 bg-dark text-white">
        <p className="mb-0">
          © 2026 Pravin Rathod. All Rights Reserved.
        </p>
      </footer>
    </>
  );
}

export default App;
