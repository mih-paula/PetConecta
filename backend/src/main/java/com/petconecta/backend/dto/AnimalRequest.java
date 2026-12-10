package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Positive;
import jakarta.validation.constraints.PositiveOrZero;
import java.time.LocalDate;

public record AnimalRequest(
        @NotBlank String tipo,
        String racaEspecie,
        @NotBlank String nome,
        @PositiveOrZero int idade,
        @Positive float peso,
        boolean sexo,               // false=macho, true=fêmea
        boolean disponivelAdocao,
        LocalDate dataChegada
) {}