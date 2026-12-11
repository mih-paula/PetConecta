package com.petconecta.backend.controller;

import com.petconecta.backend.dto.AlterarSenhaRequest;
import com.petconecta.backend.dto.RegistroRequest;
import com.petconecta.backend.dto.UsuarioResponse;
import com.petconecta.backend.model.Usuario;
import com.petconecta.backend.model.UsuarioDetails;
import com.petconecta.backend.repository.UsuarioRepository;
import com.petconecta.backend.service.UsuarioService;
import jakarta.validation.Valid;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.stereotype.Controller;
import org.springframework.web.bind.annotation.*;

@RestController          // correct: return values are written as JSON
@RequestMapping("/auth")
public class AuthController {

    private final UsuarioService usuarioService;
    private final UsuarioRepository usuarioRepository;

    public AuthController(UsuarioService usuarioService, UsuarioRepository usuarioRepository) {
        this.usuarioService = usuarioService;
        this.usuarioRepository = usuarioRepository;
    }

    // Public
    @PostMapping("/registrar")
    @ResponseStatus(HttpStatus.CREATED)
    public UsuarioResponse registrar(@Valid @RequestBody RegistroRequest request) {
        return usuarioService.registrar(request);
    }

    // Authenticated: returns who I am. Also works as a "check my credentials" endpoint.
    @GetMapping("/me")
    public UsuarioResponse me(@AuthenticationPrincipal UsuarioDetails details) {
        Usuario u = usuarioRepository.findById(details.getId()).orElseThrow();
        return UsuarioResponse.from(u);
    }

    @PatchMapping("/senha")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void alterarSenha(@Valid @RequestBody AlterarSenhaRequest request,
                             @AuthenticationPrincipal UsuarioDetails details) {
        usuarioService.alterarSenha(details.getId(), request);
    }
}