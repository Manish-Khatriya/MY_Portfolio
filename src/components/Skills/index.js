import React from "react";
import styled from "styled-components";
import { skills } from "../../data/constants";
import ScrollReveal from "../common/ScrollReveal";

const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 52px 24px 68px;

  @media (max-width: 768px) {
    padding: 48px 20px 64px;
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
  max-width: 680px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
  margin-bottom: 18px;
`;

const PrimaryGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 24px;
  margin-top: 12px;

  @media (max-width: 860px) {
    grid-template-columns: 1fr;
  }
`;

const SecondaryGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;
  margin-top: 24px;

  @media (max-width: 980px) {
    grid-template-columns: 1fr;
  }
`;

const SkillCard = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.card};
  border: 1px solid
    ${({ theme, $priority }) =>
      $priority === "primary" ? `${theme.primary}50` : theme.card_border};
  border-top: 3px solid ${({ theme }) => theme.secondary};
  box-shadow: ${({ theme }) => theme.shadow};
  border-radius: 18px;
  padding: 28px;
  display: flex;
  flex-direction: column;
  gap: 18px;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.card_hover_border};
  }

  @media (max-width: 640px) {
    padding: 22px 18px;
  }
`;

const CardHeader = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const TierBadge = styled.span`
  width: fit-content;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  padding: 4px 10px;
  border-radius: 999px;
  color: ${({ theme }) => theme.secondary};
  background: ${({ theme }) => `${theme.secondary}1C`};
`;

const SkillTitle = styled.h3`
  font-size: 1.32rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const SkillSubtitle = styled.p`
  font-size: 0.9rem;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.5;
`;

const SkillList = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
`;

const SkillItem = styled.div`
  font-size: ${({ $priority }) => ($priority === "primary" ? "0.94rem" : "0.88rem")};
  font-weight: 500;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.bgLight};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 11px;
  padding: ${({ $priority }) => ($priority === "primary" ? "10px 14px" : "8px 12px")};
  display: inline-flex;
  align-items: center;
  gap: 9px;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    background: ${({ theme }) => `${theme.primary}1A`};
    transform: translateY(-2px);
  }
`;

const SkillImage = styled.img`
  width: 22px;
  height: 22px;
  object-fit: contain;
  flex-shrink: 0;
`;

const Skills = () => {
  const primaryGroups = skills.filter((group) => group.priority === "primary");
  const otherGroups = skills.filter((group) => group.priority !== "primary");

  return (
    <Container id="skills">
      <Wrapper>
        <Eyebrow>Technical Expertise</Eyebrow>
        <Title>Skills &amp; Tech Stack</Title>
        <Desc>
          Focused on Java Full Stack engineering—from Spring Boot microservices and
          relational databases to responsive web interfaces—with Flutter retained as
          a secondary cross-platform skill.
        </Desc>

        <PrimaryGrid>
          {primaryGroups.map((group, idx) => (
            <ScrollReveal key={group.title} delay={idx * 110} fullHeight>
              <SkillCard $priority={group.priority}>
                <CardHeader>
                  <TierBadge $priority={group.priority}>{group.tier}</TierBadge>
                  <SkillTitle>{group.title}</SkillTitle>
                  <SkillSubtitle>{group.subtitle}</SkillSubtitle>
                </CardHeader>
                <SkillList>
                  {group.skills.map((item) => (
                    <SkillItem key={item.name} $priority={group.priority}>
                      <SkillImage
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                      />
                      {item.name}
                    </SkillItem>
                  ))}
                </SkillList>
              </SkillCard>
            </ScrollReveal>
          ))}
        </PrimaryGrid>

        <SecondaryGrid>
          {otherGroups.map((group, idx) => (
            <ScrollReveal key={group.title} delay={idx * 100} fullHeight>
              <SkillCard $priority={group.priority}>
                <CardHeader>
                  <TierBadge $priority={group.priority}>{group.tier}</TierBadge>
                  <SkillTitle>{group.title}</SkillTitle>
                  <SkillSubtitle>{group.subtitle}</SkillSubtitle>
                </CardHeader>
                <SkillList>
                  {group.skills.map((item) => (
                    <SkillItem key={item.name} $priority={group.priority}>
                      <SkillImage
                        src={item.image}
                        alt={item.name}
                        loading="lazy"
                      />
                      {item.name}
                    </SkillItem>
                  ))}
                </SkillList>
              </SkillCard>
            </ScrollReveal>
          ))}
        </SecondaryGrid>
      </Wrapper>
    </Container>
  );
};

export default React.memo(Skills);
