package com.petconecta.backend.repository;

import com.petconecta.backend.model.Animal;
import com.petconecta.backend.model.Historico;
import com.petconecta.backend.model.TipoHistorico;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;

public interface HistoricoRepository extends JpaRepository<Historico, Long> {

    //findByAnimal(animal)
    List<Historico> findByAnimal(Animal animal);

    //Usado pelo HistoricoService.listarPorAnimal(idAnimal)
    List<Historico> findByAnimal_IdAnimalOrderByDataDesc(Long idAnimal);

    List<Historico> findByAnimal_IdAnimalAndTipoOrderByDataDesc(Long idAnimal, TipoHistorico tipo);

    List<Historico> findByAnimal_IdAnimalAndDataBetweenOrderByDataDesc(Long idAnimal, LocalDate inicio, LocalDate fim);

    List<Historico> findByTipo(TipoHistorico tipo);

    //relacionamento Usuario 1 registra * Historico
    List<Historico> findByResponsavel_IdUsuario(Long idUsuario);
}