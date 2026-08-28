package com.example.Cashier_service.service;

import com.example.Cashier_service.client.ClientServiceClient;

import com.example.Cashier_service.dto.external.ClientResponse;

import com.example.Cashier_service.dto.order.AddOrderItemRequest;
import com.example.Cashier_service.dto.order.CreateOrderRequest;
import com.example.Cashier_service.dto.order.OrderItemResponse;
import com.example.Cashier_service.dto.order.OrderResponse;

import com.example.Cashier_service.entity.Order;
import com.example.Cashier_service.dto.order.UpdateOrderItemRequest;

import com.example.Cashier_service.enums.ClientMode;
import com.example.Cashier_service.enums.OrderStatus;

import com.example.Cashier_service.exception.OrderNotFoundException;

import com.example.Cashier_service.repository.OrderRepository;

import lombok.RequiredArgsConstructor;

import org.springframework.beans.factory.annotation.Value;

import org.springframework.stereotype.Service;

import org.springframework.transaction.annotation.Transactional;

import java.math.BigDecimal;

import java.time.LocalDateTime;

import java.util.List;
import java.util.UUID;


@Service
@RequiredArgsConstructor
@Transactional
public class OrderService {


    private final OrderRepository orderRepository;

    private final ClientServiceClient clientServiceClient;


    @Value("${cashier.default-stock-id:1}")
    private Long defaultStockId;



    /* =========================================================
       CREATE ORDER
       ========================================================= */

    public OrderResponse createOrder(
            CreateOrderRequest request
    ) {


        /* =====================================================
           1. RESOLVE CLIENT
           ===================================================== */

        ClientResponse client;


        if (
                request.getClientMode()
                        == ClientMode.LOYAL
        ) {


            /*
             * Un client fidèle doit déjà exister.
             */

            if (
                    request.getClientId()
                            == null
            ) {

                throw new IllegalArgumentException(
                        "Client id is required for a loyal client."
                );
            }


            client =
                    clientServiceClient
                            .getClientById(
                                    request.getClientId()
                            );

        }

        else if (
                request.getClientMode()
                        == ClientMode.ANONYMOUS
        ) {


            /*
             * Le Client-service génère un client
             * technique anonyme avec son propre ID.
             */

            client =
                    clientServiceClient
                            .createAnonymousClient();

        }

        else {

            throw new IllegalArgumentException(
                    "Invalid client mode."
            );
        }



        /* =====================================================
           2. SECURITY CHECK

           Dans notre modèle métier, une Order ne doit
           jamais être créée sans client réel.
           ===================================================== */

        if (
                client == null ||
                        client.getId() == null ||
                        client.getClientReference() == null
        ) {

            throw new IllegalStateException(
                    "Client service returned an invalid client."
            );
        }



        /* =====================================================
           3. CREATE ORDER
           ===================================================== */

        Order order =
                new Order();


        order.setOrderReference(
                generateOrderReference()
        );


        /* =====================================================
           CLIENT SNAPSHOT
           ===================================================== */

        order.setClientId(
                client.getId()
        );


        order.setClientReference(
                client.getClientReference()
        );


        order.setFidelityCardReference(
                client.getFidelityCardReference()
        );


        order.setClientType(
                request.getClientMode()
        );



        /* =====================================================
           STOCK

           Plus tard le stock viendra de la caisse / magasin.

           Pour l'instant :
           cashier.default-stock-id=1
           ===================================================== */

        order.setStockId(
                defaultStockId
        );



        /* =====================================================
           INITIAL STATE
           ===================================================== */

        order.setCreatedAt(
                LocalDateTime.now()
        );


        order.setConfirmedAt(
                null
        );


        order.setTotalPrice(
                BigDecimal.ZERO
        );


        order.setStatus(
                OrderStatus.EDITING
        );



        /* =====================================================
           SAVE
           ===================================================== */

        Order savedOrder =
                orderRepository.save(
                        order
                );


        return toResponse(
                savedOrder
        );
    }



    /* =========================================================
       GET ORDER BY ID
       ========================================================= */

    @Transactional(readOnly = true)
    public OrderResponse getOrderById(
            Long orderId
    ) {

        Order order =
                orderRepository
                        .findById(orderId)
                        .orElseThrow(
                                () ->
                                        new OrderNotFoundException(
                                                orderId
                                        )
                        );


        return toResponse(
                order
        );
    }



    /* =========================================================
       GET ALL ORDERS
       ========================================================= */

    @Transactional(readOnly = true)
    public List<OrderResponse> getAllOrders() {

        return orderRepository
                .findAll()
                .stream()
                .map(this::toResponse)
                .toList();
    }



    /* =========================================================
       ADD ITEM

       Next step:
       connection with Inventory-service.
       ========================================================= */

    public OrderResponse addItem(
            Long orderId,
            AddOrderItemRequest request
    ) {

        return null;
    }

    /* =========================================================
   UPDATE ITEM

   We implement the business logic later
   when Inventory-service exists.
   ========================================================= */

    public OrderResponse updateItem(
            Long orderId,
            Long itemId,
            UpdateOrderItemRequest request
    ) {

        return null;
    }


/* =========================================================
   REMOVE ITEM

   We implement the business logic later
   when Inventory-service exists.
   ========================================================= */

    public OrderResponse removeItem(
            Long orderId,
            Long itemId
    ) {

        return null;
    }



    /* =========================================================
       CONFIRM ORDER

       Next step after basket implementation.
       ========================================================= */

    public OrderResponse confirmOrder(
            Long orderId
    ) {

        return null;
    }



    /* =========================================================
       CANCEL ORDER
       ========================================================= */

    public OrderResponse cancelOrder(
            Long orderId
    ) {

        return null;
    }



    /* =========================================================
       ENTITY -> DTO
       ========================================================= */

    private OrderResponse toResponse(
            Order order
    ) {

        List<OrderItemResponse> items =
                order.getItems() == null

                        ? List.of()

                        : order.getItems()
                        .stream()
                        .map(
                                item -> {

                                    OrderItemResponse response =
                                            new OrderItemResponse();


                                    response.setId(
                                            item.getId()
                                    );


                                    response.setOrderItemReference(
                                            item.getOrderItemReference()
                                    );


                                    response.setProductId(
                                            item.getProductId()
                                    );


                                    response.setProductName(
                                            item.getProductName()
                                    );


                                    response.setQuantity(
                                            item.getQuantity()
                                    );


                                    response.setUnitPrice(
                                            item.getUnitPrice()
                                    );


                                    response.setTotalPrice(
                                            item.getTotalPrice()
                                    );


                                    return response;
                                }
                        )
                        .toList();



        OrderResponse response =
                new OrderResponse();


        response.setId(
                order.getId()
        );


        response.setOrderReference(
                order.getOrderReference()
        );


        response.setClientId(
                order.getClientId()
        );


        response.setClientReference(
                order.getClientReference()
        );


        response.setFidelityCardReference(
                order.getFidelityCardReference()
        );


        response.setClientType(
                order.getClientType()
        );


        response.setStockId(
                order.getStockId()
        );


        response.setCreatedAt(
                order.getCreatedAt()
        );


        response.setConfirmedAt(
                order.getConfirmedAt()
        );


        response.setTotalPrice(
                order.getTotalPrice()
        );


        response.setStatus(
                order.getStatus()
        );


        response.setItems(
                items
        );


        return response;
    }



    /* =========================================================
       GENERATE ORDER REFERENCE
       ========================================================= */

    private String generateOrderReference() {

        return "ORD-"
                + UUID.randomUUID()
                .toString()
                .substring(0, 8)
                .toUpperCase();
    }
}