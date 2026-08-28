package com.example.Cashier_service.entity;

import com.example.Cashier_service.enums.InvoiceStatus;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;


@Entity
@Table(name = "invoices")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Invoice {


    /* =========================================================
       ID
       ========================================================= */

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    /* =========================================================
       INVOICE REFERENCE
       ========================================================= */

    @Column(
            name = "invoice_reference",
            nullable = false,
            unique = true,
            length = 50
    )
    private String invoiceReference;


    /* =========================================================
       ORDER

       Order and Invoice belong to the SAME microservice,
       therefore a JPA relation is acceptable.
       ========================================================= */

    @OneToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "order_id",
            nullable = false,
            unique = true
    )
    private Order order;


    /* =========================================================
       TOTAL
       ========================================================= */

    @Column(
            name = "total_price",
            nullable = false,
            precision = 12,
            scale = 2
    )
    private BigDecimal totalPrice;


    /* =========================================================
       DATES
       ========================================================= */

    @Column(
            name = "created_at",
            nullable = false
    )
    private LocalDateTime createdAt;


    @Column(name = "ready_at")
    private LocalDateTime readyAt;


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
    private InvoiceStatus status =
            InvoiceStatus.READY;


    /* =========================================================
       INVOICE LINES
       ========================================================= */

    @Builder.Default
    @OneToMany(
            mappedBy = "invoice",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<InvoiceLine> lines =
            new ArrayList<>();


    /* =========================================================
       HELPERS
       ========================================================= */

    public void addLine(
            InvoiceLine line
    ) {

        lines.add(line);

        line.setInvoice(this);
    }


    public void removeLine(
            InvoiceLine line
    ) {

        lines.remove(line);

        line.setInvoice(null);
    }
}
