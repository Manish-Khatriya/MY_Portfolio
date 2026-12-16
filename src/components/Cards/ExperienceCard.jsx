import React from "react";
import styled from "styled-components";
import { FaExternalLinkAlt } from "react-icons/fa";

const Card = styled.article`
  width: 100%;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 16px;
  padding: 20px 22px;
  display: flex;
  flex-direction: column;
  gap: 12px;
  box-shadow: ${({ theme }) => theme.shadow};
  transition: transform 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.card_hover_border};
  }

  @media (max-width: 640px) {
    padding: 16px;
  }
`;

const Top = styled.div`
  display: flex;
  align-items: flex-start;
  justify-content: space-between;
  gap: 16px;
  flex-wrap: wrap;
`;

const BrandGroup = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
`;

const LogoBox = styled.div`
  width: 54px;
  height: 54px;
  border-radius: 12px;
  background: #ffffff;
  border: 1px solid ${({ theme }) => theme.card_border};
  display: flex;
  align-items: center;
  justify-content: center;
  overflow: hidden;
  flex-shrink: 0;
  padding: 4px;
`;

const Image = styled.img`
  width: 100%;
  height: 100%;
  object-fit: contain;
`;

const HeaderText = styled.div`
  display: flex;
  flex-direction: column;
  gap: 3px;
`;

const Role = styled.h3`
  font-size: 1.18rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

const CompanyLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 6px;
  font-size: 0.94rem;
  font-weight: 600;
  color: ${({ theme }) => theme.primaryLight};
  text-decoration: none;
  width: fit-content;
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.secondary};
    text-decoration: underline;
  }

  svg {
    font-size: 0.72rem;
    opacity: 0.8;
  }
`;

const MetaRight = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 6px;

  @media (max-width: 640px) {
    align-items: flex-start;
  }
`;

const DateBadge = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.74rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text_secondary};
  background: ${({ theme }) => theme.bgLight};
  border: 1px solid ${({ theme }) => theme.card_border};
  padding: 4px 10px;
  border-radius: 8px;

  strong {
    color: ${({ theme }) => theme.text_primary};
    font-weight: 700;
  }
`;

const TrackBadge = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.74rem;
  font-weight: 600;
  color: ${({ theme }) => theme.secondary};
  background: ${({ theme }) => `${theme.secondary}16`};
  border: 1px solid ${({ theme }) => `${theme.secondary}35`};
  padding: 4px 10px;
  border-radius: 8px;

  strong {
    color: ${({ theme }) => theme.text_primary};
    font-weight: 700;
  }
`;

const PointsList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 7px;
  margin: 2px 0;
`;

const PointItem = styled.li`
  position: relative;
  padding-left: 16px;
  font-size: 0.92rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};

  &::before {
    content: "";
    position: absolute;
    left: 0;
    top: 9px;
    width: 6px;
    height: 6px;
    border-radius: 50%;
    background: ${({ theme }) => theme.secondary};
  }
`;

const SkillsWrap = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
`;

const SkillChip = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.76rem;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => `${theme.primary}16`};
  border: 1px solid ${({ theme }) => `${theme.primary}30`};
  padding: 4px 10px;
  border-radius: 7px;
`;

const CertificateRow = styled.div`
  display: flex;
  align-items: center;
  gap: 14px;
  padding-top: 10px;
  border-top: 1px solid ${({ theme }) => theme.card_border};
  flex-wrap: wrap;
`;

const CertThumb = styled.img`
  height: 54px;
  width: auto;
  max-width: 96px;
  object-fit: contain;
  border-radius: 8px;
  border: 1px solid ${({ theme }) => theme.card_border};
  background: #ffffff;
`;

const CertLink = styled.a`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  font-size: 0.86rem;
  font-weight: 600;
  color: ${({ theme }) => theme.primaryLight};
  text-decoration: none;

  &:hover {
    text-decoration: underline;
  }
`;

const ExperienceCard = ({ experience }) => {
  return (
    <Card>
      <Top>
        <BrandGroup>
          <LogoBox>
            <Image
              src={experience.img}
              alt={`${experience.company} logo`}
              loading="lazy"
            />
          </LogoBox>
          <HeaderText>
            <Role>{experience.role}</Role>
            {experience.companyUrl ? (
              <CompanyLink
                href={experience.companyUrl}
                target="_blank"
                rel="noopener noreferrer"
                title={`Visit ${experience.company} website`}
              >
                <span>{experience.company}</span>
                <FaExternalLinkAlt />
              </CompanyLink>
            ) : (
              <CompanyLink as="div">{experience.company}</CompanyLink>
            )}
          </HeaderText>
        </BrandGroup>
        <MetaRight>
          <DateBadge>
            <strong>Duration:</strong> {experience.date}
          </DateBadge>
          {experience.track && (
            <TrackBadge>
              <strong>Role:</strong> {experience.track}
            </TrackBadge>
          )}
        </MetaRight>
      </Top>

      {experience.points && experience.points.length > 0 && (
        <PointsList>
          {experience.points.map((point, idx) => (
            <PointItem key={idx}>{point}</PointItem>
          ))}
        </PointsList>
      )}

      {experience.skills && (
        <SkillsWrap>
          {experience.skills.map((skill) => (
            <SkillChip key={skill}>{skill}</SkillChip>
          ))}
        </SkillsWrap>
      )}

      {experience.doc && (
        <CertificateRow>
          <a
            href={experience.doc}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`View ${experience.company} internship certificate`}
          >
            <CertThumb
              src={experience.doc}
              alt={`${experience.company} certificate`}
              loading="lazy"
            />
          </a>
          <CertLink
            href={experience.doc}
            target="_blank"
            rel="noopener noreferrer"
          >
            View Original Certificate <FaExternalLinkAlt size={11} />
          </CertLink>
        </CertificateRow>
      )}
    </Card>
  );
};

export default React.memo(ExperienceCard);
