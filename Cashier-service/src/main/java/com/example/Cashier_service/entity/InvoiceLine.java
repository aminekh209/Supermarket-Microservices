package com.example.Cashier_service.entity;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;


@Entity
@Table(name = "invoice_lines")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class InvoiceLine {


    /* =========================================================
       ID
       ========================================================= */

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    /* =========================================================
       INVOICE
       ========================================================= */

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "invoice_id",
            nullable = false
    )
    private Invoice invoice;


    /* =========================================================
       ORIGINAL ORDER ITEM REFERENCE
       ========================================================= */

    @Column(
            name = "order_item_reference",
            length = 50
    )
    private String orderItemReference;


    /* =========================================================
       PRODUCT SNAPSHOT
       ========================================================= */

    @Column(
            name = "product_id",
            nullable = false
    )
    private Long productId;


    @Column(
            name = "product_name",
            nullable = false,
            length = 150
    )
    private String productName;


    /* =========================================================
       QUANTITY
       ========================================================= */

    @Column(
            name = "quantity",
            nullable = false
    )
    private Integer quantity;


    /* =========================================================
       UNIT PRICE
       ========================================================= */

    @Column(
            name = "unit_price",
            nullable = false,
            precision = 12,
            scale = 2
    )
    private BigDecimal unitPrice;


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
}
