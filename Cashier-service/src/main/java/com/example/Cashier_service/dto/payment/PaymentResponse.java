package com.example.Cashier_service.dto.payment;

import com.example.Cashier_service.enums.PaymentMethod;
import com.example.Cashier_service.enums.PaymentStatus;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.math.BigDecimal;
import java.time.LocalDateTime;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentResponse {

    private Long id;

    private String paymentReference;


    /* ORDER */

    private Long orderId;

    private String orderReference;


    /* INVOICE */

    private Long invoiceId;

    private String invoiceReference;


    /* PAYMENT */

    private BigDecimal amount;

    private PaymentMethod method;

    private PaymentStatus status;

    private LocalDateTime paymentDate;
}