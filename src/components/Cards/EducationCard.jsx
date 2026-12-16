import React from "react";
import styled from "styled-components";

const Card = styled.article`
  width: 100%;
  height: 100%;
  min-height: 330px;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-top: 3px solid ${({ theme }) => theme.secondary};
  border-radius: 16px;
  padding: 26px 24px;
  display: flex;
  flex-direction: column;
  gap: 14px;
  box-shadow: ${({ theme }) => theme.shadow};
  transition: transform 0.25s ease, border-color 0.25s ease;

  &:hover {
    transform: translateY(-5px);
    border-color: ${({ theme }) => theme.card_hover_border};
  }
`;

const TopRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
`;

const LogoWrap = styled.div`
  width: 52px;
  height: 52px;
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid ${({ theme }) => theme.card_border};
  background: #ffffff;
  flex-shrink: 0;
`;

const SchoolLogo = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
`;

const Badges = styled.div`
  display: flex;
  flex-direction: column;
  align-items: flex-end;
  gap: 5px;
`;

const StatusBadge = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  font-weight: 700;
  text-transform: uppercase;
  letter-spacing: 0.06em;
  padding: 4px 10px;
  border-radius: 999px;
  color: ${({ theme }) => theme.success};
  background: ${({ theme }) => `${theme.success}18`};
  border: 1px solid ${({ theme }) => `${theme.success}40`};
`;

const DateText = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.74rem;
  color: ${({ theme }) => theme.text_muted};
`;

const TitleBlock = styled.div`
  display: flex;
  flex-direction: column;
  gap: 5px;
`;

const Degree = styled.h3`
  font-size: 1.05rem;
  font-weight: 700;
  line-height: 1.35;
  color: ${({ theme }) => theme.text_primary};
`;

const School = styled.div`
  font-size: 0.88rem;
  font-weight: 600;
  color: ${({ theme }) => theme.primaryLight};
  line-height: 1.4;
`;

const Desc = styled.p`
  font-size: 0.88rem;
  line-height: 1.6;
  color: ${({ theme }) => theme.text_secondary};
  flex: 1;
`;

const FooterRow = styled.div`
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 12px;
  margin-top: auto;
  border-top: 1px solid ${({ theme }) => theme.card_border};
`;

const GradeLabel = styled.span`
  font-size: 0.8rem;
  font-weight: 500;
  color: ${({ theme }) => theme.text_muted};
`;

const GradeValue = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.86rem;
  font-weight: 700;
  color: ${({ theme }) => theme.secondary};
  background: ${({ theme }) => `${theme.secondary}18`};
  padding: 4px 10px;
  border-radius: 8px;
`;

const EducationCard = ({ education, stepNumber }) => {
  const isDegree = education.id === 0;

  return (
    <Card $featured={isDegree}>
      <TopRow>
        <LogoWrap>
          <SchoolLogo
            src={education.image}
            alt={`${education.school} logo`}
            loading="lazy"
          />
        </LogoWrap>

        <Badges>
          {education.status && <StatusBadge>{education.status}</StatusBadge>}
          <DateText>
            {stepNumber ? `Step ${stepNumber} • ` : ""}
            {education.date}
          </DateText>
        </Badges>
      </TopRow>

      <TitleBlock>
        <Degree>{education.degree}</Degree>
        <School>{education.school}</School>
      </TitleBlock>

      <Desc>{education.desc}</Desc>

      <FooterRow>
        <GradeLabel>Result</GradeLabel>
        <GradeValue>{education.grade}</GradeValue>
      </FooterRow>
    </Card>
  );
};

export default React.memo(EducationCard);
