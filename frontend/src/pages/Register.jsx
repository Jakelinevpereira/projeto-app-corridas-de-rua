import { useState } from "react";
import { api } from "../services/api";
import { useNavigate } from "react-router-dom";

function Register() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  });

  const [success, setSuccess] = useState(false);
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await api.post("/users/register", formData);
      setSuccess(true);
    } catch (error) {
      alert("Erro ao cadastrar: " + (error.response?.data || error.message));
    }
  };

  if (success) {
    return (
      <div className="page-container" style={{ display: "flex", justifyContent: "center", alignItems: "center", minHeight: "60vh" }}>
        <div style={{ ...cardStyle, textAlign: "center", animation: "fadeIn 0.5s" }}>
          <div style={{ fontSize: "60px", marginBottom: "20px" }}>🎉</div>
          <h2 style={{ color: "#28a745", marginBottom: "15px" }}>Cadastro realizado com sucesso!</h2>
          <p style={{ color: "#666", marginBottom: "30px" }}>
            Sua conta foi criada. Agora você pode fazer login e se inscrever nas corridas.
          </p>
          <button 
            onClick={() => navigate("/login")} 
            style={{ width: "100%", padding: "12px", backgroundColor: "#0099ff", color: "white", border: "none", borderRadius: "25px", fontSize: "16px", fontWeight: "bold", cursor: "pointer" }}
          >
            Ir para Login
          </button>
        </div>
      </div>
    );
  }

  const cardStyle = {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "15px",
    boxShadow: "0 10px 25px rgba(0,0,0,0.1)",
    maxWidth: "500px",
    margin: "30px auto",
  };

  const labelStyle = { display: "block", marginBottom: "5px", fontWeight: "600", color: "#555" };
  const groupStyle = { marginBottom: "20px" };

  return (
    <div className="page-container">
      <div style={cardStyle}>
        <h2 style={{ textAlign: "center", marginBottom: "30px", color: "#28a745" }}>Criar Conta</h2>
        <form onSubmit={handleSubmit}>
          <div style={groupStyle}>
            <label style={labelStyle}>Nome Completo</label>
            <input 
              type="text" 
              name="name" 
              value={formData.name} 
              onChange={handleChange} 
              placeholder="Seu nome completo"
              required 
            />
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Email</label>
            <input 
              type="email" 
              name="email" 
              value={formData.email} 
              onChange={handleChange} 
              placeholder="seu@email.com"
              required 
            />
          </div>

          <div style={groupStyle}>
            <label style={labelStyle}>Senha</label>
            <input 
              type="password" 
              name="password" 
              value={formData.password} 
              onChange={handleChange} 
              placeholder="Crie uma senha segura"
              required 
              minLength={6}
            />
          </div>

          <button type="submit" style={{ width: "100%", padding: "12px", backgroundColor: "#28a745", color: "white", border: "none", borderRadius: "25px", fontSize: "16px", fontWeight: "bold", marginTop: "10px" }}>
            Finalizar Cadastro
          </button>
        </form>
      </div>
    </div>
  );
}

export default Register;
