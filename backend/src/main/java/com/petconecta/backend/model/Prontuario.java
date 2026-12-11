package com.petconecta.backend.model;


import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

import java.util.ArrayList;
import java.util.List;

@Entity
@Table (name = "prontuario")

public class Prontuario {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    private Long idProntuario;

    private EstadoSaude estadoSaude = EstadoSaude.SAUDAVEL;
    private SituacaoCastrado situacaoCastrado = SituacaoCastrado.NAO_SE_APLICA;


    @NotNull
    @OneToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_animal", nullable = false, unique = true)
    private Animal animal;


    // pontuario 1 recebe * Vacina
    @OneToMany(mappedBy = "prontuario", fetch = FetchType.LAZY)
    private List<Vacina> vacinas = new ArrayList<>();



    public Prontuario() {
    }


    public Prontuario(Animal animal) {
        this.animal = animal;
    }

    public Long getIdProntuario() {
        return idProntuario;
    }

    public void setIdProntuario(Long idProntuario) {
        this.idProntuario = idProntuario;
    }

    public EstadoSaude getEstadoSaude() {
        return estadoSaude;
    }

    public void setEstadoSaude(EstadoSaude estadoSaude) {
        this.estadoSaude = estadoSaude;
    }

    public SituacaoCastrado getSituacaoCastrado() {
        return situacaoCastrado;
    }

    public void setSituacaoCastrado(SituacaoCastrado situacaoCastrado) {
        this.situacaoCastrado = situacaoCastrado;
    }

    public Animal getAnimal() {
        return animal;
    }

    public void setAnimal(Animal animal) {
        this.animal = animal;
    }


    public List<Vacina> getVacinas() {
        return vacinas;
    }

    public void setVacinas(List<Vacina> vacinas) {
        this.vacinas = vacinas;
    }
}