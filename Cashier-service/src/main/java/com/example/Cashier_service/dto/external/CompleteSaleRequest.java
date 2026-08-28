package com.example.Cashier_service.dto.external;

import lombok.AllArgsConstructor;
import lombok.Getter;
import lombok.NoArgsConstructor;
import lombok.Setter;

import java.util.List;

@Getter
@Setter
@NoArgsConstructor
@AllArgsConstructor
public class CompleteSaleRequest {

    private Long invoiceId;

    private Long stockId;

    private List<SaleItemRequest> items;
}
