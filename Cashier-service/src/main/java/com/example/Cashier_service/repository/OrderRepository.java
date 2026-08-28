package com.example.Cashier_service.repository;

import com.example.Cashier_service.entity.Order;
import com.example.Cashier_service.enums.OrderStatus;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface OrderRepository
        extends JpaRepository<Order, Long> {


    Optional<Order> findByOrderReference(
            String orderReference
    );


    boolean existsByOrderReference(
            String orderReference
    );


    List<Order> findByClientId(
            Long clientId
    );


    List<Order> findByStatus(
            OrderStatus status
    );


    List<Order> findAllByOrderByCreatedAtDesc();
}