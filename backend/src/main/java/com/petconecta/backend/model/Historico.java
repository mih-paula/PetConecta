package com.petconecta.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;


@Entity
@Table (name = "historico")

public class Historico {
    @Id
    @GeneratedValue(strategy= GenerationType.IDENTITY)
    private long idHistorico;
    private TipoHistorico tipo;
    private String descricao;
    private LocalDate data;


    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_animal", nullable = false)
    private Animal animal;


    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_prontuario")
    private Prontuario prontuario;

    @ManyToOne(fetch = FetchType.LAZY)
    @JoinColumn(name = "id_responsavel")
    private Usuario responsavel;

    public Historico() {
    }

    public Historico(TipoHistorico tipo, String descricao, LocalDate data, Animal animal) {
        this.tipo = tipo;
        this.descricao = descricao;
        this.data = data;
        this.animal = animal;
    }

    public Long getIdHistorico() {
        return idHistorico;
    }

    public void setIdHistorico(Long idHistorico) {
        this.idHistorico = idHistorico;
    }

    public TipoHistorico getTipo() {
        return tipo;
    }

    public void setTipo(TipoHistorico tipo) {
        this.tipo = tipo;
    }

    public String getDescricao() {
        return descricao;
    }

    public void setDescricao(String descricao) {
        this.descricao = descricao;
    }

    public LocalDate getData() {
        return data;
    }

    public void setData(LocalDate data) {
        this.data = data;
    }

    public Animal getAnimal() {
        return animal;
    }

    public void setAnimal(Animal animal) {
        this.animal = animal;
    }

    public Prontuario getProntuario() {
        return prontuario;
    }

    public void setProntuario(Prontuario prontuario) {
        this.prontuario = prontuario;
    }

    public Usuario getResponsavel() {
        return responsavel;
    }

    public void setResponsavel(Usuario responsavel) {
        this.responsavel = responsavel;
    }
}

