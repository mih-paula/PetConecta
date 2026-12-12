package com.petconecta.backend.dto;

import java.time.LocalDate;

public record ArquivamentoResumoResponse(
        Long idAnimal,
        String nome,
        String tipoAnimal,
        String racaEspecie,
        String tipoArquivamento,
        LocalDate dataArquivamento,
        String resumo              
) {}