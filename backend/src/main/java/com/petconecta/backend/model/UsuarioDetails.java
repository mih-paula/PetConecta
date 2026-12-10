package com.petconecta.backend.model;

import com.petconecta.backend.model.Usuario;
import org.springframework.security.core.GrantedAuthority;
import org.springframework.security.core.authority.SimpleGrantedAuthority;
import org.springframework.security.core.userdetails.UserDetails;

import java.util.Collection;
import java.util.List;

public class UsuarioDetails implements UserDetails {

    private final Usuario usuario;

    public UsuarioDetails(Usuario usuario) {
        this.usuario = usuario;
    }

    public Long getId() { return usuario.getId(); }

    @Override
    public Collection<? extends GrantedAuthority> getAuthorities() {
        // hasRole('COORDENADOR') looks for the authority "ROLE_COORDENADOR"
        return List.of(new SimpleGrantedAuthority("ROLE_" + usuario.getPapel().name()));
    }

    @Override public String getPassword() { return usuario.getSenha(); }
    @Override public String getUsername() { return usuario.getEmail(); }
    // isAccountNonExpired, isAccountNonLocked, isCredentialsNonExpired, isEnabled
    // all return true by default in UserDetails, so no need to override them.
}