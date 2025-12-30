import { Link, useLocation } from "react-router-dom";
import maratonaVeraoImg from "../imagens/maratona_verao.png";

function Sidebar({ isOpen, closeSidebar }) {
  const location = useLocation();
  const user = JSON.parse(localStorage.getItem("user"));

  const menuItems = [
    { path: "/races", label: "Eventos", icon: "🏃" },
    ...(user ? [{ path: "/my-races", label: "Minhas Corridas", icon: "🎟️" }] : []),
    { path: "/calendar", label: "Calendário", icon: "📅" },
    { path: "/results", label: "Resultados", icon: "🏅" },
    { path: "/rules", label: "Regulamento", icon: "📜" },
    // { path: "/support", label: "Suporte", icon: "🎧" },
  ];

  // Note: Outer container styling is handled by className="sidebar-container" in App.jsx and index.css
  
  const linkStyle = (isActive) => ({
    textDecoration: "none",
    color: isActive ? "#0099ff" : "#555",
    fontWeight: "600",
    fontSize: "15px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    padding: "10px 15px",
    borderRadius: "8px",
    transition: "all 0.2s",
    backgroundColor: isActive ? "#e6f7ff" : "transparent",
    borderLeft: isActive ? "4px solid #0099ff" : "4px solid transparent"
  });

  return (
    <aside className={`sidebar-container ${isOpen ? 'open' : ''}`} style={{ minWidth: "260px", padding: "20px 15px", display: "flex", flexDirection: "column", gap: "5px" }}>
      <button className="close-sidebar-btn" onClick={closeSidebar}>×</button>
      
      <nav>
        <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
          {menuItems.map((item) => {
            const isActive = location.pathname === item.path;
            return (
              <li key={item.path} style={{ marginBottom: "4px" }}>
                <Link 
                  to={item.path} 
                  style={linkStyle(isActive)}
                  onClick={closeSidebar}
                  onMouseOver={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = "#f9f9f9";
                      e.currentTarget.style.color = "#333";
                    }
                  }}
                  onMouseOut={(e) => {
                    if (!isActive) {
                      e.currentTarget.style.backgroundColor = "transparent";
                      e.currentTarget.style.color = "#555";
                    }
                  }}
                >
                  <span style={{ fontSize: "18px", width: "24px", textAlign: "center" }}>{item.icon}</span>
                  {item.label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>

      {/* Banner Promocional Lateral (Opcional) */}
      <div style={{ 
        marginTop: "auto", 
        padding: "15px", 
        backgroundColor: "#f0f7ff", 
        borderRadius: "12px", 
        textAlign: "center",
        border: "1px dashed #0099ff"
      }}>
        <p style={{ margin: "0 0 10px 0", fontSize: "13px", color: "#0066cc", fontWeight: "bold" }}>
          Próximo Grande Evento
        </p>
        <img 
          src={maratonaVeraoImg} 
          alt="Maratona de Verão" 
          style={{ width: "100%", borderRadius: "8px", marginBottom: "5px" }} 
        />
        <p style={{ margin: 0, fontSize: "12px", color: "#555", fontWeight: "500" }}>
          Maratona de Verão<br/>Em breve!
        </p>
      </div>
    </aside>
  );
}

export default Sidebar;
