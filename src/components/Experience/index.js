import React from "react";
import styled from "styled-components";
import ExperienceCard from "../Cards/ExperienceCard";
import { experiences } from "../../data/constants";
import ScrollReveal from "../common/ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 60px 24px 44px;

  @media (max-width: 768px) {
    padding: 56px 20px 36px;
  }
`;

const Wrapper = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  width: 100%;
  max-width: 1180px;
  gap: 12px;
`;

const Eyebrow = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.primaryLight};
`;

const Title = styled.h2`
  font-size: clamp(1.9rem, 3.5vw, 2.6rem);
  text-align: center;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
`;

const Desc = styled.p`
  font-size: 1.02rem;
  text-align: center;
  max-width: 650px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 24px;
`;

const TimelineTrack = styled.div`
  position: relative;
  width: 100%;
  max-width: 760px;
  margin: 0 auto;
  display: flex;
  flex-direction: column;
  gap: 22px;
  padding-left: 32px;

  &::before {
    content: "";
    position: absolute;
    left: 9px;
    top: 8px;
    bottom: 8px;
    width: 2px;
    background: linear-gradient(
      180deg,
      ${({ theme }) => theme.primary} 0%,
      ${({ theme }) => theme.secondary} 100%
    );
    border-radius: 2px;
  }

  @media (max-width: 640px) {
    padding-left: 24px;
  }
`;

const TimelineItem = styled.div`
  position: relative;
  width: 100%;

  &::before {
    content: "";
    position: absolute;
    left: -30px;
    top: 26px;
    width: 14px;
    height: 14px;
    border-radius: 50%;
    background: ${({ theme }) => theme.primary};
    border: 3px solid ${({ theme }) => theme.bg};
    box-shadow: 0 0 0 2px ${({ theme }) => theme.primary};

    @media (max-width: 640px) {
      left: -22px;
    }
  }
`;

const Experience = () => {
  return (
    <Container id="experience">
      <Wrapper>
        <Eyebrow>Career Journey</Eyebrow>
        <Title>Experience</Title>
        <Desc>
          Hands-on internship experience across Java backend engineering, responsive
          web development, and cross-platform mobile applications.
        </Desc>

        <TimelineTrack>
          {experiences.map((experience, idx) => (
            <TimelineItem key={experience.id}>
              <ScrollReveal delay={idx * 90}>
                <ExperienceCard experience={experience} />
              </ScrollReveal>
            </TimelineItem>
          ))}
        </TimelineTrack>
      </Wrapper>
    </Container>
  );
};

export default Experience;
