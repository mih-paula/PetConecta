package com.petconecta.backend.repository;
import com.petconecta.backend.model.Animal;
import com.petconecta.backend.model.TipoHistorico;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;

@Repository
public interface AnimalRepository extends JpaRepository<Animal, Long> {
    // Listar os animais ativos (arquivamento = false)

    Page<Animal> findById(Long id, Pageable pageable);
    List<Animal> findByStatusArquivamentoFalse();
    Page<Animal> findByStatusArquivamentoFalse(Pageable pageable);

    // Animais disponíveis pra adoção (disponivelAdocao= true e StatusArquivamento = false)
    Page<Animal> findByDisponivelAdocaoTrueAndStatusArquivamentoFalse(Pageable pageable);

    // Filtrar por tipo (cachorro, gato) ignorando case
    Page<Animal> findByTipoIgnoreCaseAndStatusArquivamentoFalse(String tipo, Pageable pageable);

    // Encontrar por nome ignorando case
    Page<Animal> findByNomeContainingIgnoreCaseAndStatusArquivamentoFalse(String nome, Pageable pageable);

    Page<Animal> findByTipoIgnoreCaseAndNomeContainingIgnoreCaseAndStatusArquivamentoFalse(
            String nome, String tipo, Pageable pageable);
    // Listar todos os animais adicionados por um usuário específico
    List<Animal> findByAdicionadoPorId(Long usuarioId);
}
