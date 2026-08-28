package com.example.Cashier_service.dto.payment;

import com.example.Cashier_service.enums.PaymentMethod;

import jakarta.validation.constraints.NotNull;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class PaymentRequest {

    @NotNull(
            message = "Order id is required."
    )
    private Long orderId;


    @NotNull(
            message = "Payment method is required."
    )
    private PaymentMethod method;
}