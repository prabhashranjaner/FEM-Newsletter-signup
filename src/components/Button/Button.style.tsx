import styled from "styled-components";

export const ButtonStyle = styled.button`
  padding: 1.5rem;
  border: none;
  border-radius: 6px;
  color: white;
  background-color: var(--col-blue);
  font-size: 18px;
  margin-top: 1rem;
  cursor: pointer;
  transition: all 0.3s;
  width: 100%;

  &:hover {
    background-color: var(--col-blue-light);
  }
`;
