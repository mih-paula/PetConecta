package com.petconecta.backend.model;

import jakarta.persistence.*;
import java.time.LocalDate;


@Table (name = "arquivamento") //mapeamento indicando a tabela
@Inheritance(strategy = InheritanceType.JOINED) //mapeia as tabelas prórpias das classes filhas
@Entity
public abstract class Arquivamento {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)
    @Column(name = "id_arquivamento", nullable = false)
    private Long id_arquivamento;

//atributos com getters e setters

    public Long getId_arquivamento() {
        return id_arquivamento;
    }

    private LocalDate dataArquivamento;

    public LocalDate getDataArquivamento() {
        return dataArquivamento;
    }

    public void setDataArquivamento(LocalDate dataArquivamento) {
        this.dataArquivamento = dataArquivamento;
    }

    private boolean tipo;

    public boolean isTipo() {
        return tipo;
    }

    public void setTipo(boolean tipo) {
        this.tipo = tipo;
    }

    @ManyToOne(fetch = FetchType.LAZY, optional = false) //relacionamento muitos para um com usuário
    @JoinColumn(name = "arquivado_por", nullable = false)
    private Usuario arquivadoPor;

    public Usuario getArquivadoPor() {
        return arquivadoPor;
    }

    public void setArquivadoPor(Usuario arquivadoPor) {
        this.arquivadoPor = arquivadoPor;
    }

    @OneToOne(fetch = FetchType.LAZY, optional = false) // um animal só pode ter um arquivamento
    @JoinColumn(name = "id_animal", nullable = false, unique = true)
    private Animal animal;

    public Animal getAnimal(){
        return animal;

    }

    public void setAnimal(Animal animal){
        this.animal = animal;
    }
}



