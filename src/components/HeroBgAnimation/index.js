import React from "react";
import styled, { keyframes } from "styled-components";
import { Div } from "./HeroBgAnimationStyle";

const spinCCW = keyframes`
  from {
    transform: rotate(360deg);
  }
  to {
    transform: rotate(0deg);
  }
`;

const counterSpinCW = keyframes`
  from {
    transform: rotate(0deg);
  }
  to {
    transform: rotate(360deg);
  }
`;

const TrackOuter = styled.div`
  position: absolute;
  width: 472px;
  height: 472px;
  border-radius: 50%;
  border: 1px solid
    ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(99, 102, 241, 0.24)"
      : "rgba(79, 70, 229, 0.16)"};
  animation: ${spinCCW} 22s linear infinite;
  will-change: transform;

  @media (max-width: 640px) {
    width: 316px;
    height: 316px;
  }
`;

const TrackInner = styled.div`
  position: absolute;
  width: 416px;
  height: 416px;
  border-radius: 50%;
  background: conic-gradient(
    from 0deg,
    transparent 0deg,
    transparent 230deg,
    rgba(6, 182, 212, 0.55) 310deg,
    rgba(99, 102, 241, 0.85) 360deg
  );
  -webkit-mask: radial-gradient(
    farthest-side,
    transparent calc(100% - 2px),
    #000 calc(100% - 1px)
  );
  mask: radial-gradient(
    farthest-side,
    transparent calc(100% - 2px),
    #000 calc(100% - 1px)
  );
  animation: ${spinCCW} 7s linear infinite;
  will-change: transform;

  @media (max-width: 640px) {
    width: 282px;
    height: 282px;
  }
`;

const NodeSlot = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 44px;
  height: 44px;
  margin-top: -22px;
  margin-left: -22px;
  transform: rotate(${({ $angle }) => $angle}deg) translate(236px)
    rotate(-${({ $angle }) => $angle}deg);

  @media (max-width: 640px) {
    width: 34px;
    height: 34px;
    margin-top: -17px;
    margin-left: -17px;
    transform: rotate(${({ $angle }) => $angle}deg) translate(158px)
      rotate(-${({ $angle }) => $angle}deg);
  }
`;

const TechBadge = styled.div`
  width: 100%;
  height: 100%;
  border-radius: 50%;
  background: ${({ theme }) => theme.card};
  border: 1.5px solid
    ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(129, 140, 248, 0.38)"
      : "rgba(79, 70, 229, 0.22)"};
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 6px 18px rgba(0, 0, 0, 0.45)"
      : "0 6px 18px rgba(15, 23, 42, 0.1)"};
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 9px;
  animation: ${counterSpinCW} 22s linear infinite;
  will-change: transform;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
    display: block;
  }

  @media (max-width: 640px) {
    padding: 7px;
  }
`;

const DotNode = styled.span`
  position: absolute;
  top: 50%;
  left: 50%;
  width: 8px;
  height: 8px;
  margin-top: -4px;
  margin-left: -4px;
  border-radius: 50%;
  background: ${({ $color }) => $color};
  transform: rotate(${({ $angle }) => $angle}deg) translate(236px);

  @media (max-width: 640px) {
    width: 6px;
    height: 6px;
    margin-top: -3px;
    margin-left: -3px;
    transform: rotate(${({ $angle }) => $angle}deg) translate(158px);
  }
`;

const orbitTech = [
  {
    name: "Java",
    angle: 0,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg",
  },
  {
    name: "Spring Boot",
    angle: 90,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/spring/spring-original.svg",
  },
  {
    name: "MySQL",
    angle: 180,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg",
  },
  {
    name: "JavaScript",
    angle: 270,
    icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg",
  },
];

const HeroBgAnimation = () => (
  <Div aria-hidden="true">
    <TrackInner />
    <TrackOuter>
      {orbitTech.map((tech) => (
        <NodeSlot key={tech.name} $angle={tech.angle}>
          <TechBadge title={tech.name}>
            <img src={tech.icon} alt={tech.name} />
          </TechBadge>
        </NodeSlot>
      ))}
      <DotNode $angle={45} $color="#6366F1" />
      <DotNode $angle={135} $color="#06B6D4" />
      <DotNode $angle={225} $color="#6366F1" />
      <DotNode $angle={315} $color="#06B6D4" />
    </TrackOuter>
  </Div>
);

export default HeroBgAnimation;
