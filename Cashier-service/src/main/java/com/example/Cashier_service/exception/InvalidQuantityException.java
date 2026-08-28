package com.example.Cashier_service.exception;

public class InvalidQuantityException extends RuntimeException {

    public InvalidQuantityException(
            String productName
    ) {

        super(
                "Quantity for product '"
                        + productName
                        + "' must be greater than zero."
        );
    }
}