import React from "react";
import "./App.css";
import Navbar from "./components/navbar";
import Heading from "./components/navbar/Heading";
import LoginForm from "./components/navbar/loginform";

function App() {
  const company = "Technical";

  // 🔥 state مشترك لكل شيء
  const [isLoggedIn, setIsLoggedIn] = React.useState(false);
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  return (
    <>
      <Navbar
        company={company}
        isLoggedIn={isLoggedIn}
        setIsLoggedIn={setIsLoggedIn}
      />

      <Heading />

      {!isLoggedIn ? (
        <LoginForm
        setIsLoggedIn={setIsLoggedIn}
          setEmail={setEmail}
          setPassword={setPassword}
        />
      ) : (
        <div style={{ textAlign: "center", marginTop: "30px" }}>
          <h2 style={{ color: "#1e40af" }}>Welcome Back!</h2>
          <p>Your email: {email}</p>
          <p>Your password: {password}</p>
        </div>
      )}
    </>
  );
}

export default App;