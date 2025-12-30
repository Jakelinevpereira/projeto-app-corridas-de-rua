import { useState } from "react";
import { api } from "../services/api";
import { useNavigate, Link } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const response = await api.post("/users/login", { email, password });
      localStorage.setItem("user", JSON.stringify(response.data));
      navigate("/races");
    } catch (error) {
      alert("Login falhou: " + (error.response?.data || error.message));
    }
  };

  const cardStyle = {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    maxWidth: "400px",
    margin: "50px auto",
  };

  return (
    <div className="page-container">
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#0099ff" }}>Bem-vindo de volta!</h2>
        <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
          <div>
            <label style={{display: "block", marginBottom: "5px", fontWeight: "600", color: "#555"}}>Email</label>
            <input 
              type="email" 
              value={email} 
              onChange={(e) => setEmail(e.target.value)} 
              placeholder="seu@email.com"
              required 
            />
          </div>
          <div>
            <label style={{display: "block", marginBottom: "5px", fontWeight: "600", color: "#555"}}>Senha</label>
            <input 
              type="password" 
              value={password} 
              onChange={(e) => setPassword(e.target.value)} 
              placeholder="Sua senha"
              required 
            />
          </div>
          <button type="submit" style={{ padding: "12px", cursor: "pointer", backgroundColor: "#0099ff", color: "white", border: "none", borderRadius: "25px", fontSize: "16px", fontWeight: "bold", marginTop: "10px" }}>
            Entrar
          </button>
        </form>
        <p style={{ marginTop: "20px", textAlign: "center", color: "#666" }}>
          Não tem conta? <Link to="/register" style={{color: "#0099ff", fontWeight: "bold"}}>Cadastre-se aqui</Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
