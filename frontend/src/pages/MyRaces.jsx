import { useEffect, useState } from "react";
import { api } from "../services/api";

function MyRaces() {
  const [registrations, setRegistrations] = useState([]);
  const user = JSON.parse(localStorage.getItem("user"));

  useEffect(() => {
    if (user) {
      fetchMyRaces();
    }
  }, []);

  const fetchMyRaces = async () => {
    try {
      const response = await api.get(`/registrations/my-races/${user.id}`);
      setRegistrations(response.data);
    } catch (error) {
      console.error("Erro ao buscar inscrições", error);
    }
  };

  const formatDate = (dateValue) => {
    if (!dateValue) return "";
    if (Array.isArray(dateValue)) {
      const [year, month, day] = dateValue;
      const formattedDay = String(day).padStart(2, '0');
      const formattedMonth = String(month).padStart(2, '0');
      return `${formattedDay}/${formattedMonth}/${year}`;
    }
    if (typeof dateValue === 'string' && dateValue.includes('-')) {
      const [year, month, day] = dateValue.split("-");
      return `${day}/${month}/${year}`;
    }
    return dateValue;
  };

  if (!user) return <p>Faça login para ver suas corridas.</p>;

  return (
    <div className="page-container">
      <h2 style={{ color: "#2c3e50", marginBottom: "20px" }}>Minhas Corridas</h2>
      {registrations.length > 0 ? (
        <div style={{ display: "grid", gap: "20px" }}>
          {registrations.map((reg) => (
            <div key={reg.id} style={{ 
              backgroundColor: "white", 
              padding: "20px", 
              borderRadius: "12px", 
              boxShadow: "0 2px 8px rgba(0,0,0,0.05)",
              border: "1px solid #eee",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center"
            }}>
              <div>
                <h3 style={{ margin: "0 0 10px 0", color: "#2c3e50" }}>{reg.race.name}</h3>
                <div style={{ display: "flex", gap: "15px", color: "#666", fontSize: "14px" }}>
                  <span>📅 {formatDate(reg.race.date)}</span>
                  <span>📍 {reg.race.city}</span>
                  <span>🏃 {reg.race.distanceKm}km</span>
                </div>
                <div style={{ marginTop: "10px", fontSize: "13px", color: "#888" }}>
                  Inscrito em: {new Date(reg.registrationDate).toLocaleDateString()}
                </div>
              </div>
              <div>
                <span style={{ 
                  backgroundColor: "#e6fffa", 
                  color: "#2c7a7b", 
                  padding: "5px 15px", 
                  borderRadius: "20px", 
                  fontWeight: "bold",
                  fontSize: "14px"
                }}>
                  Confirmado
                </span>
              </div>
            </div>
          ))}
        </div>
      ) : (
        <div style={{ textAlign: "center", padding: "40px", backgroundColor: "white", borderRadius: "12px" }}>
          <p style={{ color: "#666", fontSize: "18px" }}>Você ainda não se inscreveu em nenhuma corrida.</p>
        </div>
      )}
    </div>
  );
}

export default MyRaces;
