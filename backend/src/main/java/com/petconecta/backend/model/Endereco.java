package com.petconecta.backend.model;

import jakarta.persistence.*;

@Table (name = "endereco")
@Entity
public class Endereco {

    @Id
    @GeneratedValue (strategy = GenerationType.IDENTITY)

    private long id_endereco;

    public long getId_endereco() {
        return id_endereco;
    }

    public void setId_endereco(long id_endereco) {
        this.id_endereco = id_endereco;
    }

    private String uf;

    public String getUf() {
        return uf;
    }

    public void setUf(String uf) {
        this.uf = uf;
    }

    private String cidade;

    public String getCidade() {
        return cidade;
    }

    public void setCidade(String cidade) {
        this.cidade = cidade;
    }

    private String bairro;
    public String getBairro() {
        return bairro;
    }

    public void setBairro(String bairro) {
        this.bairro = bairro;
    }

    private String rua;

    public String getRua() {
        return rua;
    }

    public void setRua(String rua) {
        this.rua = rua;
    }

    @Column(name = "numero_casa")
    private Long numCasa;

    public Long getNumCasa() {
        return numCasa;
    }

    public void setNumCasa(Long numCasa) {
        this.numCasa = numCasa;
    }
}
