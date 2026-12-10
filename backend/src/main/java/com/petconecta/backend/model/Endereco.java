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

    private int num_casa;

    public int getNum_casa() {
        return num_casa;
    }

    public void setNum_casa(int num_casa) {
        this.num_casa = num_casa;
    }
}
