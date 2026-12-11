package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;

import java.time.LocalDate;

public record ArquivarAdocaoRequest (
        @NotNull Long id_adotante,
        @NotNull @PastOrPresent LocalDate dataAdocao
){}

