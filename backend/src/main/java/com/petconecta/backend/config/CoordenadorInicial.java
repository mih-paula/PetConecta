package com.petconecta.backend.config;

import com.petconecta.backend.model.Papel;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.repository.UsuarioRepository;
import org.springframework.beans.factory.annotation.Value;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class CoordenadorInicial implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;
    private final String email;
    private final String senha;

    public CoordenadorInicial(UsuarioRepository usuarioRepository,
                              PasswordEncoder passwordEncoder,
                              @Value("${app.coordenador.email:}") String email,
                              @Value("${app.coordenador.senha:}") String senha) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
        this.email = email;
        this.senha = senha;
    }

    @Override
    public void run(String... args) {
        if (email.isBlank() || senha.isBlank() || usuarioRepository.existsByEmail(email)) {
            return; // nothing configured, or already created
        }
        Usuario u = new Usuario();
        u.setNome("Coordenador");
        u.setEmail(email.toLowerCase());
        u.setSenha(passwordEncoder.encode(senha));
        u.setPapel(Papel.COORDENADOR);
        usuarioRepository.save(u);
    }
}