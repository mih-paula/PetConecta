
package com.petconecta.backend.dto;

import java.time.LocalDate;

public record ArquivamentoDetalheResponse(
        Long idAnimal,
        String nome,
        String tipoAnimal,
        String racaEspecie,
        String tipoArquivamento,
        LocalDate dataArquivamento,
        String arquivadoPorNome,
        LocalDate dataAdocao,
        AdotanteResponse adotante,
        String causaMorte,
        LocalDate dataObito
) {}