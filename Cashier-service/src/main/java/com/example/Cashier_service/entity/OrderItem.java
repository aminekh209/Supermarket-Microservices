package com.example.Cashier_service.entity;

import jakarta.persistence.*;

import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;


@Entity
@Table(name = "order_items")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class OrderItem {


    /* =========================================================
       ID
       ========================================================= */

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    /* =========================================================
       REFERENCE
       ========================================================= */

    @Column(
            name = "order_item_reference",
            nullable = false,
            unique = true,
            length = 50
    )
    private String orderItemReference;


    /* =========================================================
       ORDER
       ========================================================= */

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(
            name = "order_id",
            nullable = false
    )
    private Order order;


    /* =========================================================
       PRODUCT

       Product belongs to Inventory Service.
       ========================================================= */

    @Column(
            name = "product_id",
            nullable = false
    )
    private Long productId;


    /*
     * Snapshot of product name.
     *
     * Even if the product is renamed later in Inventory,
     * an old order can still show the original product name.
     */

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
       TOTAL PRICE
       ========================================================= */

    @Builder.Default
    @Column(
            name = "total_price",
            nullable = false,
            precision = 12,
            scale = 2
    )
    private BigDecimal totalPrice =
            BigDecimal.ZERO;


    /* =========================================================
       CALCULATE TOTAL
       ========================================================= */

    public void calculateTotalPrice() {

        if (
                unitPrice == null ||
                        quantity == null
        ) {

            totalPrice =
                    BigDecimal.ZERO;

            return;
        }


        totalPrice =
                unitPrice.multiply(
                        BigDecimal.valueOf(quantity)
                );
    }
}
