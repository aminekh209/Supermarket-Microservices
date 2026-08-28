package com.example.Cashier_service.repository;

import com.example.Cashier_service.entity.Payment;
import com.example.Cashier_service.enums.PaymentMethod;
import com.example.Cashier_service.enums.PaymentStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface PaymentRepository
        extends JpaRepository<Payment, Long> {


    Optional<Payment> findByPaymentReference(
            String paymentReference
    );


    boolean existsByPaymentReference(
            String paymentReference
    );


    List<Payment> findByInvoiceIdOrderByIdDesc(
            Long invoiceId
    );


    List<Payment> findByInvoiceOrderIdOrderByIdDesc(
            Long orderId
    );


    Optional<Payment>
    findFirstByInvoiceIdAndStatusOrderByIdDesc(

            Long invoiceId,

            PaymentStatus status
    );


    boolean existsByInvoiceIdAndStatus(

            Long invoiceId,

            PaymentStatus status
    );


    List<Payment> findByStatus(
            PaymentStatus status
    );


    List<Payment> findByMethod(
            PaymentMethod method
    );


    List<Payment> findAllByOrderByIdDesc();
}