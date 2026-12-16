import styled from "styled-components";

export const Nav = styled.header`
  background-color: ${({ theme }) =>
    theme.mode === "dark" ? "rgba(11, 15, 25, 0.94)" : "rgba(248, 250, 252, 0.95)"};
  border-bottom: 1px solid ${({ theme }) => theme.card_border};
  height: 76px;
  display: flex;
  align-items: center;
  justify-content: center;
  font-size: 0.95rem;
  position: sticky;
  top: 0;
  z-index: 50;
  transition: background-color 0.25s ease, border-color 0.25s ease;
`;

export const NavbarContainer = styled.div`
  display: flex;
  justify-content: space-between;
  align-items: center;
  height: 100%;
  width: 100%;
  padding: 0 24px;
  max-width: 1228px;
  margin: 0 auto;
`;

export const NavLogo = styled.a`
  flex: 1;
  display: flex;
  align-items: center;
  gap: 10px;
  text-decoration: none;
  cursor: pointer;
`;

export const BrandText = styled.span`
  font-family: "Plus Jakarta Sans", sans-serif;
  font-weight: 800;
  font-size: 1.12rem;
  line-height: 1;
  color: ${({ theme }) => theme.text_primary};
  letter-spacing: -0.02em;
  display: inline-flex;
  align-items: center;

  span {
    color: ${({ theme }) => theme.primary};
  }

  @media (max-width: 480px) {
    font-size: 1rem;
  }
`;

export const NavItems = styled.nav`
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 28px;
  list-style: none;

  @media screen and (max-width: 960px) {
    display: none;
  }
`;

export const NavLink = styled.a`
  color: ${({ theme }) => theme.text_secondary};
  font-weight: 500;
  font-size: 0.94rem;
  cursor: pointer;
  transition: color 0.2s ease;
  text-decoration: none;
  position: relative;
  padding: 4px 0;

  &::after {
    content: "";
    position: absolute;
    left: 0;
    bottom: -2px;
    width: 0;
    height: 2px;
    background: ${({ theme }) => theme.primary};
    border-radius: 2px;
    transition: width 0.25s ease;
  }

  &:hover {
    color: ${({ theme }) => theme.text_primary};
  }

  &:hover::after {
    width: 100%;
  }
`;

export const ButtonContainer = styled.div`
  flex: 1;
  display: flex;
  justify-content: flex-end;
  align-items: center;
  gap: 12px;

  @media screen and (max-width: 960px) {
    display: none;
  }
`;

export const ThemeToggleButton = styled.button`
  width: 40px;
  height: 40px;
  border-radius: 10px;
  border: 1px solid ${({ theme }) => theme.card_border};
  background: ${({ theme }) => theme.card};
  color: ${({ theme }) => theme.text_primary};
  display: inline-flex;
  align-items: center;
  justify-content: center;
  cursor: pointer;
  font-size: 1.05rem;
  transition: all 0.2s ease;

  &:hover {
    border-color: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.primary};
    transform: translateY(-1px);
  }
`;

export const GitHubButton = styled.a`
  border: 1.5px solid ${({ theme }) => theme.primary};
  justify-content: center;
  display: inline-flex;
  align-items: center;
  gap: 8px;
  height: 40px;
  border-radius: 10px;
  color: ${({ theme }) => theme.text_primary};
  background: ${({ theme }) => `${theme.primary}18`};
  cursor: pointer;
  padding: 0 18px;
  font-weight: 600;
  text-decoration: none;
  font-size: 0.9rem;
  transition: all 0.25s ease;

  &:hover {
    background: ${({ theme }) => theme.primary};
    color: ${({ theme }) => theme.white};
    transform: translateY(-1px);
  }
`;

export const MobileControls = styled.div`
  display: none;
  @media screen and (max-width: 960px) {
    display: flex;
    align-items: center;
    gap: 10px;
  }
`;

export const MobileIcon = styled.button`
  background: ${({ theme }) => theme.card};
  border: 1px solid ${({ theme }) => theme.card_border};
  border-radius: 10px;
  width: 40px;
  height: 40px;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  font-size: 1.2rem;
  cursor: pointer;
  color: ${({ theme }) => theme.text_primary};
`;

export const MobileMenu = styled.div`
  display: flex;
  flex-direction: column;
  gap: 14px;
  position: absolute;
  top: 76px;
  left: 0;
  right: 0;
  width: 100%;
  padding: 20px 24px 28px;
  background: ${({ theme }) => theme.card};
  border-bottom: 1px solid ${({ theme }) => theme.card_border};
  box-shadow: ${({ theme }) => theme.shadow};
  z-index: 100;
`;

export const MobileLink = styled.a`
  color: ${({ theme }) => theme.text_primary};
  font-weight: 500;
  font-size: 1rem;
  padding: 8px 4px;
  cursor: pointer;
  text-decoration: none;
  border-bottom: 1px solid ${({ theme }) => theme.card_border};
  transition: color 0.2s ease;

  &:hover {
    color: ${({ theme }) => theme.primary};
  }
`;
