package com.sousa.api_usuario.business;

import com.sousa.api_usuario.controller.UsuarioController.RateLimitExcedidoException;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

import java.util.LinkedHashMap;
import java.util.Map;

@RestControllerAdvice
public class GlobalExceptionHandler {

    @ExceptionHandler(IllegalArgumentException.class)
    public ResponseEntity<Map<String, String>> handleIllegalArgument(IllegalArgumentException ex) {
        Map<String, String> erro = new LinkedHashMap<>();
        erro.put("erro", ex.getMessage());
        return ResponseEntity.badRequest().body(erro);
    }

    @ExceptionHandler(IllegalStateException.class)
    public ResponseEntity<Map<String, String>> handleIllegalState(IllegalStateException ex) {
        Map<String, String> erro = new LinkedHashMap<>();
        erro.put("erro", ex.getMessage());
        return ResponseEntity.badRequest().body(erro);
    }

    @ExceptionHandler(LimiteCadastrosExcedidoException.class)
    public ResponseEntity<Map<String, String>> handleLimiteCadastrosExcedido(LimiteCadastrosExcedidoException ex) {
        Map<String, String> erro = new LinkedHashMap<>();
        erro.put("erro", ex.getMessage());
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body(erro);
    }

    @ExceptionHandler(RateLimitExcedidoException.class)
    public ResponseEntity<Map<String, String>> handleRateLimitExcedido(RateLimitExcedidoException ex) {
        Map<String, String> erro = new LinkedHashMap<>();
        erro.put("erro", ex.getMessage());
        return ResponseEntity.status(HttpStatus.TOO_MANY_REQUESTS).body(erro);
    }
}
