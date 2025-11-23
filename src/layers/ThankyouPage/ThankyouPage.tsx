import type { Dispatch, SetStateAction } from "react";
import Button from "../../components/Button/Button";
import {
  ButtonWrapper,
  ImageWrapper,
  WrapperStyle,
} from "./ThankyouPage.style";

const ThankyouPage = ({
  email,
  setEmail,
}: {
  email: string;
  setEmail: Dispatch<SetStateAction<string>>;
}) => {
  return (
    <WrapperStyle>
      <ImageWrapper>
        <img alt="tick" src="/images/icon-success.svg" />
      </ImageWrapper>

      <h1>Thanks for subscribing!</h1>
      <p>
        A confirmation email has been sent to <b>{email}</b>. Please open it and
        click the button inside to confirm your subscription
      </p>

      <ButtonWrapper onClick={() => setEmail("")}>
        <Button label="Dismiss message" />
      </ButtonWrapper>
    </WrapperStyle>
  );
};

export default ThankyouPage;
