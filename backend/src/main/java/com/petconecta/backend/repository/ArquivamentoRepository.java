package com.petconecta.backend.repository;

import com.petconecta.backend.model.Arquivamento;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ArquivamentoRepository extends JpaRepository<Arquivamento, Long>{
}
