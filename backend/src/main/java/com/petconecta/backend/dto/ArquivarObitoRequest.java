package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;
import jakarta.validation.constraints.NotBlank;

import java.time.LocalDate;

public record ArquivarObitoRequest(
        @NotBlank String causaMorte,
        @NotNull @PastOrPresent LocalDate dataObito
        ) {}
