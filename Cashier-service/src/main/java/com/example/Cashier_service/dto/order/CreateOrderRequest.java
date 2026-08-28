package com.example.Cashier_service.dto.order;

import com.example.Cashier_service.enums.ClientMode;

import jakarta.validation.constraints.NotNull;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CreateOrderRequest {

    @NotNull(
            message = "Client mode is required."
    )
    private ClientMode clientMode;


    /*
     * Required only when clientMode = LOYAL.
     *
     * For ANONYMOUS, Client-service will generate
     * the technical client.
     */
    private Long clientId;
}