package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record AdotanteRequest (
    @NotBlank @Size(max = 100) String nomeCompleto,
    @NotBlank @Size(max = 20) String telefone,
    @NotBlank @Size(min = 2, max = 2, message = "deve ter 2 letras (ex.: PA)") String uf,
    @NotBlank @Size(max = 100) String cidade,
    @NotBlank @Size(max = 100) String bairro,
    @NotBlank @Size(max = 150) String rua,
    @PositiveOrZero Long numeroCasa // se for 0 = sem numero

) {}