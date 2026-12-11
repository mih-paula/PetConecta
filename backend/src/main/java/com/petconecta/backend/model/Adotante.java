package com.petconecta.backend.model;


import jakarta.persistence.*;


@Entity
@Table(name = "adotante")
public class Adotante {
    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private Long id_adotante;

    public Long getId_adotante() {
        return id_adotante;
    }

    public void setId_adotante(Long id_adotante) {
        this.id_adotante = id_adotante;
    }

    private String nome_completo;

    public String getNome_completo() {
        return nome_completo;
    }

    public void setNome_completo(String nome_completp) {
        this.nome_completo = nome_completp;
    }

    private String telefone;

    public String getTelefone() {
        return telefone;
    }

    public void setTelefone(String telefone) {
        this.telefone = telefone;
    }

    @OneToOne(cascade = CascadeType.ALL, optional = false) //cada adotante tem somente um endereço
    @JoinColumn(name = "id_endereco", nullable = false, unique = true)
    private Endereco endereco;

    public Endereco getEndereco() {
        return endereco;
    }

    public void setEndereco(Endereco endereco) {
        this.endereco = endereco;
    }
}
