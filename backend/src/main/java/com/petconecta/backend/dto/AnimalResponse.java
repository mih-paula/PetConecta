package com.petconecta.backend.dto;
import com.petconecta.backend.model.Animal;
import java.time.Instant;
import java.time.LocalDate;

public record AnimalResponse(
        Long id,
        String tipo,
        String racaEspecie,
        String nome,
        int idade,
        float peso,
        boolean sexo,
        boolean disponivelAdocao,
        LocalDate dataChegada,
        boolean arquivado,
        Long adicionadoPorId,
        Long editadoPorId,
        Instant ultimaEdicao
) {
    public static AnimalResponse from(Animal a) {
        return new AnimalResponse(
                a.getId(),
                a.getTipo(),
                a.getRacaEspecie(),
                a.getNome(),
                a.getIdade(),
                a.getPeso(),
                a.isSexo(),
                a.isDisponivelAdocao(),
                a.getDataChegada(),
                a.isStatusArquivamento(),
                a.getAdicionadoPor().getId(),
                a.getEditadoPor() != null ? a.getEditadoPor().getId() : null,
                a.getUltimaEdicao()
        );
    }
}