package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotNull;
import com.petconecta.backend.model.Papel;

public record AlterarPapelRequest(@NotNull Papel papel) {}
