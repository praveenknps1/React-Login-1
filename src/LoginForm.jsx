import { useState } from "react";
import "./LoginForm.css";

function LoginForm() {
  const [Email, setEmail] = useState("");
  const [Password, setPassword] = useState("");

  const handleLogin = (e) => {
    e.preventDefault();
    //   alert(`Email: ${email}\nPassword: ${password}`);
  };

  return (
    <>
      <div>
        <h2>Login Form</h2>
        <form action="" onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Enter Email"
            onChange={(e) => setEmail(e.target.value)}
          />

          <input
            type="text"
            placeholder="Enter Password"
            onChange={(e) => {
              setPassword(e.target.value);
            }}
          />
        </form>

        <button type="submit" onClick={() => {}}>
          Login
        </button>
      </div>
    </>
  );
}
export default LoginForm;
