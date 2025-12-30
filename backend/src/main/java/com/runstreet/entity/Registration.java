package com.runstreet.entity;

import jakarta.persistence.*;
import lombok.Data;
import java.time.LocalDateTime;
import java.util.UUID;

@Entity
@Table(name = "registros", uniqueConstraints = {
        @UniqueConstraint(columnNames = { "usuario_id", "corrida_id" })
})
@Data
public class Registration {

    @Id
    @GeneratedValue(strategy = GenerationType.UUID)
    private UUID id;

    @ManyToOne
    @JoinColumn(name = "usuario_id", nullable = false)
    private User user;

    @ManyToOne
    @JoinColumn(name = "corrida_id", nullable = false)
    private Race race;

    @Column(name = "tamanho_camisa")
    private String tShirtSize;

    @Column(name = "metodo_pagamento")
    private String paymentMethod; // PIX, CARTAO

    @Column(name = "status_pagamento")
    private String paymentStatus; // PENDENTE, PAGO

    @Column(name = "data_registro")
    private LocalDateTime registrationDate;

    @PrePersist
    protected void onCreate() {
        registrationDate = LocalDateTime.now();
        if (paymentStatus == null) {
            paymentStatus = "PAGO"; // Simplificação para o MVP: assumir pago ao finalizar
        }
    }
}
