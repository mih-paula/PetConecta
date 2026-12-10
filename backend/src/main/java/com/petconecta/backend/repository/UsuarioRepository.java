package com.petconecta.backend.repository;

<<<<<<< HEAD
import com.petconecta.backend.model.Perfil;
import com.petconecta.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface UsuarioRepository extends JpaRepository<Usuario, Long> {

    Optional<Usuario> findByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCase(String email);

    List<Usuario> findByOng_IdOng(Long idOng);

    List<Usuario> findByPerfil(Perfil perfil);

    List<Usuario> findByAtivoTrue();
=======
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
>>>>>>> eee350e5149d3abd344c950e31731f798127190e
}