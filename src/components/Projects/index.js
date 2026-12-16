import React, { useState } from "react";
import {
  Container,
  Wrapper,
  Eyebrow,
  Title,
  Desc,
  CardContainer,
  ToggleButtonGroup,
  ToggleButton,
} from "./ProjectsStyle";
import ProjectCard from "../Cards/ProjectCards";
import { projects } from "../../data/constants";
import ScrollReveal from "../common/ScrollReveal";

const Projects = () => {
  const [toggle, setToggle] = useState("all");

  const filteredProjects =
    toggle === "all"
      ? projects
      : projects.filter((item) => item.category === toggle);

  return (
    <Container id="projects">
      <Wrapper>
        <Eyebrow>Featured Work</Eyebrow>
        <Title>Projects</Title>
        <Desc>
          Full-stack web applications engineered with Java, Spring Boot, RESTful APIs,
          and MySQL lead my portfolio, complemented by selected Flutter mobile projects.
        </Desc>

        <ToggleButtonGroup role="tablist" aria-label="Filter projects by category">
          <ToggleButton
            type="button"
            $active={toggle === "all"}
            onClick={() => setToggle("all")}
          >
            All Projects
          </ToggleButton>
          <ToggleButton
            type="button"
            $active={toggle === "web app"}
            onClick={() => setToggle("web app")}
          >
            Java / Web
          </ToggleButton>
          <ToggleButton
            type="button"
            $active={toggle === "flutter app"}
            onClick={() => setToggle("flutter app")}
          >
            Flutter
          </ToggleButton>
        </ToggleButtonGroup>

        <CardContainer>
          {filteredProjects.map((project, idx) => (
            <ScrollReveal
              key={project.id}
              delay={(idx % 3) * 100}
              fullHeight
            >
              <ProjectCard
                project={project}
                featured={Boolean(project.featured)}
              />
            </ScrollReveal>
          ))}
        </CardContainer>
      </Wrapper>
    </Container>
  );
};

export default Projects;
