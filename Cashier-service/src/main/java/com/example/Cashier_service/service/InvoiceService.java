package com.example.Cashier_service.service;

import com.example.Cashier_service.dto.invoice.InvoiceResponse;

import com.example.Cashier_service.entity.Invoice;
import com.example.Cashier_service.entity.InvoiceLine;
import com.example.Cashier_service.entity.Order;
import com.example.Cashier_service.entity.OrderItem;

import com.example.Cashier_service.enums.InvoiceStatus;
import com.example.Cashier_service.enums.OrderStatus;

import com.example.Cashier_service.exception.InvoiceNotFoundException;
import com.example.Cashier_service.exception.InvalidInvoiceStateException;

import com.example.Cashier_service.repository.InvoiceRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.UUID;


@Service
@RequiredArgsConstructor
@Transactional
public class InvoiceService {


    private final InvoiceRepository invoiceRepository;



    /* =========================================================
       CREATE INVOICE FROM CONFIRMED ORDER
       ========================================================= */

    public Invoice createFromOrder(
            Order order
    ) {

        if (
                order.getStatus()
                        != OrderStatus.CONFIRMED
        ) {

            throw new InvalidInvoiceStateException(
                    "Invoice can only be created from a confirmed order."
            );
        }


        /*
         * Avoid creating two invoices for the same order.
         */

        return invoiceRepository
                .findByOrderId(order.getId())
                .orElseGet(
                        () -> createNewInvoice(order)
                );
    }



    /* =========================================================
       CREATE NEW INVOICE
       ========================================================= */

    private Invoice createNewInvoice(
            Order order
    ) {

        Invoice invoice =
                new Invoice();


        invoice.setInvoiceReference(
                generateInvoiceReference()
        );


        invoice.setOrder(
                order
        );


        invoice.setTotalPrice(
                order.getTotalPrice()
        );


        invoice.setCreatedAt(
                LocalDateTime.now()
        );


        /*
         * La commande est déjà confirmée.
         * La facture est donc prête pour le paiement.
         */

        invoice.setReadyAt(
                LocalDateTime.now()
        );


        invoice.setStatus(
                InvoiceStatus.READY
        );


        invoice.setLines(
                new ArrayList<>()
        );


        /*
         * Snapshot des produits de la commande.
         */

        for (
                OrderItem orderItem
                : order.getItems()
        ) {

            InvoiceLine line =
                    new InvoiceLine();


            line.setOrderItemReference(
                    orderItem.getOrderItemReference()
            );


            line.setProductId(
                    orderItem.getProductId()
            );


            line.setProductName(
                    orderItem.getProductName()
            );


            line.setQuantity(
                    orderItem.getQuantity()
            );


            line.setUnitPrice(
                    orderItem.getUnitPrice()
            );


            line.setTotalPrice(
                    orderItem.getTotalPrice()
            );


            invoice.addLine(
                    line
            );
        }


        return invoiceRepository.save(
                invoice
        );
    }



    /* =========================================================
       GET INVOICE BY ID
       ========================================================= */

    @Transactional(readOnly = true)
    public InvoiceResponse getInvoiceById(
            Long invoiceId
    ) {

        Invoice invoice =
                invoiceRepository
                        .findById(invoiceId)
                        .orElseThrow(
                                () ->
                                        new InvoiceNotFoundException(
                                                invoiceId
                                        )
                        );


        return toResponse(
                invoice
        );
    }



    /* =========================================================
       GET INVOICE BY ORDER
       ========================================================= */

    @Transactional(readOnly = true)
    public InvoiceResponse getInvoiceByOrderId(
            Long orderId
    ) {

        Invoice invoice =
                invoiceRepository
                        .findByOrderId(orderId)
                        .orElseThrow(
                                () ->
                                        new InvoiceNotFoundException(
                                                "Invoice not found for order: "
                                                        + orderId
                                        )
                        );


        return toResponse(
                invoice
        );
    }



    /* =========================================================
       GET ALL INVOICES
       ========================================================= */

    @Transactional(readOnly = true)
    public List<InvoiceResponse> getAllInvoices() {

        return invoiceRepository
                .findAllByOrderByCreatedAtDesc()
                .stream()
                .map(this::toResponse)
                .toList();
    }



    /* =========================================================
       ENTITY -> DTO
       ========================================================= */

    private InvoiceResponse toResponse(
            Invoice invoice
    ) {

        InvoiceResponse response =
                new InvoiceResponse();


        response.setId(
                invoice.getId()
        );


        response.setInvoiceReference(
                invoice.getInvoiceReference()
        );


        response.setOrderId(
                invoice.getOrder().getId()
        );


        response.setOrderReference(
                invoice.getOrder()
                        .getOrderReference()
        );


        response.setClientId(
                invoice.getOrder()
                        .getClientId()
        );


        response.setClientReference(
                invoice.getOrder()
                        .getClientReference()
        );


        response.setTotalPrice(
                invoice.getTotalPrice()
        );


        response.setCreatedAt(
                invoice.getCreatedAt()
        );


        response.setReadyAt(
                invoice.getReadyAt()
        );


        response.setStatus(
                invoice.getStatus()
        );


        List<InvoiceResponse.InvoiceLineResponse> lines =
                invoice.getLines()
                        .stream()
                        .map(
                                line -> {

                                    InvoiceResponse.InvoiceLineResponse dto =
                                            new InvoiceResponse.InvoiceLineResponse();


                                    dto.setId(
                                            line.getId()
                                    );


                                    dto.setOrderItemReference(
                                            line.getOrderItemReference()
                                    );


                                    dto.setProductId(
                                            line.getProductId()
                                    );


                                    dto.setProductName(
                                            line.getProductName()
                                    );


                                    dto.setQuantity(
                                            line.getQuantity()
                                    );


                                    dto.setUnitPrice(
                                            line.getUnitPrice()
                                    );


                                    dto.setTotalPrice(
                                            line.getTotalPrice()
                                    );


                                    return dto;
                                }
                        )
                        .toList();


        response.setLines(
                lines
        );


        return response;
    }



    /* =========================================================
       GENERATE REFERENCE
       ========================================================= */

    private String generateInvoiceReference() {

        return "INV-"
                + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();
    }
}