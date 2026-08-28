package com.example.Cashier_service.exception;

public class InvalidInvoiceStateException
        extends RuntimeException {

    public InvalidInvoiceStateException(
            String message
    ) {

        super(message);
    }
}