import styled from "styled-components";

export const AboutSection = styled.section`
  width: 100%;
  display: flex;
  justify-content: center;
  padding: 60px 24px 44px;

  @media (max-width: 768px) {
    padding: 64px 20px 44px;
  }
`;

export const AboutContainer = styled.div`
  width: 100%;
  max-width: 1180px;
  display: flex;
  flex-direction: column;
  gap: 36px;
`;

export const Header = styled.div`
  display: flex;
  flex-direction: column;
  align-items: center;
  text-align: center;
  gap: 10px;
`;

export const SectionEyebrow = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.primaryLight};
`;

export const Title = styled.h2`
  font-size: clamp(1.85rem, 3.4vw, 2.5rem);
  font-weight: 800;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: -0.02em;
  max-width: 740px;
`;

export const ContentGrid = styled.div`
  display: grid;
  grid-template-columns: 1.18fr 1fr;
  gap: 28px;
  align-items: stretch;

  @media (max-width: 920px) {
    grid-template-columns: 1fr;
  }
`;

export const NarrativeCard = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 18px;
  padding: 30px;
  display: flex;
  flex-direction: column;
  justify-content: space-between;
  gap: 18px;
  box-shadow: ${({ theme }) => theme.shadow};

  @media (max-width: 640px) {
    padding: 22px;
  }
`;

export const ParagraphsWrap = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
`;

export const Paragraph = styled.p`
  font-size: 0.98rem;
  line-height: 1.72;
  color: ${({ theme }) => theme.text_secondary};
`;

export const FocusBox = styled.div`
  padding-top: 16px;
  border-top: 1px solid ${({ theme }) => theme.card_border};
  display: flex;
  flex-direction: column;
  gap: 10px;
`;

export const FocusHeading = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.76rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.primaryLight};
`;

export const FocusList = styled.ul`
  list-style: none;
  display: flex;
  flex-direction: column;
  gap: 8px;
`;

export const FocusItem = styled.li`
  display: flex;
  align-items: flex-start;
  gap: 10px;
  font-size: 0.92rem;
  line-height: 1.5;
  color: ${({ theme }) => theme.text_primary};

  svg {
    color: ${({ theme }) => theme.primary};
    margin-top: 3px;
    flex-shrink: 0;
  }
`;

export const HighlightsGrid = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 16px;

  @media (max-width: 560px) {
    grid-template-columns: 1fr;
  }
`;

export const HighlightCard = styled.div`
  width: 100%;
  height: 100%;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 16px;
  padding: 22px 20px;
  display: flex;
  flex-direction: column;
  gap: 8px;
  transition: transform 0.25s ease, border-color 0.25s ease, box-shadow 0.25s ease;

  &:hover {
    transform: translateY(-4px);
    border-color: ${({ theme }) => theme.card_hover_border};
    box-shadow: ${({ theme }) => theme.shadow};
  }
`;

export const IconBadge = styled.div`
  width: 38px;
  height: 38px;
  border-radius: 10px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1rem;
  color: ${({ theme }) => theme.primaryLight};
  background: ${({ theme }) => `${theme.primary}16`};
  margin-bottom: 4px;
`;

export const HighlightLabel = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.72rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
  color: ${({ theme }) => theme.secondary};
`;

export const HighlightValue = styled.h3`
  font-size: 1.08rem;
  font-weight: 700;
  color: ${({ theme }) => theme.text_primary};
`;

export const HighlightDetail = styled.p`
  font-size: 0.86rem;
  line-height: 1.55;
  color: ${({ theme }) => theme.text_secondary};
`;
