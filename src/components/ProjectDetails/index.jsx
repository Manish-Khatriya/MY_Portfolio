import { CloseRounded, GitHub, LinkedIn } from "@mui/icons-material";
import { Modal } from "@mui/material";
import React from "react";
import styled from "styled-components";
import { FaCheckCircle, FaExternalLinkAlt, FaGithub } from "react-icons/fa";

const Backdrop = styled.div`
  width: 100%;
  height: 100%;
  position: fixed;
  inset: 0;
  background-color: rgba(3, 7, 18, 0.72);
  backdrop-filter: blur(5px);
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 20px;
`;

const Dialog = styled.div`
  max-width: 720px;
  width: 100%;
  max-height: 88vh;
  border-radius: 20px;
  background-color: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  color: ${({ theme }) => theme.text_primary};
  display: flex;
  flex-direction: column;
  overflow: hidden;
  box-shadow: 0 24px 60px -12px rgba(0, 0, 0, 0.45);
`;

const ModalHeader = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  padding: 20px 24px 16px;
  border-bottom: 1px solid ${({ theme }) => theme.card_border};
  background: ${({ theme }) => theme.card};
  flex-shrink: 0;
`;

const HeaderLeft = styled.div`
  display: flex;
  flex-direction: column;
  gap: 6px;
`;

const MetaRow = styled.div`
  display: flex;
  align-items: center;
  gap: 10px;
  flex-wrap: wrap;
`;

const CategoryPill = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 10px;
  border-radius: 999px;
  color: ${({ theme }) => theme.secondary};
  background: ${({ theme }) => `${theme.secondary}1C`};
`;

const DateText = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  color: ${({ theme }) => theme.text_muted};
`;

const Title = styled.h3`
  font-size: 1.4rem;
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.25;

  @media (max-width: 600px) {
    font-size: 1.18rem;
  }
`;

const CloseBtn = styled.button`
  width: 36px;
  height: 36px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.card_border};
  background: ${({ theme }) => theme.bgLight};
  color: ${({ theme }) => theme.text_primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  flex-shrink: 0;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primaryLight};
  }
`;

const ModalBody = styled.div`
  padding: 20px 24px;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 18px;

  @media (max-width: 600px) {
    padding: 16px 18px;
  }
`;

const ImageFrame = styled.div`
  width: 100%;
  border-radius: 14px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.card_border};
  background: ${({ theme }) => theme.bgLight};
`;

const Image = styled.img`
  width: 100%;
  max-height: 300px;
  object-fit: cover;
  display: block;
`;

const Tags = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 7px;
`;

const Tag = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.76rem;
  font-weight: 500;
  color: ${({ theme }) => theme.primaryLight};
  padding: 5px 10px;
  border-radius: 8px;
  background-color: ${({ theme }) => `${theme.primary}18`};
  border: 1px solid ${({ theme }) => `${theme.primary}30`};
`;

const Desc = styled.p`
  font-size: 0.96rem;
  line-height: 1.7;
  color: ${({ theme }) => theme.text_secondary};
`;

const SectionBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Label = styled.h4`
  font-size: 0.92rem;
  font-family: "JetBrains Mono", monospace;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const HighlightList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 9px;
`;

const HighlightItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};

  svg {
    color: ${({ theme }) => theme.secondary};
    margin-top: 4px;
    flex-shrink: 0;
  }
`;

const Members = styled.div`
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

const Member = styled.div`
  display: flex;
  align-items: center;
  gap: 12px;
  padding: 8px 12px;
  border-radius: 10px;
  background: ${({ theme }) => theme.bgLight};
  border: 1px solid ${({ theme }) => theme.card_border};
`;

const MemberImage = styled.img`
  width: 38px;
  height: 38px;
  object-fit: cover;
  border-radius: 50%;
  border: 2px solid ${({ theme }) => theme.card_border};
`;

const MemberName = styled.span`
  font-size: 0.92rem;
  font-weight: 600;
  flex: 1;
  color: ${({ theme }) => theme.text_primary};
`;

const ModalFooter = styled.div`
  display: flex;
  gap: 12px;
  padding: 16px 24px;
  border-top: 1px solid ${({ theme }) => theme.card_border};
  background: ${({ theme }) => theme.card};
  flex-shrink: 0;
  flex-wrap: wrap;
