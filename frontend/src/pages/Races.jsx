import { useEffect, useState } from "react";
import { api } from "../services/api";

function Races() {
  const [races, setRaces] = useState([]);
  const [selectedRace, setSelectedRace] = useState(null);
  
  // Filtros
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedDistance, setSelectedDistance] = useState("all");

  // Controle de passos do modal
  const [step, setStep] = useState("SHIRT");
  const [shirtConfirmed, setShirtConfirmed] = useState(false);
  
  // Dados do formulário
  const [tShirtSize, setTShirtSize] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("");
  
  const user = JSON.parse(localStorage.getItem("user"));

  const mockRaces = [
    { 
      id: "1", 
      name: "Volta da Pampulha", 
      distanceKm: 18, 
      price: 89.90, 
      city: "Belo Horizonte", 
      date: "2025-06-12",
      level: "Avançado",
      badgeColor: "#dc3545" 
    },
    { 
      id: "2", 
      name: "Maratona do Rio", 
      distanceKm: 42, 
      price: 129.90, 
      city: "Rio de Janeiro", 
      date: "2025-07-20",
      level: "Avançado",
      badgeColor: "#dc3545", 
      popular: true
    },
    { 
      id: "3", 
      name: "Corrida de São Silvestre", 
      distanceKm: 15, 
      price: 150.00, 
      city: "São Paulo", 
      date: "2025-12-31",
      level: "Intermediário",
      badgeColor: "#ffc107" 
    },
  ];

  const formatDate = (dateValue) => {
    if (!dateValue) return "";
    
    // Se for array [ano, mes, dia] (padrão Java LocalDate sem formatação)
    if (Array.isArray(dateValue)) {
      const [year, month, day] = dateValue;
      // Garante que dia e mês tenham 2 dígitos
      const formattedDay = String(day).padStart(2, '0');
      const formattedMonth = String(month).padStart(2, '0');
      return `${formattedDay}/${formattedMonth}/${year}`;
    }
    
    // Se for string "yyyy-mm-dd"
    if (typeof dateValue === 'string' && dateValue.includes('-')) {
      const [year, month, day] = dateValue.split("-");
      return `${day}/${month}/${year}`;
    }

    return dateValue; // Retorna como está se não reconhecer
  };

  useEffect(() => {
    fetchRaces();
  }, []);

  const fetchRaces = async () => {
    try {
      const response = await api.get("/races");
      // Verifica se response.data é realmente um array antes de tentar fazer map
      if (response.data && Array.isArray(response.data) && response.data.length > 0) {
        // Mapeia os dados do backend para garantir que tenham as propriedades necessárias para a UI
        const mappedRaces = response.data.map(race => ({
          ...race,
          // Garante valores padrão se faltarem no backend
          price: race.price || 0,
          level: race.level || (race.distanceKm <= 5 ? "Iniciante" : race.distanceKm <= 10 ? "Intermediário" : "Avançado"),
          badgeColor: race.badgeColor || (race.distanceKm <= 5 ? "#28a745" : race.distanceKm <= 10 ? "#ffc107" : "#dc3545"),
          // Se o backend mandar popular como null, define false
          popular: race.popular || false
        }));
        setRaces(mappedRaces);
      } else {
        console.warn("API retornou dados vazios ou formato inválido:", response.data);
        setRaces(mockRaces);
      }
    } catch (error) {
      console.error("Erro ao buscar corridas", error);
      setRaces(mockRaces);
    }
  };

  const filteredRaces = races.filter(race => {
    const matchesSearch = race.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          race.city.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesDistance = selectedDistance === "all" || race.distanceKm.toString() === selectedDistance;
    return matchesSearch && matchesDistance;
  });

  const handleOpenModal = (race) => {
    setSelectedRace(race);
    if (!user) {
      setStep("AUTH_CHOICE");
    } else {
      setStep("SHIRT");
    }
    setShirtConfirmed(false);
    setTShirtSize("");
    setPaymentMethod("");
  };

  const handleConfirmShirt = () => {
    if (!tShirtSize) {
      alert("Por favor, selecione um tamanho de camisa.");
      return;
    }
    setShirtConfirmed(true);
  };

  const handleNextStep = () => {
    setStep("PAYMENT");
  };

  const handleConfirmRegister = async () => {
    if (!paymentMethod) {
      alert("Por favor, selecione um método de pagamento.");
      return;
    }

    try {
      await api.post("/registrations", { 
        userId: user.id, 
        raceId: selectedRace.id,
        tShirtSize: tShirtSize,
        paymentMethod: paymentMethod
      });
      setStep("SUCCESS");
    } catch (error) {
      alert("Erro ao inscrever: " + (error.response?.data?.message || error.message));
    }
  };

  const handleCloseModal = () => {
    setSelectedRace(null);
  };

  const cardStyle = {
    backgroundColor: "white",
    borderRadius: "12px",
    padding: "25px",
    marginBottom: "20px",
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    boxShadow: "0 4px 12px rgba(0,0,0,0.08)",
    border: "1px solid #f0f0f0",
    transition: "transform 0.2s, box-shadow 0.2s",
    cursor: "pointer",
    position: "relative",
    overflow: "hidden"
  };

  const badgeStyle = (color) => ({
    backgroundColor: color,
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    textTransform: "uppercase",
    display: "inline-block",
    marginBottom: "10px"
  });

  const popularBadgeStyle = {
    position: "absolute",
    top: "15px",
    right: "15px",
    backgroundColor: "#ff9800",
    color: "white",
    padding: "4px 12px",
    borderRadius: "20px",
    fontSize: "12px",
    fontWeight: "bold",
    boxShadow: "0 2px 5px rgba(0,0,0,0.2)"
  };

  const buttonStyle = {
    backgroundColor: "#0099ff",
    color: "white",
    border: "none",
    padding: "12px 30px",
    borderRadius: "30px",
    cursor: "pointer",
    fontWeight: "bold",
    fontSize: "16px",
    marginTop: "10px",
    transition: "background-color 0.2s"
  };

  // Styles do Modal (mantidos)
  const secondaryButtonStyle = {
    padding: "10px 20px",
    borderRadius: "25px",
    border: "1px solid #ccc",
    background: "white",
    cursor: "pointer",
    fontWeight: "bold",
    color: "#666",
    marginTop: "10px"
  };

  return (
    <div className="page-container races-grid">
      
      {/* Coluna Principal: Filtros e Lista de Corridas */}
      <div>
        <h2 style={{ color: "#2c3e50", marginBottom: "20px", textTransform: "uppercase", letterSpacing: "1px" }}>
          Próximos Eventos
        </h2>

        {/* Barra de Filtros */}
        <div style={{ backgroundColor: "white", padding: "20px", borderRadius: "12px", boxShadow: "0 2px 8px rgba(0,0,0,0.05)", marginBottom: "30px", display: "flex", gap: "15px", flexWrap: "wrap" }}>
          <div style={{ flex: 1, minWidth: "200px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#666", marginBottom: "5px" }}>BUSCAR</label>
            <input 
              type="text" 
              placeholder="Nome ou Cidade..." 
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd", margin: 0 }}
            />
          </div>
          <div style={{ width: "150px" }}>
            <label style={{ display: "block", fontSize: "12px", fontWeight: "bold", color: "#666", marginBottom: "5px" }}>DISTÂNCIA</label>
            <select 
              value={selectedDistance} 
              onChange={(e) => setSelectedDistance(e.target.value)}
              style={{ width: "100%", padding: "10px", borderRadius: "8px", border: "1px solid #ddd", margin: 0 }}
            >
              <option value="all">Todas</option>
              <option value="3">3km</option>
              <option value="5">5km</option>
              <option value="10">10km</option>
            </select>
          </div>
        </div>
        
        {/* Lista de Cards */}
        <div style={{ display: "flex", flexDirection: "column", gap: "20px" }}>
          {filteredRaces.length > 0 ? (
            filteredRaces.map((race) => (
              <div 
                key={race.id} 
                style={cardStyle}
                onClick={() => handleOpenModal(race)}
                onMouseOver={(e) => {
                  e.currentTarget.style.transform = "translateY(-4px)";
                  e.currentTarget.style.boxShadow = "0 12px 24px rgba(0,0,0,0.12)";
                }}
                onMouseOut={(e) => {
                  e.currentTarget.style.transform = "translateY(0)";
                  e.currentTarget.style.boxShadow = "0 4px 12px rgba(0,0,0,0.08)";
                }}
              >
                {race.popular && <div style={popularBadgeStyle}>★ Mais Popular</div>}
                
                <div style={{ flex: 1 }}>
                  <h3 style={{ margin: "5px 0", color: "#2c3e50", fontSize: "22px" }}>{race.name}</h3>
                  
                  <div style={{ display: "flex", gap: "20px", color: "#666", fontSize: "14px", marginTop: "15px" }}>
                    <span>📅 {formatDate(race.date)}</span>
                    <span>📍 {race.city}</span>
                    <span>🏃 {race.distanceKm}km</span>
                  </div>
                </div>

                <div>
                  <button 
                    style={buttonStyle}
                    onMouseOver={(e) => e.target.style.backgroundColor = "#0077cc"}
                    onMouseOut={(e) => e.target.style.backgroundColor = "#0099ff"}
                  >
                    Inscrever-se
                  </button>
                </div>
              </div>
            ))
          ) : (
            <p style={{ textAlign: "center", color: "#666", marginTop: "20px" }}>Nenhuma corrida encontrada.</p>
          )}
        </div>
      </div>

      {/* Coluna Lateral (Sidebar Widgets) */}
      <aside>
        {/* Widget de Perfil (se logado) */}
        {user && (
          <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)", marginBottom: "20px", textAlign: "center" }}>
            <div style={{ width: "80px", height: "80px", borderRadius: "50%", backgroundColor: "#e6f7ff", color: "#0099ff", fontSize: "30px", fontWeight: "bold", display: "flex", alignItems: "center", justifyContent: "center", margin: "0 auto 15px" }}>
              {user.name.charAt(0)}
            </div>
            <h3 style={{ margin: "0 0 5px 0", color: "#333" }}>{user.name}</h3>
            <p style={{ margin: 0, color: "#666", fontSize: "14px" }}>Atleta Amador</p>
            <div style={{ display: "flex", justifyContent: "space-around", marginTop: "20px", borderTop: "1px solid #eee", paddingTop: "15px" }}>
              <div>
                <strong style={{ display: "block", color: "#333", fontSize: "18px" }}>0</strong>
                <span style={{ fontSize: "12px", color: "#888" }}>Corridas</span>
              </div>
              <div>
                <strong style={{ display: "block", color: "#333", fontSize: "18px" }}>0km</strong>
                <span style={{ fontSize: "12px", color: "#888" }}>Total</span>
              </div>
            </div>
          </div>
        )}

        {/* Widget de Notícias */}
        <div style={{ backgroundColor: "white", padding: "25px", borderRadius: "12px", boxShadow: "0 4px 12px rgba(0,0,0,0.05)" }}>
          <h3 style={{ margin: "0 0 15px 0", color: "#333", fontSize: "18px", borderBottom: "2px solid #f0f0f0", paddingBottom: "10px" }}>
            📢 Últimas Notícias
          </h3>
          <ul style={{ listStyle: "none", padding: 0, margin: 0 }}>
            <li style={{ marginBottom: "15px" }}>
              <a href="#" style={{ textDecoration: "none", color: "#444", fontWeight: "600", fontSize: "14px", display: "block", marginBottom: "5px" }}>
                Novas datas para o circuito de verão!
              </a>
              <span style={{ fontSize: "12px", color: "#999" }}>Há 2 dias</span>
            </li>
            <li style={{ marginBottom: "15px" }}>
              <a href="#" style={{ textDecoration: "none", color: "#444", fontWeight: "600", fontSize: "14px", display: "block", marginBottom: "5px" }}>
                Dicas de nutrição para maratonistas
              </a>
              <span style={{ fontSize: "12px", color: "#999" }}>Há 5 dias</span>
            </li>
            <li>
              <a href="#" style={{ textDecoration: "none", color: "#444", fontWeight: "600", fontSize: "14px", display: "block", marginBottom: "5px" }}>
                Confira o resultado da última etapa
              </a>
              <span style={{ fontSize: "12px", color: "#999" }}>Há 1 semana</span>
            </li>
          </ul>
        </div>
      </aside>

      {/* Modal Multi-Passos (Mantido igual) */}
      {selectedRace && (
        <div style={{
          position: "fixed",
          top: 0, left: 0, right: 0, bottom: 0,
          backgroundColor: "rgba(0,0,0,0.6)",
          backdropFilter: "blur(3px)",
          display: "flex",
          justifyContent: "center",
          alignItems: "center",
          zIndex: 1000
        }} onClick={handleCloseModal}>
          <div style={{
            backgroundColor: "white",
            padding: "30px",
            borderRadius: "15px",
            width: "450px",
            maxWidth: "90%",
            boxShadow: "0 10px 25px rgba(0,0,0,0.2)",
            color: "#333"
          }} onClick={(e) => e.stopPropagation()}>
            
            {step !== "SUCCESS" && step !== "AUTH_CHOICE" && (
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", borderBottom: "1px solid #eee", paddingBottom: "15px", marginBottom: "20px" }}>
                <h3 style={{ margin: 0, color: "#2c3e50" }}>
                  {step === "SHIRT" ? "Passo 1: Kit Atleta" : "Passo 2: Pagamento"}
                </h3>
                <button onClick={handleCloseModal} style={{ background: "none", border: "none", fontSize: "20px", color: "#999", padding: 0 }}>×</button>
              </div>
            )}

            {step === "AUTH_CHOICE" && (
              <div style={{ textAlign: "center", padding: "10px" }}>
                 <div style={{ display: "flex", justifyContent: "flex-end", marginBottom: "10px" }}>
                    <button onClick={handleCloseModal} style={{ background: "none", border: "none", fontSize: "24px", color: "#999", padding: 0, cursor: "pointer" }}>×</button>
                 </div>
                 <h2 style={{ color: "#2c3e50", marginBottom: "10px" }}>Você não está logado!</h2>
                 <p style={{ color: "#666", marginBottom: "30px" }}>Para se inscrever na corrida <strong>{selectedRace.name}</strong>, você precisa ter uma conta.</p>
                 
                 <div style={{ display: "flex", flexDirection: "column", gap: "15px" }}>
                    <button 
                      onClick={() => window.location.href = "/login"}
                      style={{ ...buttonStyle, width: "100%", marginTop: 0 }}
                    >
                      Já tenho conta (Entrar)
                    </button>
                    <button 
                      onClick={() => window.location.href = "/register"}
                      style={{ ...secondaryButtonStyle, width: "100%", marginTop: 0, border: "2px solid #0099ff", color: "#0099ff" }}
                    >
                      Criar nova conta
                    </button>
                 </div>
              </div>
            )}

            {step !== "SUCCESS" && step !== "AUTH_CHOICE" && (
              <p style={{ marginBottom: "20px", fontSize: "16px" }}>
                Inscrição para: <strong style={{ color: "#0099ff" }}>{selectedRace.name}</strong>
              </p>
            )}

            {step === "SHIRT" && (
              <>
                <label style={{ display: "block", marginBottom: "8px", fontWeight: "600", color: "#555" }}>
                  Tamanho da Camisa:
                </label>
                <select 
                  value={tShirtSize} 
                  onChange={(e) => setTShirtSize(e.target.value)}
                  disabled={shirtConfirmed}
                  style={{ width: "100%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd", fontSize: "16px", backgroundColor: shirtConfirmed ? "#f9f9f9" : "white" }}
                >
                  <option value="">Selecione o tamanho...</option>
                  <option value="Baby Look">Baby Look</option>
                  <option value="P Normal">P Normal</option>
                  <option value="M Normal">M Normal</option>
                  <option value="G Normal">G Normal</option>
                  <option value="GG Normal">GG Normal</option>
                </select>

                {!shirtConfirmed ? (
                  <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", marginTop: "20px" }}>
                    <button onClick={handleCloseModal} style={secondaryButtonStyle}>Cancelar</button>
                    <button onClick={handleConfirmShirt} style={buttonStyle}>Confirmar Camisa</button>
                  </div>
                ) : (
                  <div style={{ marginTop: "20px", animation: "fadeIn 0.5s" }}>
                    <div style={{ padding: "15px", backgroundColor: "#e6fffa", border: "1px solid #b2f5ea", borderRadius: "8px", color: "#2c7a7b", marginBottom: "20px", textAlign: "center" }}>
                      ✅ Tamanho confirmado!
                    </div>
                    <div style={{ display: "flex", justifyContent: "center" }}>
                      <button onClick={handleNextStep} style={{ ...buttonStyle, width: "100%", backgroundColor: "#28a745" }}>
                        Ir para Pagamento →
                      </button>
                    </div>
                    <div style={{ textAlign: "center", marginTop: "10px" }}>
                        <button onClick={() => setShirtConfirmed(false)} style={{ background: "none", border: "none", color: "#666", textDecoration: "underline", fontSize: "12px", padding: 0 }}>
                            Alterar tamanho
                        </button>
                    </div>
                  </div>
                )}
              </>
            )}

            {step === "PAYMENT" && (
              <>
                <label style={{ display: "block", marginBottom: "15px", fontWeight: "600", color: "#555" }}>
                  Escolha como pagar:
                </label>
                
                <div style={{ display: "flex", gap: "15px", marginBottom: "25px" }}>
                  <button
                    onClick={() => setPaymentMethod("PIX")}
                    style={{
                      flex: 1,
                      padding: "15px",
                      borderRadius: "10px",
                      border: paymentMethod === "PIX" ? "2px solid #0099ff" : "1px solid #ddd",
                      backgroundColor: paymentMethod === "PIX" ? "#e6f7ff" : "white",
                      color: paymentMethod === "PIX" ? "#0099ff" : "#555",
                      fontWeight: "bold",
                      cursor: "pointer",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: "5px"
                    }}
                  >
                    <span style={{fontSize: "24px"}}>💠</span>
                    PIX
                  </button>
                  <button
                    onClick={() => setPaymentMethod("CARTAO")}
                    style={{
                      flex: 1,
                      padding: "15px",
                      borderRadius: "10px",
                      border: paymentMethod === "CARTAO" ? "2px solid #0099ff" : "1px solid #ddd",
                      backgroundColor: paymentMethod === "CARTAO" ? "#e6f7ff" : "white",
                      color: paymentMethod === "CARTAO" ? "#0099ff" : "#555",
                      fontWeight: "bold",
                      cursor: "pointer",
                      display: "flex", flexDirection: "column", alignItems: "center", gap: "5px"
                    }}
                  >
                    <span style={{fontSize: "24px"}}>💳</span>
                    Cartão
                  </button>
                </div>

                {paymentMethod === "PIX" && (
                  <div style={{ textAlign: "center", marginBottom: "25px", padding: "20px", background: "#f8f9fa", borderRadius: "10px", border: "1px dashed #ccc" }}>
                    <p style={{marginBottom: "10px", fontWeight: "bold", color: "#333"}}>Use a chave abaixo:</p>
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: "10px" }}>
                        <code style={{display: "block", padding: "10px 20px", background: "white", fontSize: "16px", borderRadius: "5px", border: "1px solid #eee"}}>12.345.678/0001-99</code>
                    </div>
                    <p style={{fontSize: "13px", color: "#666", marginTop: "10px"}}>Pagamento aprovado na hora!</p>
                  </div>
                )}

                {paymentMethod === "CARTAO" && (
                  <div style={{ marginBottom: "25px", padding: "20px", background: "#f8f9fa", borderRadius: "10px" }}>
                    <input type="text" placeholder="Número do Cartão" style={{ width: "100%", padding: "12px", marginBottom: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
                    <div style={{ display: "flex", gap: "10px" }}>
                      <input type="text" placeholder="MM/AA" style={{ width: "50%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
                      <input type="text" placeholder="CVV" style={{ width: "50%", padding: "12px", borderRadius: "8px", border: "1px solid #ddd" }} />
                    </div>
                    <input type="text" placeholder="Nome no Cartão" style={{ width: "100%", padding: "12px", marginTop: "10px", borderRadius: "8px", border: "1px solid #ddd" }} />
                  </div>
                )}

                <div style={{ display: "flex", gap: "10px", justifyContent: "flex-end", borderTop: "1px solid #eee", paddingTop: "20px" }}>
                  <button 
                    onClick={() => setStep("SHIRT")}
                    style={secondaryButtonStyle}
                  >
                    Voltar
                  </button>
                  <button 
                    onClick={handleConfirmRegister}
                    style={{ ...buttonStyle, backgroundColor: "#28a745", marginTop: "10px" }}
                  >
                    Pagar e Finalizar
                  </button>
                </div>
              </>
            )}

            {step === "SUCCESS" && (
              <div style={{ textAlign: "center", padding: "20px 0" }}>
                <div style={{ fontSize: "60px", marginBottom: "20px" }}>🎉</div>
                <h2 style={{ color: "#28a745", marginBottom: "15px" }}>Sucesso!</h2>
                <p style={{ fontSize: "18px", color: "#555", marginBottom: "30px" }}>
                  Sua inscrição e pagamento foram confirmados. Prepare-se para correr!
                </p>
                <button 
                  onClick={handleCloseModal}
                  style={{ ...buttonStyle, width: "100%", backgroundColor: "#0099ff" }}
                >
                  Fechar
                </button>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}

export default Races;
