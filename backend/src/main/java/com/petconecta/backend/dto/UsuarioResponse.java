package com.petconecta.backend.dto;

import com.petconecta.backend.model.Papel;
import com.petconecta.backend.model.Usuario;

public record UsuarioResponse(Long id, String nome, String email, Papel papel) {
    public static UsuarioResponse from(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getNome(), u.getEmail(), u.getPapel());
    }
}