`;

const Button = styled.a`
  flex: 1;
  min-width: 160px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  font-size: 0.92rem;
  font-weight: 600;
  padding: 11px 18px;
  border-radius: 11px;
  text-decoration: none;
  cursor: pointer;
  transition: all 0.2s ease;
  color: ${({ $secondary, theme }) =>
    $secondary ? theme.text_primary : "#FFFFFF"};
  background: ${({ $secondary, theme }) =>
    $secondary
      ? theme.bgLight
      : "linear-gradient(135deg, #6366f1 0%, #4f46e5 55%, #06b6d4 100%)"};
  border: 1px solid
    ${({ $secondary, theme }) =>
      $secondary ? theme.card_border : "transparent"};

  &:hover {
    transform: translateY(-1px);
    filter: brightness(1.06);
  }
`;

const ProjectDetails = ({ openModal, setOpenModal }) => {
  const project = openModal?.project;
  if (!project) return null;

  const hasLiveDemo =
    project.webapp && project.webapp !== "#" && project.webapp.trim() !== "";

  const close = () => setOpenModal({ state: false, project: null });

  return (
    <Modal open={true} onClose={close}>
      <Backdrop onClick={close}>
        <Dialog onClick={(e) => e.stopPropagation()}>
          <ModalHeader>
            <HeaderLeft>
              <MetaRow>
                <CategoryPill>
                  {project.category === "web app"
                    ? "Java Full Stack / Web"
                    : "Flutter Mobile App"}
                </CategoryPill>
                <DateText>{project.date}</DateText>
              </MetaRow>
              <Title>{project.title}</Title>
            </HeaderLeft>
            <CloseBtn type="button" onClick={close} aria-label="Close modal">
              <CloseRounded fontSize="small" />
            </CloseBtn>
          </ModalHeader>

          <ModalBody>
            <ImageFrame>
              <Image src={project.image} alt={project.title} />
            </ImageFrame>

            <Tags>
              {project.tags?.map((tag) => (
                <Tag key={tag}>{tag}</Tag>
              ))}
            </Tags>

            <Desc>{project.description}</Desc>

            {project.highlights && project.highlights.length > 0 && (
              <SectionBlock>
                <Label>Key Capabilities</Label>
                <HighlightList>
                  {project.highlights.map((item, idx) => (
                    <HighlightItem key={idx}>
                      <FaCheckCircle size={14} />
                      <span>{item}</span>
                    </HighlightItem>
                  ))}
                </HighlightList>
              </SectionBlock>
            )}

            {project.member && project.member.length > 0 && (
              <SectionBlock>
                <Label>Collaborators</Label>
                <Members>
                  {project.member.map((member) => (
                    <Member key={member.name}>
                      <MemberImage src={member.img} alt={member.name} />
                      <MemberName>{member.name}</MemberName>
                      {member.github && member.github !== "#" && (
                        <a
                          href={member.github}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "inherit" }}
                          aria-label={`${member.name} GitHub`}
                        >
                          <GitHub fontSize="small" />
                        </a>
                      )}
                      {member.linkedin && member.linkedin !== "#" && (
                        <a
                          href={member.linkedin}
                          target="_blank"
                          rel="noopener noreferrer"
                          style={{ color: "inherit" }}
                          aria-label={`${member.name} LinkedIn`}
                        >
                          <LinkedIn fontSize="small" />
                        </a>
                      )}
                    </Member>
                  ))}
                </Members>
              </SectionBlock>
            )}
          </ModalBody>

          <ModalFooter>
            {project.github && (
              <Button
                $secondary={hasLiveDemo}
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaGithub size={15} />
                View Source on GitHub
              </Button>
            )}
            {hasLiveDemo && (
              <Button
                href={project.webapp}
                target="_blank"
                rel="noopener noreferrer"
              >
                <FaExternalLinkAlt size={13} />
                View Live Demo
              </Button>
            )}
          </ModalFooter>
        </Dialog>
      </Backdrop>
    </Modal>
  );
};

export default ProjectDetails;
