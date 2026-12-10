package com.petconecta.backend.repository;

import com.petconecta.backend.model.Prescricao;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.List;

public interface PrescricaoRepository extends JpaRepository<Prescricao, Long> {

    List<Prescricao> findByProntuario_IdProntuarioOrderByDataInicioDesc(Long idProntuario);
}