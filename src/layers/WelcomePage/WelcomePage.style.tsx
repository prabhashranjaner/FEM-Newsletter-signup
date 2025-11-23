import styled from "styled-components";

export const AppContainerStyle = styled.div`
  background-color: white;
  height: 100dvh;
  width: 100dvw;
  max-width: 500px;

  @media screen and (min-width: 900px) {
    max-width: 800px;
    border-radius: 20px;
    display: flex;
    padding: 1.5rem;
    height: 600px;
    gap: 1rem;
    align-items: center;
  }
`;

export const ImageWrapper = styled.div`
  height: 300px;
  border-radius: 0 0 12px 12px;
  overflow: hidden;
  img {
    width: 100%;
    height: 100%;
    object-fit: cover;
  }

  @media screen and (min-width: 900px) {
    order: 2;
    border-radius: 12px;
    overflow: hidden;
    width: 350px;
    height: 100%;
  }
`;

export const ContentBlockStyle = styled.div`
  padding: 2rem;
  display: flex;
  flex-direction: column;
  gap: 1.5rem;

  h1 {
    font-size: 2.5rem;
  }

  @media screen and (min-width: 1080px) {
    gap: 1rem;
  }
`;

export const ListStyle = styled.ul`
  li {
    list-style: none;
    display: flex;
    align-items: center;
    gap: 1rem;
    font-size: 16px;
    margin-bottom: 1.5rem;
  }
`;
