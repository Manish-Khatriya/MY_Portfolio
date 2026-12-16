import React from "react";
import { aboutData } from "../../data/constants";
import ScrollReveal from "../common/ScrollReveal";
import {
  FaServer,
  FaDatabase,
  FaGraduationCap,
  FaMobileAlt,
  FaCheckCircle,
} from "react-icons/fa";
import {
  AboutSection,
  AboutContainer,
  Header,
  SectionEyebrow,
  Title,
  ContentGrid,
  NarrativeCard,
  ParagraphsWrap,
  Paragraph,
  FocusBox,
  FocusHeading,
  FocusList,
  FocusItem,
  HighlightsGrid,
  HighlightCard,
  IconBadge,
  HighlightLabel,
  HighlightValue,
  HighlightDetail,
} from "./AboutStyle";

const iconMap = {
  backend: <FaServer />,
  database: <FaDatabase />,
  education: <FaGraduationCap />,
  mobile: <FaMobileAlt />,
};

const About = () => {
  return (
    <AboutSection id="about">
      <AboutContainer>
        <ScrollReveal>
          <Header>
            <SectionEyebrow>{aboutData.badge}</SectionEyebrow>
            <Title>{aboutData.title}</Title>
          </Header>
        </ScrollReveal>

        <ContentGrid>
          <ScrollReveal direction="left" delay={60} fullHeight>
            <NarrativeCard>
              <ParagraphsWrap>
                {aboutData.paragraphs.map((text, idx) => (
                  <Paragraph key={idx}>{text}</Paragraph>
                ))}
              </ParagraphsWrap>

              {aboutData.focusPoints && (
                <FocusBox>
                  <FocusHeading>What I Focus On</FocusHeading>
                  <FocusList>
                    {aboutData.focusPoints.map((point, idx) => (
                      <FocusItem key={idx}>
                        <FaCheckCircle size={14} />
                        <span>{point}</span>
                      </FocusItem>
                    ))}
                  </FocusList>
                </FocusBox>
              )}
            </NarrativeCard>
          </ScrollReveal>

          <HighlightsGrid>
            {aboutData.highlights.map((item, idx) => (
              <ScrollReveal
                key={item.label}
                delay={idx * 90}
                fullHeight
              >
                <HighlightCard>
                  <IconBadge>{iconMap[item.icon] || <FaServer />}</IconBadge>
                  <HighlightLabel>{item.label}</HighlightLabel>
                  <HighlightValue>{item.value}</HighlightValue>
                  <HighlightDetail>{item.detail}</HighlightDetail>
                </HighlightCard>
              </ScrollReveal>
            ))}
          </HighlightsGrid>
        </ContentGrid>
      </AboutContainer>
    </AboutSection>
  );
};

export default React.memo(About);
