import styled from "styled-components";

export const Div = styled.div`
  position: relative;
  width: 500px;
  height: 500px;
  display: flex;
  align-items: center;
  justify-content: center;
  pointer-events: none;

  @media (max-width: 640px) {
    width: 340px;
    height: 340px;
  }
`;
