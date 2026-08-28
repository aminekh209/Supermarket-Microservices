package com.example.Cashier_service.exception;

import jakarta.servlet.http.HttpServletRequest;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;

import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.time.LocalDateTime;


@RestControllerAdvice
public class GlobalExceptionHandler {


    /* =========================================================
       ORDER NOT FOUND
       ========================================================= */

    @ExceptionHandler(
            OrderNotFoundException.class
    )
    public ResponseEntity<ErrorResponse> handleOrderNotFound(

            OrderNotFoundException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.NOT_FOUND,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       INVOICE NOT FOUND
       ========================================================= */

    @ExceptionHandler(
            InvoiceNotFoundException.class
    )
    public ResponseEntity<ErrorResponse> handleInvoiceNotFound(

            InvoiceNotFoundException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.NOT_FOUND,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       PAYMENT NOT FOUND
       ========================================================= */

    @ExceptionHandler(
            PaymentNotFoundException.class
    )
    public ResponseEntity<ErrorResponse> handlePaymentNotFound(

            PaymentNotFoundException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.NOT_FOUND,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       INVALID QUANTITY
       ========================================================= */

    @ExceptionHandler(
            InvalidQuantityException.class
    )
    public ResponseEntity<ErrorResponse> handleInvalidQuantity(

            InvalidQuantityException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.BAD_REQUEST,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       INSUFFICIENT STOCK
       ========================================================= */

    @ExceptionHandler(
            InsufficientStockException.class
    )
    public ResponseEntity<ErrorResponse> handleInsufficientStock(

            InsufficientStockException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.CONFLICT,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       INVALID ORDER STATE
       ========================================================= */

    @ExceptionHandler(
            InvalidOrderStateException.class
    )
    public ResponseEntity<ErrorResponse> handleInvalidOrderState(

            InvalidOrderStateException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.CONFLICT,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       INVALID INVOICE STATE
       ========================================================= */

    @ExceptionHandler(
            InvalidInvoiceStateException.class
    )
    public ResponseEntity<ErrorResponse> handleInvalidInvoiceState(

            InvalidInvoiceStateException exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.CONFLICT,
                exception.getMessage(),
                request.getRequestURI()
        );
    }


    /* =========================================================
       DTO VALIDATION ERRORS
       ========================================================= */

    @ExceptionHandler(
            MethodArgumentNotValidException.class
    )
    public ResponseEntity<ErrorResponse> handleValidation(

            MethodArgumentNotValidException exception,

            HttpServletRequest request

    ) {

        String message =
                exception
                        .getBindingResult()
                        .getFieldErrors()
                        .stream()
                        .findFirst()
                        .map(
                                fieldError ->
                                        fieldError.getDefaultMessage()
                        )
                        .orElse(
                                "Invalid request."
                        );


        return buildResponse(
                HttpStatus.BAD_REQUEST,
                message,
                request.getRequestURI()
        );
    }


    /* =========================================================
       GENERIC ERROR
       ========================================================= */

    @ExceptionHandler(
            Exception.class
    )
    public ResponseEntity<ErrorResponse> handleGeneralException(

            Exception exception,

            HttpServletRequest request

    ) {

        return buildResponse(
                HttpStatus.INTERNAL_SERVER_ERROR,
                "An unexpected error occurred.",
                request.getRequestURI()
        );
    }


    /* =========================================================
       BUILD RESPONSE
       ========================================================= */

    private ResponseEntity<ErrorResponse> buildResponse(

            HttpStatus status,

            String message,

            String path

    ) {

        ErrorResponse error =
                new ErrorResponse(

                        LocalDateTime.now(),

                        status.value(),

                        status.getReasonPhrase(),

                        message,

                        path
                );


        return ResponseEntity
                .status(status)
                .body(error);
    }
}