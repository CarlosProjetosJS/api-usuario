package com.sousa.api_usuario.business;

import com.sousa.api_usuario.infrastructure.entities.Usuario;

import java.util.List;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.ConcurrentMap;
import java.util.concurrent.atomic.AtomicInteger;

/**
 * Encapsula os dados de uma sessão de visitante isolada.
 * Cada sessão possui sua própria lista de usuários, contador de criações
 * e horário da última atividade para expiração automática.
 */
public class SessaoVisitante {

    public static final int MAX_CRIACOES_POR_SESSAO = 10;

    private final String sessionId;
    private final ConcurrentMap<String, Usuario> usuarios = new ConcurrentHashMap<>();
    private final AtomicInteger contadorCriacoes = new AtomicInteger(0);
    private volatile long ultimaAtividade;

    public SessaoVisitante(String sessionId) {
        this.sessionId = sessionId;
        this.ultimaAtividade = System.currentTimeMillis();
    }

    public String getSessionId() {
        return sessionId;
    }

    public long getUltimaAtividade() {
        return ultimaAtividade;
    }

    public void tocar() {
        this.ultimaAtividade = System.currentTimeMillis();
    }

    /**
     * Cadastra um usuário na sessão, respeitando o limite de 10 criações.
     * A operação é sincronizada para evitar condições de corrida em requisições simultâneas.
     * Exclusão não libera vaga: o contador só aumenta em criações bem-sucedidas.
     */
    public synchronized Usuario cadastrar(Usuario usuario) {
        if (contadorCriacoes.get() >= MAX_CRIACOES_POR_SESSAO) {
            throw new LimiteCadastrosExcedidoException("Limite de 10 cadastros atingido para esta sessão. Atualize a página para reiniciar a demonstração.");
        }

        String id = usuario.getId();
        if (id == null || id.isBlank()) {
            id = java.util.UUID.randomUUID().toString();
            usuario.setId(id);
        }

        boolean jaExistia = usuarios.containsKey(id);
        usuarios.put(id, usuario);
        if (!jaExistia) {
            contadorCriacoes.incrementAndGet();
        }
        tocar();
        return usuario;
    }

    public List<Usuario> listarTodos() {
        tocar();
        return List.copyOf(usuarios.values());
    }

    public Usuario buscarPorId(String id) {
        tocar();
        return usuarios.get(id);
    }

    public boolean atualizar(String id, Usuario usuario) {
        if (!usuarios.containsKey(id)) {
            return false;
        }
        usuario.setId(id);
        usuarios.put(id, usuario);
        tocar();
        return true;
    }

    public boolean excluir(String id) {
        Usuario removido = usuarios.remove(id);
        tocar();
        return removido != null;
    }

    public int getContadorCriacoes() {
        return contadorCriacoes.get();
    }

    public int getTotalUsuarios() {
        return usuarios.size();
    }
}
