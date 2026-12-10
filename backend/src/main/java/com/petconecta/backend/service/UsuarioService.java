package com.petconecta.backend.service;

import com.petconecta.backend.dto.RegistroRequest;
import com.petconecta.backend.dto.UsuarioResponse;
import com.petconecta.backend.model.Papel;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.repository.UsuarioRepository;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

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
        usuario.setSenha(passwordEncoder.encode(request.senha())); // hash here
        usuario.setPapel(Papel.VOLUNTARIO); // always; coordinators are promoted separately

        return UsuarioResponse.from(usuarioRepository.save(usuario));
    }
}