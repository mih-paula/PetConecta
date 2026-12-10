package com.petconecta.backend.model;

import jakarta.persistence.*;
import jakarta.validation.constraints.NotNull;

import java.time.LocalDate;

@Table (name = "arquivamento_adocao") //mapeamento indicando a tabela
@Entity

public class ArquivamentoAdocao extends Arquivamento{

    //Atributos com setters e getters

    private long id_arquivamento_adocao;

    public long getId_arquivamento_adocao() {
        return id_arquivamento_adocao;
    }

    public void setId_arquivamento_adocao(long id_arquivamento_adocao) {
        this.id_arquivamento_adocao = id_arquivamento_adocao;
    }

    private LocalDate dataAdocao;
    public LocalDate getDataAdocao() {
        return dataAdocao;
    }

    public void setDataAdocao(LocalDate dataAdocao) {
        this.dataAdocao = dataAdocao;
    }


    @Column
    @NotNull
    @ManyToOne(fetch = FetchType.LAZY, optional = false)
    @JoinColumn(name = "id_adotante", nullable = false)
    private Adotante idAdotante;

    public Adotante getIdAdotante() {
        return idAdotante;
    }

    public void setIdAdotante(Adotante idAdotante) {
        this.idAdotante = idAdotante;
    }

}
