package com.example.Cashier_service.dto.external;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class ClientResponse {

    private Long id;

    private String clientReference;

    private String firstName;

    private String lastName;

    private String phone;

    private String fidelityCardReference;

    private Integer fidelityCardBalance;

    private String clientType;
}