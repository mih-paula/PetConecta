package com.petconecta.backend.repository;

import com.petconecta.backend.model.Endereco;
import org.springframework.data.jpa.repository.JpaRepository;

public interface EnderecoRepository  extends JpaRepository<Endereco, Long> {
}
