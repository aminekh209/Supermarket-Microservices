package com.example.Cashier_service.Controller;

import com.example.Cashier_service.dto.invoice.InvoiceResponse;
import com.example.Cashier_service.service.InvoiceService;

import lombok.RequiredArgsConstructor;

import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/invoices")
@RequiredArgsConstructor
public class InvoiceController {

    private final InvoiceService invoiceService;


    /* =========================================================
       GET ALL INVOICES
       ========================================================= */

    @GetMapping
    public ResponseEntity<List<InvoiceResponse>> getAllInvoices() {

        return ResponseEntity.ok(
                invoiceService.getAllInvoices()
        );
    }


    /* =========================================================
       GET INVOICE BY ID
       ========================================================= */

    @GetMapping("/{invoiceId}")
    public ResponseEntity<InvoiceResponse> getInvoiceById(

            @PathVariable
            Long invoiceId

    ) {

        return ResponseEntity.ok(
                invoiceService.getInvoiceById(
                        invoiceId
                )
        );
    }


    /* =========================================================
       GET INVOICE BY ORDER
       ========================================================= */

    @GetMapping("/order/{orderId}")
    public ResponseEntity<InvoiceResponse> getInvoiceByOrderId(

            @PathVariable
            Long orderId

    ) {

        return ResponseEntity.ok(
                invoiceService.getInvoiceByOrderId(
                        orderId
                )
        );
    }
}