package com.example.Cashier_service.dto.external;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;


@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class StockCheckRequest {

    private Long stockId;

    private Long productId;

    private Integer quantity;
}