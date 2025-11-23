import WelcomePage from "./layers/WelcomePage/WelcomePage";
import { useState } from "react";
import ThankyouPage from "./layers/ThankyouPage/ThankyouPage";

function App() {
  const [email, setEmail] = useState("");
  return (
    <>
      {!email && <WelcomePage setEmail={setEmail} />}

      {email && <ThankyouPage email={email} setEmail={setEmail} />}
    </>
  );
}

export default App;
