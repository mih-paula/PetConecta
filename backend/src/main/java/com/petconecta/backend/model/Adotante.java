package com.petconecta.backend.model;


import jakarta.persistence.*;

@Table(name = "adotante")
@Entity
public class Adotante {

    @Id
    @GeneratedValue(strategy = GenerationType.IDENTITY)

    private long id_adotante;

    public long getId_adotante() {
        return id_adotante;
    }

    public void setId_adotante(long id_adotante) {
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

    private long idEndereco;

    public long getIdEndereco() {
        return idEndereco;
    }

    public void setIdEndereco(long idEndereco) {
        this.idEndereco = idEndereco;
    }
}
