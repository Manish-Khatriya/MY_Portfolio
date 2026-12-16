import React, { useState } from "react";
import {
  Nav,
  NavLink,
  NavbarContainer,
  NavLogo,
  BrandText,
  NavItems,
  GitHubButton,
  ButtonContainer,
  ThemeToggleButton,
  MobileControls,
  MobileIcon,
  MobileMenu,
  MobileLink,
} from "./NavbarStyledComponent";
import { FaBars, FaTimes, FaGithub, FaMoon, FaSun } from "react-icons/fa";
import { Bio } from "../../data/constants";
import Gif from "../../images/output-onlinegiftools (2).gif";

const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Experience", href: "#experience" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const Navbar = ({ darkMode, toggleTheme }) => {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <Nav>
      <NavbarContainer>
        <NavLogo href="#home" aria-label="Back to top">
          <img
            src={Gif}
            alt="Manish Khatriya Logo"
            style={{ width: "2.6rem", height: "2.6rem", objectFit: "contain", display: "block" }}
          />
          <BrandText>
            Manish<span>.dev</span>
          </BrandText>
        </NavLogo>

        <NavItems aria-label="Primary Navigation">
          {navLinks.map((item) => (
            <NavLink key={item.href} href={item.href}>
              {item.label}
            </NavLink>
          ))}
        </NavItems>

        <ButtonContainer>
          <ThemeToggleButton
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
            title={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </ThemeToggleButton>
          <GitHubButton
            href={Bio.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaGithub />
            GitHub
          </GitHubButton>
        </ButtonContainer>

        <MobileControls>
          <ThemeToggleButton
            type="button"
            onClick={toggleTheme}
            aria-label={darkMode ? "Switch to light mode" : "Switch to dark mode"}
          >
            {darkMode ? <FaSun /> : <FaMoon />}
          </ThemeToggleButton>
          <MobileIcon
            type="button"
            aria-label={isOpen ? "Close menu" : "Open menu"}
            onClick={() => setIsOpen((prev) => !prev)}
          >
            {isOpen ? <FaTimes /> : <FaBars />}
          </MobileIcon>
        </MobileControls>
      </NavbarContainer>

      {isOpen && (
        <MobileMenu>
          {navLinks.map((item) => (
            <MobileLink
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </MobileLink>
          ))}
          <GitHubButton
            style={{ width: "100%", marginTop: "6px" }}
            href={Bio.github}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
          >
            <FaGithub />
            GitHub Profile
          </GitHubButton>
        </MobileMenu>
      )}
    </Nav>
  );
};

export default Navbar;
