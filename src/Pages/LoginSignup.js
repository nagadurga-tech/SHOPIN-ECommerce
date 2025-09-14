import React, { useState,useEffect } from "react";
import "./CSS/LoginSignup.css";
import AOS from 'aos';
import 'aos/dist/aos.css';

const LoginSignup = () => {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

useEffect(() => {
    AOS.init({
      duration: 1200,   // smooth transition
      easing: 'ease-in-out',
      once: true,       // run once per scroll
    });
  }, []);
 const handleSignup = () => {
  if (!name || !email || !password) {
    alert(" Please fill all fields!");
    return;
  }

  const user = { name, email };
  localStorage.setItem("user", JSON.stringify(user));

  alert(`Welcome ${name}, you have signed up successfully!`);
  window.location.href = "/"; 
};

  return (
    <div className="loginsignup">
      <div className="loginsignup-container">
        <h1>Create Account</h1>
        <div className="loginsignup-fields">
          <input
            type="text"
            placeholder="Your Name"
            value={name}
            onChange={(e) => setName(e.target.value)}
          />
          <input
            type="email"
            placeholder="Email Address"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
          <input
            type="password"
            placeholder="Password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button onClick={handleSignup}>Continue</button>
        <p className="loginsignup-login">
          Already have an account? <span>Login</span>
        </p>
        <div className="loginsignup-agree">
          <input type="checkbox" />
          <p>By continuing, I agree to the terms of use & privacy policy.</p>
        </div>
      </div>
    </div>
  );
};

export default LoginSignup;
