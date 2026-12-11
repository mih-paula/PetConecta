package com.petconecta.backend.repository;

import com.petconecta.backend.model.Adotante;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.repository.query.Param;

public interface AdotanteRepository extends JpaRepository<Adotante, Long> {

    @Query("SELECT a FROM Adotante a WHERE LOWER(a.nome_completo) LIKE LOWER(CONCAT('%', :nome, '%'))") //Busca por nome
    Page<Adotante> buscarPorNome(@Param("nome") String nome, Pageable pageable);
}
