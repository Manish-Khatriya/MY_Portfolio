import styled from "styled-components";

export const HeroContainer = styled.section`
  position: relative;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 64px 24px 72px;
  overflow: hidden;
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(99, 102, 241, 0.18), transparent 70%)"
      : "radial-gradient(ellipse 80% 60% at 50% -10%, rgba(79, 70, 229, 0.1), transparent 70%)"};

  @media (max-width: 960px) {
    min-height: auto;
    padding: 64px 20px 84px;
  }
`;

export const HeroBg = styled.div`
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 500px;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  z-index: 1;
  pointer-events: none;

  @media (max-width: 640px) {
    width: 340px;
    height: 340px;
  }
`;

export const HeroInnerContainer = styled.div`
  position: relative;
  z-index: 2;
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 44px;
  width: 100%;
  max-width: 1180px;

  @media (max-width: 960px) {
    flex-direction: column-reverse;
    gap: 36px;
    text-align: center;
  }
`;

export const HeroLeftContainer = styled.div`
  flex: 1.25;
  display: flex;
  flex-direction: column;
  align-items: flex-start;
  animation: fadeInUp 0.65s cubic-bezier(0.22, 1, 0.36, 1) both;

  @media (max-width: 960px) {
    align-items: center;
  }
`;

export const StatusBadge = styled.div`
  display: inline-flex;
  align-items: center;
  gap: 8px;
  padding: 7px 16px;
  border-radius: 999px;
  font-size: 0.83rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  color: ${({ theme }) => (theme.mode === "dark" ? "#34D399" : "#047857")};
  background: ${({ theme }) =>
    theme.mode === "dark"
      ? "rgba(16, 185, 129, 0.12)"
      : "rgba(16, 185, 129, 0.1)"};
  border: 1px solid
    ${({ theme }) =>
      theme.mode === "dark"
        ? "rgba(52, 211, 153, 0.35)"
        : "rgba(5, 150, 105, 0.3)"};
  box-shadow: none;
  margin-bottom: 24px;

  &::before {
    content: "";
    width: 8px;
    height: 8px;
    border-radius: 50%;
    background: #10b981;
  }
`;

export const Title = styled.h1`
  font-weight: 800;
  font-size: clamp(2.3rem, 4.5vw, 3.6rem);
  color: ${({ theme }) => theme.text_primary};
  line-height: 1.18;
  letter-spacing: -0.03em;
  margin-bottom: 16px;
`;

export const NameAccent = styled.span`
  background: linear-gradient(
    135deg,
    ${({ theme }) => theme.primaryLight} 0%,
    ${({ theme }) => theme.secondary} 100%
  );
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
  background-clip: text;
`;

export const TextLoop = styled.div`
  font-weight: 600;
  font-size: clamp(1.2rem, 2.3vw, 1.75rem);
  display: flex;
  flex-wrap: wrap;
  align-items: center;
  gap: 8px;
  color: ${({ theme }) => theme.text_secondary};
  line-height: 1.45;
  margin-bottom: 26px;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const Span = styled.span`
  color: ${({ theme }) => theme.primaryLight};
  font-weight: 700;
`;

export const SubTitle = styled.p`
  font-size: 1.05rem;
  line-height: 1.82;
  max-width: 640px;
  margin-bottom: 30px;
  color: ${({ theme }) => theme.text_secondary};

  @media (max-width: 640px) {
    font-size: 0.96rem;
    line-height: 1.7;
  }
`;

export const TechPillRow = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
  margin-bottom: 36px;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const TechPill = styled.span`
  font-family: "JetBrains Mono", monospace;
  font-size: 0.78rem;
  font-weight: 500;
  padding: 6px 12px;
  border-radius: 8px;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => `${theme.primary}45`};
`;

export const CTAGroup = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 14px;
  align-items: center;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const PrimaryCTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 24px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  color: #ffffff;
  background: linear-gradient(135deg, #6366f1 0%, #4f46e5 50%, #06b6d4 100%);
  box-shadow: 0 8px 24px -6px rgba(99, 102, 241, 0.55);
  transition: transform 0.2s ease, box-shadow 0.2s ease, filter 0.2s ease;

  &:hover {
    transform: translateY(-2px);
    box-shadow: 0 12px 28px -6px rgba(99, 102, 241, 0.7);
    filter: brightness(1.06);
  }
`;

export const SecondaryCTA = styled.a`
  display: inline-flex;
  align-items: center;
  justify-content: center;
  gap: 8px;
  padding: 13px 22px;
  border-radius: 12px;
  font-size: 0.95rem;
  font-weight: 600;
  text-decoration: none;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primaryLight};
    transform: translateY(-2px);
  }
`;

export const HeroRightContainer = styled.div`
  position: relative;
  flex: 0.85;
  display: flex;
  justify-content: flex-end;
  align-items: center;

  @media (max-width: 960px) {
    justify-content: center;
  }
`;

export const ImageFrame = styled.div`
  position: relative;
  z-index: 2;
  width: 350px;
  height: 350px;
  border-radius: 50%;
  padding: 5px;
  background: linear-gradient(135deg, #6366f1 0%, #06b6d4 100%);
  box-shadow: ${({ theme }) =>
    theme.mode === "dark"
      ? "0 20px 45px -12px rgba(0, 0, 0, 0.65)"
      : "0 18px 40px -14px rgba(15, 23, 42, 0.22)"};
  animation: floatSlow 6s ease-in-out infinite;
  will-change: transform;

  @media (max-width: 640px) {
    width: 245px;
    height: 245px;
  }
`;

export const Img = styled.img`
  width: 100%;
  height: 100%;
  object-fit: cover;
  border-radius: 50%;
  border: 4px solid ${({ theme }) => theme.bg};
  display: block;
`;
