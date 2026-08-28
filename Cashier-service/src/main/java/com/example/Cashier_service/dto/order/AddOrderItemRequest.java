package com.example.Cashier_service.dto.order;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Positive;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class AddOrderItemRequest {

    @NotNull(
            message = "Product id is required."
    )
    private Long productId;


    @NotNull(
            message = "Quantity is required."
    )
    @Positive(
            message = "Quantity must be greater than zero."
    )
    private Integer quantity;
}