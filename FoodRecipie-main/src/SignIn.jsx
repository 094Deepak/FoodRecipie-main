import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const SignIn = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    try {
      const res = await fetch("http://localhost:9091/users/signin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, password }),
      });

      const text = await res.text();
      const [code, message] = text.split("::");

      if (code === "200") {
        // ✅ Save email and token in sessionStorage
        // In signin response handler
        sessionStorage.setItem("email", username.value);
        sessionStorage.setItem("authToken", token);
        // JWT token

        // Redirect to Dashboard
        navigate("/dashboard");
      } else {
        alert("Login failed: " + message);
      }
    } catch (err) {
      alert("Error: " + err.message);
    }
  };

  return (
    <div>
      <input
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />
      <input
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />
      <button onClick={handleLogin}>Sign In</button>
    </div>
  );
};

export default SignIn;
