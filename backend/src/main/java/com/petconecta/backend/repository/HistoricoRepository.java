package com.petconecta.backend.repository;

import com.petconecta.backend.model.Animal;
import com.petconecta.backend.model.Historico;
import com.petconecta.backend.model.TipoHistorico;
import com.petconecta.backend.model.Usuario;
import org.springframework.data.jpa.repository.JpaRepository;

import java.time.LocalDate;
import java.util.List;
import java.util.Optional;

public interface HistoricoRepository extends JpaRepository<Historico, Long> {

    //findByAnimal(animal)
    List<Historico> findByAnimal(Optional<Animal> animal);

}