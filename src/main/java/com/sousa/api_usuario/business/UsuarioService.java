package com.sousa.api_usuario.business;

import com.sousa.api_usuario.infrastructure.entities.Usuario;
import org.springframework.stereotype.Service;

import java.util.List;
import java.util.Optional;

@Service
public class UsuarioService {

    private final SessionManager sessionManager;

    public UsuarioService(SessionManager sessionManager) {
        this.sessionManager = sessionManager;
    }

    /**
     * Cadastra um usuário na sessão informada.
     * Limite máximo de 10 criações por sessão. Exclusão não libera vaga.
     */
    public Usuario salvaUsuario(String sessionId, Usuario usuario) {
        validarUsuario(usuario);
        SessaoVisitante sessao = sessionManager.obterOuCriarSessao(sessionId);
        return sessao.cadastrar(usuario);
    }

    /**
     * Lista apenas os usuários da sessão informada.
     */
    public List<Usuario> buscarUsuarios(String sessionId) {
        SessaoVisitante sessao = sessionManager.obterOuCriarSessao(sessionId);
        return sessao.listarTodos();
    }

    /**
     * Atualiza um usuário existente pertencente à sessão informada.
     * Retorna o usuário atualizado ou um usuário vazio se não encontrado nesta sessão.
     */
    public Usuario atualizarUsuario(String sessionId, Usuario usuario) {
        validarUsuario(usuario);
        SessaoVisitante sessao = sessionManager.obterOuCriarSessao(sessionId);

        String id = usuario.getId();
        if (id == null || id.isBlank()) {
            return new Usuario();
        }

        if (!sessao.atualizar(id, usuario)) {
            return new Usuario();
        }

        return usuario;
    }

    /**
     * Exclui um usuário pertencente à sessão informada.
     * Exclusão não libera vaga para novas criações.
     */
    public void deletarUsuario(String sessionId, String id) {
        if (id == null || id.isBlank()) {
            return;
        }
        SessaoVisitante sessao = sessionManager.obterSessao(sessionId);
        if (sessao != null) {
            sessao.excluir(id);
        }
    }

    public Optional<SessaoVisitante> obterSessao(String sessionId) {
        SessaoVisitante sessao = sessionManager.obterSessao(sessionId);
        return Optional.ofNullable(sessao);
    }

    private void validarUsuario(Usuario usuario) {
        if (usuario == null) {
            throw new IllegalArgumentException("Usuário não pode ser nulo.");
        }
        String nome = usuario.getNome();
        if (nome == null || nome.trim().isEmpty()) {
            throw new IllegalArgumentException("O nome é obrigatório.");
        }
        if (nome.trim().length() > 100) {
            throw new IllegalArgumentException("O nome deve ter no máximo 100 caracteres.");
        }
        String email = usuario.getEmail();
        if (email == null || email.trim().isEmpty()) {
            throw new IllegalArgumentException("O e-mail é obrigatório.");
        }
        if (email.trim().length() > 200) {
            throw new IllegalArgumentException("O e-mail deve ter no máximo 200 caracteres.");
        }
        if (!email.trim().matches("^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$")) {
            throw new IllegalArgumentException("Informe um e-mail válido.");
        }
    }
}
