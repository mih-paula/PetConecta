package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PastOrPresent;

import java.time.LocalDate;

public record ArquivarObitoRequest(
        @NotNull String causaMorte,
        @NotNull @PastOrPresent LocalDate dataObito
        ) {}
