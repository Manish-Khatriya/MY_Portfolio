import React from "react";
import styled from "styled-components";
import { FaGithub, FaExternalLinkAlt } from "react-icons/fa";

const Card = styled.article`
  width: 100%;
  height: 100%;
  background-color: ${({ theme }) => theme.card};
  border: 1px solid
    ${({ theme, $featured }) =>
      $featured ? `${theme.primary}55` : theme.card_border};
  border-radius: 18px;
  box-shadow: ${({ theme }) => theme.shadow};
  overflow: hidden;
  display: flex;
  flex-direction: column;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-6px);
    border-color: ${({ theme }) => theme.card_hover_border};
  }
`;

const ImageWrapper = styled.div`
  position: relative;
  width: 100%;
  aspect-ratio: 16 / 9;
  overflow: hidden;
  contain: paint;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 8px;
  background-color: ${({ theme }) =>
    theme.mode === "dark" ? "#0B0F19" : "#E2E8F0"};
  border-bottom: 1px solid ${({ theme }) => theme.card_border};
`;

const BackdropBlur = styled.img`
  position: absolute;
  inset: 0;
  width: 100%;
  height: 100%;
  object-fit: cover;
  filter: blur(18px) brightness(${({ theme }) => (theme.mode === "dark" ? 0.55 : 0.85)});
  transform: scale(1.15);
  pointer-events: none;
`;

const Image = styled.img`
  position: relative;
  z-index: 1;
  max-width: 100%;
  max-height: 100%;
  width: auto;
  height: auto;
  object-fit: contain;
  border-radius: 8px;
  box-shadow: 0 6px 18px rgba(0, 0, 0, 0.22);
  display: block;
  transition: transform 0.35s ease;

  ${Card}:hover & {
    transform: scale(1.03);
  }
`;

const CategoryLabel = styled.span`
  width: fit-content;
  font-family: "JetBrains Mono", monospace;
  font-size: 0.7rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 3px 8px;
  border-radius: 6px;
  color: ${({ $featured, theme }) =>
    $featured ? theme.primaryLight : theme.secondary};
  background: ${({ $featured, theme }) =>
    $featured ? `${theme.primary}1A` : `${theme.secondary}1A`};
`;

const Content = styled.div`
  padding: 16px 18px;
  display: flex;
  flex-direction: column;
  flex: 1;
  gap: 9px;
`;

const HeaderRow = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: flex-start;
  gap: 8px;
`;

const Title = styled.h3`
  font-size: 1.06rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.3;
`;

const DateText = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  color: ${({ theme }) => theme.text_muted};
  white-space: nowrap;
  padding-top: 2px;
`;

const Description = styled.p`
  font-size: 0.86rem;
  line-height: 1.52;
  color: ${({ theme }) => theme.text_secondary};
  display: -webkit-box;
  -webkit-line-clamp: 3;
  -webkit-box-orient: vertical;
  overflow: hidden;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
  margin-top: auto;
  padding-top: 2px;
`;

const Tag = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.71rem;
  font-weight: 500;
  color: ${({ theme }) => theme.primaryLight};
  background-color: ${({ theme }) => `${theme.primary}18`};
  padding: 3px 8px;
  border-radius: 6px;
`;

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  padding-top: 10px;
  margin-top: 2px;
  border-top: 1px solid ${({ theme }) => theme.card_border};
`;

const ActionLink = styled.a`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 6px;
  font-size: 0.82rem;
  font-weight: 600;
  color: ${({ $primary, theme }) =>
    $primary ? "#FFFFFF" : theme.text_primary};
  background: ${({ $primary, theme }) =>
    $primary ? theme.primary : theme.bgLight};
  text-decoration: none;
  padding: 8px 10px;
  border-radius: 9px;
  border: 1px solid
    ${({ $primary, theme }) => ($primary ? theme.primary : theme.card_border)};
  transition: all 0.2s ease;

  &:hover {
    transform: translateY(-1px);
    border-color: ${({ theme }) => theme.primary};
    color: ${({ $primary, theme }) =>
      $primary ? "#FFFFFF" : theme.primaryLight};
    filter: ${({ $primary }) => ($primary ? "brightness(1.08)" : "none")};
  }
`;

const DisabledAction = styled.span`
  flex: 1;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 7px;
  font-size: 0.85rem;
  font-weight: 600;
  color: ${({ theme }) => theme.text_muted};
  background: ${({ theme }) => theme.bgLight};
  padding: 9px 12px;
  border-radius: 10px;
  border: 1px dashed ${({ theme }) => theme.card_border};
  cursor: not-allowed;
  opacity: 0.72;
`;

const ProjectCards = ({ project, featured = false }) => {
  const hasLiveDemo =
    project.webapp && project.webapp !== "#" && project.webapp.trim() !== "";

  return (
    <Card $featured={featured}>
      <ImageWrapper>
        <BackdropBlur
          src={project.image}
          alt=""
          aria-hidden="true"
          loading="lazy"
          decoding="async"
        />
        <Image
          src={project.image}
          alt={project.title}
          loading="lazy"
          decoding="async"
        />
      </ImageWrapper>

      <Content>
        <HeaderRow>
          <CategoryLabel $featured={featured}>
            {featured
              ? "Featured Web App"
              : project.category === "web app"
              ? "Java Web App"
              : "Flutter App"}
          </CategoryLabel>
          <DateText>{project.date}</DateText>
        </HeaderRow>

        <Title>{project.title}</Title>

        <Description>{project.description}</Description>

        <Tags>
          {project.tags?.slice(0, 6).map((tag) => (
            <Tag key={tag}>{tag}</Tag>
          ))}
        </Tags>

        <FooterRow>
          {project.github && (
            <ActionLink
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaGithub size={15} />
              GitHub
            </ActionLink>
          )}
          {hasLiveDemo ? (
            <ActionLink
              $primary
              href={project.webapp}
              target="_blank"
              rel="noopener noreferrer"
            >
              <FaExternalLinkAlt size={12} />
              Live Demo
            </ActionLink>
          ) : (
            <DisabledAction title="Live demo link coming soon">
              <FaExternalLinkAlt size={12} />
              Live Soon
            </DisabledAction>
          )}
        </FooterRow>
      </Content>
    </Card>
  );
};

export default React.memo(ProjectCards);
