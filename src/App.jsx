import { useState } from "react";

import "./App.css";

function App() {
  const [formType, setFormType] = useState("login");
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [email, setEmail] = useState("");

  const loginHandler = (event) => {
    event.preventDefault();
    alert(`you logged in as ${username} with the password ${password}`);
  };
  const registerHandler = (event) => {
    event.preventDefault();
    alert(
      `you logged in as ${username} with the password ${password} and your email is ${email}`,
    );
  };
  return (
    <>
      <div className="login-page">
        <div className="form">
          {formType == "login" ? (
            <form className="login-form " onSubmit={loginHandler}>
              <input
                value={username}
                onChange={(event) => setUsername(event.target.value)}
                type="text"
                placeholder="username"
              />
              <input
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                type="password"
                placeholder="password"
              />
              <button type="submit">login</button>
              <p className="message" onClick={() => setFormType("register")}>
                Not registered? <a href="#"> Create an account </a>
              </p>
            </form>
          ) : (
            <form className="register-form ">
              <input
                type="text"
                onChange={(event) => setUsername(event.target.value)}
                placeholder="name"
              />
              <input
                type="password"
                onChange={(event) => setPassword(event.target.value)}
                placeholder="password"
              />
              <input
                type="text"
                onChange={(event) => setEmail(event.target.value)}
                placeholder="email adress"
              />
              <button onClick={registerHandler}>create</button>
              <p className="message" onClick={() => setFormType("login")}>
                Already registered <a href="#">Sign In</a>
              </p>
            </form>
          )}
        </div>
      </div>
    </>
  );
}

export default App;
