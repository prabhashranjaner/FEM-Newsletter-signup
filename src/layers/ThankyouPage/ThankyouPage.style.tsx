import styled from "styled-components";

export const ImageWrapper = styled.div`
  width: 80px;
  height: 80x;

  img {
    width: 100%;
    height: 100%;
    object-fit: contain;
  }

  @media screen and (min-width: 900px) {
    width: 50px;
    height: 50x;
  }
`;
export const WrapperStyle = styled.div`
  padding: 2rem;
  padding-top: 8rem;
  display: flex;
  flex-direction: column;
  gap: 2rem;
  height: 100dvh;
  background-color: white;

  h1 {
    font-size: 2.5rem;
  }

  p {
    line-height: 1.5;
  }

  @media screen and (min-width: 900px) {
    max-width: 400px;
    height: 400px;
    padding-top: 1.5rem;
    gap: 1rem;
    border-radius: 20px;

    h1 {
      font-size: 2rem;
    }
  }
`;

export const ButtonWrapper = styled.div`
  margin-top: auto;
`;
