import { useState } from "react";
import axios from "axios";

function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleLogin = async () => {
    const res = await axios.post("http://localhost:5000/auth/login", { username, password });
    localStorage.setItem("token", res.data.token);
    alert("Login successful! Token: " + res.data.token);
  };

  return (
    <div className="container mt-3">
      <h2>Login</h2>
      <input className="form-control my-2" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input className="form-control my-2" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-primary" onClick={handleLogin}>Login</button>
    </div>
  );
}
export default Login;
