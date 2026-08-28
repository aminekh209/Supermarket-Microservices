package com.example.Cashier_service.Controller;

import com.example.Cashier_service.dto.order.AddOrderItemRequest;
import com.example.Cashier_service.dto.order.CreateOrderRequest;
import com.example.Cashier_service.dto.order.OrderResponse;
import com.example.Cashier_service.dto.order.UpdateOrderItemRequest;
import com.example.Cashier_service.service.OrderService;

import jakarta.validation.Valid;

import lombok.RequiredArgsConstructor;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.annotation.*;

import java.util.List;


@RestController
@RequestMapping("/api/orders")
@RequiredArgsConstructor
public class OrderController {

    private final OrderService orderService;


    /* =========================================================
       CREATE ORDER
       ========================================================= */

    @PostMapping
    public ResponseEntity<OrderResponse> createOrder(

            @Valid
            @RequestBody
            CreateOrderRequest request

    ) {

        OrderResponse response =
                orderService.createOrder(request);


        return ResponseEntity
                .status(HttpStatus.CREATED)
                .body(response);
    }


    /* =========================================================
       GET ALL ORDERS
       ========================================================= */

    @GetMapping
    public ResponseEntity<List<OrderResponse>> getAllOrders() {

        return ResponseEntity.ok(
                orderService.getAllOrders()
        );
    }


    /* =========================================================
       GET ORDER BY ID
       ========================================================= */

    @GetMapping("/{orderId}")
    public ResponseEntity<OrderResponse> getOrderById(

            @PathVariable
            Long orderId

    ) {

        return ResponseEntity.ok(
                orderService.getOrderById(orderId)
        );
    }


    /* =========================================================
       ADD PRODUCT TO CART
       ========================================================= */

    @PostMapping("/{orderId}/items")
    public ResponseEntity<OrderResponse> addItem(

            @PathVariable
            Long orderId,

            @Valid
            @RequestBody
            AddOrderItemRequest request

    ) {

        return ResponseEntity.ok(
                orderService.addItem(
                        orderId,
                        request
                )
        );
    }


    /* =========================================================
       UPDATE PRODUCT QUANTITY
       ========================================================= */

    @PutMapping("/{orderId}/items/{itemId}")
    public ResponseEntity<OrderResponse> updateItem(

            @PathVariable
            Long orderId,

            @PathVariable
            Long itemId,

            @Valid
            @RequestBody
            UpdateOrderItemRequest request

    ) {

        return ResponseEntity.ok(
                orderService.updateItem(
                        orderId,
                        itemId,
                        request
                )
        );
    }


    /* =========================================================
       REMOVE PRODUCT FROM CART
       ========================================================= */

    @DeleteMapping("/{orderId}/items/{itemId}")
    public ResponseEntity<OrderResponse> removeItem(

            @PathVariable
            Long orderId,

            @PathVariable
            Long itemId

    ) {

        return ResponseEntity.ok(
                orderService.removeItem(
                        orderId,
                        itemId
                )
        );
    }


    /* =========================================================
       CONFIRM ORDER
       ========================================================= */

    @PostMapping("/{orderId}/confirm")
    public ResponseEntity<OrderResponse> confirmOrder(

            @PathVariable
            Long orderId

    ) {

        return ResponseEntity.ok(
                orderService.confirmOrder(
                        orderId
                )
        );
    }


    /* =========================================================
       CANCEL ORDER
       ========================================================= */

    @PostMapping("/{orderId}/cancel")
    public ResponseEntity<OrderResponse> cancelOrder(

            @PathVariable
            Long orderId

    ) {

        return ResponseEntity.ok(
                orderService.cancelOrder(
                        orderId
                )
        );
    }
}