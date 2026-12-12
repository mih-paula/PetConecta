package com.petconecta.backend.repository;

import com.petconecta.backend.model.Arquivamento;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface ArquivamentoRepository extends JpaRepository<Arquivamento, Long> {
    Optional<Arquivamento> findByAnimal_Id(Long animalId);

    Page<Arquivamento> findByTipo(boolean tipo, Pageable pageable);
}


