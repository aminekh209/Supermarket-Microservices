package com.example.Cashier_service.entity;

import com.example.Cashier_service.enums.ClientMode;
import com.example.Cashier_service.enums.OrderStatus;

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
@Table(name = "orders")
@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
@Builder
public class Order {


    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long id;


    @Column(
            name = "order_reference",
            nullable = false,
            unique = true,
            length = 50
    )
    private String orderReference;


    /* =========================================================
       CLIENT
       ========================================================= */

    @Column(
            name = "client_id",
            nullable = false
    )
    private Long clientId;


    @Column(
            name = "client_reference",
            nullable = false,
            length = 50
    )
    private String clientReference;


    @Column(
            name = "fidelity_card_reference",
            length = 50
    )
    private String fidelityCardReference;


    @Enumerated(EnumType.STRING)
    @Column(
            name = "client_type",
            nullable = false,
            length = 20
    )
    private ClientMode clientType;


    /* =========================================================
       STOCK
       ========================================================= */

    @Column(
            name = "stock_id",
            nullable = false
    )
    private Long stockId;


    /* =========================================================
       DATES
       ========================================================= */

    @Column(
            name = "created_at",
            nullable = false
    )
    private LocalDateTime createdAt;


    @Column(
            name = "confirmed_at"
    )
    private LocalDateTime confirmedAt;


    /* =========================================================
       TOTAL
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
       STATUS
       ========================================================= */

    @Builder.Default
    @Enumerated(EnumType.STRING)
    @Column(
            name = "status",
            nullable = false,
            length = 20
    )
    private OrderStatus status =
            OrderStatus.EDITING;


    /* =========================================================
       ITEMS
       ========================================================= */

    @Builder.Default
    @OneToMany(
            mappedBy = "order",
            cascade = CascadeType.ALL,
            orphanRemoval = true
    )
    private List<OrderItem> items =
            new ArrayList<>();


    public void addItem(
            OrderItem item
    ) {

        items.add(item);

        item.setOrder(this);
    }


    public void removeItem(
            OrderItem item
    ) {

        items.remove(item);

        item.setOrder(null);
    }
}