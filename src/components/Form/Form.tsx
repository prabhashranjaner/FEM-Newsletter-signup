import {
  useState,
  type Dispatch,
  type FormEvent,
  type SetStateAction,
} from "react";
import {
  ErrorStyle,
  FormElStyle,
  InputGroupStyle,
  InputStyle,
  LabelGroupStyle,
} from "./Form.style";
import Button from "../Button/Button";

const regex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

const Form = ({ setEmail }: PropsType) => {
  const [error, setError] = useState("");
  const [input, setInput] = useState("");

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!input) return setError("Enter email");

    const isValid = input.match(regex);

    if (!isValid) return setError("Valid email required");

    setEmail(input);
  };

  return (
    <FormElStyle onSubmit={handleSubmit}>
      <InputGroupStyle>
        <LabelGroupStyle>
          <label>Email address</label>
          {error && <ErrorStyle>{error}</ErrorStyle>}
        </LabelGroupStyle>
        <InputStyle
          placeholder="email@company.com"
          value={input}
          onChange={(e) => setInput(e.target.value)}
          className={`${error ? "error" : ""}`}
          onFocus={() => setError("")}
        />
      </InputGroupStyle>
      <Button label="Subscribe to monthly newsletter" />
    </FormElStyle>
  );
};

export default Form;

type PropsType = {
  setEmail: Dispatch<SetStateAction<string>>;
};
