package com.example.Cashier_service.client;

import com.example.Cashier_service.dto.external.CompleteSaleRequest;
import com.example.Cashier_service.dto.external.ProductResponse;
import com.example.Cashier_service.dto.external.StockCheckRequest;
import com.example.Cashier_service.dto.external.StockCheckResponse;

import org.springframework.cloud.openfeign.FeignClient;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;

@FeignClient(
        name = "inventory-service"
)
public interface InventoryClient {

    @GetMapping("/api/products/{productId}")
    ProductResponse getProductById(
            @PathVariable("productId")
            Long productId
    );


    @PostMapping("/api/stocks/check")
    StockCheckResponse checkStock(
            @RequestBody
            StockCheckRequest request
    );


    @PostMapping("/api/stocks/complete-sale")
    void completeSale(
            @RequestBody
            CompleteSaleRequest request
    );
}
