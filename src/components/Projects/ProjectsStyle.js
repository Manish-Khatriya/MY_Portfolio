import styled from "styled-components";

export const Container = styled.section`
  display: flex;
  flex-direction: column;
  justify-content: center;
  align-items: center;
  position: relative;
  z-index: 1;
  padding: 64px 24px;

  @media (max-width: 768px) {
    padding: 56px 20px;
  }
`;

export const Wrapper = styled.div`
  position: relative;
  display: flex;
  align-items: center;
  flex-direction: column;
  width: 100%;
  max-width: 1180px;
  gap: 12px;
`;

export const Eyebrow = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.8rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.12em;
  color: ${({ theme }) => theme.primaryLight};
`;

export const Title = styled.h2`
  font-size: clamp(1.9rem, 3.5vw, 2.6rem);
  text-align: center;
  font-weight: 800;
  letter-spacing: -0.02em;
  color: ${({ theme }) => theme.text_primary};
`;

export const Desc = styled.p`
  font-size: 1.02rem;
  text-align: center;
  max-width: 680px;
  line-height: 1.65;
  color: ${({ theme }) => theme.text_secondary};
`;

export const ToggleButtonGroup = styled.div`
  display: inline-flex;
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 12px;
  padding: 5px;
  gap: 4px;
  margin: 20px 0 28px;
  justify-content: center;

  @media (max-width: 560px) {
    display: flex;
    width: 100%;
    padding: 4px;
    gap: 4px;
  }
`;

export const ToggleButton = styled.button`
  padding: 9px 18px;
  border-radius: 8px;
  border: none;
  font-size: 0.9rem;
  font-weight: 600;
  white-space: nowrap;
  cursor: pointer;
  transition: all 0.2s ease;
  color: ${({ $active, theme }) =>
    $active ? theme.white : theme.text_secondary};
  background: ${({ $active, theme }) =>
    $active ? theme.primary : "transparent"};

  &:hover {
    color: ${({ $active, theme }) =>
      $active ? theme.white : theme.text_primary};
    background: ${({ $active, theme }) =>
      $active ? theme.primary : `${theme.primary}18`};
  }

  @media (max-width: 560px) {
    flex: 1;
    padding: 9px 8px;
    font-size: 0.8rem;
  }
`;

export const FeaturedGrid = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(2, 1fr);
  gap: 28px;
  margin-bottom: 32px;

  @media (max-width: 880px) {
    grid-template-columns: 1fr;
  }
`;

export const CardContainer = styled.div`
  width: 100%;
  display: grid;
  grid-template-columns: repeat(3, 1fr);
  gap: 24px;

  @media (max-width: 1024px) {
    grid-template-columns: repeat(2, 1fr);
  }

  @media (max-width: 680px) {
    grid-template-columns: 1fr;
  }
`;
