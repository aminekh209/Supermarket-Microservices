package com.example.Cashier_service.entity;

import com.example.Cashier_service.enums.PaymentMethod;
import com.example.Cashier_service.enums.PaymentStatus;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;


@Entity
@Table(name = "payments")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Payment {


    /* =========================================================
       ID
       ========================================================= */

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    /* =========================================================
       PAYMENT REFERENCE
       ========================================================= */

    @Column(
            name = "payment_reference",
            nullable = false,
            unique = true,
            length = 50
    )
    private String paymentReference;


    /* =========================================================
       INVOICE
       ========================================================= */

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "invoice_id",
            nullable = false,
            unique = true
    )
    private Invoice invoice;


    /* =========================================================
       AMOUNT
       ========================================================= */

    @Column(
            name = "amount",
            nullable = false,
            precision = 12,
            scale = 2
    )
    private BigDecimal amount;


    /* =========================================================
       PAYMENT METHOD
       ========================================================= */

    @Enumerated(EnumType.STRING)
    @Column(
            name = "payment_method",
            nullable = false,
            length = 20
    )
    private PaymentMethod method;


    /* =========================================================
       STATUS
       ========================================================= */

    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(
            name = "status",
            nullable = false,
            length = 20
    )
    private PaymentStatus status =
            PaymentStatus.PENDING;


    /* =========================================================
       PAYMENT DATE
       ========================================================= */

    @Column(name = "payment_date")
    private LocalDateTime paymentDate;
}
