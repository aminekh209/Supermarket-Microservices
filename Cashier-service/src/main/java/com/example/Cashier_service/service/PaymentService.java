package com.example.Cashier_service.service;

import com.example.Cashier_service.dto.payment.PaymentRequest;
import com.example.Cashier_service.dto.payment.PaymentResponse;

import com.example.Cashier_service.entity.Invoice;
import com.example.Cashier_service.entity.Payment;

import com.example.Cashier_service.enums.InvoiceStatus;
import com.example.Cashier_service.enums.PaymentStatus;

import com.example.Cashier_service.exception.InvoiceNotFoundException;
import com.example.Cashier_service.exception.InvalidInvoiceStateException;
import com.example.Cashier_service.exception.PaymentNotFoundException;

import com.example.Cashier_service.repository.InvoiceRepository;
import com.example.Cashier_service.repository.PaymentRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.List;
import java.util.UUID;


@Service
@RequiredArgsConstructor
@Transactional
public class PaymentService {


    private final PaymentRepository paymentRepository;

    private final InvoiceRepository invoiceRepository;




    public PaymentResponse pay(
            PaymentRequest request
    ) {


        /* =====================================================
           FIND INVOICE FROM ORDER
           ===================================================== */

        Invoice invoice =
                invoiceRepository
                        .findByOrderId(
                                request.getOrderId()
                        )
                        .orElseThrow(
                                () ->
                                        new InvoiceNotFoundException(
                                                "Invoice not found for order: "
                                                        + request.getOrderId()
                                        )
                        );



        /* =====================================================
           CHECK INVOICE STATE
           ===================================================== */

        if (
                invoice.getStatus()
                        == InvoiceStatus.PAID
        ) {

            throw new InvalidInvoiceStateException(
                    "Invoice is already paid."
            );
        }


        if (
                invoice.getStatus()
                        == InvoiceStatus.CANCELED
        ) {

            throw new InvalidInvoiceStateException(
                    "Canceled invoice cannot be paid."
            );
        }



        /* =====================================================
           CHECK EXISTING SUCCESSFUL PAYMENT
           ===================================================== */

        boolean alreadyPaid =
                paymentRepository
                        .existsByInvoiceIdAndStatus(
                                invoice.getId(),
                                PaymentStatus.SUCCESS
                        );


        if (
                alreadyPaid
        ) {

            throw new InvalidInvoiceStateException(
                    "A successful payment already exists for this invoice."
            );
        }



        /* =====================================================
           CREATE PAYMENT ATTEMPT
           ===================================================== */

        Payment payment =
                new Payment();


        payment.setPaymentReference(
                generatePaymentReference()
        );


        payment.setInvoice(
                invoice
        );


        /*
         * Le frontend ne choisit jamais le montant.
         */

        payment.setAmount(
                invoice.getTotalPrice()
        );


        payment.setMethod(
                request.getMethod()
        );


        payment.setStatus(
                PaymentStatus.PENDING
        );


        Payment savedPayment =
                paymentRepository.save(
                        payment
                );



        /*
         * IMPORTANT :
         *
         * On ne marque pas encore automatiquement SUCCESS ici.
         *
         * CASH :
         *   pourra être validé immédiatement.
         *
         * CMI :
         *   dépendra de la logique carte bancaire.
         *
         * POINTS :
         *   dépendra du Client-service.
         *
         * Et la sortie du stock dépendra d'Inventory-service.
         *
         * On implémentera ça dans l'étape Payment complète.
         */


        return toResponse(
                savedPayment
        );
    }



    /* =========================================================
       GET PAYMENT BY ID
       ========================================================= */

    @Transactional(readOnly = true)
    public PaymentResponse getPaymentById(
            Long paymentId
    ) {

        Payment payment =
                paymentRepository
                        .findById(paymentId)
                        .orElseThrow(
                                () ->
                                        new PaymentNotFoundException(
                                                paymentId
                                        )
                        );


        return toResponse(
                payment
        );
    }



    /* =========================================================
       GET PAYMENTS BY ORDER
       ========================================================= */

    @Transactional(readOnly = true)
    public List<PaymentResponse> getPaymentsByOrderId(
            Long orderId
    ) {

        return paymentRepository
                .findByInvoiceOrderIdOrderByIdDesc(
                        orderId
                )
                .stream()
                .map(this::toResponse)
                .toList();
    }



    /* =========================================================
       GET ALL PAYMENTS
       ========================================================= */

    @Transactional(readOnly = true)
    public List<PaymentResponse> getAllPayments() {

        return paymentRepository
                .findAllByOrderByIdDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }



    /* =========================================================
       ENTITY -> DTO
       ========================================================= */

    private PaymentResponse toResponse(
            Payment payment
    ) {

        PaymentResponse response =
                new PaymentResponse();


        response.setId(
                payment.getId()
        );


        response.setPaymentReference(
                payment.getPaymentReference()
        );


        response.setOrderId(
                payment.getInvoice()
                        .getOrder()
                        .getId()
        );


        response.setOrderReference(
                payment.getInvoice()
                        .getOrder()
                        .getOrderReference()
        );


        response.setInvoiceId(
                payment.getInvoice()
                        .getId()
        );


        response.setInvoiceReference(
                payment.getInvoice()
                        .getInvoiceReference()
        );


        response.setAmount(
                payment.getAmount()
        );


        response.setMethod(
                payment.getMethod()
        );


        response.setStatus(
                payment.getStatus()
        );


        response.setPaymentDate(
                payment.getPaymentDate()
        );


        return response;
    }



    /* =========================================================
       GENERATE PAYMENT REFERENCE
       ========================================================= */

    private String generatePaymentReference() {

        return "PAY-"
                + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();
    }
}