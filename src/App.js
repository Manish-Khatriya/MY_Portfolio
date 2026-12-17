import { ThemeProvider } from "styled-components";
import { useState, useEffect, useCallback, lazy, Suspense } from "react";
import { darkTheme, lightTheme } from "./utils/Themes.js";
import Navbar from "./components/Navbar";
import "./App.css";
import { BrowserRouter as Router } from "react-router-dom";
import HeroSection from "./components/HeroSection";
import About from "./components/About";
import Skills from "./components/Skills";
import ScrollProgress from "./components/common/ScrollProgress";
import styled from "styled-components";

const Projects = lazy(() => import("./components/Projects"));
const Experience = lazy(() => import("./components/Experience"));
const Education = lazy(() => import("./components/Education"));
const Contact = lazy(() => import("./components/Contact"));
const Footer = lazy(() => import("./components/Footer"));

const Body = styled.main`
  background-color: ${({ theme }) => theme.bg};
  color: ${({ theme }) => theme.text_primary};
  width: 100%;
  overflow-x: clip;
  transition: background-color 0.3s ease, color 0.3s ease;
`;

const SectionSurface = styled.div`
  position: relative;
  width: 100%;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "radial-gradient(circle at 15% 15%, rgba(99, 102, 241, 0.08) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(6, 182, 212, 0.07) 0%, transparent 45%)"
      : "radial-gradient(circle at 15% 15%, rgba(79, 70, 229, 0.05) 0%, transparent 45%), radial-gradient(circle at 85% 85%, rgba(8, 145, 178, 0.05) 0%, transparent 45%)"};
`;

function App() {
  const [darkMode, setDarkMode] = useState(() => {
    try {
      const saved = localStorage.getItem("portfolio-theme");
      return saved ? saved === "dark" : false;
    } catch {
      return false;
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem("portfolio-theme", darkMode ? "dark" : "light");
    } catch {
      // ignore storage errors
    }
  }, [darkMode]);

  const toggleTheme = useCallback(() => setDarkMode((prev) => !prev), []);

  return (
    <ThemeProvider theme={darkMode ? darkTheme : lightTheme}>
      <Router>
        <ScrollProgress />
        <Navbar darkMode={darkMode} toggleTheme={toggleTheme} />
        <Body>
          <HeroSection />
          <SectionSurface>
            <About />
            <Skills />
          </SectionSurface>
          <Suspense fallback={null}>
            <Projects />
            <SectionSurface>
              <Experience />
              <Education />
            </SectionSurface>
            <Contact />
            <Footer />
          </Suspense>
        </Body>
      </Router>
    </ThemeProvider>
  );
}

export default App;
