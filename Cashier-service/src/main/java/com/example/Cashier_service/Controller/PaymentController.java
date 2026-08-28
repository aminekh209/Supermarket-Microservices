package com.example.Cashier_service.Controller;

import com.example.Cashier_service.dto.payment.PaymentRequest;
import com.example.Cashier_service.dto.payment.PaymentResponse;
import com.example.Cashier_service.service.PaymentService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;



@RestController
@RequestMapping("/api/payments")
@RequiredArgsConstructor
public class PaymentController {

    private final PaymentService paymentService;


    /* =========================================================
       CREATE PAYMENT
       ========================================================= */

    @PostMapping
    public ResponseEntity<PaymentResponse> pay(

            @Valid
            @RequestBody
            PaymentRequest request

    ) {

        PaymentResponse response =
                paymentService.pay(
                        request
                );


        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    /* =========================================================
       GET ALL PAYMENTS
       ========================================================= */

    @GetMapping
    public ResponseEntity<List<PaymentResponse>> getAllPayments() {

        return ResponseEntity.ok(
                paymentService.getAllPayments()
        );
    }


    /* =========================================================
       GET PAYMENT BY ID
       ========================================================= */

    @GetMapping("/{paymentId}")
    public ResponseEntity<PaymentResponse> getPaymentById(

            @PathVariable
            Long paymentId

    ) {

        return ResponseEntity.ok(
                paymentService.getPaymentById(
                        paymentId
                )
        );
    }


    /* =========================================================
       GET PAYMENT BY ORDER
       ========================================================= */

    @GetMapping("/order/{orderId}")
    public ResponseEntity<List<PaymentResponse>> getPaymentsByOrderId(

            @PathVariable
            Long orderId

    ) {

        return ResponseEntity.ok(
                paymentService.getPaymentsByOrderId(
                        orderId
                )
        );
    }
}