package com.petconecta.backend.repository;

import com.petconecta.backend.model.Papel;
import com.petconecta.backend.model.Usuario;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    // Login (UsuarioDetailsService) and "find by email"
    Optional<Usuario> findByEmail(String email);

    Optional<Usuario> findById(Long id);


    // Registration: reject duplicate emails
    boolean existsByEmail(String email);

    // Used when editing a profile: is the email taken by someone else?
    boolean existsByEmailAndIdNot(String email, Long id);

    // Listing and filtering users (coordinator screens)
    Page<Usuario> findByNomeContainingIgnoreCase(String nome, Pageable pageable);

    Page<Usuario> findByPapel(Papel papel, Pageable pageable);

    // Optional: guard against removing or demoting the last coordinator
    long countByPapel(Papel papel);
}