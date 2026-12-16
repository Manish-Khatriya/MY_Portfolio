import React from "react";
import styled from "styled-components";
import { education } from "../../data/constants";
import EducationCard from "../Cards/EducationCard";
import ScrollReveal from "../common/ScrollReveal";
import { FaChevronRight } from "react-icons/fa";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 56px 24px 72px;

  @media (max-width: 768px) {
    padding: 40px 20px 56px;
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
  margin-bottom: 28px;
`;

const RoadmapWrap = styled.div`
  position: relative;
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  align-items: stretch;

  @media (max-width: 960px) {
    grid-template-columns: 1fr;
    gap: 20px;
  }
`;

const StepColumn = styled.div`
  position: relative;
  display: flex;
  flex-direction: column;
  align-items: center;
  height: 100%;
`;

const ConnectorBar = styled.div`
  position: relative;
  width: 100%;
  display: flex;
  align-items: center;
  justify-content: center;
  margin-bottom: 18px;

  /* Left half line */
  &::before {
    content: "";
    position: absolute;
    left: -12px;
    right: 50%;
    top: 50%;
    height: 2px;
    background: ${({ $isFirst, theme }) =>
      $isFirst
        ? "transparent"
        : `linear-gradient(90deg, ${theme.secondary}, ${theme.primary})`};
    z-index: 0;
  }

  /* Right half line */
  &::after {
    content: "";
    position: absolute;
    left: 50%;
    right: -12px;
    top: 50%;
    height: 2px;
    background: ${({ $isLast, theme }) =>
      $isLast
        ? "transparent"
        : `linear-gradient(90deg, ${theme.secondary}, ${theme.primary})`};
    z-index: 0;
  }

  @media (max-width: 960px) {
    display: none;
  }
`;

const StepNode = styled.div`
  position: relative;
  z-index: 2;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 6px 14px;
  border-radius: 999px;
  background: ${({ $featured, theme }) =>
    $featured
      ? "linear-gradient(135deg, #6366f1 0%, #06b6d4 100%)"
      : theme.card};
  color: ${({ $featured, theme }) =>
    $featured ? "#FFFFFF" : theme.text_primary};
  border: 1.5px solid
    ${({ $featured, theme }) => ($featured ? "transparent" : theme.secondary)};
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
  font-weight: 700;
  box-shadow: ${({ theme }) => theme.shadow};
`;

const ArrowBadge = styled.div`
  position: absolute;
  right: -18px;
  top: 50%;
  transform: translateY(-50%);
  z-index: 3;
  width: 22px;
  height: 22px;
  border-radius: 50%;
  background: ${({ theme }) => theme.card};
  border: 1.5px solid ${({ theme }) => theme.primary};
  color: ${({ theme }) => theme.primaryLight};
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.62rem;
`;

const Education = () => {
  // Chronological Left -> Right progression: Secondary (X) -> Higher Secondary (XII) -> B.Tech (Graduated)
  const roadmap = [...education].reverse();

  return (
    <Container id="education">
      <Wrapper>
        <Eyebrow>Academic Journey</Eyebrow>
        <Title>Education &amp; Qualifications</Title>
        <Desc>
          My academic progression from Secondary School to graduating with a
          Bachelor of Technology (B.Tech) in Computer Science &amp; IT.
        </Desc>

        <RoadmapWrap>
          {roadmap.map((edu, idx) => {
            const isFirst = idx === 0;
            const isLast = idx === roadmap.length - 1;
            const isDegree = edu.id === 0;

            return (
              <StepColumn key={edu.id}>
                <ConnectorBar $isFirst={isFirst} $isLast={isLast}>
                  <StepNode $featured={isDegree}>
                    <span>0{idx + 1}</span>
                    <span>&bull;</span>
                    <span>{edu.date}</span>
                  </StepNode>
                  {!isLast && (
                    <ArrowBadge aria-hidden="true">
                      <FaChevronRight />
                    </ArrowBadge>
                  )}
                </ConnectorBar>

                <ScrollReveal delay={idx * 120} fullHeight>
                  <EducationCard education={edu} stepNumber={`0${idx + 1}`} />
                </ScrollReveal>
              </StepColumn>
            );
          })}
        </RoadmapWrap>
      </Wrapper>
    </Container>
  );
};

export default Education;
