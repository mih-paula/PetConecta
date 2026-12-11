package com.petconecta.backend.repository;

import com.petconecta.backend.model.Vacina;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface VacinaRepository extends JpaRepository<Vacina, Long> {

    // prontuario 1 registra * vacina
    List<Vacina> findByProntuario_IdProntuarioOrderByDataVacinaDesc(Long idProntuario);

    List<Vacina> findByProntuario_IdProntuario(Long idProntuario);

    List<Vacina> findByNomeVacinaContainingIgnoreCase(String nomeVacina);
}