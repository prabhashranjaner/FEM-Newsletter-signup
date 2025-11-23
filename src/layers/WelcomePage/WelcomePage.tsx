import {
  AppContainerStyle,
  ContentBlockStyle,
  ImageWrapper,
  ListStyle,
} from "./WelcomePage.style";
import Form from "../../components/Form/Form";
import type { Dispatch, SetStateAction } from "react";

const WelcomePage = ({ setEmail }: PropsType) => {
  return (
    <AppContainerStyle>
      <ImageWrapper>
        <picture>
          <source
            media="(min-width:580px)"
            srcSet="/images/illustration-sign-up-tablet.svg"
          />
          <source
            media="(min-width:786px)"
            srcSet="/images/illustration-sign-up-desktop.svg"
          />
          <img
            src="/images/illustration-sign-up-mobile.svg"
            alt="illustration"
          />
        </picture>
      </ImageWrapper>

      <ContentBlockStyle>
        <h1>Stay updated!</h1>
        <p>Join 60,000+ product managers receiving monthly updates on:</p>

        <ListStyle>
          <li>
            <img alt="tick" src="/images/icon-list.svg" />
            <span>Product discovery and building what matters</span>
          </li>
          <li>
            <img alt="tick" src="/images/icon-list.svg" />
            <span>Measuring to ensure updtes are a success</span>
          </li>
          <li>
            <img alt="tick" src="/images/icon-list.svg" />
            <span>And much more!</span>
          </li>
        </ListStyle>

        <Form setEmail={setEmail} />
      </ContentBlockStyle>
    </AppContainerStyle>
  );
};

export default WelcomePage;

type PropsType = {
  setEmail: Dispatch<SetStateAction<string>>;
};
