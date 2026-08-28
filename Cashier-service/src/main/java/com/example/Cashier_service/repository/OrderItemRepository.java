package com.example.Cashier_service.repository;

import com.example.Cashier_service.entity.OrderItem;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;


@Repository
public interface OrderItemRepository
        extends JpaRepository<OrderItem, Long> {


    Optional<OrderItem> findByOrderItemReference(
            String orderItemReference
    );


    boolean existsByOrderItemReference(
            String orderItemReference
    );


    List<OrderItem> findByOrderId(
            Long orderId
    );


    Optional<OrderItem> findByIdAndOrderId(
            Long itemId,
            Long orderId
    );


    Optional<OrderItem> findByOrderIdAndProductId(
            Long orderId,
            Long productId
    );


    boolean existsByOrderIdAndProductId(
            Long orderId,
            Long productId
    );
}