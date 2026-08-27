import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { jwtDecode } from "jwt-decode";
import api from "../services/api";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const navigate = useNavigate();

  const loginUser = async () => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      const token = response.data.access_token;

      // Save token
      localStorage.setItem("token", token);

      // Decode JWT
      const decoded = jwtDecode(token);

      console.log("Logged in user:", decoded);

      alert("Login Successful!");

      // Redirect based on role
      if (decoded.role === "admin") {
        navigate("/admin");
      } else {
        navigate("/products");
      }

    } catch (error) {
      console.error(
        "Login error:",
        error.response?.data || error
      );

      alert(
        error.response?.data?.detail ||
        "Invalid Email or Password"
      );
    }
  };

  return (
    <div
      className="container mt-5"
      style={{ maxWidth: "500px" }}
    >
      <h2 className="mb-4">
        Login
      </h2>

      <input
        className="form-control mb-3"
        type="email"
        placeholder="Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
      />

      <input
        className="form-control mb-3"
        type="password"
        placeholder="Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button
        className="btn btn-primary w-100"
        onClick={loginUser}
      >
        Login
      </button>
    </div>
  );
}

export default Login;