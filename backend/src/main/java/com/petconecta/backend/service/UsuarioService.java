package com.petconecta.backend.service;

import com.petconecta.backend.dto.AlterarSenhaRequest;
import com.petconecta.backend.dto.RegistroRequest;
import com.petconecta.backend.dto.UsuarioResponse;
import com.petconecta.backend.model.Papel;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.repository.UsuarioRepository;
import jakarta.persistence.EntityNotFoundException;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.http.HttpStatus;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;
import org.springframework.web.server.ResponseStatusException;

@Service
public class UsuarioService {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public UsuarioService(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional
    public UsuarioResponse registrar(RegistroRequest request) {
        String email = request.email().trim().toLowerCase();

        if (usuarioRepository.existsByEmail(email)) {
            throw new IllegalStateException("Email já cadastrado");
        }

        Usuario usuario = new Usuario();
        usuario.setNome(request.nome().trim());
        usuario.setEmail(email);
        usuario.setSenha(passwordEncoder.encode(request.senha()));
        usuario.setAtivo(true); // if your Usuario has this field

        // first user ever becomes coordinator, everyone after is a volunteer
        usuario.setPapel(usuarioRepository.count() == 0 ? Papel.COORDENADOR : Papel.VOLUNTARIO);

        return UsuarioResponse.from(usuarioRepository.save(usuario));
    }

    @Transactional
    public void alterarSenha(Long usuarioId, AlterarSenhaRequest request) {
        Usuario u = buscar(usuarioId);
        if (!passwordEncoder.matches(request.senhaAtual(), u.getSenha())) {
            // 400, not 401: the front-end treats 401 as "not logged in" and would log the user out
            throw new ResponseStatusException(HttpStatus.BAD_REQUEST, "Senha atual incorreta");
        }
        u.setSenha(passwordEncoder.encode(request.novaSenha()));
    }

    public Page<UsuarioResponse> listar(String nome, Pageable pageable) {
        Page<Usuario> page = (nome == null || nome.isBlank())
                ? usuarioRepository.findAll(pageable)
                : usuarioRepository.findByNomeContainingIgnoreCase(nome, pageable);
        return page.map(UsuarioResponse::from);
    }

    @Transactional
    public UsuarioResponse alterarPapel(Long id, Papel novoPapel) {
        Usuario u = buscar(id);
        boolean rebaixando = u.getPapel() == Papel.COORDENADOR && novoPapel != Papel.COORDENADOR;
        if (rebaixando && usuarioRepository.countByPapel(Papel.COORDENADOR) <= 1) {
            throw new IllegalStateException("Deve existir ao menos um coordenador");
        }
        u.setPapel(novoPapel);
        return UsuarioResponse.from(u);
    }

    private Usuario buscar(Long id) {
        return usuarioRepository.findById(id)
                .orElseThrow(() -> new EntityNotFoundException("Usuário não encontrado: " + id));
    }
}