function Footer() {
  const footerStyle = {
    backgroundColor: "#1a1a1a", // Escuro moderno
    color: "#888",
    padding: "20px 0",
    marginTop: "auto",
    borderTop: "1px solid #333",
    fontSize: "12px"
  };

  const containerStyle = {
    maxWidth: "1200px",
    margin: "0 auto",
    padding: "0 20px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    justifyContent: "center",
    gap: "10px",
    textAlign: "center"
  };

  const logoStyle = {
    color: "white",
    fontWeight: "bold",
    fontSize: "18px",
    letterSpacing: "1.5px",
    marginBottom: "0"
  };

  return (
    <footer style={footerStyle}>
      <div style={containerStyle}>
        <div>
          <span style={logoStyle}>RUNSTREET</span>
        </div>
        
        <div style={{ display: "flex", gap: "20px", fontSize: "13px" }}>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onMouseOver={(e) => e.target.style.color = "white"} onMouseOut={(e) => e.target.style.color = "#888"}>Sobre</span>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onMouseOver={(e) => e.target.style.color = "white"} onMouseOut={(e) => e.target.style.color = "#888"}>Privacidade</span>
          <span style={{ cursor: "pointer", transition: "color 0.2s" }} onMouseOver={(e) => e.target.style.color = "white"} onMouseOut={(e) => e.target.style.color = "#888"}>Termos</span>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "2px" }}>
          <p style={{ margin: 0 }}>
            Desenvolvido por <strong style={{ color: "white" }}>Jakeline Pereira</strong>
          </p>
          <span style={{ fontSize: "11px", opacity: 0.7 }}>© {new Date().getFullYear()} Todos os direitos reservados.</span>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
