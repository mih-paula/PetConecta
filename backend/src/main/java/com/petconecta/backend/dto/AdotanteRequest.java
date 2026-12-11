package com.petconecta.backend.dto;

import jakarta.annotation.Nullable;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record AdotanteRequest (
        @NotBlank @Size(max = 100) String nomeCompleto,
        @NotBlank @Size(max = 20) String telefone,
        @Size(min = 2, max = 2, message = "deve ter 2 letras (ex.: PA)") String uf,
        @Size(max = 100) String cidade,
        @Size(max = 100) String bairro,
        @Size(max = 150) String rua,
        @Nullable @PositiveOrZero Long numCasa // se for 0 = sem numero

) {}