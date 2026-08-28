package com.example.Cashier_service.client;

import com.example.Cashier_service.dto.external.ClientResponse;

import org.springframework.cloud.openfeign.FeignClient;

import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;


@FeignClient(
        name = "client-service"
)
public interface ClientServiceClient {


    /* =========================================================
       GET CLIENT BY ID
       ========================================================= */

    @GetMapping("/api/clients/{clientId}")
    ClientResponse getClientById(

            @PathVariable("clientId")
            Long clientId
    );


    /* =========================================================
       CREATE ANONYMOUS CLIENT
       ========================================================= */

    @PostMapping("/api/clients/anonymous")
    ClientResponse createAnonymousClient();
}