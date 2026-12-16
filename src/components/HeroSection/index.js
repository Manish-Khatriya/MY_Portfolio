import React from "react";
import {
  HeroContainer,
  HeroLeftContainer,
  StatusBadge,
  ImageFrame,
  Img,
  HeroRightContainer,
  HeroInnerContainer,
  TextLoop,
  Title,
  NameAccent,
  Span,
  SubTitle,
  TechPillRow,
  TechPill,
  CTAGroup,
  PrimaryCTA,
  SecondaryCTA,
} from "./HeroStyle";
import HeroImg from "../../images/imp image .jpeg";
import Typewriter from "typewriter-effect";
import { Bio } from "../../data/constants";
import { FaArrowRight, FaDownload, FaEnvelope } from "react-icons/fa";

const coreStack = [
  "Java",
  "Spring Boot",
  "RESTful APIs",
  "Hibernate / JPA",
  "MySQL",
  "HTML / CSS / JS",
];

const HeroSection = () => {
  return (
    <HeroContainer id="home">
      <HeroInnerContainer>
        <HeroLeftContainer>
          <StatusBadge>Open to Java Full Stack Opportunities</StatusBadge>
          <Title>
            Hi, I&apos;m <NameAccent>{Bio.name}</NameAccent>
          </Title>
          <TextLoop>
            <span>I&apos;m a</span>
            <Span>
              <Typewriter
                options={{
                  strings: Bio.roles,
                  autoStart: true,
                  loop: true,
                  delay: 55,
                  deleteSpeed: 35,
                }}
              />
            </Span>
          </TextLoop>
          <SubTitle>{Bio.description}</SubTitle>

          <TechPillRow aria-label="Core Technologies">
            {coreStack.map((tech) => (
              <TechPill key={tech}>{tech}</TechPill>
            ))}
          </TechPillRow>

          <CTAGroup>
            <PrimaryCTA href="#projects">
              View Projects
              <FaArrowRight size={13} />
            </PrimaryCTA>
            <SecondaryCTA
              href={Bio.resume}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaDownload size={13} />
              Download Resume
            </SecondaryCTA>
            <SecondaryCTA href="#contact">
              <FaEnvelope size={13} />
              Contact Me
            </SecondaryCTA>
          </CTAGroup>
        </HeroLeftContainer>

        <HeroRightContainer>
          <ImageFrame>
            <Img
              src={HeroImg}
              alt="Manish Khatriya — Java Full Stack Developer"
              decoding="async"
              fetchPriority="high"
            />
          </ImageFrame>
        </HeroRightContainer>
      </HeroInnerContainer>
    </HeroContainer>
  );
};

export default HeroSection;
