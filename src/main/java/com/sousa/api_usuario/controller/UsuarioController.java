package com.sousa.api_usuario.controller;

import com.sousa.api_usuario.business.RateLimiter;
import com.sousa.api_usuario.business.UsuarioService;
import com.sousa.api_usuario.infrastructure.entities.Usuario;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import jakarta.servlet.http.HttpServletRequest;

import java.util.List;

@RestController
@RequestMapping("/usuarios")

public class UsuarioController {

    private final UsuarioService usuarioService;
    private final RateLimiter rateLimiter;

    public UsuarioController(UsuarioService usuarioService, RateLimiter rateLimiter) {
        this.usuarioService = usuarioService;
        this.rateLimiter = rateLimiter;
    }

    /**
     * Extrai o identificador da sessão do cabeçalho X-Session-ID.
     * Se não houver, gera um identificador temporário (não recomendado para uso real).
     */
    private String extrairSessionId(HttpServletRequest request) {
        String sessionId = request.getHeader("X-Session-ID");
        if (sessionId == null || sessionId.isBlank()) {
            sessionId = java.util.UUID.randomUUID().toString();
        }
        return sessionId;
    }

    /**
     * Extrai o endereço IP do cliente, priorizando o endereço direto da requisição.
     * Não confia cegamente em X-Forwarded-For sem configuração segura de proxy.
     */
    private String extrairIp(HttpServletRequest request) {
        String ip = request.getRemoteAddr();
        if (ip == null || ip.isBlank() || "0:0:0:0:0:0:0:1".equals(ip)) {
            ip = "127.0.0.1";
        }
        return ip;
    }

    private void verificarRateLimit(HttpServletRequest request) {
        String ip = extrairIp(request);
        if (!rateLimiter.tentarRegistrar(ip)) {
            throw new RateLimitExcedidoException("Limite de 60 requisições por minuto excedido para este IP. Tente novamente em breve.");
        }
    }

    @PostMapping
    public ResponseEntity<Usuario> salvaUsuario(HttpServletRequest request, @RequestBody Usuario usuario) {
        verificarRateLimit(request);
        String sessionId = extrairSessionId(request);
        Usuario salvo = usuarioService.salvaUsuario(sessionId, usuario);
        return ResponseEntity.ok().body(salvo);
    }

    @GetMapping
    public ResponseEntity<List<Usuario>> buscaUsuarios(HttpServletRequest request) {
        verificarRateLimit(request);
        String sessionId = extrairSessionId(request);
        List<Usuario> usuarios = usuarioService.buscarUsuarios(sessionId);
        return ResponseEntity.ok().body(usuarios);
    }

    @PutMapping
    public ResponseEntity<Usuario> atualizarUsuario(HttpServletRequest request, @RequestBody Usuario usuario) {
        verificarRateLimit(request);
        String sessionId = extrairSessionId(request);
        Usuario atualizado = usuarioService.atualizarUsuario(sessionId, usuario);
        return ResponseEntity.ok().body(atualizado);
    }

    @DeleteMapping
    public ResponseEntity<Void> deleteUsuario(HttpServletRequest request, @RequestParam("id") String id) {
        verificarRateLimit(request);
        String sessionId = extrairSessionId(request);
        usuarioService.deletarUsuario(sessionId, id);
        return ResponseEntity.accepted().build();
    }

    /**
     * Exceção lançada quando o limite de requisições por IP é excedido.
     */
    public static class RateLimitExcedidoException extends RuntimeException {
        public RateLimitExcedidoException(String mensagem) {
            super(mensagem);
        }
    }
}
