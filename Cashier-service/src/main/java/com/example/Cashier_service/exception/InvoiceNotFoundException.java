package com.example.Cashier_service.exception;

public class InvoiceNotFoundException
        extends RuntimeException {


    public InvoiceNotFoundException(
            Long invoiceId
    ) {

        super(
                "Invoice not found with id: "
                        + invoiceId
        );
    }


    public InvoiceNotFoundException(
            String message
    ) {

        super(message);
    }
}