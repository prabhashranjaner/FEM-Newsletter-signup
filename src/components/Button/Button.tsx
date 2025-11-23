import { ButtonStyle } from "./Button.style";

const Button = ({ label }: { label: string }) => {
  return <ButtonStyle>{label}</ButtonStyle>;
};

export default Button;
