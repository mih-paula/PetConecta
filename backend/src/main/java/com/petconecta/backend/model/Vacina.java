package com.petconecta.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Size;

import java.time.LocalDate;

@Entity
@Table (name = "vacina")

public class Vacina {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idVacina;


    // prontuario 1 registra * vacina
    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_prontuario", nullable = false)
    private Prontuario prontuario;


    @NotBlank
    @Size(max = 100)
    @Column(name = "vacina", nullable = false, length = 100)
    private String nomeVacina;

    @Column(name = "data_vacina")
    private LocalDate dataVacina;

    public Vacina() {
    }

    public Vacina(Prontuario prontuario, String nomeVacina, LocalDate dataVacina) {
        this.prontuario = prontuario;
        this.nomeVacina = nomeVacina;
        this.dataVacina = dataVacina;
    }

    public Long getIdVacina() {
        return idVacina;
    }

    public void setIdVacina(Long idVacina) {
        this.idVacina = idVacina;
    }

    public Prontuario getProntuario() {
        return prontuario;
    }

    public void setProntuario(Prontuario prontuario) {
        this.prontuario = prontuario;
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
