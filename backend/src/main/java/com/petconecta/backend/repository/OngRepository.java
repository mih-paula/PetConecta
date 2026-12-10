package com.petconecta.backend.repository;

import com.petconecta.backend.model.Ong;
import org.springframework.data.jpa.repository.JpaRepository;

import java.util.Optional;

public interface OngRepository extends JpaRepository<Ong, Long> {

    Optional<Ong> findByCnpj(String cnpj);

    boolean existsByCnpj(String cnpj);
}