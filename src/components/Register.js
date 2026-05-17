import { useState } from "react";
import axios from "axios";

function Register() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const handleRegister = async () => {
    await axios.post("http://localhost:5000/auth/register", { username, password });
    alert("User registered successfully!");
  };

  return (
    <div className="container mt-3">
      <h2>Register</h2>
      <input className="form-control my-2" placeholder="Username" value={username} onChange={(e) => setUsername(e.target.value)} />
      <input className="form-control my-2" type="password" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} />
      <button className="btn btn-success" onClick={handleRegister}>Register</button>
    </div>
  );
}
export default Register;
