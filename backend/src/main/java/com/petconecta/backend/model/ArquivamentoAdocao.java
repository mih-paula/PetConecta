package com.petconecta.backend.model;

import jakarta.persistence.*;

import java.time.LocalDate;

@Table (name = "arquivamento_adocao") //mapeamento indicando a tabela
@Entity

public class ArquivamentoAdocao extends Arquivamento{

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    //Atributos com setters e getters

    private Long id;

    @Override
    public Long getId() {
        return id;
    }

    @Override
    public void setId(Long id) {
        this.id = id;
    }

    private LocalDate dataAdocao;
    public LocalDate getDataAdocao() {
        return dataAdocao;
    }

    public void setDataAdocao(LocalDate dataAdocao) {
        this.dataAdocao = dataAdocao;
    }


}
