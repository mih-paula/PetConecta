package com.petconecta.backend.repository;

import com.petconecta.backend.model.Usuario;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByEmail(String email);

    // Useful for registration, to reject duplicate emails
    boolean existsByEmail(String email);

    // Search by name for a list, so here Page + Pageable (Pageable last)
    Page<Usuario> findByNomeContainingIgnoreCase(String nome, Pageable pageable);
}