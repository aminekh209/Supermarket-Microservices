package com.example.Cashier_service.dto.invoice;

import com.example.Cashier_service.enums.InvoiceStatus;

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
public class InvoiceResponse {

    private Long id;

    private String invoiceReference;


    /* ORDER */

    private Long orderId;

    private String orderReference;


    /* CLIENT SNAPSHOT THROUGH ORDER */

    private Long clientId;

    private String clientReference;


    /* INVOICE */

    private BigDecimal totalPrice;

    private LocalDateTime createdAt;

    private LocalDateTime readyAt;

    private InvoiceStatus status;


    private List<InvoiceLineResponse> lines;



    /* =========================================================
       INVOICE LINE RESPONSE
       ========================================================= */

    @Getter
    @Setter
    @NoArgsConstructor
    @AllArgsConstructor
    public static class InvoiceLineResponse {

        private Long id;

        private String orderItemReference;

        private Long productId;

        private String productName;

        private Integer quantity;

        private BigDecimal unitPrice;

        private BigDecimal totalPrice;
    }
}