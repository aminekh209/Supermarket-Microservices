package com.example.Cashier_service.dto.order;

import com.example.Cashier_service.enums.ClientMode;
import com.example.Cashier_service.enums.OrderStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;
import java.util.List;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class OrderResponse {

    private Long id;

    private String orderReference;


    /* CLIENT */

    private Long clientId;

    private String clientReference;

    private String fidelityCardReference;

    private ClientMode clientType;


    /* STOCK */

    private Long stockId;


    /* DATES */

    private LocalDateTime createdAt;

    private LocalDateTime confirmedAt;


    /* ORDER */

    private BigDecimal totalPrice;

    private OrderStatus status;


    /* CART */

    private List<OrderItemResponse> items;
}