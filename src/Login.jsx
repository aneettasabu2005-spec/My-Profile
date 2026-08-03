import React, { useState } from "react";
import "./Login.css";
import { getAuth, signInWithEmailAndPassword } from "firebase/auth";
import { useNavigate } from "react-router-dom";
import { app } from "./Config/Config";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const auth = getAuth(app);
  const navigate = useNavigate();


  const handleSubmit = (e) => {
    e.preventDefault();
    const auth = getAuth(app);
signInWithEmailAndPassword(auth, email, password)
  .then((userCredential) => {

    localStorage.setItem("isLoggedIn", "true");
    localStorage.setItem("userEmail", userCredential.user.email)

    // Signed in 
    const user = userCredential.user;
    console.log(user);
    // ...
  })
  .catch((error) => {
    const errorCode = error.code;
    const errorMessage = error.message;
    console.error(errorCode,errorMessage);
  });

    alert("Login Successful!");

    console.log("Email:", email);
    console.log("Password:", password);

  
    setEmail("");
    setPassword("");
  };

  return (
    <section id="login" className="login-container">
      <div className="login-box">
        <img
    src="https://media.istockphoto.com/id/1854278737/photo/young-brunette-lady-dressed-in-a-striped-shirt-and-jeans-tells-the-news-on-a-studio-background.jpg?s=1024x1024&w=is&k=20&c=5e6YGt3GaaREswefYqlsgjBGgXY1BUxLJNv04SBqsXA="
    alt="Login"
    className="login-image"
  />
     <h2>LOGIN</h2>

        <form onSubmit={handleSubmit}>
          <input
            type="email"
            placeholder="Enter your Email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <input
            type="password"
            placeholder="Enter your Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
          />

          <button type="submit">Login</button>
        </form>

        <p className="signup">
          Don't have an account? <a href="/">Sign Up</a>
        </p>
      </div>
    </section>
  );
}

export default Login;