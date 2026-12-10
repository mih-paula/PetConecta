package com.petconecta.backend.repository;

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
}