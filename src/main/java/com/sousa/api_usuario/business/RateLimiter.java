package com.sousa.api_usuario.business;

import org.springframework.stereotype.Component;

import java.util.ArrayList;
import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

/**
 * Limitador simples de requisições por endereço IP.
 * Permite inicialmente 60 requisições por minuto por IP.
 * Implementado em memória, sem serviços externos.
 */
@Component
public class RateLimiter {

    private static final int LIMITE_REQUISICOES_POR_MINUTO = 60;
    private static final long JANELA_TEMPO_MS = 60_000; // 1 minuto

    private final ConcurrentMap<String, List<Long>> requisicoesPorIp = new ConcurrentHashMap<>();

    /**
     * Registra uma requisição para o IP informado.
     * Retorna true se a requisição está dentro do limite, false se excedeu.
     */
    public boolean tentarRegistrar(String ip) {
        if (ip == null || ip.isBlank()) {
            ip = "desconhecido";
        }

        long agora = System.currentTimeMillis();
        List<Long> timestamps = requisicoesPorIp.computeIfAbsent(ip, k -> new ArrayList<>());

        synchronized (timestamps) {
            // Remove timestamps fora da janela de 1 minuto
            timestamps.removeIf(tempo -> agora - tempo > JANELA_TEMPO_MS);

            if (timestamps.size() >= LIMITE_REQUISICOES_POR_MINUTO) {
                return false;
            }

            timestamps.add(agora);
            return true;
        }
    }

    public int getRequisicoesRecentes(String ip) {
        if (ip == null || ip.isBlank()) {
            return 0;
        }
        List<Long> timestamps = requisicoesPorIp.get(ip);
        if (timestamps == null) {
            return 0;
        }
        synchronized (timestamps) {
            long agora = System.currentTimeMillis();
            timestamps.removeIf(tempo -> agora - tempo > JANELA_TEMPO_MS);
            return timestamps.size();
        }
    }
}
