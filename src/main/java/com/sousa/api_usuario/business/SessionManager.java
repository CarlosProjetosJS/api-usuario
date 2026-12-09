package com.sousa.api_usuario.business;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;

import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;

/**
 * Gerenciador de sessões temporárias em memória.
 * Cada sessão é isolada e expira automaticamente após 30 minutos de inatividade.
 */
@Component
public class SessionManager {

    private static final long TEMPO_EXPIRACAO_MS = 30 * 60 * 1000; // 30 minutos
    private static final long LIMPEZA_PERIODICA_MS = 5 * 60 * 1000; // 5 minutos

    private final ConcurrentMap<String, SessaoVisitante> sessoes = new ConcurrentHashMap<>();

    /**
     * Obtém a sessão existente para o identificador informado ou cria uma nova.
     * Remove sessões expiradas de forma preguiçosa a cada acesso.
     */
    public SessaoVisitante obterOuCriarSessao(String sessionId) {
        if (sessionId == null || sessionId.isBlank()) {
            sessionId = java.util.UUID.randomUUID().toString();
        }

        limparSessoesExpiradas();

        return sessoes.computeIfAbsent(sessionId, SessaoVisitante::new);
    }

    public SessaoVisitante obterSessao(String sessionId) {
        return sessoes.get(sessionId);
    }

    public void removerSessao(String sessionId) {
        sessoes.remove(sessionId);
    }

    public int getTotalSessoesAtivas() {
        return sessoes.size();
    }

    /**
     * Tarefa periódica executada pelo Spring a cada 5 minutos.
     * Remove sessões que estiveram inativas por mais de 30 minutos.
     */
    @Scheduled(fixedDelay = LIMPEZA_PERIODICA_MS)
    public void limparSessoesExpiradas() {
        long agora = System.currentTimeMillis();
        sessoes.entrySet().removeIf(entry -> {
            long inatividade = agora - entry.getValue().getUltimaAtividade();
            return inatividade > TEMPO_EXPIRACAO_MS;
        });
    }
}
