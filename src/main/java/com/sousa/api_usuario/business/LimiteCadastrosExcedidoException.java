package com.sousa.api_usuario.business;

/**
 * Exceção lançada quando o visitante atinge o limite de 10 cadastros por sessão.
 * Deve ser tratada como HTTP 429 (Too Many Requests).
 */
public class LimiteCadastrosExcedidoException extends RuntimeException {

    public LimiteCadastrosExcedidoException(String mensagem) {
        super(mensagem);
    }
}
