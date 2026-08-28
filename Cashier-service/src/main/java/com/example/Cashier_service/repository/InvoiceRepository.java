package com.example.Cashier_service.repository;

import com.example.Cashier_service.entity.Invoice;
import com.example.Cashier_service.enums.InvoiceStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface InvoiceRepository
        extends JpaRepository<Invoice, Long> {


    Optional<Invoice> findByInvoiceReference(
            String invoiceReference
    );


    boolean existsByInvoiceReference(
            String invoiceReference
    );


    Optional<Invoice> findByOrderId(
            Long orderId
    );


    boolean existsByOrderId(
            Long orderId
    );


    List<Invoice> findByStatus(
            InvoiceStatus status
    );


    List<Invoice> findAllByOrderByCreatedAtDesc();
}