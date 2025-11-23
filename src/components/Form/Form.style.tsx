import styled from "styled-components";

export const FormElStyle = styled.form`
  display: flex;
  flex-direction: column;
  gap: 1rem;

  @media screen and (min-width: 1080px) {
    gap: 0.5rem;
  }
`;

export const InputGroupStyle = styled.div``;

export const LabelGroupStyle = styled.div`
  margin-bottom: 0.5rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  label {
    font-weight: 700;
    color: var(--col-blue);
  }
`;

export const ErrorStyle = styled.span`
  color: var(--col-danger);
  font-weight: 700;
`;
export const InputStyle = styled.input`
  width: 100%;
  outline-color: transparent;
  padding: 1rem;
  border-radius: 6px;
  border: 2px solid var(--col-gray);
  font-size: 18px;
  color: var(--col-gray);

  &.error {
    border-color: var(--col-danger);
    color: var(--col-danger);
    background-color: hsl(3.6734693877550892, 100%, 90.3921568627451%);
  }
`;
