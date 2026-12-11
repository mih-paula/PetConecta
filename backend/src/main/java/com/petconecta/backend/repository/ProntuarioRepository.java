package com.petconecta.backend.repository;

import com.petconecta.backend.model.EstadoSaude;
import com.petconecta.backend.model.Prontuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;
import java.util.Optional;

public interface ProntuarioRepository extends JpaRepository<Prontuario, Long> {

    // animal 1 possui 1 prontuario
    Optional<Prontuario> findByAnimal_IdAnimal(Long idAnimal);

    boolean existsByAnimal_IdAnimal(Long idAnimal);

    List<Prontuario> findByEstadoSaude(EstadoSaude estadoSaude);
}
