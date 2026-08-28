package com.example.Cashier_service;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

import org.springframework.cloud.openfeign.EnableFeignClients;

@SpringBootApplication
@EnableFeignClients
public class CashierServiceApplication {

    public static void main(String[] args) {

        SpringApplication.run(
                CashierServiceApplication.class,
                args
        );
    }
}
