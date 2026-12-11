package com.petconecta.backend.dto;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import org.springframework.format.annotation.DateTimeFormat;

import java.time.LocalDate;

public class VacinaRequest{

    @NotBlank(message = "O nome da vacina é obrigatório")
    @Size(max = 100, message = "O nome da vacina deve ter no máximo 100 caracteres")
    private String nomeVacina;

    @DateTimeFormat(iso = DateTimeFormat.ISO.DATE)
    private LocalDate dataVacina;


    public VacinaRequest() {
    }


    public String getNomeVacina() {
        return nomeVacina;
    }

    public void setNomeVacina(String nomeVacina) {
        this.nomeVacina = nomeVacina;
    }

    public LocalDate getDataVacina() {
        return dataVacina;
    }

    public void setDataVacina(LocalDate dataVacina) {
        this.dataVacina = dataVacina;
    }
}

