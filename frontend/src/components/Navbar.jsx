import { Link } from "react-router-dom";

function Navbar({ toggleSidebar }) {
  const user = JSON.parse(localStorage.getItem("user"));

  const handleLogout = () => {
    localStorage.removeItem("user");
    window.location.href = "/login";
  };

  const navStyle = {
    padding: "0 40px",
    background: "linear-gradient(90deg, #1e3c72 0%, #2a5298 100%)", // Gradiente azul moderno
    height: "70px",
    display: "flex",
    alignItems: "center",
    justifyContent: "space-between",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    color: "white",
    position: "sticky",
    top: 0,
    zIndex: 1000
  };

  const logoStyle = {
    fontSize: "24px",
    fontWeight: "800",
    color: "white",
    textDecoration: "none",
    letterSpacing: "1px",
    display: "flex",
    alignItems: "center",
    gap: "10px"
  };

  const linkContainerStyle = {
    display: "flex",
    gap: "30px", // Mais espaçamento entre os links
    alignItems: "center"
  };

  const linkStyle = {
    color: "rgba(255,255,255,0.9)",
    textDecoration: "none",
    fontWeight: "500",
    fontSize: "16px",
    transition: "color 0.2s",
    padding: "5px 0",
    position: "relative"
  };

  const userSectionStyle = {
    display: "flex",
    alignItems: "center",
    gap: "20px"
  };

  const userNameStyle = {
    fontWeight: "600",
    fontSize: "15px",
    color: "white"
  };

  const logoutButtonStyle = {
    backgroundColor: "rgba(255,255,255,0.15)",
    border: "1px solid rgba(255,255,255,0.2)",
    color: "white",
    padding: "8px 20px",
    borderRadius: "20px",
    cursor: "pointer",
    fontSize: "14px",
    fontWeight: "600",
    transition: "all 0.2s"
  };

  return (
    <nav style={navStyle}>
      {/* Esquerda: Logo e Links Principais */}
      <div style={{ display: "flex", alignItems: "center", gap: "20px" }}>
        <button className="hamburger-btn" onClick={toggleSidebar}>
          ☰
        </button>
        <Link to="/" style={logoStyle}>
          RUNSTREET 🏃
        </Link>
        
        <div style={linkContainerStyle} className="nav-links-desktop">
          <Link to="/races" style={linkStyle}>Corridas</Link>
          {user && (
            <Link to="/my-races" style={linkStyle}>Minhas Corridas</Link>
          )}
        </div>
      </div>

      {/* Direita: Usuário e Ações */}
      <div style={userSectionStyle}>
        {user ? (
          <>
            <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", lineHeight: "1.2" }}>
              <span style={{ fontSize: "12px", opacity: 0.8 }}>Olá,</span>
              <span style={userNameStyle}>{user.name}</span>
            </div>
            <button 
              onClick={handleLogout} 
              style={logoutButtonStyle}
              onMouseOver={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.25)";
                e.target.style.transform = "translateY(-1px)";
              }}
              onMouseOut={(e) => {
                e.target.style.backgroundColor = "rgba(255,255,255,0.15)";
                e.target.style.transform = "translateY(0)";
              }}
            >
              Sair
            </button>
          </>
        ) : (
          <div style={{ display: "flex", gap: "15px" }}>
            <Link to="/login" style={{ ...linkStyle, color: "white" }}>Entrar</Link>
            <Link to="/register" style={{ 
              ...logoutButtonStyle, 
              backgroundColor: "white", 
              color: "#1e3c72", 
              textDecoration: "none" 
            }}>
              Cadastrar
            </Link>
          </div>
        )}
      </div>
    </nav>
  );
}

export default Navbar;
