package com.petconecta.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;


@Table (name = "arquivamento") //mapeamento indicando a tabela
@Inheritance(strategy = InheritanceType.JOINED) //mapeia as tabelas prórpias das classes filhas
@Entity

    public abstract class Arquivamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

//atributos com getters e setters

    @Column(name = "id_arquivamento", nullable = false)
    private Long id;

    public Long getId() {
        return id;
    }

    public void setId(Long id) {
        this.id = id;
    }

    private LocalDate dataArquivamento;

    public LocalDate getDataArquivamento() {
        return dataArquivamento;
    }

    public void setDataArquivamento(LocalDate dataArquivamento) {
        this.dataArquivamento = dataArquivamento;
    }

    @Lob
    @Column(name = "tipo", nullable = false)
    private String tipo; //provavelmente terei que voltar para checar e consertar

    public String getTipo() {
        return tipo;
    }

    public void setTipo(String tipo) {
        this.tipo = tipo;
    }


    @ManyToOne(fetch = FetchType.LAZY, optional = false) //relacionamento muitos para um
    @JoinColumn(name = "arquivado_por", nullable = false)
    private Usuario arquivadoPor;

    public Usuario getArquivadoPor() {
        return arquivadoPor;
    }

    public void setArquivadoPor(Usuario arquivadoPor) {
        this.arquivadoPor = arquivadoPor;
    }

    private long idAnimal;

    public long getIdAnimal() {
        return idAnimal;
    }

    public void setIdAnimal(long idAnimal) {
        this.idAnimal = idAnimal;
    }
}



